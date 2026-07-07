// Shared DNS-over-HTTPS helpers used by every free tool that needs a real
// DNS lookup (SPF Checker, DKIM Record Lookup, and future DMARC Checker /
// Blacklist Checker). Extracted out of spf.js so the DKIM tool can reuse the
// exact same resolver/parsing logic instead of duplicating it.
//
// Uses Cloudflare's DNS-over-HTTPS resolver so lookups run server-side (no
// CORS issues) and can be rate-limited per tool — see rateLimit.js and each
// tool's API route.

const DOH_ENDPOINT = 'https://cloudflare-dns.com/dns-query';
const DNS_TIMEOUT_MS = 4000;

export async function queryTxtRecords(name) {
  const url = `${DOH_ENDPOINT}?name=${encodeURIComponent(name)}&type=TXT`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), DNS_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/dns-json' },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`DNS query failed (${res.status})`);
    const data = await res.json();
    if (!Array.isArray(data.Answer)) return [];
    return data.Answer.filter((a) => a.type === 16).map((a) => decodeTxt(a.data));
  } finally {
    clearTimeout(timeout);
  }
}

// CNAME lookup — used by the CNAME Checker tool. Unlike TXT records, a
// CNAME's DoH JSON response returns the target hostname as plain text (no
// quoting/chunking), so this doesn't need decodeTxt.
export async function queryCnameRecord(name) {
  const url = `${DOH_ENDPOINT}?name=${encodeURIComponent(name)}&type=CNAME`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), DNS_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/dns-json' },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`DNS query failed (${res.status})`);
    const data = await res.json();
    if (!Array.isArray(data.Answer)) return null;
    const cname = data.Answer.find((a) => a.type === 5);
    // CNAME targets from DoH responses have a trailing dot (FQDN form) —
    // strip it for display, e.g. "track.sendrit.io." -> "track.sendrit.io".
    return cname ? cname.data.replace(/\.$/, '') : null;
  } finally {
    clearTimeout(timeout);
  }
}

// DoH JSON APIs return TXT data as one or more quoted chunks, e.g.
// `"v=spf1 " "include:_spf.google.com ~all"` — join and unescape them.
export function decodeTxt(raw) {
  const chunks = raw.match(/"((?:[^"\\]|\\.)*)"/g);
  if (!chunks) return raw.replace(/^"|"$/g, '');
  return chunks.map((c) => c.slice(1, -1).replace(/\\"/g, '"')).join('');
}

// Strips protocol/path/query from a pasted URL and validates the remaining
// hostname shape, WITHOUT touching any subdomain (including `www.`). Shared
// by both normalizeDomain (below) and normalizeSubdomain.
function stripToHostname(input) {
  if (!input || typeof input !== 'string') return null;
  let d = input.trim().toLowerCase();
  d = d.replace(/^https?:\/\//, '').split('/')[0].split('?')[0].split(':')[0];
  const HOSTNAME_RE = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;
  return HOSTNAME_RE.test(d) ? d : null;
}

// Basic hostname sanity check — strips protocol/path/query if a full URL
// was pasted in, and rejects obviously-invalid input before we ever hit DNS.
// Also strips a leading "www." — appropriate for tools that check the APEX
// domain (SPF, DKIM, DMARC), where "www.example.com" pasted in should
// resolve to the same record as "example.com".
export function normalizeDomain(input) {
  const host = stripToHostname(input);
  if (!host) return null;
  return host.replace(/^www\./, '');
}

// Same URL/format cleanup as normalizeDomain, but preserves the subdomain
// exactly as entered (including "www."). Use this for tools where the
// specific subdomain IS the thing being checked — e.g. CNAME Checker, where
// stripping "www." would silently check a different record than the one the
// user asked about.
export function normalizeSubdomain(input) {
  return stripToHostname(input);
}

// ---- IPv4 + generic A-record helpers (used by Blacklist Checker) ---------

export function isIpv4(input) {
  if (!input || typeof input !== 'string') return false;
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(input.trim());
  if (!m) return false;
  return m.slice(1).every((octet) => Number(octet) >= 0 && Number(octet) <= 255);
}

// Accepts either a bare IPv4 address or a domain/subdomain (URL prefix and
// path stripped, but subdomain preserved exactly like normalizeSubdomain —
// same reasoning as CNAME/SSL: don't silently rewrite what the user typed).
export function normalizeHostOrIp(input) {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (isIpv4(trimmed)) return trimmed;
  return normalizeSubdomain(input);
}

// Generic A-record lookup returning ALL answer IPs (not just the first) —
// used by Blacklist Checker for both "resolve this domain to an IP" and
// "query this DNSBL zone, did it answer at all." Accepts a per-call timeout
// since DNSBL zone checks run many of these in parallel and want a shorter
// per-query timeout than a single one-shot lookup would use.
export async function queryARecords(name, timeoutMs = DNS_TIMEOUT_MS) {
  const url = `${DOH_ENDPOINT}?name=${encodeURIComponent(name)}&type=A`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/dns-json' },
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`DNS query failed (${res.status})`);
    const data = await res.json();
    if (!Array.isArray(data.Answer)) return [];
    return data.Answer.filter((a) => a.type === 1).map((a) => a.data);
  } finally {
    clearTimeout(timeout);
  }
}
