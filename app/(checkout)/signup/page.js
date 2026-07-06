import { Suspense } from 'react';
import AuthClient from '@/components/checkout/AuthClient';
import CheckoutLoading from '@/components/checkout/CheckoutLoading';

export const metadata = { title: 'Sign up — NeoLeads Checkout' };

export default function SignupPage() {
  return (
    <Suspense fallback={<CheckoutLoading />}>
      <AuthClient />
    </Suspense>
  );
}
