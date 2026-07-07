// Real CNAME record lookup — no mocked results, and no provider-matching
// guesswork by design (per content spec: keep this tool narrow and reliable
// rather than claiming to know whether a target is "correct" for a given
// outreach platform).
//
// CNAME is not an authentication record like SPF/DKIM/DMARC — it's a general
// DNS alias. This tool answers exactly one question: does a CNAME exist for
// the given subdomain, and if so, where does it point? Two result states
// only (found / not found) — there is no "valid vs invalid" middle state the
// way the other three tools have, since a CNAME either resolves somewhere or
// it doesn't.

import { queryCnameRecord } from './dns.js';

export async function checkCname(subdomain) {
  const target = await queryCnameRecord(subdomain);

  if (!target) {
    return { subdomain, status: 'not_found', target: null };
  }

  return { subdomain, status: 'found', target };
}
