// Social auth (Section 2a) — Continue with Google / Microsoft. Because the
// provider verifies the email, social sign-ins skip Section 3 and go straight
// to checkout.
//
// DEMO-MODE NOTE: no real OAuth handshake here — this simulates a completed
// Google/Microsoft round-trip and returns an already-verified session. Swap the
// body for a real provider redirect (Auth0 / NextAuth) without touching callers.

import { NextResponse } from 'next/server';
import { upsertUser, updateCart, getCart } from '@/lib/checkout/store';
import { cartQuery } from '@/lib/checkout/query';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const sp = request.nextUrl.searchParams;
  const provider = sp.get('provider') === 'microsoft' ? 'microsoft' : 'google';
  const cartId = sp.get('cart') || '';
  const origin = request.nextUrl.origin;

  const email = `demo.${provider}.user@example.com`;
  const user = upsertUser(email, { name: `${provider} user`, status: 'active' });
  const cart = getCart(cartId);
  if (cart) updateCart(cartId, { userEmail: email });

  const q = cart ? cartQuery(cart) : `cart=${cartId}`;
  const res = NextResponse.redirect(`${origin}/checkout?${q}`);
  res.cookies.set('neo_session', encodeURIComponent(user.email), {
    httpOnly: false,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
