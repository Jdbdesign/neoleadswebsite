import { Suspense } from 'react';
import CheckoutClient from '@/components/checkout/CheckoutClient';
import CheckoutLoading from '@/components/checkout/CheckoutLoading';

export const metadata = { title: 'Checkout — NeoLeads' };

export default function CheckoutPage() {
  return (
    <Suspense fallback={<CheckoutLoading />}>
      <CheckoutClient />
    </Suspense>
  );
}
