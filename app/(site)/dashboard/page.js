import Link from 'next/link';
import Icon from '@/components/Icon';

export const metadata = { title: 'Dashboard — NeoLeads' };

// Intentional stub. The dashboard is explicitly out of scope for the checkout
// build — the Success page's "Go to Dashboard" only needs to be a working link.
// This placeholder makes that link resolve instead of 404-ing.
export default function DashboardStub() {
  return (
    <main className="pp-page">
      <section className="pp-hero">
        <div className="container" style={{ textAlign: 'center', paddingTop: 60 }}>
          <span className="section-label">Dashboard</span>
          <h1 style={{ marginTop: 16 }}>Your workspace is being set up</h1>
          <p className="hero-sub" style={{ maxWidth: 560, margin: '16px auto 32px' }}>
            The dashboard is a separate, upcoming build. Your subscription is active and your
            plan entitlements are unlocked — this is where the app itself will live.
          </p>
          <Link className="btn-primary" href="/pricing">
            Back to pricing <Icon name="arrow-right" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
