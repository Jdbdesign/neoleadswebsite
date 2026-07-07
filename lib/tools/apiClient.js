// Shared client-side fetch-error handling for the free tools' *CheckerTool.js
// wrappers. Every tool's API route rate-limits with a 429 + a precise
// `Retry-After` header (seconds until the window resets) — but until now,
// each wrapper's `throw new Error(data.error || ...)` only ever surfaced the
// route's generic body text ("Try again in a bit"), never the specific
// countdown in that header. That's a real gap: for Blacklist Checker
// specifically (8/hour vs. the other tools' 20/hour) a user is genuinely
// more likely to hit the limit while testing a few domains in a row, and
// "try again in a bit" doesn't tell them whether that's 2 minutes or 55.
//
// This helper reads Retry-After when present and appends a human-readable
// countdown to the error message, e.g. "You've hit the hourly limit for this
// tool. Try again in about 42 minutes." Falls back to the route's own
// message verbatim if Retry-After is missing for any reason.
export async function parseToolApiResponse(res) {
  const data = await res.json().catch(() => ({}));
  if (res.ok) return data;

  let message = data.error || 'Something went wrong. Please try again.';

  if (res.status === 429) {
    const retryAfterSec = Number(res.headers.get('Retry-After'));
    if (Number.isFinite(retryAfterSec) && retryAfterSec > 0) {
      // Replace the route's vague "Try again in a bit." with a specific
      // countdown, rather than appending and ending up with two
      // "try again" phrases back to back.
      const withoutVagueSuffix = message.replace(/\s*try again in a bit\.?\s*$/i, '').trim();
      message = `${withoutVagueSuffix} ${formatRetryCountdown(retryAfterSec)}`;
    }
  }

  throw new Error(message);
}

function formatRetryCountdown(seconds) {
  if (seconds < 60) return 'Try again in under a minute.';
  const minutes = Math.ceil(seconds / 60);
  if (minutes === 1) return 'Try again in about 1 minute.';
  if (minutes < 60) return `Try again in about ${minutes} minutes.`;
  const hours = Math.floor(minutes / 60);
  const remMinutes = minutes % 60;
  if (remMinutes === 0) return `Try again in about ${hours} hour${hours === 1 ? '' : 's'}.`;
  return `Try again in about ${hours}h ${remMinutes}m.`;
}
