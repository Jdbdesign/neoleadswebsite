'use client';

// The reusable Order Summary sidebar (spec Build Notes: "build this once").
// It appears in slightly different states across auth, checkout, payment, and
// review — driven by the `variant` prop — but always renders from computeCart()
// so the numbers are identical everywhere.
//
// variants:
//   'auth'     — compact "Your Plan" card (Section 2), no line items
//   'checkout' — full itemized summary + billing toggle + Continue CTA (Section 4)
//   'payment'  — full itemized summary, tax shown, no billing toggle (Section 5/6)
//   'review'   — full itemized summary, tax shown, read-only (Section 7)

import { useEffect, useRef, useState } from 'react';
import Icon from '../Icon';
import { computeCart, fmtInt, fmtMoney } from '@/lib/checkout/pricing';

export default function OrderSummary({
  cart,
  variant = 'checkout',
  onEditPlan,
  onBillingChange,
  onContinue,
  ctaLabel = 'Continue to Payment',
  ctaDisabled = false,
}) {
  const withTax = variant === 'payment' || variant === 'review';
  const c = computeCart(cart, { withTax });
  const yearly = c.yearly;

  // Brief highlight animation on the total whenever it changes — this is the
  // "price accumulates" feedback called out as the most important interaction.
  const [bump, setBump] = useState(false);
  const prevTotal = useRef(c.total);
  useEffect(() => {
    if (prevTotal.current !== c.total) {
      prevTotal.current = c.total;
      setBump(true);
      const t = setTimeout(() => setBump(false), 480);
      return () => clearTimeout(t);
    }
  }, [c.total]);

  // ---- Compact auth variant -------------------------------------------------
  if (variant === 'auth') {
    const snap = c.planSnapshot;
    const freePlan = cart.plan === 'smart' || cart.plan === 'prime';
    return (
      <aside className="co-summary co-summary--auth" aria-label="Your plan">
        <span className="co-summary-eyebrow">Your Plan</span>
        <div className="co-auth-plan">
          <div className="co-auth-plan-name">
            {snap.name} — {c.cycleLabel}
          </div>
          <ul className="co-auth-plan-facts">
            <li>{fmtInt(snap.sends)} sends/{yearly ? 'yr' : 'mo'}</li>
            <li>
              {fmtInt(snap.verified)} verified emails {freePlan ? 'FREE' : ''}
            </li>
          </ul>
          <div className="co-auth-plan-price">
            <b>${fmtMoney(c.total)}</b>
            <span className="co-per">/{yearly ? 'year' : 'month'}</span>
          </div>
          {yearly && <div className="co-billed-note">billed annually</div>}
        </div>
        {onEditPlan && (
          <button type="button" className="co-edit" onClick={onEditPlan}>
            Edit plan <Icon name="arrow-right" aria-hidden="true" />
          </button>
        )}
        <div className="co-secure-note">
          <Icon name="lock" aria-hidden="true" /> Your plan is waiting
        </div>
      </aside>
    );
  }

  // ---- Full itemized variant (checkout / payment / review) ------------------
  return (
    <aside className="co-summary" aria-label="Order summary">
      <div className="co-summary-head">
        <span className="co-summary-title">Order Summary</span>
        {variant === 'checkout' && onBillingChange && (
          <div className="co-billing-toggle" role="group" aria-label="Billing period">
            <button
              type="button"
              className={!yearly ? 'is-on' : ''}
              onClick={() => onBillingChange('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              className={yearly ? 'is-on' : ''}
              onClick={() => onBillingChange('yearly')}
            >
              Yearly <span className="co-save">-17%</span>
            </button>
          </div>
        )}
      </div>

      <ul className="co-lines">
        {c.lines.map((l) => (
          <li className="co-line" key={l.id}>
            <div className="co-line-text">
              <span className="co-line-label">{l.label}</span>
              {l.sublabel && <span className="co-line-sub">{l.sublabel}</span>}
            </div>
            <span className="co-line-amt">
              ${fmtMoney(l.amountToday)}
              <span className="co-line-cadence">{l.cadenceLabel}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="co-divider" />

      <div className="co-totals">
        <div className="co-total-row">
          <span>Subtotal</span>
          <span>${fmtMoney(c.subtotal)}</span>
        </div>
        <div className="co-total-row co-muted">
          <span>Tax{withTax ? '' : ' (calculated at payment)'}</span>
          <span>{withTax ? `$${fmtMoney(c.tax)}` : '—'}</span>
        </div>
      </div>

      <div className="co-divider" />

      <div className={`co-total-row co-grand${bump ? ' is-bumped' : ''}`}>
        <span>Total due today</span>
        <span className="co-total-amt">${fmtMoney(c.total)}</span>
      </div>

      {yearly && (
        <p className="co-billed-note co-billed-note--full">
          Billed annually — this is the full amount charged today, not a monthly rate.
        </p>
      )}

      {onContinue && (
        <button
          type="button"
          className="co-summary-cta"
          onClick={onContinue}
          disabled={ctaDisabled}
        >
          {ctaLabel} <Icon name="arrow-right" aria-hidden="true" />
        </button>
      )}

      <div className="co-secure-note">
        <Icon name="lock" aria-hidden="true" /> Secure checkout
      </div>
    </aside>
  );
}
