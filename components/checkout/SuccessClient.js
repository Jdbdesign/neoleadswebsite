'use client';

// Payment Success (Section 9). Order confirmation with two explicit, non-
// mutually-exclusive exits: "Download Invoice" (PDF, stays on this page) and
// "Go to Dashboard" (just a working link to /dashboard — dashboard is out of
// scope for this build).

import { useState } from 'react';
import Link from 'next/link';
import Icon from '../Icon';
import CheckoutLoading from './CheckoutLoading';
import { useCart } from '@/lib/checkout/cartClient';
import { computeCart, fmtMoney, fmtDate, nextBillingDate } from '@/lib/checkout/pricing';
import { downloadInvoice } from '@/lib/checkout/invoice';

export default function SuccessClient() {
  const { cart, loading } = useCart();
  const [downloaded, setDownloaded] = useState(false);

  if (loading || !cart) return <CheckoutLoading label="Confirming your order…" />;

  const c = computeCart(cart, { withTax: true });
  const order = cart.order || {
    number: 'NL-PREVIEW',
    total: c.total,
    payment: cart.payment || { brand: 'Visa', last4: '4242', method: 'card' },
    nextBillingDate: nextBillingDate(cart.billing).toISOString(),
  };
  const pay = order.payment || cart.payment || { brand: 'Visa', last4: '4242', method: 'card' };
  const firstName = (cart.userEmail || '').split('@')[0].split(/[.\-_]/)[0] || 'there';
  const capName = firstName.charAt(0).toUpperCase() + firstName.slice(1);
  const payLabel = pay.method === 'card' ? `${pay.brand} •••• ${pay.last4}` : pay.brand;

  return (
    <div className="co-outcome">
      <span className="co-check" aria-hidden="true"><Icon name="check" /></span>
      <h1>You&apos;re all set!</h1>
      <p className="co-outcome-lead">
        Welcome to NeoLeads, {capName}. Your {c.planSnapshot.name} plan is now active.
      </p>

      <div className="co-order-box">
        <div className="co-order-row"><span>Order</span><b>#{order.number}</b></div>
        <div className="co-order-row"><span>Charged</span><b>${fmtMoney(order.total)} to {payLabel}</b></div>
        <div className="co-order-row"><span>Billing</span><b>{c.cycleLabel}</b></div>
        <div className="co-order-row">
          <span>Next billing date</span>
          <b>{fmtDate(order.nextBillingDate || nextBillingDate(cart.billing))}</b>
        </div>
      </div>

      <div className="co-outcome-actions">
        <Link className="co-btn-primary" href="/dashboard">
          Go to Dashboard <Icon name="arrow-right" aria-hidden="true" />
        </Link>
        <button
          type="button"
          className="co-btn-secondary"
          onClick={() => { downloadInvoice(cart, order); setDownloaded(true); }}
        >
          <Icon name="download" aria-hidden="true" /> {downloaded ? 'Invoice downloaded' : 'Download Invoice'}
        </button>
      </div>

      <p className="co-outcome-foot">
        A receipt has also been sent to <b>{cart.userEmail || 'your email'}</b>.
      </p>
    </div>
  );
}
