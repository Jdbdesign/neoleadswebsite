// Verification link target (Section 3b/3c). Clicking the link in the email hits
// this route: it verifies the token server-side, marks the account `active`,
// and redirects the browser straight back into the flow at /checkout with the
// original cart params — NOT to a generic "you're verified" page.

import { NextResponse } from 'next/server';
import { consumeVerificationToken, upsertUser, getCart } from '@/lib/checkout/store';
import { cartQuery } from '@/lib/checkout/query';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const token = request.nextUrl.searchParams.get('token');
  const origin = request.nextUrl.origin;

  const result = consumeVerificationToken(token);
  if (!result.ok) {
    // Expired or already-used link (Section 3c).
    return NextResponse.redirect(`${origin}/verify?state=expired`);
  }

  const user = upsertUser(result.email, { status: 'active' });
  const cart = getCart(result.cartId);
  const q = cart
    ? cartQuery(cart)
    : `cart=${result.cartId || ''}`;

  const res = NextResponse.redirect(`${origin}/checkout?${q}`);
  res.cookies.set('neo_session', encodeURIComponent(user.email), {
    httpOnly: false,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
