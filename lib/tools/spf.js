// Real SPF record lookup + validation — no mocked results.
//
// Uses DNS-over-HTTPS (Cloudflare's 1.1.1.1 resolver) so the lookup runs
// server-side with no CORS issues and can be rate-limited (see rateLimit.js
// and the API route that calls this). Validates actual SPF syntax rules per
// RFC 7208, not just "does a record exist":
//   - counts DNS-lookup mechanisms (include/a/mx/ptr/exists + redirect),
//     including NESTED lookups inside `include` targets, against the
//     hard limit of 10 total lookups
//   - reads the qualifier on the `all` mechanism and flags `+all` as a
//     serious security issue
//   - detects multiple SPF TXT records on the same domain (which fails
//     validation entirely regardless of each record's own validity)

import { queryTxtRecords, normalizeDomain as normalizeDomainShared } from './dns.js';

const LOOKUP_HARD_LIMIT = 10; // RFC 7208 §4.6.4
const LOOKUP_WARN_THRESHOLD = 8; // "approaching the limit" warning
const MAX_INCLUDE_DEPTH = 5; // guard against deeply nested / cyclical includes

const MECHANISMS_THAT_COUNT_AS_LOOKUPS = new Set(['include', 'a', 'mx', 'ptr', 'exists']);

// ---- SPF term parsing -----------------------------------------------------

const QUALIFIERS = new Set(['+', '-', '~', '?']);

function parseTerm(term) {
  if (/^redirect=/i.test(term)) return { kind: 'modifier', type: 'redirect', value: term.slice(9) };
  if (/^exp=/i.test(term)) return { kind: 'modifier', type: 'exp', value: term.slice(4) };

  let qualifier = '+';
  let rest = term;
  if (QUALIFIERS.has(term[0])) {
    qualifier = term[0];
    rest = term.slice(1);
  }
  const colonIdx = rest.indexOf(':');
  const slashIdx = rest.indexOf('/');
  const cut = [colonIdx, slashIdx].filter((i) => i > -1).sort((a, b) => a - b)[0];
  const type = (cut === undefined ? rest : rest.slice(0, cut)).toLowerCase();
  const value = cut === undefined ? null : rest.slice(cut + (rest[cut] === ':' ? 1 : 0));
  return { kind: 'mechanism', type, qualifier, value, raw: term };
}

function parseRecord(record) {
  const terms = record.trim().split(/\s+/).slice(1); // drop the leading "v=spf1"
  return terms.map(parseTerm);
}

// ---- recursive lookup counting -------------------------------------------

// Walks a record's mechanisms, counting every DNS-lookup mechanism against
// the shared budget, and recurses into `include` targets (fetching THEIR
// SPF record and counting THEIR mechanisms too) since nested includes are
// exactly what makes a record that "looks fine" at a glance blow past the
// 10-lookup ceiling in practice.
async function countLookupsRecursive(record, ctx) {
  const { counter, visited, depth } = ctx;
  if (depth > MAX_INCLUDE_DEPTH) return;

  const terms = parseRecord(record);
  for (const term of terms) {
    if (term.kind === 'modifier' && term.type === 'redirect') {
      counter.count += 1;
      counter.byType.redirect = (counter.byType.redirect || 0) + 1;
      if (term.value && !visited.has(term.value) && counter.count <= LOOKUP_HARD_LIMIT + 5) {
        visited.add(term.value);
        await followInclude(term.value, { counter, visited, depth: depth + 1 });
      }
      continue;
    }
    if (term.kind !== 'mechanism') continue;
    if (!MECHANISMS_THAT_COUNT_AS_LOOKUPS.has(term.type)) continue;

    counter.count += 1;
    counter.byType[term.type] = (counter.byType[term.type] || 0) + 1;

    if (term.type === 'include' && term.value && !visited.has(term.value)) {
      // Cap total network fan-out even beyond the "official" 10, so a
      // maliciously deep/cyclical chain can't be used to abuse the tool.
      if (counter.count > LOOKUP_HARD_LIMIT + 5) continue;
      visited.add(term.value);
      await followInclude(term.value, { counter, visited, depth: depth + 1 });
    }
  }
}

async function followInclude(targetDomain, ctx) {
  try {
    const txts = await queryTxtRecords(targetDomain);
    const spf = txts.find((t) => /^v=spf1(\s|$)/i.test(t.trim()));
    if (spf) await countLookupsRecursive(spf, ctx);
  } catch {
    // An unreachable/broken include target doesn't stop the overall check —
    // it's a real-world SPF permerror risk, but we still want to report
    // whatever we could determine about the top-level record.
  }
}

// ---- qualifier helpers -----------------------------------------------------

const QUALIFIER_LABEL = {
  '-': 'hard fail — reject unauthorized mail',
  '~': 'soft fail — recommended',
  '?': 'neutral — no explicit policy',
  '+': 'pass — allows ANY server (unsafe)',
};

function qualifierSymbol(qualifier) {
  return { '-': '-all', '~': '~all', '?': '?all', '+': '+all' }[qualifier] || null;
}

// ---- public API -------------------------------------------------------------

export async function checkSpf(domain) {
  const txts = await queryTxtRecords(domain);
  const spfRecords = txts.filter((t) => /^v=spf1(\s|$)/i.test(t.trim()));

  if (spfRecords.length === 0) {
    return { domain, status: 'not_found', record: null, records: [], issues: [] };
  }

  const multipleRecords = spfRecords.length > 1;
  const record = spfRecords[0];
  const terms = parseRecord(record);

  const mechanismSummary = {};
  let allQualifier = null;
  for (const term of terms) {
    if (term.kind !== 'mechanism') continue;
    if (term.type === 'all') allQualifier = term.qualifier;
  }

  const counter = { count: 0, byType: {} };
  await countLookupsRecursive(record, { counter, visited: new Set(), depth: 0 });
  Object.assign(mechanismSummary, counter.byType);

  const issues = [];

  if (multipleRecords) {
    issues.push({
      type: 'multiple_records',
      severity: 'high',
      message: `This domain has ${spfRecords.length} separate SPF records. Having more than one SPF TXT record causes SPF validation to fail entirely, even if each individual record is valid on its own — combine them into a single record.`,
    });
  }

  if (allQualifier === '+') {
    issues.push({
      type: 'plus_all',
      severity: 'high',
      message: '"+all" qualifier detected — this allows ANY server to send as your domain and is a serious security risk. Recommended: change to "~all" or "-all".',
    });
  } else if (allQualifier === null) {
    issues.push({
      type: 'no_all',
      severity: 'low',
      message: 'No "all" mechanism found at the end of the record. Without one, receiving servers fall back to a neutral result for senders not explicitly listed, which weakens your policy.',
    });
  }

  if (counter.count > LOOKUP_HARD_LIMIT) {
    issues.push({
      type: 'lookup_limit_exceeded',
      severity: 'high',
      message: `This record triggers ${counter.count} DNS lookups (including nested lookups from "include" mechanisms) — SPF allows a maximum of 10. Exceeding this causes a "permerror" and SPF may fail entirely, even though the record looks fine at a glance.`,
    });
  } else if (counter.count >= LOOKUP_WARN_THRESHOLD) {
    issues.push({
      type: 'lookup_limit_warning',
      severity: 'medium',
      message: `This record uses ${counter.count} of the 10 allowed DNS lookups (including nested lookups from "include" mechanisms). You're close to the limit — adding one more sending service could push this record into failure.`,
    });
  }

  const status = issues.some((i) => i.severity === 'high' || i.severity === 'medium')
    ? 'warning'
    : 'valid';

  return {
    domain,
    status,
    record,
    records: multipleRecords ? spfRecords : [record],
    multipleRecords,
    lookupCount: counter.count,
    lookupLimit: LOOKUP_HARD_LIMIT,
    lookupLimitExceeded: counter.count > LOOKUP_HARD_LIMIT,
    qualifier: qualifierSymbol(allQualifier),
    qualifierLabel: allQualifier ? QUALIFIER_LABEL[allQualifier] : null,
    mechanismSummary,
    issues,
  };
}

// Re-exported for backward compatibility — callers of lib/tools/spf.js can
// keep importing normalizeDomain from here; the real implementation now
// lives in lib/tools/dns.js so lib/tools/dkim.js can share it.
export const normalizeDomain = normalizeDomainShared;
