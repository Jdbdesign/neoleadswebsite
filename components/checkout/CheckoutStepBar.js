'use client';

// Persistent step-progress indicator across the checkout flow (spec Build
// Notes). Auto-highlights the current step from the route so users always know
// how far they are. Hidden on the outcome screens (success/failure/processing).

import { usePathname } from 'next/navigation';
import Icon from '../Icon';

const STEPS = [
  { key: 'account', label: 'Account', match: ['/signup', '/login', '/verify'] },
  { key: 'checkout', label: 'Checkout', match: ['/checkout'] },
  { key: 'payment', label: 'Payment', match: ['/payment'] },
  { key: 'review', label: 'Review', match: ['/review'] },
];

export default function CheckoutStepBar() {
  const pathname = usePathname() || '';
  if (['/success', '/failure', '/processing'].some((p) => pathname.startsWith(p))) return null;

  const activeIdx = STEPS.findIndex((s) => s.match.some((m) => pathname.startsWith(m)));
  const current = activeIdx === -1 ? 0 : activeIdx;

  return (
    <nav className="co-steps" aria-label={`Checkout progress: step ${current + 1} of ${STEPS.length}`}>
      {STEPS.map((s, i) => {
        const state = i < current ? 'is-done' : i === current ? 'is-active' : '';
        return (
          <div className={`co-step ${state}`} key={s.key}>
            <span className="co-step-dot" aria-hidden="true">
              {i < current ? <Icon name="check" /> : i + 1}
            </span>
            <span className="co-step-label">{s.label}</span>
            {i < STEPS.length - 1 && <span className="co-step-line" aria-hidden="true" />}
          </div>
        );
      })}
    </nav>
  );
}
