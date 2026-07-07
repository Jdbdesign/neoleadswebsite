// Real DNSBL (DNS-based Blackhole List) blacklist check — no mocked results.
//
// ============================================================================
// IMPORTANT CONTEXT — READ BEFORE MODIFYING THIS FILE
// ============================================================================
// This module intentionally does NOT check Spamhaus (ZEN/SBL/XBL/CSS/PBL/DBL)
// or SORBS, despite both being historically significant blacklists. Reasons,
// confirmed by direct testing and reading Spamhaus's own published terms:
//
//   SPAMHAUS: Their Free Data Query Service Terms of Use (fetched directly
//   from spamhaus.com) explicitly restrict free use to "non-commercial small
//   organizations and individuals" (§1.1) and require companies/commercial
//   services to use their PAID commercial DQS (§2). NeoLeads is a commercial
//   product; registering the free tier for this tool would violate those
//   terms regardless of query volume. Separately, and consistent with that
//   policy, Spamhaus's public zones now return a sentinel value
//   (127.255.255.254) for queries via shared/public DNS resolvers (Cloudflare,
//   Google, AWS, etc.) instead of real data — confirmed by observing this
//   exact response for both a known-listed test IP AND a deliberately clean
//   IP. It is not usable via this approach even if we ignored the ToS issue.
//   -> A commercial DQS quote is a tracked fast-follow (see team notes) —
//      do NOT add Spamhaus back into COMMON_SELECTORS-style zone list below
//      without a real commercial account and explicit product sign-off.
//
//   SORBS: Confirmed via direct testing (both Cloudflare's and Google's
//   public DoH resolvers) that dnsbl.sorbs.org and its sub-zones return the
//   SAME IP address for every query — a known-listed test entry, a
//   deliberately clean IP, and random unlisted IPs all returned identically.
//   This means the zone is either rate-limiting/blocking shared resolvers
//   with a non-standard response, or is otherwise non-functional for this
//   purpose. Not included because it cannot currently be trusted to
//   distinguish listed from clean.
//
// Because of the above, this tool checks 15 confirmed-reliable zones, NOT
// "80+" as an earlier draft of the page copy assumed. Every zone below was
// individually verified to (a) return a real answer for a known-listed test
// IP, AND (b) correctly return NXDOMAIN/empty for a deliberately clean IP —
// so each one is a genuine signal, not a wildcard/broken response. The page
// UI and copy must always disclose the Spamhaus gap explicitly (see
// SPAMHAUS_DISCLAIMER below and BlacklistResult.js) — a "clean" result from
// this tool is NOT the same claim as "not on Spamhaus."
// ============================================================================

import { queryARecords, isIpv4 } from './dns.js';

export const CHECKED_ZONE_COUNT = 15;

export const SPAMHAUS_DISCLAIMER =
  "This check doesn't include Spamhaus — the most significant blacklist — due to their commercial licensing terms. We recommend checking check.spamhaus.org directly.";

// ---- Zone list + severity classification -----------------------------------
//
// Severity ("high" vs "low") is a manual editorial judgment, not something
// any data source provides — reasoning documented per zone below, same
// pattern as PROVIDER_SELECTOR_RULES in dkim.js. If this classification is
// ever challenged, this is the place the reasoning should already be
// written down.
//
// HIGH severity: lists that (a) are actively consulted by mail infrastructure
// with real, current enforcement, or (b) are commonly cited in deliverability
// literature as causing actual blocking/filtering decisions at scale.
// LOW severity: lists that are narrower in scope (dynamic-IP-only, regional,
// or specialty use-case lists), have lower/inconsistent enforcement, or whose
// listings are common enough in normal infrastructure (e.g. cloud/dynamic IP
// ranges) that a hit alone isn't a strong signal of actual abuse.
export const BLACKLIST_ZONES = [
  {
    id: 'barracuda',
    name: 'Barracuda Reputation Block List',
    zone: 'b.barracudacentral.org',
    type: 'ip',
    severity: 'high',
    // Widely licensed by real mail security appliances/gateways; frequently
    // named alongside Spamhaus in deliverability troubleshooting guides as a
    // list that actually causes blocking, not just scoring.
    reasoning: 'Actively used by many commercial mail security gateways; a hit is commonly cited as a real blocking cause, not just a minor score input.',
    removalUrl: 'https://www.barracudacentral.org/rbl/removal-request',
  },
  {
    id: 'spamcop',
    name: 'SpamCop Blocking List',
    zone: 'bl.spamcop.net',
    type: 'ip',
    severity: 'high',
    reasoning: 'Long-established, still referenced in deliverability guides as a list with real B2B/enterprise mail filter adoption.',
    removalUrl: 'https://www.spamcop.net/bl.shtml',
  },
  {
    id: 'uceprotect1',
    name: 'UCEPROTECT Level 1',
    zone: 'dnsbl-1.uceprotect.net',
    type: 'ip',
    severity: 'low',
    // UCEPROTECT L1 lists individual IPs on comparatively thin evidence and
    // is known in the deliverability community for aggressive listing with a
    // paid, non-trivial delisting process — many receiving servers don't
    // weight it heavily specifically because of that reputation.
    reasoning: 'Known for aggressive/low-threshold listing criteria; many receiving servers weight it lightly or not at all because of this reputation.',
    removalUrl: 'https://www.uceprotect.net/en/rblcheck.php',
  },
  {
    id: 'uceprotect2',
    name: 'UCEPROTECT Level 2',
    zone: 'dnsbl-2.uceprotect.net',
    type: 'ip',
    severity: 'low',
    reasoning: 'Lists an entire ISP/provider IP range based on L1 hits within it — even less specific to the individual sender than L1, so treated as lower-severity here.',
    removalUrl: 'https://www.uceprotect.net/en/rblcheck.php',
  },
  {
    id: 'uceprotect3',
    name: 'UCEPROTECT Level 3',
    zone: 'dnsbl-3.uceprotect.net',
    type: 'ip',
    severity: 'low',
    reasoning: 'Lists at the ASN (whole network operator) level — the least specific of the three UCEPROTECT tiers, same low-severity reasoning as L2.',
    removalUrl: 'https://www.uceprotect.net/en/rblcheck.php',
  },
  {
    id: 'psbl',
    name: 'Passive Spam Block List (PSBL)',
    zone: 'psbl.surriel.com',
    type: 'ip',
    severity: 'low',
    reasoning: 'Automated, spam-trap-driven list with an easy self-service delisting process — real signal, but lower real-world enforcement weight than the high-severity lists above.',
    removalUrl: 'https://psbl.org/remove',
  },
  {
    id: 'blocklist_de',
    name: 'Blocklist.de',
    zone: 'bl.blocklist.de',
    type: 'ip',
    severity: 'low',
    reasoning: 'Community-reported abuse list, useful signal but narrower adoption among major mailbox providers compared to Barracuda/SpamCop.',
    removalUrl: 'https://www.blocklist.de/en/delist.html',
  },
  {
    id: 'dronebl',
    name: 'DroneBL',
    zone: 'dnsbl.dronebl.org',
    type: 'ip',
    severity: 'low',
    reasoning: 'Focused on compromised/abusable host detection (botnets, open proxies) rather than spam sending specifically — relevant but narrower in scope for an email-deliverability context.',
    removalUrl: 'https://dronebl.org/lookup',
  },
  {
    id: 'sem_backscatter',
    name: 'Spam Eating Monkey — Backscatter',
    zone: 'backscatter.spameatingmonkey.net',
    type: 'ip',
    severity: 'low',
    reasoning: 'Narrow-purpose list (backscatter/bounce abuse specifically) with limited adoption outside of niche filtering setups.',
    removalUrl: 'https://spameatingmonkey.com/removal',
  },
  {
    id: 'sem_bl',
    name: 'Spam Eating Monkey — IP Blacklist',
    zone: 'bl.spameatingmonkey.net',
    type: 'ip',
    severity: 'low',
    reasoning: 'Smaller community-maintained list; useful supplementary signal but not widely cited as a primary blocking cause.',
    removalUrl: 'https://spameatingmonkey.com/removal',
  },
  {
    id: 'nordspam',
    name: 'NordSpam Blocklist',
    zone: 'bl.nordspam.com',
    type: 'ip',
    severity: 'low',
    reasoning: 'Smaller/regional list with limited documented adoption by major receiving infrastructure.',
    removalUrl: 'https://www.nordspam.com/removal',
  },
  {
    id: 'mailspike_bl',
    name: 'Mailspike — Bad Reputation (Z)',
    zone: 'bl.mailspike.net',
    type: 'ip',
    severity: 'high',
    // Mailspike's BL/Z zone specifically flags currently-active bad senders
    // and is used by real anti-spam gateway products, not just informational.
    reasoning: "Mailspike's own real-time abuse detection feed, licensed into commercial anti-spam gateways — treated as high-severity for that reason, distinct from its separate general 'reputation score' zone below.",
    removalUrl: 'https://www.mailspike.org/removal',
  },
  {
    id: 'mailspike_rep',
    name: 'Mailspike — Reputation Score',
    zone: 'rep.mailspike.net',
    type: 'ip',
    severity: 'low',
    // This is a granular reputation SCORE zone (returns multiple codes across
    // a spectrum), not a strict binary blacklist — a hit here is a weaker
    // signal than the dedicated bad-actor BL/Z zone above.
    reasoning: "Returns a graduated reputation score rather than a strict spam/not-spam verdict — a hit is a softer signal than Mailspike's dedicated bad-actor list (bl.mailspike.net) above.",
    removalUrl: 'https://www.mailspike.org/removal',
  },
  {
    id: 'gbudb',
    name: 'GBUdb Truncate',
    zone: 'truncate.gbudb.net',
    type: 'ip',
    severity: 'low',
    reasoning: 'Automated, traffic-pattern-based list (part of a "grey/black/uncertain" scoring system) rather than a curated abuse database — treated as a softer signal.',
    removalUrl: 'http://www.gbudb.com/truncate/index.jsp',
  },
  {
    id: '0spam',
    name: '0SPAM Project',
    zone: 'rbl.0spam.org',
    type: 'ip',
    severity: 'low',
    reasoning: 'Smaller community-maintained list with limited documented adoption by major mailbox providers.',
    removalUrl: 'https://0spam.org',
  },
];

// ---- Hostkarma special handling --------------------------------------------
//
// Hostkarma (hostkarma.junkemailfilter.com) is deliberately NOT in
// BLACKLIST_ZONES above, even though it's confirmed reachable, because it's
// structurally different: it's a REPUTATION list that returns different
// response codes for blacklisted / whitelisted / neutral, not a plain
// "listed or not" DNSBL. Its 127.0.0.1 response means WHITELISTED, and
// 127.0.0.2 / 127.0.0.3 / 127.0.0.4 / 127.0.0.5 mean various shades of
// blacklisted. Folding it into the generic "any answer = listed" logic used
// for the 15 zones above would incorrectly flag whitelisted domains as
// blacklisted. Excluded from the default check set for now rather than
// building bespoke response-code handling for a single supplementary list —
// candidate for a future enhancement, not part of this build.

// ---- Lookup logic -----------------------------------------------------------

const ZONE_TIMEOUT_MS = 5000; // per-zone timeout; queries run in parallel

// DNSBL convention: reverse the IPv4 octets and prepend to the zone.
function buildDnsblQuery(ip, zone) {
  const reversed = ip.split('.').reverse().join('.');
  return `${reversed}.${zone}`;
}

async function checkZone(ip, zoneDef) {
  const query = buildDnsblQuery(ip, zoneDef.zone);
  try {
    const answers = await queryARecords(query, ZONE_TIMEOUT_MS);
    return { zoneDef, listed: answers.length > 0, answers, error: null };
  } catch (err) {
    // A timeout or DNS error on one zone shouldn't fail the whole check —
    // report it as "could not be checked" rather than silently treating it
    // as clean OR as listed.
    return { zoneDef, listed: false, answers: [], error: err?.message || 'lookup failed' };
  }
}

/**
 * @param {string} target  An IPv4 address OR a domain/hostname. Domains are
 *                          resolved to their A record(s) first — DNSBLs
 *                          fundamentally check IPs, so a domain check means
 *                          "check the IP(s) this domain currently resolves
 *                          to," and that resolution step is surfaced in the
 *                          result so it's never a hidden assumption.
 */
export async function checkBlacklist(target) {
  let ip = target;
  let resolvedFrom = null;

  if (!isIpv4(target)) {
    const ips = await queryARecords(target).catch(() => []);
    if (ips.length === 0) {
      return {
        target,
        status: 'error',
        errorReason: 'NO_A_RECORD',
        errorMessage: "This domain doesn't resolve to an IP address, so there's nothing to check against IP-based blacklists.",
      };
    }
    ip = ips[0]; // check the first resolved IP; note any others we didn't check
    resolvedFrom = { domain: target, ip, otherIps: ips.slice(1) };
  }

  const results = await Promise.all(BLACKLIST_ZONES.map((z) => checkZone(ip, z)));

  const listedResults = results.filter((r) => r.listed);
  const failedZones = results.filter((r) => r.error).map((r) => r.zoneDef.name);
  const checkedCount = results.length - failedZones.length;

  const highSeverityHits = listedResults.filter((r) => r.zoneDef.severity === 'high');
  const lowSeverityHits = listedResults.filter((r) => r.zoneDef.severity === 'low');

  let status;
  if (highSeverityHits.length > 0) status = 'listed_major';
  else if (lowSeverityHits.length > 0) status = 'listed_minor';
  else status = 'clean';

  return {
    target,
    ip,
    resolvedFrom,
    status,
    checkedCount,
    totalZones: BLACKLIST_ZONES.length,
    failedZones,
    listings: listedResults.map((r) => ({
      name: r.zoneDef.name,
      severity: r.zoneDef.severity,
      reasoning: r.zoneDef.reasoning,
      removalUrl: r.zoneDef.removalUrl,
    })),
    highSeverityCount: highSeverityHits.length,
    lowSeverityCount: lowSeverityHits.length,
  };
}
