// DMARC Checker API — real DNS-over-HTTPS lookup at _dmarc.{domain} + parsing
// (lib/tools/dmarc.js). Same shape and rate-limit pattern as SPF Checker and
// DKIM Record Lookup — no client-side lookups, backend route only.

import { NextResponse } from 'next/server';
import { checkDmarc } from '@/lib/tools/dmarc';
import { normalizeDomain } from '@/lib/tools/dns';
import { checkRateLimit, getClientIp } from '@/lib/tools/rateLimit';

export const dynamic = 'force-dynamic';

const HOURLY_LIMIT = 20; // same cap as SPF Checker and DKIM Record Lookup

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const domain = normalizeDomain(body.domain);

  if (!domain) {
    return NextResponse.json(
      { error: 'Enter a valid domain name, e.g. example.com' },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  const rl = checkRateLimit(`dmarc-checker:${ip}`, HOURLY_LIMIT);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "You've hit the hourly limit for this tool. Try again in a bit." },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((rl.resetAt - Date.now()) / 1000)) } }
    );
  }

  try {
    const result = await checkDmarc(domain);
    return NextResponse.json({ ok: true, result });
  } catch (err) {
    return NextResponse.json(
      { error: 'Could not complete the DNS lookup for that domain. Double-check the spelling and try again.' },
      { status: 502 }
    );
  }
}
