'use client';

// Client-side cart access. Persistence is three-layered so the flow survives a
// full page navigation, a closed tab, or the user bouncing to their email
// inbox and back (Build Notes):
//   1. URL query params  — carry the core plan selection between screens
//   2. localStorage       — remembers the active cart id for 24–48h (Section 11)
//   3. server cart record — the source of truth, fetched by id via /api/cart
//
// The React layer talks to this module; this module talks to the server.

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { cartQuery } from './query';

export { cartQuery };

const LS_KEY = 'neoleads.cart.id';

export function readStoredCartId() {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(LS_KEY);
  } catch {
    return null;
  }
}

export function storeCartId(id) {
  try {
    if (id) window.localStorage.setItem(LS_KEY, id);
  } catch {
    /* private mode / disabled storage — URL + server still cover us */
  }
}

export function clearStoredCartId() {
  try {
    window.localStorage.removeItem(LS_KEY);
  } catch {
    /* ignore */
  }
}

async function api(path, options) {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`${path} -> ${res.status}`);
  return res.json();
}

export async function fetchCart(id) {
  return api(`/api/cart?id=${encodeURIComponent(id)}`);
}

export async function ensureCart({ id, plan, stopper, billing }) {
  // Resume an existing cart if we have an id and the server still has it…
  if (id) {
    try {
      const { cart } = await fetchCart(id);
      if (cart) return cart;
    } catch {
      /* fall through to create a fresh one */
    }
  }
  // …otherwise mint a new server cart from the URL selection.
  const { cart } = await api('/api/cart', {
    method: 'POST',
    body: JSON.stringify({ plan, stopper, billing }),
  });
  return cart;
}

export async function saveCart(id, patch) {
  const { cart } = await api('/api/cart', {
    method: 'PATCH',
    body: JSON.stringify({ id, patch }),
  });
  return cart;
}

// Hook: resolve the active cart from (URL id | stored id | fresh), keep the
// stored id in sync, and expose a debounced updater that writes through to the
// server. `mutate` updates local state instantly (for the live running total)
// and persists in the background.
export function useCart() {
  const params = useSearchParams();
  const router = useRouter();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const saveTimer = useRef(null);

  useEffect(() => {
    let alive = true;
    // Resolve which cart id (if any) to resume:
    //   • URL `cart` id  → in-flow navigation, always authoritative.
    //   • no cart id but a fresh `plan` selection from the pricing page → start
    //     a NEW cart from that selection; do NOT fall back to a stale cart in
    //     localStorage, or every plan would show the last-cached plan (the bug
    //     where only "Base" ever showed).
    //   • neither → bare return visit, resume the stored cart if we have one.
    const urlCartId = params.get('cart');
    const hasFreshSelection = params.get('plan') != null;
    const id = urlCartId || (hasFreshSelection ? null : readStoredCartId());
    ensureCart({
      id,
      plan: params.get('plan') || 'smart',
      stopper: params.get('stopper') || 1,
      billing: params.get('billing') || 'monthly',
    })
      .then((c) => {
        if (!alive) return;
        storeCartId(c.id);
        setCart(c);
        setLoading(false);
        // Make sure the URL carries the cart id so a refresh/return resumes it.
        if (!params.get('cart')) {
          const q = cartQuery(c);
          router.replace(`?${q}`, { scroll: false });
        }
      })
      .catch(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const mutate = useCallback(
    (patch) => {
      setCart((prev) => {
        const next = typeof patch === 'function' ? patch(prev) : { ...prev, ...patch };
        // Debounced write-through so dragging a slider doesn't spam the server.
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(() => {
          if (next?.id) saveCart(next.id, next).catch(() => {});
        }, 350);
        return next;
      });
    },
    []
  );

  return { cart, setCart, mutate, loading };
}
