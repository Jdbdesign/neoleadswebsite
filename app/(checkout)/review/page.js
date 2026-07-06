import { Suspense } from 'react';
import ReviewClient from '@/components/checkout/ReviewClient';
import CheckoutLoading from '@/components/checkout/CheckoutLoading';

export const metadata = { title: 'Review your order — NeoLeads' };

export default function ReviewPage() {
  return (
    <Suspense fallback={<CheckoutLoading />}>
      <ReviewClient />
    </Suspense>
  );
}
