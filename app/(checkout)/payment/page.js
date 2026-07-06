import { Suspense } from 'react';
import PaymentClient from '@/components/checkout/PaymentClient';
import CheckoutLoading from '@/components/checkout/CheckoutLoading';

export const metadata = { title: 'Payment — NeoLeads' };

export default function PaymentPage() {
  return (
    <Suspense fallback={<CheckoutLoading />}>
      <PaymentClient />
    </Suspense>
  );
}
