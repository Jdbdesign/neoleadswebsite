// Domain/IP Blacklist Checker API — real DNSBL zone queries across 15
// confirmed-reliable blacklists (lib/tools/blacklist.js), NOT Spamhaus or
// SORBS (see that file's header comment for why). This is a heavier backend
// operation than the other five tools: it resolves the target to an IP (if a
// domain was given) and then queries 15 DNSBL zones in parallel, each with
// its own 5s timeout. Worst case is roughly resolve-time + 5s, not 15x a
// single lookup, since the zone queries run concurrently — but it's still
// meaningfully costlier per request than a single DNS/TLS check, so this
// route uses a LOWER hourly rate limit than the other tools.

import { NextResponse } from 'next/server';
import { checkBlacklist } from '@/lib/tools/blacklist';
import { normalizeHostOrIp } from '@/lib/tools/dns';
import { checkRateLimit, getClientIp } from '@/lib/tools/rateLimit';

export const dynamic = 'force-dynamic';

// Lower than the other tools' 20/hour — each request fans out to 15 parallel
// DNSBL queries plus a resolution step, so this is a meaningfully heavier
// per-request cost on both our side and the (many, free, community-run)
// DNSBL zones being queried. Still generous for a genuine one-off user
// checking their own domain a few times.
const HOURLY_LIMIT = 8;

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const target = normalizeHostOrIp(body.domain);

  if (!target) {
    return NextResponse.json(
      { error: 'Enter a valid domain or IPv4 address, e.g. example.com or 203.0.113.5' },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  const rl = checkRateLimit(`blacklist-checker:${ip}`, HOURLY_LIMIT);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "You've hit the hourly limit for this tool. Try again in a bit." },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((rl.resetAt - Date.now()) / 1000)) } }
    );
  }

  try {
    const result = await checkBlacklist(target);
    return NextResponse.json({ ok: true, result });
  } catch (err) {
    return NextResponse.json(
      { error: 'Could not complete the blacklist check for that domain or IP. Double-check it and try again.' },
      { status: 502 }
    );
  }
}
