'use client';

// Payment Method Selection + inline details entry (Sections 5 & 6). Three real
// options — Card (Visa/Mastercard/Amex via Stripe), PayPal, Flutterwave — each
// expanding its form inline with no page navigation, keeping the Order Summary
// visible. CTA is "Review Order →" (not "Pay Now") since a confirmation review
// precedes the actual charge.

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '../Icon';
import OrderSummary from './OrderSummary';
import StripeCardForm from './StripeCardForm';
import CheckoutLoading from './CheckoutLoading';
import { useCart, cartQuery, saveCart } from '@/lib/checkout/cartClient';

export default function PaymentClient() {
  const { cart, mutate, loading } = useCart();
  const router = useRouter();
  const [method, setMethod] = useState(cart?.payment?.method || null);
  const [card, setCard] = useState({ brand: 'Visa', last4: '4242', name: '', valid: false });
  const [saveCard, setSaveCard] = useState(true);
  const [authorized, setAuthorized] = useState({ paypal: false, flutterwave: false });

  if (loading || !cart) return <CheckoutLoading />;

  const ready =
    (method === 'card' && card.valid) ||
    (method === 'paypal' && authorized.paypal) ||
    (method === 'flutterwave' && authorized.flutterwave);

  const toReview = async () => {
    // Persist the exact method so Review and Success show it with no ambiguity.
    const payment =
      method === 'card'
        ? { method: 'card', brand: card.brand, last4: card.last4, name: card.name, saveCard }
        : method === 'paypal'
        ? { method: 'paypal', brand: 'PayPal', last4: null }
        : { method: 'flutterwave', brand: 'Flutterwave', last4: null };
    mutate((prev) => ({ ...prev, payment }));
    // Flush synchronously so the Review screen (and the charge) see the method.
    try { await saveCart(cart.id, { ...cart, payment }); } catch { /* non-fatal */ }
    router.push(`/review?${cartQuery(cart)}`);
  };

  return (
    <>
      <h1 className="co-page-title">How would you like to pay?</h1>
      <p className="co-page-sub">Choose a method — you&apos;ll review everything before anything is charged.</p>

      <div className="co-grid">
        <div className="co-col-main">
          <div className="co-pay-methods">
            {/* Card via Stripe */}
            <Method
              id="card"
              icon="credit-card"
              name="Credit or Debit Card"
              sub="Powered by Stripe"
              selected={method === 'card'}
              onSelect={() => setMethod('card')}
              logos={<><span className="co-card-badge visa">VISA</span><span className="co-card-badge mc">MC</span><span className="co-card-badge amex">AMEX</span></>}
            >
              <StripeCardForm onChange={setCard} />
              <label className="co-check-row" style={{ marginTop: 14 }}>
                <input type="checkbox" checked={saveCard} onChange={(e) => setSaveCard(e.target.checked)} />
                <span>Save this card for future payments</span>
              </label>
            </Method>

            {/* PayPal */}
            <Method
              id="paypal"
              icon="wallet"
              name="PayPal"
              sub="Pay with your PayPal balance or linked account"
              selected={method === 'paypal'}
              onSelect={() => setMethod('paypal')}
            >
              <RedirectAuth
                label="PayPal"
                authorized={authorized.paypal}
                note="You'll be redirected to PayPal to authorize this subscription, then returned here to review."
                onAuthorize={() => setAuthorized((a) => ({ ...a, paypal: true }))}
              />
            </Method>

            {/* Flutterwave */}
            <Method
              id="flutterwave"
              icon="globe"
              name="Flutterwave"
              sub="Cards · Bank Transfer · Mobile Money"
              selected={method === 'flutterwave'}
              onSelect={() => setMethod('flutterwave')}
            >
              <RedirectAuth
                label="Flutterwave"
                authorized={authorized.flutterwave}
                note="Flutterwave's secure checkout handles cards, bank transfer, and mobile money, then returns an authorization here."
                onAuthorize={() => setAuthorized((a) => ({ ...a, flutterwave: true }))}
              />
            </Method>
          </div>

          <div className="co-pay-actions">
            <button type="button" className="co-review-cta" disabled={!ready} onClick={toReview}>
              Review Order <Icon name="arrow-right" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="co-col-side">
          <OrderSummary cart={cart} variant="payment" />
        </div>
      </div>
    </>
  );
}

function Method({ id, icon, name, sub, selected, onSelect, logos, children }) {
  return (
    <div className={`co-pay-method${selected ? ' is-on' : ''}`}>
      <div className="co-pay-method-head" onClick={onSelect} role="button" tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(); } }}
      >
        <span className="co-pay-radio" aria-hidden="true" />
        <span className="co-pay-ic"><Icon name={icon} aria-hidden="true" /></span>
        <span className="co-pay-method-text">
          <span className="co-pay-method-name">{name}</span>
          <span className="co-pay-method-sub">{sub}</span>
        </span>
        {logos && <span className="co-pay-logos">{logos}</span>}
      </div>
      {selected && <div className="co-pay-body">{children}</div>}
    </div>
  );
}

// Simulated OAuth-style authorize for PayPal / Flutterwave (Sections 6b/6c).
// DEMO-MODE: replace onAuthorize with the provider's real redirect/widget.
function RedirectAuth({ label, note, authorized, onAuthorize }) {
  return (
    <div className="co-redirect-note">
      <div className="co-brandmark">{label}</div>
      <p>{note}</p>
      {authorized ? (
        <p style={{ color: 'var(--green-accent)', fontWeight: 600, marginTop: 12 }}>
          <Icon name="check-circle" aria-hidden="true" /> Authorized with {label}
        </p>
      ) : (
        <button type="button" className="co-review-cta" style={{ maxWidth: 280, margin: '14px auto 0' }} onClick={onAuthorize}>
          Authorize with {label}
        </button>
      )}
    </div>
  );
}
