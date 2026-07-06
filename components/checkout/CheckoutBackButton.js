'use client';

// Persistent "Back" control in the checkout header so a user can always step
// back one screen. Each step is reached via router.push, so history is intact
// and router.back() returns to the previous step (and from the first step,
// back to the pricing page they came from). Hidden on the terminal outcome
// screens (success/failure/processing) where going back is meaningless — same
// route rule the step bar uses.

import { useRouter, usePathname } from 'next/navigation';
import Icon from '../Icon';

export default function CheckoutBackButton() {
  const router = useRouter();
  const pathname = usePathname() || '';
  if (['/success', '/failure', '/processing'].some((p) => pathname.startsWith(p))) return null;

  return (
    <button type="button" className="co-back-top" onClick={() => router.back()}>
      <Icon name="arrow-left" aria-hidden="true" />
      <span>Back</span>
    </button>
  );
}
