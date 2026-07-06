'use client';

// Order Confirmation / Final Review (Section 7) — the "no surprises" screen.
// Full itemized breakdown, the exact payment method with last 4, the next
// billing date, and a REQUIRED recurring-billing acknowledgment before "Confirm
// & Pay" unlocks. Confirm triggers the Processing state (Section 8), then routes
// to Success or Failure. Processing is unskippable — the controls are gone and
// we warn before unload.

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '../Icon';
import CheckoutLoading from './CheckoutLoading';
import { useCart, cartQuery } from '@/lib/checkout/cartClient';
import { computeCart, fmtMoney, fmtDate, nextBillingDate } from '@/lib/checkout/pricing';

export default function ReviewClient() {
  const { cart, loading } = useCart();
  const router = useRouter();
  const [ack, setAck] = useState(false);
  const [decline, setDecline] = useState(false); // demo-only: force a decline
  const [phase, setPhase] = useState('review'); // 'review' | 'processing'

  // Guard the Processing window against navigation/close (Section 8).
  useEffect(() => {
    if (phase !== 'processing') return undefined;
    const warn = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [phase]);

  if (loading || !cart) return <CheckoutLoading />;

  // No payment method captured yet — send them back to pick one.
  if (!cart.payment) {
    return (
      <div className="co-outcome">
        <p className="co-outcome-lead">Choose a payment method to review your order.</p>
        <div className="co-outcome-actions">
          <button className="co-btn-primary" onClick={() => router.push(`/payment?${cartQuery(cart)}`)}>
            Go to Payment <Icon name="arrow-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  const c = computeCart(cart, { withTax: true });
  const pay = cart.payment;
  const payLabel = pay.method === 'card' ? `${pay.brand} ending in ${pay.last4}` : pay.brand;
  const nextBill = nextBillingDate(cart.billing);

  const confirm = async () => {
    setPhase('processing');
    try {
      const res = await fetch('/api/payment/charge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cartId: cart.id, demo: decline ? 'decline' : 'success' }),
      });
      const data = await res.json();
      if (data.ok) {
        router.replace(`/success?${cartQuery(cart)}`);
      } else {
        router.replace(`/failure?${cartQuery(cart)}&reason=${encodeURIComponent(data.reason || 'declined')}`);
      }
    } catch {
      router.replace(`/failure?${cartQuery(cart)}&reason=network`);
    }
  };

  if (phase === 'processing') {
    return (
      <div className="co-processing" role="status" aria-live="polite">
        <span className="co-spinner" aria-hidden="true" />
        <h1>Processing your payment…</h1>
        <p>Please don&apos;t close this window.</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 640, margin: '0 auto' }}>
      <h1 className="co-page-title">Review your order</h1>
      <p className="co-page-sub">One last look — nothing is charged until you confirm.</p>

      <div className="co-review-card">
        <div className="co-review-block">
          <h3>Plan</h3>
          <div className="co-review-line">
            <div className="co-review-line-text">
              <span className="co-review-line-label">{c.lines[0].label} — {c.cycleLabel} billing</span>
              <span className="co-review-line-sub">{c.lines[0].sublabel}</span>
            </div>
            <span className="co-review-line-amt">
              ${fmtMoney(c.lines[0].amountToday)}
              <small>{c.lines[0].cadenceLabel}</small>
            </span>
          </div>
        </div>

        {c.lines.length > 1 && (
          <div className="co-review-block">
            <h3>Add-ons</h3>
            {c.lines.slice(1).map((l) => (
              <div className="co-review-line" key={l.id}>
                <div className="co-review-line-text">
                  <span className="co-review-line-label">{l.label}</span>
                  <span className="co-review-line-sub">{l.sublabel}</span>
                </div>
                <span className="co-review-line-amt">
                  ${fmtMoney(l.amountToday)}
                  <small>{l.cadenceLabel}</small>
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="co-review-block co-review-totals">
          <div className="co-total-row"><span>Subtotal</span><span>${fmtMoney(c.subtotal)}</span></div>
          <div className="co-total-row co-muted"><span>Estimated tax</span><span>${fmtMoney(c.tax)}</span></div>
          <div className="co-review-grand"><span>Total due today</span><span>${fmtMoney(c.total)}</span></div>
          {c.yearly && (
            <p className="co-billed-note co-billed-note--full">
              Billed annually — ${fmtMoney(c.total)} is charged today for a full year, not per month.
            </p>
          )}
        </div>

        <div className="co-review-block">
          <h3>Payment</h3>
          <div className="co-billed-to">
            <Icon name={pay.method === 'card' ? 'credit-card' : pay.method === 'paypal' ? 'wallet' : 'globe'} aria-hidden="true" />
            Billed to: <b>{payLabel}</b>
          </div>
          <p className="co-next-bill">
            Next billing date: <b>{fmtDate(nextBill)}</b> ({c.cycleLabel.toLowerCase()} recurring)
          </p>
        </div>

        <label className="co-ack">
          <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} />
          <span>
            I understand this is a recurring {c.cycleLabel.toLowerCase()} subscription of ${fmtMoney(c.total)} and can be
            cancelled anytime from my dashboard.
          </span>
        </label>

        <label className="co-check-row" style={{ marginTop: 12, opacity: 0.7 }}>
          <input type="checkbox" checked={decline} onChange={(e) => setDecline(e.target.checked)} />
          <span style={{ fontSize: 12 }}>Demo: simulate a declined card to see the failure path.</span>
        </label>

        <div className="co-review-actions">
          <button className="co-back" onClick={() => router.push(`/payment?${cartQuery(cart)}`)}>
            <Icon name="arrow-left" aria-hidden="true" /> Back
          </button>
          <button className="co-confirm" disabled={!ack} onClick={confirm}>
            Confirm &amp; Pay ${fmtMoney(c.total)} <Icon name="arrow-right" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
