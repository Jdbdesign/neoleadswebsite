import { Suspense } from 'react';
import FailureClient from '@/components/checkout/FailureClient';
import CheckoutLoading from '@/components/checkout/CheckoutLoading';

export const metadata = { title: 'Payment failed — NeoLeads' };

export default function FailurePage() {
  return (
    <Suspense fallback={<CheckoutLoading label="Loading…" />}>
      <FailureClient />
    </Suspense>
  );
}
