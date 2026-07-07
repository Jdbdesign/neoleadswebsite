// DKIM Record Lookup API — real DNS-over-HTTPS lookup + RFC 6376 parsing
// (lib/tools/dkim.js). Same shape and rate-limit pattern as the SPF Checker
// route, with one difference: this tool can trigger up to 7 parallel DNS
// lookups per request when no selector is supplied (the common-selector
// fallback chain), so the per-IP rate limit matters even more here.

import { NextResponse } from 'next/server';
import { checkDkim } from '@/lib/tools/dkim';
import { normalizeDomain } from '@/lib/tools/dns';
import { checkRateLimit, getClientIp } from '@/lib/tools/rateLimit';

export const dynamic = 'force-dynamic';

const HOURLY_LIMIT = 20; // same cap as SPF Checker

// A selector is a DNS label — keep this permissive but safe (no dots needed,
// since it's just the leftmost label before `._domainkey.`).
const SELECTOR_RE = /^[a-z0-9](?:[a-z0-9-_]{0,61}[a-z0-9])?$/i;

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const domain = normalizeDomain(body.domain);
  const rawSelector = typeof body.selector === 'string' ? body.selector.trim() : '';

  if (!domain) {
    return NextResponse.json(
      { error: 'Enter a valid domain name, e.g. example.com' },
      { status: 400 }
    );
  }
  if (rawSelector && !SELECTOR_RE.test(rawSelector)) {
    return NextResponse.json(
      { error: 'That selector doesn\'t look valid. Selectors are usually short labels like "google" or "selector1".' },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  const rl = checkRateLimit(`dkim-lookup:${ip}`, HOURLY_LIMIT);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "You've hit the hourly limit for this tool. Try again in a bit." },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((rl.resetAt - Date.now()) / 1000)) } }
    );
  }

  try {
    const result = await checkDkim(domain, rawSelector || null);
    return NextResponse.json({ ok: true, result });
  } catch (err) {
    return NextResponse.json(
      { error: 'Could not complete the DNS lookup for that domain. Double-check the spelling and try again.' },
      { status: 502 }
    );
  }
}
