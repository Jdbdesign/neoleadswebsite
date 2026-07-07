// Real DMARC record lookup + validation — no mocked results.
//
// Unlike DKIM, a DMARC record lives at a single, predictable location:
// `_dmarc.{domain}` — no selector guessing needed. Uses the same
// DNS-over-HTTPS resolver (lib/tools/dns.js) as SPF and DKIM.
//
// Parses any found record for `v=DMARC1` and extracts:
//   - policy level (`p=`)              -> drives which of the 3 result states shows
//   - subdomain policy (`sp=`)         -> surfaced separately if it differs from `p=`
//   - `pct=`                            -> defaults to 100 when absent (RFC 7489 §6.3)
//   - `rua=`                            -> aggregate reporting address(es), if configured
//
// IMPORTANT TONE NOTE (per content spec): `p=none` is a valid, often
// intentional "monitoring" configuration, NOT an error. This module reports
// it as its own distinct status (`monitoring_only`) rather than folding it
// into a generic "warning" bucket, so the UI layer can keep the copy
// informational instead of alarmed. It still gets amber styling for visual
// consistency with the other tools' middle state, but the status name and
// the data returned make the "this isn't a mistake" framing easy to render
// correctly.

import { queryTxtRecords } from './dns.js';

const ENFORCING_POLICIES = new Set(['reject', 'quarantine']);
const VALID_POLICIES = new Set(['reject', 'quarantine', 'none']);

function parseDmarcRecord(record) {
  const tags = {};
  for (const part of record.split(';')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const key = part.slice(0, eq).trim().toLowerCase();
    const value = part.slice(eq + 1).trim();
    if (key) tags[key] = value;
  }
  return tags;
}

// `rua=mailto:a@x.com,mailto:b@y.com!10m` — split on commas, strip the
// `mailto:` prefix and any trailing size-limit modifier for display.
function parseReportAddresses(rawRua) {
  if (!rawRua) return [];
  return rawRua
    .split(',')
    .map((addr) => addr.trim().replace(/^mailto:/i, '').replace(/!.*$/, ''))
    .filter(Boolean);
}

export async function checkDmarc(domain) {
  const host = `_dmarc.${domain}`;
  const txts = await queryTxtRecords(host);
  const dmarcRecords = txts.filter((t) => /^v=dmarc1(\s|;|$)/i.test(t.trim()));

  if (dmarcRecords.length === 0) {
    return { domain, status: 'not_found', record: null, records: [], issues: [] };
  }

  const multipleRecords = dmarcRecords.length > 1;
  const record = dmarcRecords[0];
  const tags = parseDmarcRecord(record);

  const policy = (tags.p || '').toLowerCase();
  const issues = [];

  if (multipleRecords) {
    issues.push({
      type: 'multiple_records',
      severity: 'high',
      message: `This domain has ${dmarcRecords.length} separate DMARC records at _dmarc.${domain}. Having more than one DMARC TXT record causes validation to fail entirely, even if each individual record is valid — combine them into a single record.`,
    });
  }

  if (!VALID_POLICIES.has(policy)) {
    // A record exists at the right location but has no usable p= tag —
    // functionally the same as not having DMARC, but worth distinguishing
    // internally in case the UI ever wants to say "found but broken."
    return {
      domain,
      status: 'not_found',
      record,
      records: dmarcRecords,
      multipleRecords,
      malformed: true,
      issues: [
        ...issues,
        {
          type: 'missing_policy',
          severity: 'high',
          message: 'This record has no valid "p=" policy tag (reject, quarantine, or none), so receiving servers can\'t determine what action to take. This is functionally equivalent to having no DMARC record at all.',
        },
      ],
    };
  }

  const subdomainPolicy = (tags.sp || '').toLowerCase() || null;
  const hasDistinctSubdomainPolicy = subdomainPolicy && VALID_POLICIES.has(subdomainPolicy) && subdomainPolicy !== policy;

  const pctRaw = tags.pct;
  const pct = pctRaw !== undefined && !Number.isNaN(Number(pctRaw)) ? Number(pctRaw) : 100;
  if (pct < 100) {
    issues.push({
      type: 'partial_rollout',
      severity: 'low',
      message: `This policy only applies to ${pct}% of failing mail ("pct=${pct}"). The remaining ${100 - pct}% of failing messages are treated as if the policy were "none." This is common during a gradual rollout, but worth knowing before assuming full enforcement.`,
    });
  }

  const ruaAddresses = parseReportAddresses(tags.rua);
  const ruaConfigured = ruaAddresses.length > 0;

  const status = ENFORCING_POLICIES.has(policy) ? 'strong_enforcement' : 'monitoring_only';

  return {
    domain,
    status,
    record,
    records: multipleRecords ? dmarcRecords : [record],
    multipleRecords,
    malformed: false,
    policy,
    subdomainPolicy,
    hasDistinctSubdomainPolicy,
    pct,
    ruaConfigured,
    ruaAddresses,
    issues,
  };
}
