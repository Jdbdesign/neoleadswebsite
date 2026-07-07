// SPF Checker API — real DNS-over-HTTPS lookup + RFC 7208 validation
// (lib/tools/spf.js). No mocked results: this queries Cloudflare's DoH
// resolver server-side (avoiding client CORS issues) and is rate-limited
// per IP to stop bulk domain scanning without adding friction for a normal
// one-off check.
//
// This route is the template for the other 3 priority tools (DMARC Checker,
// Email Verifier, Blacklist Checker) — same request/response shape and rate
// limit pattern, different lookup logic in lib/tools/*.js.

import { NextResponse } from 'next/server';
import { checkSpf, normalizeDomain } from '@/lib/tools/spf';
import { checkRateLimit, getClientIp } from '@/lib/tools/rateLimit';

export const dynamic = 'force-dynamic';

const HOURLY_LIMIT = 20; // generous for a genuine one-off user, tight enough to deter scanning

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
  const rl = checkRateLimit(`spf-checker:${ip}`, HOURLY_LIMIT);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "You've hit the hourly limit for this tool. Try again in a bit." },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((rl.resetAt - Date.now()) / 1000)) } }
    );
  }

  try {
    const result = await checkSpf(domain);
    return NextResponse.json({ ok: true, result });
  } catch (err) {
    return NextResponse.json(
      { error: 'Could not complete the DNS lookup for that domain. Double-check the spelling and try again.' },
      { status: 502 }
    );
  }
}
