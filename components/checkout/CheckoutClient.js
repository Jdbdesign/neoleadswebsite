'use client';

// Checkout page (Section 4) — the most complex screen. Left column: the
// confirmed plan card + five toggleable add-ons. Right column: the sticky Order
// Summary whose total updates instantly on every toggle, slider, quantity, or
// billing-cycle change (the flow's most important interaction). Cart state is
// write-through-persisted so leaving and returning restores everything.

import { useRouter } from 'next/navigation';
import Icon from '../Icon';
import OrderSummary from './OrderSummary';
import AddonCard from './AddonCard';
import CheckoutLoading from './CheckoutLoading';
import { useCart, cartQuery, saveCart } from '@/lib/checkout/cartClient';
import { ADDONS } from '@/components/pricing/pricingData';
import { computeCart, fmtInt, fmtMoney } from '@/lib/checkout/pricing';

export default function CheckoutClient() {
  const { cart, mutate, loading } = useCart();
  const router = useRouter();

  if (loading || !cart) return <CheckoutLoading />;

  const c = computeCart(cart, { withTax: false });
  const snap = c.planSnapshot;
  const yearly = c.yearly;

  // Sum the computed line amounts belonging to an add-on (Sendrit has two).
  const addonAmount = (key) =>
    c.lines.filter((l) => l.id === key || l.id.startsWith(`${key}-`)).reduce((s, l) => s + l.amountToday, 0);

  const setBilling = (billing) => mutate((prev) => ({ ...prev, billing }));
  const toggleAddon = (key, enabled) =>
    mutate((prev) => ({ ...prev, addons: { ...prev.addons, [key]: { ...prev.addons[key], enabled } } }));
  const changeAddon = (key, patch) =>
    mutate((prev) => ({ ...prev, addons: { ...prev.addons, [key]: { ...prev.addons[key], ...patch } } }));

  const editPlan = () => router.push(`/pricing?${cartQuery(cart)}`);
  // Flush the latest add-on/billing state to the server before the next screen
  // fetches it, so the running total can never arrive stale.
  const toPayment = async () => {
    try { await saveCart(cart.id, cart); } catch { /* URL + localStorage still carry it */ }
    router.push(`/payment?${cartQuery(cart)}`);
  };

  return (
    <>
      <h1 className="co-page-title">Confirm your plan &amp; add-ons</h1>
      <p className="co-page-sub">Toggle any add-ons you need — your total updates as you go.</p>

      <div className="co-grid">
        <div className="co-col-main">
          {/* Section 1: Your Plan */}
          <div className="co-plan-card">
            <div className="co-addon-ic"><Icon name="zap" aria-hidden="true" /></div>
            <div className="co-plan-card-main">
              <div className="co-plan-card-name">{snap.name} Plan — {c.cycleLabel}</div>
              <div className="co-plan-card-facts">
                {fmtInt(snap.sends)} sends · {fmtInt(snap.verified)} verified
                {cart.plan === 'smart' || cart.plan === 'prime' ? ' free' : ''}
              </div>
            </div>
            <div className="co-plan-card-price">
              <b>${fmtMoney(c.lines[0].amountToday)}</b>
              <span>{yearly ? '/year' : '/month'}</span>
              <button type="button" className="co-edit" style={{ marginTop: 4 }} onClick={editPlan}>
                Edit <Icon name="arrow-right" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Section 2: Add-ons */}
          <div className="co-section-label">Add-ons — optional</div>
          <div className="co-addons">
            {ADDONS.map((addon) => (
              <AddonCard
                key={addon.key}
                addon={addon}
                config={cart.addons[addon.key]}
                amount={addonAmount(addon.key)}
                onToggle={(v) => toggleAddon(addon.key, v)}
                onChange={(patch) => changeAddon(addon.key, patch)}
              />
            ))}
          </div>
        </div>

        <div className="co-col-side">
          <OrderSummary
            cart={cart}
            variant="checkout"
            onBillingChange={setBilling}
            onContinue={toPayment}
            ctaLabel="Continue to Payment"
          />
        </div>
      </div>
    </>
  );
}
