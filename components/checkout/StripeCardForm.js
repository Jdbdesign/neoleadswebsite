'use client';

// Card entry (Section 6a).
//
// ⚠️ STRIPE ELEMENTS SWAP POINT — READ THIS.
// The spec requires real card data be collected via Stripe Elements / Payment
// Element ("never build raw card inputs yourself" — a PCI requirement). This
// environment has no Stripe keys, so a live <PaymentElement> can't mount and the
// flow couldn't be demoed end-to-end. This component is therefore a clearly
// labeled DEMO entry that never transmits or stores a real PAN.
//
// To go live, replace the JSX marked below with Stripe's Payment Element:
//   1. npm i @stripe/stripe-js @stripe/react-stripe-js
//   2. Wrap this subtree in <Elements stripe={loadStripe(PUBLISHABLE_KEY)} …>
//   3. Render <PaymentElement /> and confirm via stripe.confirmPayment()
//      against a PaymentIntent from a server route.
// The parent (PaymentClient) only needs { brand, last4, valid } back, so nothing
// downstream changes.

import { useEffect, useState } from 'react';
import Icon from '../Icon';

const detectBrand = (num) => {
  const n = num.replace(/\s/g, '');
  if (/^4/.test(n)) return 'Visa';
  if (/^5[1-5]/.test(n) || /^2[2-7]/.test(n)) return 'Mastercard';
  if (/^3[47]/.test(n)) return 'Amex';
  return 'Card';
};

const formatCard = (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
const formatExp = (v) => {
  const d = v.replace(/\D/g, '').slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

export default function StripeCardForm({ onChange }) {
  const [f, setF] = useState({ name: '', number: '4242 4242 4242 4242', exp: '12/28', cvc: '123', country: 'US', postal: '' });

  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));

  const digits = f.number.replace(/\s/g, '');
  const valid =
    f.name.trim().length > 1 &&
    digits.length >= 15 &&
    /^\d{2}\/\d{2}$/.test(f.exp) &&
    f.cvc.length >= 3 &&
    f.postal.trim().length >= 3;

  useEffect(() => {
    onChange({ brand: detectBrand(f.number), last4: digits.slice(-4), name: f.name, valid });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f, valid]);

  return (
    <div>
      <div className="co-demo-banner">
        <Icon name="info" aria-hidden="true" />
        Demo mode — this stands in for Stripe Elements. No real card is processed. Test card 4242… is pre-filled.
      </div>

      {/* ↓↓↓ Replace this block with <PaymentElement /> when Stripe keys exist ↓↓↓ */}
      <div className="co-card-grid">
        <div className="co-field full">
          <label className="co-label" htmlFor="cc-name">Cardholder name</label>
          <input id="cc-name" className="co-input" value={f.name} placeholder="Jane Cooper"
            autoComplete="cc-name" onChange={(e) => set('name', e.target.value)} />
        </div>
        <div className="co-field full">
          <label className="co-label" htmlFor="cc-number">Card number</label>
          <div className="co-stripe-mock">
            <Icon name="credit-card" aria-hidden="true" />
            <input id="cc-number" inputMode="numeric" value={f.number} autoComplete="cc-number"
              onChange={(e) => set('number', formatCard(e.target.value))} />
            <span className="co-card-badge">{detectBrand(f.number).toUpperCase()}</span>
          </div>
        </div>
        <div className="co-field">
          <label className="co-label" htmlFor="cc-exp">Expiry</label>
          <input id="cc-exp" className="co-input" value={f.exp} placeholder="MM/YY" inputMode="numeric"
            autoComplete="cc-exp" onChange={(e) => set('exp', formatExp(e.target.value))} />
        </div>
        <div className="co-field">
          <label className="co-label" htmlFor="cc-cvc">CVC</label>
          <input id="cc-cvc" className="co-input" value={f.cvc} placeholder="123" inputMode="numeric"
            autoComplete="cc-csc" onChange={(e) => set('cvc', e.target.value.replace(/\D/g, '').slice(0, 4))} />
        </div>
        <div className="co-field">
          <label className="co-label" htmlFor="cc-country">Country</label>
          <select id="cc-country" className="co-select" value={f.country} onChange={(e) => set('country', e.target.value)}>
            <option value="US">United States</option>
            <option value="GB">United Kingdom</option>
            <option value="NG">Nigeria</option>
            <option value="CA">Canada</option>
            <option value="OTHER">Other</option>
          </select>
        </div>
        <div className="co-field">
          <label className="co-label" htmlFor="cc-postal">Postal code</label>
          <input id="cc-postal" className="co-input" value={f.postal} placeholder="94103"
            autoComplete="postal-code" onChange={(e) => set('postal', e.target.value)} />
        </div>
      </div>
      {/* ↑↑↑ End Stripe swap block ↑↑↑ */}
    </div>
  );
}
