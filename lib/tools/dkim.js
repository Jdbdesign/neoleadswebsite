// Real DKIM record lookup + validation — no mocked results.
//
// Unlike SPF, a DKIM record doesn't live at the domain root — it lives at a
// specific subdomain called a "selector": `{selector}._domainkey.{domain}`.
// There's no single standard place to find it, so this module supports two
// modes:
//   1. Selector provided  -> query that exact selector directly.
//   2. No selector        -> try a list of common selectors used by major
//                            providers, IN PARALLEL for speed, and return the
//                            first valid match (early exit on first hit).
//
// Parses any found record for `v=DKIM1`, extracts the key type (`k=`,
// defaults to `rsa` per RFC 6376 if omitted) and estimates key strength from
// the base64 public key length in `p=` — flags anything under 2048-bit as
// "needs attention" rather than a hard failure, since 1024-bit keys still
// technically work but are weak and increasingly deprecated.

import { queryTxtRecords, normalizeDomain } from './dns.js';

export { normalizeDomain };

// Common selectors tried when the user doesn't supply one. Each is either a
// documented provider default or shows up consistently across independent
// deliverability references (suped.com's common-selectors list, provider
// docs) — not a guess. Provider-tied ones are also registered in
// PROVIDER_SELECTOR_RULES below so they get tried FIRST when the domain's own
// SPF record hints at that provider (see getPrioritizedSelectors).
//   google              — Google Workspace default (documented)
//   selector1/selector2 — Microsoft 365 default pair (documented)
//   s1/s2               — SendGrid domain authentication default pair (documented)
//   smtpapi             — legacy SendGrid-era selector (cross-referenced)
//   pm                  — Postmark's fixed selector, pm._domainkey (documented)
//   zoho                — Zoho Mail's suggested example selector (documented)
//   mandrill            — Mandrill/Mailchimp Transactional (cross-referenced)
//   default/k1/mail/dkim — generic, provider-agnostic conventions seen widely
//                          but not tied to one specific service
export const COMMON_SELECTORS = [
  'google', 'selector1', 'selector2', 's1', 's2', 'smtpapi', 'pm', 'zoho', 'mandrill',
  'default', 'k1', 'mail', 'dkim',
];

// Maps a provider's SPF include target to the selector(s) it's known to use.
// Checked against the domain's own top-level SPF `include:` mechanisms so we
// can try the RIGHT selectors first instead of guessing blind — e.g. a
// domain whose SPF includes sendgrid.net almost certainly signs with s1/s2,
// not with `mail` or `dkim`. Deliberately excludes Mailgun: its "Automatic
// Sender Security" delegates DKIM via CNAME to non-guessable per-domain
// selector names, so there's no reliable default worth hardcoding.
const PROVIDER_SELECTOR_RULES = [
  { match: /(^|\.)_spf\.google\.com$/i, selectors: ['google'] },
  { match: /(^|\.)spf\.protection\.outlook\.com$/i, selectors: ['selector1', 'selector2'] },
  { match: /(^|\.)sendgrid\.net$/i, selectors: ['s1', 's2', 'smtpapi'] },
  { match: /(^|\.)mtasv\.net$/i, selectors: ['pm'] }, // Postmark
  { match: /(^|\.)zoho(mail)?\.com$/i, selectors: ['zoho'] },
  { match: /(^|\.)mandrillapp\.com$/i, selectors: ['mandrill'] },
];

const MIN_SAFE_KEY_BITS = 2048;

// ---- DKIM record parsing ---------------------------------------------------

// A DKIM TXT record is a series of `tag=value;` pairs, e.g.
// `v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCB...`
function parseDkimRecord(record) {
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

// Estimate RSA key length (in bits) from the base64-encoded public key in the
// `p=` tag. This is an approximation based on DER-encoded SubjectPublicKeyInfo
// size, not a full ASN.1 parse — accurate enough to distinguish 1024 vs 2048
// vs 4096-bit keys, which is the only distinction that matters here.
function estimateKeyBits(base64Key) {
  if (!base64Key) return null;
  const cleaned = base64Key.replace(/\s+/g, '');
  if (!cleaned) return null;
  // Decoded byte length from base64 length (accounting for padding).
  const padding = (cleaned.match(/=+$/) || [''])[0].length;
  const byteLength = Math.floor((cleaned.length * 3) / 4) - padding;
  // Common RSA SubjectPublicKeyInfo DER sizes: ~162 bytes for 1024-bit,
  // ~294 bytes for 2048-bit, ~550 bytes for 4096-bit. Round to the nearest
  // standard key size rather than reporting a raw byte count.
  if (byteLength <= 0) return null;
  if (byteLength < 220) return 1024;
  if (byteLength < 450) return 2048;
  if (byteLength < 800) return 4096;
  return 8192;
}

// ---- selector fallback chain ------------------------------------------------

async function lookupSelector(domain, selector) {
  const host = `${selector}._domainkey.${domain}`;
  const txts = await queryTxtRecords(host);
  const record = txts.find((t) => /(^|;)\s*v=DKIM1(\s|;|$)/i.test(t.trim()));
  return record ? { selector, host, record } : null;
}

// Reads the domain's own root SPF record and matches its `include:` targets
// against PROVIDER_SELECTOR_RULES, so a domain that already tells us "I send
// through SendGrid" (via SPF) gets SendGrid's s1/s2 tried first instead of
// generic guesses. Failures (no SPF, DNS error, no provider match) just
// return an empty array — the caller falls through to the full common list.
async function getProviderPrioritizedSelectors(domain) {
  let spf;
  try {
    const txts = await queryTxtRecords(domain);
    spf = txts.find((t) => /^v=spf1(\s|$)/i.test(t.trim()));
  } catch {
    return [];
  }
  if (!spf) return [];

  const includeTargets = [...spf.matchAll(/include:([^\s]+)/gi)].map((m) => m[1]);
  const prioritized = [];
  for (const target of includeTargets) {
    for (const rule of PROVIDER_SELECTOR_RULES) {
      if (rule.match.test(target)) {
        for (const s of rule.selectors) {
          if (!prioritized.includes(s)) prioritized.push(s);
        }
      }
    }
  }
  return prioritized;
}

/**
 * @param {string} domain
 * @param {string|null} selector  If provided, only this selector is tried.
 *                                 If null/empty, COMMON_SELECTORS are tried
 *                                 in parallel and the first match wins.
 */
export async function checkDkim(domain, selector) {
  const cleanSelector = (selector || '').trim().toLowerCase();

  if (cleanSelector) {
    let found;
    try {
      found = await lookupSelector(domain, cleanSelector);
    } catch {
      found = null;
    }
    if (!found) {
      return {
        domain,
        status: 'not_found',
        selectorProvided: cleanSelector,
        selectorsTried: [cleanSelector],
        record: null,
        issues: [],
      };
    }
    return buildResult(domain, found, [cleanSelector]);
  }

  // No selector given. Two-phase fallback:
  //   Phase 1 — if the domain's own SPF record names a provider we recognize
  //             (e.g. an `include:sendgrid.net`), try that provider's known
  //             selectors FIRST, in parallel. Same eventual worst-case lookup
  //             count as before (still bounded by COMMON_SELECTORS), but a
  //             domain that already tells us its provider via SPF is far
  //             more likely to hit on this very first, smaller batch.
  //   Phase 2 — whatever's left of COMMON_SELECTORS, in parallel, only run
  //             if phase 1 found nothing (or there was nothing to prioritize).
  // Settle every promise (not just the first) in whichever phase we run, so
  // we can still report the full list tried if nothing succeeds.
  const prioritized = await getProviderPrioritizedSelectors(domain).catch(() => []);
  const remaining = COMMON_SELECTORS.filter((s) => !prioritized.includes(s));

  let match = null;
  if (prioritized.length) {
    const phase1 = await Promise.allSettled(prioritized.map((s) => lookupSelector(domain, s)));
    match = phase1.find((a) => a.status === 'fulfilled' && a.value)?.value || null;
  }

  if (!match && remaining.length) {
    const phase2 = await Promise.allSettled(remaining.map((s) => lookupSelector(domain, s)));
    match = phase2.find((a) => a.status === 'fulfilled' && a.value)?.value || null;
  }

  // Report the list in the order actually attempted (prioritized first) so
  // the "not found" messaging accurately reflects what ran, even though the
  // underlying set is the same COMMON_SELECTORS pool either way.
  const selectorsTriedInOrder = [...prioritized, ...remaining];

  if (!match) {
    return {
      domain,
      status: 'not_found',
      selectorProvided: null,
      selectorsTried: selectorsTriedInOrder,
      record: null,
      issues: [],
    };
  }

  return buildResult(domain, match, selectorsTriedInOrder);
}

function buildResult(domain, found, selectorsTried) {
  const { selector, record } = found;
  const tags = parseDkimRecord(record);
  const keyType = (tags.k || 'rsa').toLowerCase();
  const keyBits = estimateKeyBits(tags.p);

  const issues = [];
  if (!tags.p) {
    issues.push({
      type: 'missing_public_key',
      severity: 'high',
      message: 'This record has no "p=" public key value, which means the key has been revoked or the record is incomplete. Mail signed with this selector cannot be verified.',
    });
  } else if (keyBits && keyBits < MIN_SAFE_KEY_BITS) {
    issues.push({
      type: 'weak_key',
      severity: 'medium',
      message: `Key length appears to be ${keyBits}-bit — shorter keys are more vulnerable and increasingly rejected by major providers. Consider regenerating with a 2048-bit key.`,
    });
  }

  const status = issues.some((i) => i.severity === 'high' || i.severity === 'medium')
    ? 'warning'
    : 'valid';

  return {
    domain,
    status,
    selector,
    selectorProvided: selectorsTried.length === 1 ? selectorsTried[0] : null,
    selectorsTried,
    record,
    keyType,
    keyBits,
    issues,
  };
}
