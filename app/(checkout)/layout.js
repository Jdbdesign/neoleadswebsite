import '../globals.css';
import './checkout.css';
import Link from 'next/link';
import Icon from '@/components/Icon';
import CheckoutStepBar from '@/components/checkout/CheckoutStepBar';
import CheckoutBackButton from '@/components/checkout/CheckoutBackButton';

export const metadata = {
  title: 'Checkout — NeoLeads',
  description: 'Complete your NeoLeads subscription.',
};

export const viewport = { width: 'device-width', initialScale: 1 };

// Dedicated, focused checkout shell — a slim header instead of the full site
// nav, so nothing competes with the flow. Its own <html>/<body> mirrors the
// (bare) group's pattern.
export default function CheckoutLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="co-shell">
          <header className="co-header">
            <CheckoutBackButton />
            <Link className="co-logo" href="/">NeoLeads</Link>
            <CheckoutStepBar />
            <span className="co-header-secure">
              <Icon name="shield-check" aria-hidden="true" /> Secure checkout
            </span>
          </header>
          <main className="co-main">{children}</main>
        </div>
      </body>
    </html>
  );
}
