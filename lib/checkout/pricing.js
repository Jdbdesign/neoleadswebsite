// Pricing engine — the single source of truth for turning a cart record into
// itemized line items and totals. Every screen (Order Summary, Checkout,
// Review, Success, invoice PDF) renders from computeCart() so the numbers can
// never drift between screens. All raw numbers come from the live pricing page
// data (pricingData.js) so there is only ever one place to change a price.

import {
  PLANS,
  ADDONS,
  ZEUS_TIERS,
  VERIFYRIT_TIERS,
  SENDRIT_CARDS,
  SNAARPMAIL_CARDS,
  WARMRIT_CARD,
  YEARLY_DISCOUNT,
} from '@/components/pricing/pricingData';

export const TAX_RATE = 0.04; // "Estimated tax" — 8.96 on a 224 subtotal (Section 7)
export const CART_TTL_MS = 48 * 60 * 60 * 1000; // 24–48h persistence (Section 11)

export const fmtInt = (n) => Number(n).toLocaleString('en-US');
export const fmtMoney = (n) =>
  Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// A recurring monthly amount, billed yearly, is charged as 12 months at the
// 17% annual discount. We show the TRUE annual figure everywhere (Section 11),
// never a monthly-equivalent that could be mistaken for the real charge.
export const annualize = (monthly) => Math.round(monthly * 12 * (1 - YEARLY_DISCOUNT));

const plan = (key) => PLANS.find((p) => p.key === key);
const clampIndex = (i, len) => Math.min(Math.max(0, i | 0), len - 1);

// Resolve the selected stopper for a plan. `stopper` is 1-based in the URL to
// match the spec's ?stopper=1 examples; Base/Pro have a single stopper.
export function resolveStopper(planKey, stopper1Based) {
  const p = plan(planKey) || plan('smart');
  const idx = clampIndex((Number(stopper1Based) || 1) - 1, p.stoppers.length);
  const s = p.stoppers[idx];
  return { planKey: p.key, planName: p.name, stopperIndex: idx + 1, ...s };
}

// Default add-on config shape — everything off, sensible defaults ready for
// when a card is toggled on. Mirrors the pricing-page add-on tabs.
export function defaultAddons() {
  const zeus = ADDONS.find((a) => a.key === 'zeus');
  const verifyrit = ADDONS.find((a) => a.key === 'verifyrit');
  return {
    zeus: { enabled: false, tierIndex: zeus.defaultIndex, billing: 'monthly' },
    sendrit: { enabled: false, providerIndex: 0, quantity: 1 },
    snaarpmail: { enabled: false, tier: 'Pro' },
    verifyrit: { enabled: false, tierIndex: verifyrit.defaultIndex, billing: 'oneTime' },
    warmrit: { enabled: false, quantity: 1 },
  };
}

// A fresh, valid cart from the plan-selection query params (Section 1).
export function cartFromParams({ plan: planKey = 'smart', stopper = 1, billing = 'monthly' } = {}) {
  const s = resolveStopper(planKey, stopper);
  return {
    plan: s.planKey,
    stopper: s.stopperIndex,
    billing: billing === 'yearly' ? 'yearly' : 'monthly',
    // Snapshot the resolved numbers so display never re-derives them (Section 1).
    planSnapshot: { name: s.planName, sends: s.sends, verified: s.verified, price: s.price },
    addons: defaultAddons(),
  };
}

// ---------------------------------------------------------------------------
// Line-item builder. Each line is uniform:
//   { id, label, sublabel, cadence: 'monthly'|'once', monthly, once }
// `cadence:'monthly'` lines are recurring and get annualized under yearly
// billing; `cadence:'once'` lines are charged a single time regardless of cycle
// (e.g. a one-time credit pack or the Sendrit domain fee).
// ---------------------------------------------------------------------------
function addonLines(addons) {
  const lines = [];
  if (!addons) return lines;

  // Zeus — lead-discovery credits (credit slider, one-time or monthly).
  const z = addons.zeus;
  if (z?.enabled) {
    const t = ZEUS_TIERS[clampIndex(z.tierIndex, ZEUS_TIERS.length)];
    if (!t.contactSales) {
      const monthly = z.billing === 'monthly';
      lines.push({
        id: 'zeus',
        label: 'Zeus — Lead Discovery',
        sublabel: `${t.label} leads${monthly ? '/month' : ' one-time'}`,
        cadence: monthly ? 'monthly' : 'once',
        monthly: monthly ? t.monthly : 0,
        once: monthly ? 0 : t.oneTime,
      });
    }
  }

  // Sendrit — mailboxes ($/mailbox/month, recurring) + one domain fee/year (once).
  const sd = addons.sendrit;
  if (sd?.enabled) {
    const c = SENDRIT_CARDS[clampIndex(sd.providerIndex, SENDRIT_CARDS.length)];
    const qty = Math.max(1, sd.quantity | 0);
    const mailboxRate = parseFloat(String(c.mailbox).replace(/[^0-9.]/g, '')) || 0;
    const domainRate = parseFloat(String(c.domain).replace(/[^0-9.]/g, '')) || 0;
    lines.push({
      id: 'sendrit',
      label: `Sendrit — ${c.provider}`,
      sublabel: `${qty} mailbox${qty > 1 ? 'es' : ''} · ${c.status === 'fresh' ? 'Fresh' : 'Pre-warmed'}`,
      cadence: 'monthly',
      monthly: +(mailboxRate * qty).toFixed(2),
      once: 0,
    });
    lines.push({
      id: 'sendrit-domain',
      label: 'Sendrit — Domain',
      sublabel: 'billed annually',
      cadence: 'once',
      monthly: 0,
      once: domainRate,
    });
  }

  // Snaarpmail — deliverability testing tier (monthly).
  const sn = addons.snaarpmail;
  if (sn?.enabled) {
    const c = SNAARPMAIL_CARDS.find((x) => x.name === sn.tier) || SNAARPMAIL_CARDS[0];
    lines.push({
      id: 'snaarpmail',
      label: `Snaarpmail — ${c.name}`,
      sublabel: 'Deliverability testing',
      cadence: 'monthly',
      monthly: c.price,
      once: 0,
    });
  }

  // Verifyrit — verification credits (credit slider, one-time or monthly).
  const v = addons.verifyrit;
  if (v?.enabled) {
    const t = VERIFYRIT_TIERS[clampIndex(v.tierIndex, VERIFYRIT_TIERS.length)];
    const monthly = v.billing === 'monthly';
    lines.push({
      id: 'verifyrit',
      label: 'Verifyrit — Verification',
      sublabel: `${t.label} credits${monthly ? '/month' : ' one-time'}`,
      cadence: monthly ? 'monthly' : 'once',
      monthly: monthly ? t.monthly : 0,
      once: monthly ? 0 : t.oneTime,
    });
  }

  // Warmrit — dedicated servers ($39/server/month, recurring).
  const w = addons.warmrit;
  if (w?.enabled) {
    const rate = parseFloat(String(WARMRIT_CARD.price).replace(/[^0-9.]/g, '')) || 39;
    const qty = Math.max(1, w.quantity | 0);
    lines.push({
      id: 'warmrit',
      label: 'Warmrit — Dedicated Server',
      sublabel: `${qty} server${qty > 1 ? 's' : ''}`,
      cadence: 'monthly',
      monthly: +(rate * qty).toFixed(2),
      once: 0,
    });
  }

  return lines;
}

// Turn a cart into everything a screen needs to render. `amountToday` on each
// line is what is actually charged today given the billing cycle.
export function computeCart(cart, { withTax = false } = {}) {
  const safe = cart || cartFromParams();
  const yearly = safe.billing === 'yearly';
  const snap = safe.planSnapshot || resolveStopper(safe.plan, safe.stopper);

  const planLine = {
    id: 'plan',
    label: `${snap.name} Plan`,
    sublabel: `${fmtInt(snap.sends)} sends · ${fmtInt(snap.verified)} verified ${
      safe.plan === 'smart' || safe.plan === 'prime' ? 'free' : ''
    }`.trim(),
    cadence: 'monthly',
    monthly: snap.price,
    once: 0,
  };

  const rawLines = [planLine, ...addonLines(safe.addons)];

  const lines = rawLines.map((l) => {
    const amountToday =
      l.cadence === 'monthly' ? (yearly ? annualize(l.monthly) : l.monthly) : l.once;
    return {
      ...l,
      amountToday,
      // Per-line cadence label for the UI.
      cadenceLabel: l.cadence === 'once' ? 'one-time' : yearly ? '/yr' : '/mo',
    };
  });

  const subtotal = +lines.reduce((sum, l) => sum + l.amountToday, 0).toFixed(2);
  const tax = withTax ? +(subtotal * TAX_RATE).toFixed(2) : 0;
  const total = +(subtotal + tax).toFixed(2);

  return {
    cart: safe,
    yearly,
    cycleLabel: yearly ? 'Yearly' : 'Monthly',
    planSnapshot: snap,
    lines,
    subtotal,
    tax,
    total,
    hasRecurring: lines.some((l) => l.cadence === 'monthly'),
  };
}

// Next billing date for the recurring subscription (Section 7 / 9).
export function nextBillingDate(billing, from = new Date()) {
  const d = new Date(from);
  if (billing === 'yearly') d.setFullYear(d.getFullYear() + 1);
  else d.setMonth(d.getMonth() + 1);
  return d;
}

export function fmtDate(d) {
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
