import { Suspense } from 'react';
import VerifyClient from '@/components/checkout/VerifyClient';
import CheckoutLoading from '@/components/checkout/CheckoutLoading';

export const metadata = { title: 'Verify your email — NeoLeads' };

export default function VerifyPage() {
  return (
    <Suspense fallback={<CheckoutLoading label="Loading…" />}>
      <VerifyClient />
    </Suspense>
  );
}
