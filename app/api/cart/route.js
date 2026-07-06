// Server-side cart record (spec Build Notes). GET by id, POST to create from
// the plan-selection params, PATCH to persist add-on/billing changes so the
// running total survives navigation and email verification.

import { NextResponse } from 'next/server';
import { createCart, getCart, updateCart } from '@/lib/checkout/store';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const id = request.nextUrl.searchParams.get('id');
  const cart = getCart(id);
  if (!cart) return NextResponse.json({ cart: null }, { status: 404 });
  return NextResponse.json({ cart });
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const cart = createCart({
    plan: body.plan,
    stopper: body.stopper,
    billing: body.billing,
  });
  return NextResponse.json({ cart }, { status: 201 });
}

export async function PATCH(request) {
  const { id, patch } = await request.json().catch(() => ({}));
  if (!id) return NextResponse.json({ error: 'missing id' }, { status: 400 });
  // Only persist known cart fields — never let the client overwrite ids/timestamps.
  const allowed = {};
  for (const k of ['plan', 'stopper', 'billing', 'planSnapshot', 'addons', 'payment', 'userEmail']) {
    if (patch && k in patch) allowed[k] = patch[k];
  }
  const cart = updateCart(id, allowed);
  if (!cart) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json({ cart });
}
