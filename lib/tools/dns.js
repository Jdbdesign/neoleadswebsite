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

// DoH JSON APIs return TXT data as one or more quoted chunks, e.g.
// `"v=spf1 " "include:_spf.google.com ~all"` — join and unescape them.
export function decodeTxt(raw) {
  const chunks = raw.match(/"((?:[^"\\]|\\.)*)"/g);
  if (!chunks) return raw.replace(/^"|"$/g, '');
  return chunks.map((c) => c.slice(1, -1).replace(/\\"/g, '"')).join('');
}

// Basic hostname sanity check — strips protocol/path/query if a full URL
// was pasted in, and rejects obviously-invalid input before we ever hit DNS.
export function normalizeDomain(input) {
  if (!input || typeof input !== 'string') return null;
  let d = input.trim().toLowerCase();
  d = d.replace(/^https?:\/\//, '').split('/')[0].split('?')[0].split(':')[0];
  d = d.replace(/^www\./, '');
  const HOSTNAME_RE = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;
  return HOSTNAME_RE.test(d) ? d : null;
}
