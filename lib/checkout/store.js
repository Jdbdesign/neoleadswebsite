// Server-side cart + user store.
//
// This is the "server-side session/cart record" the spec requires (Build Notes)
// so the flow survives the user leaving the tab — or a whole device — during
// email verification. It is an in-memory Map with a 24–48h TTL (Section 11).
//
// DEMO-MODE NOTE: an in-memory Map is per-process, so it resets on a serverless
// cold start and is not shared across instances. That is fine for demoing the
// full flow. For production, swap the four functions below for a durable store
// (Postgres / Redis / a Vercel Marketplace database) — the call sites don't care.

import { randomUUID } from 'crypto';
import { CART_TTL_MS, cartFromParams } from './pricing';

// Persist across hot-reloads in dev by hanging state off globalThis.
const g = globalThis;
if (!g.__neoCarts) g.__neoCarts = new Map();
if (!g.__neoUsers) g.__neoUsers = new Map();
if (!g.__neoTokens) g.__neoTokens = new Map();
const carts = g.__neoCarts;
const users = g.__neoUsers;
const tokens = g.__neoTokens; // verification token -> { email, cartId, expiresAt }

const now = () => Date.now();

function sweep() {
  const t = now();
  for (const [id, rec] of carts) if (t - rec.updatedAt > CART_TTL_MS) carts.delete(id);
  for (const [tok, rec] of tokens) if (t > rec.expiresAt) tokens.delete(tok);
}

// ---- Carts ---------------------------------------------------------------
export function createCart(params) {
  sweep();
  const id = randomUUID();
  const rec = {
    id,
    createdAt: now(),
    updatedAt: now(),
    ...cartFromParams(params),
    userEmail: null,
    payment: null, // { method, brand, last4 } captured at payment step
    order: null, // { number, total, chargedAt } set on success
  };
  carts.set(id, rec);
  return rec;
}

export function getCart(id) {
  sweep();
  return id ? carts.get(id) || null : null;
}

export function updateCart(id, patch) {
  const rec = carts.get(id);
  if (!rec) return null;
  Object.assign(rec, patch, { updatedAt: now() });
  return rec;
}

// ---- Users (mock auth) ---------------------------------------------------
export function upsertUser(email, patch = {}) {
  const key = email.toLowerCase();
  const existing = users.get(key) || { email, status: 'pending', createdAt: now() };
  const rec = { ...existing, ...patch, email };
  users.set(key, rec);
  return rec;
}

export function getUser(email) {
  return email ? users.get(email.toLowerCase()) || null : null;
}

// ---- Verification tokens -------------------------------------------------
export function createVerificationToken(email, cartId) {
  const token = randomUUID().replace(/-/g, '');
  tokens.set(token, { email, cartId, expiresAt: now() + 24 * 60 * 60 * 1000 }); // 24h (Section 3b)
  return token;
}

export function consumeVerificationToken(token) {
  sweep();
  const rec = tokens.get(token);
  if (!rec) return { ok: false, reason: 'invalid' };
  tokens.delete(token); // single-use (Section 3c)
  return { ok: true, ...rec };
}
