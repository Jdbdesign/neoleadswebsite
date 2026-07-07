// SSL Checker API — a real TLS handshake check (lib/tools/ssl.js), NOT a DNS
// lookup like the other four tools. Connects to the domain on port 443,
// inspects the certificate, and classifies the result. Same rate-limit
// pattern as the other tools, though this check is inherently slower than a
// DNS query (a live TCP+TLS handshake vs. a single DoH request) — the
// library layer enforces its own 6s connect timeout so a slow/unresponsive
// server can't hang this route indefinitely.

import { NextResponse } from 'next/server';
import { checkSsl } from '@/lib/tools/ssl';
import { normalizeSubdomain } from '@/lib/tools/dns';
import { checkRateLimit, getClientIp } from '@/lib/tools/rateLimit';

export const dynamic = 'force-dynamic';

const HOURLY_LIMIT = 20; // same cap as the other four tools

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  // normalizeSubdomain (not normalizeDomain) — same reasoning as CNAME
  // Checker: this tool checks the exact link destination someone is sending
  // campaign traffic to, which may genuinely be "www.example.com" and not
  // "example.com". Stripping "www." could silently check a different host
  // than the one actually in the campaign link.
  const domain = normalizeSubdomain(body.domain);

  if (!domain) {
    return NextResponse.json(
      { error: 'Enter a valid domain or URL, e.g. example.com' },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  const rl = checkRateLimit(`ssl-checker:${ip}`, HOURLY_LIMIT);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "You've hit the hourly limit for this tool. Try again in a bit." },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((rl.resetAt - Date.now()) / 1000)) } }
    );
  }

  try {
    const result = await checkSsl(domain);
    return NextResponse.json({ ok: true, result });
  } catch (err) {
    return NextResponse.json(
      { error: 'Could not complete the SSL check for that domain. Double-check the spelling and try again.' },
      { status: 502 }
    );
  }
}
