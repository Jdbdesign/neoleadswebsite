import { Suspense } from 'react';
import SuccessClient from '@/components/checkout/SuccessClient';
import CheckoutLoading from '@/components/checkout/CheckoutLoading';

export const metadata = { title: "You're all set — NeoLeads" };

export default function SuccessPage() {
  return (
    <Suspense fallback={<CheckoutLoading label="Confirming your order…" />}>
      <SuccessClient />
    </Suspense>
  );
}
