'use client';

// Payment Failure (Section 10). Safe decline messaging (never raw processor
// codes), an explicit "Nothing has been charged", and routes back into payment
// selection with ALL cart state intact — never a restart from scratch.

import { useSearchParams, useRouter } from 'next/navigation';
import Icon from '../Icon';
import CheckoutLoading from './CheckoutLoading';
import { useCart, cartQuery } from '@/lib/checkout/cartClient';

const SAFE_REASONS = {
  declined: 'Your card was declined.',
  'Your card was declined.': 'Your card was declined.',
  network: 'We couldn’t reach your payment provider. Please try again.',
};

export default function FailureClient() {
  const { cart, loading } = useCart();
  const params = useSearchParams();
  const router = useRouter();

  if (loading || !cart) return <CheckoutLoading label="Loading…" />;

  const raw = params.get('reason') || 'declined';
  const message = SAFE_REASONS[raw] || 'Your payment didn’t go through.';

  return (
    <div className="co-outcome">
      <span className="co-fail-icon" aria-hidden="true"><Icon name="x" /></span>
      <h1>Payment couldn&apos;t be processed</h1>
      <p className="co-outcome-lead">{message}</p>

      <div className="co-fail-reason">{message} No further action was taken on your account.</div>

      <div className="co-nocharge">
        <Icon name="shield-check" aria-hidden="true" /> Nothing has been charged.
      </div>

      <div className="co-outcome-actions">
        {/* Cart state (plan + add-ons) is preserved — we return to Section 5. */}
        <button className="co-btn-primary" onClick={() => router.push(`/payment?${cartQuery(cart)}`)}>
          Try a different payment method <Icon name="arrow-right" aria-hidden="true" />
        </button>
        <button className="co-btn-secondary" onClick={() => router.push(`/payment?${cartQuery(cart)}`)}>
          <Icon name="credit-card" aria-hidden="true" /> Edit card details
        </button>
      </div>

      <p className="co-outcome-foot">
        Need help? Contact <b>support@neoleads.com</b>
      </p>
    </div>
  );
}
