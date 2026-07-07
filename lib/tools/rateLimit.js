// Simple in-memory per-IP rate limiter for the free tools API routes.
//
// Same demo-mode tradeoff as lib/checkout/store.js: an in-memory Map is
// per-process, so it resets on a serverless cold start and isn't shared
// across instances. That's an acceptable ceiling for a free utility tool —
// its job is to stop casual bulk scanning, not to be bulletproof. Swap for a
// shared store (Redis / Upstash) if these tools see real production traffic
// across multiple server instances.

const g = globalThis;
if (!g.__neoToolHits) g.__neoToolHits = new Map(); // key -> number[] (hit timestamps, ms)
const hits = g.__neoToolHits;

const WINDOW_MS = 60 * 60 * 1000; // 1 hour

/**
 * @param {string} key   Unique bucket key, e.g. `${tool}:${ip}`.
 * @param {number} limit Max requests allowed per hour for this key.
 * @returns {{ ok: boolean, remaining: number, resetAt: number }}
 */
export function checkRateLimit(key, limit = 20) {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;
  const existing = (hits.get(key) || []).filter((t) => t > windowStart);

  if (existing.length >= limit) {
    return { ok: false, remaining: 0, resetAt: existing[0] + WINDOW_MS };
  }

  existing.push(now);
  hits.set(key, existing);
  return { ok: true, remaining: limit - existing.length, resetAt: now + WINDOW_MS };
}

// Best-effort client IP extraction behind common proxies/CDNs (Vercel, etc.)
export function getClientIp(request) {
  const fwd = request.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  const real = request.headers.get('x-real-ip');
  if (real) return real.trim();
  return 'unknown';
}
