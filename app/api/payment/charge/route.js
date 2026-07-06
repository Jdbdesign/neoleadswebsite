// Charge endpoint (Section 8). Called from the Processing state after "Confirm
// & Pay". Verifies the total server-side (never trust a client-sent amount),
// creates the subscription/order record, and returns success or a safe decline.
//
// DEMO-MODE NOTE: no real processor is called. The charge is simulated with a
// ~1.4s delay to make the Processing state visible. Outcome can be forced for
// testing via `demo: 'success' | 'decline'` in the body (the failure screen
// links back here with demo=decline). Replace this body with a real Stripe /
// PayPal / Flutterwave capture — the client contract stays identical.

import { NextResponse } from 'next/server';
import { getCart, updateCart } from '@/lib/checkout/store';
import { computeCart, nextBillingDate } from '@/lib/checkout/pricing';

export const dynamic = 'force-dynamic';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

let orderSeq = 4821; // demo order numbering (Section 9: #NL-2026-004821)

export async function POST(request) {
  const { cartId, demo } = await request.json().catch(() => ({}));
  const cart = getCart(cartId);
  if (!cart) return NextResponse.json({ ok: false, reason: 'Your session expired.' }, { status: 404 });

  const { total } = computeCart(cart, { withTax: true });
  await wait(1400); // simulate processor round-trip so Processing is visible

  // Forced decline for demoing the failure path — nothing is charged (Section 10).
  if (demo === 'decline') {
    return NextResponse.json({ ok: false, reason: 'Your card was declined.' });
  }

  const number = `NL-2026-${String(orderSeq++).padStart(6, '0')}`;
  const chargedAt = new Date().toISOString();
  const order = {
    number,
    total,
    chargedAt,
    nextBillingDate: nextBillingDate(cart.billing, new Date()).toISOString(),
    payment: cart.payment || { method: 'card', brand: 'Visa', last4: '4242' },
  };
  updateCart(cartId, { order });

  return NextResponse.json({ ok: true, order });
}
