// Login (Section 2b). Existing users skip verification and go straight to
// checkout. On success we mark a session (cookie) and link the cart.
//
// DEMO-MODE NOTE: there is no real credential store. Any well-formed email + a
// 8+ char password authenticates, and the user is treated as already-verified,
// so the "existing user" path is demonstrable. Swap for real auth (Auth0,
// NextAuth, etc.) without changing the client.

import { NextResponse } from 'next/server';
import { upsertUser, updateCart, getCart } from '@/lib/checkout/store';

export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const { email, password, cartId } = body;

  // Never reveal which field was wrong (Section 2b, security).
  if (!EMAIL_RE.test(email || '') || !password || password.length < 8) {
    return NextResponse.json(
      { error: "That email and password combination doesn't match. Try again or reset your password." },
      { status: 401 }
    );
  }

  const user = upsertUser(email, { status: 'active' });
  if (cartId && getCart(cartId)) updateCart(cartId, { userEmail: email });

  const res = NextResponse.json({ ok: true, email: user.email });
  res.cookies.set('neo_session', encodeURIComponent(user.email), {
    httpOnly: false,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
