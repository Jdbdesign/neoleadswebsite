// Sign-up (Section 2a). Creates the account in a `pending_verification` state,
// mints a 24h verification token, and "sends" the verification email.
//
// DEMO-MODE NOTE: there is no mail provider wired, so instead of sending mail we
// return the verification link in the response. The pending screen surfaces it
// as a "demo: open verification link" affordance so the flow is demonstrable
// end-to-end. In production, drop the link into an email (e.g. Resend) and stop
// returning `verifyPath`.

import { NextResponse } from 'next/server';
import { upsertUser, createVerificationToken, updateCart, getCart } from '@/lib/checkout/store';

export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const { name, email, password, cartId, terms } = body;

  if (!name || !EMAIL_RE.test(email || '') || !password || password.length < 8) {
    return NextResponse.json({ error: 'Please provide a valid name, email, and 8+ char password.' }, { status: 400 });
  }
  if (!terms) {
    return NextResponse.json({ error: 'You must accept the Terms of Service.' }, { status: 400 });
  }

  upsertUser(email, { name, status: 'pending' });
  if (cartId && getCart(cartId)) updateCart(cartId, { userEmail: email });

  const token = createVerificationToken(email, cartId || '');
  const verifyPath = `/api/auth/verify?token=${token}${cartId ? `&cart=${cartId}` : ''}`;

  return NextResponse.json({ ok: true, email, verifyPath });
}
