// CNAME Checker API — real DNS-over-HTTPS lookup (lib/tools/cname.js). Same
// shape and rate-limit pattern as SPF Checker, DKIM Record Lookup, and DMARC
// Checker — no client-side lookups, backend route only. The simplest lookup
// of the four: a direct CNAME query against whatever subdomain is entered,
// no selector or policy parsing involved.

import { NextResponse } from 'next/server';
import { checkCname } from '@/lib/tools/cname';
import { normalizeSubdomain } from '@/lib/tools/dns';
import { checkRateLimit, getClientIp } from '@/lib/tools/rateLimit';

export const dynamic = 'force-dynamic';

const HOURLY_LIMIT = 20; // same cap as the other three tools

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  // normalizeSubdomain (not normalizeDomain) — this tool checks the exact
  // subdomain entered, so a leading "www." must be preserved rather than
  // stripped the way SPF/DKIM/DMARC strip it for apex-domain lookups.
  const subdomain = normalizeSubdomain(body.domain);

  if (!subdomain) {
    return NextResponse.json(
      { error: 'Enter a valid subdomain, e.g. click.example.com' },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  const rl = checkRateLimit(`cname-checker:${ip}`, HOURLY_LIMIT);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "You've hit the hourly limit for this tool. Try again in a bit." },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((rl.resetAt - Date.now()) / 1000)) } }
    );
  }

  try {
    const result = await checkCname(subdomain);
    return NextResponse.json({ ok: true, result });
  } catch (err) {
    return NextResponse.json(
      { error: 'Could not complete the DNS lookup for that subdomain. Double-check the spelling and try again.' },
      { status: 502 }
    );
  }
}
