// Shared, framework-agnostic query-string builder for carrying the core cart
// selection between screens (spec Section 1 examples: ?plan=smart&stopper=1…).
// Kept free of 'use client' so both server routes and client components can use it.

export function cartQuery(cart, extra = {}) {
  const p = new URLSearchParams();
  if (cart?.id) p.set('cart', cart.id);
  if (cart?.plan) p.set('plan', cart.plan);
  if (cart?.stopper) p.set('stopper', String(cart.stopper));
  if (cart?.billing) p.set('billing', cart.billing);
  for (const [k, v] of Object.entries(extra)) if (v != null) p.set(k, String(v));
  return p.toString();
}
