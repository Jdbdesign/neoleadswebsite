import Icon from '@/components/Icon';
import ClientScripts from '@/components/ClientScripts';
import IntegrationsGrid from '@/components/integrations/IntegrationsGrid';
import IntegrationsFaq from '@/components/integrations/IntegrationsFaq';
import EnterpriseCta from '@/components/EnterpriseCta';

export const metadata = {
  title: 'NeoLeads Integrations — Connect Your Favorite Tools',
  description:
    'Connect NeoLeads with your CRM, communication, automation, and lead enrichment tools. Salesforce, HubSpot, Slack, Zapier, Clay, and more.',
  openGraph: {
    title: 'Integrate NeoLeads With Every Tool You Already Use',
    description:
      'Sync leads, replies, and campaign data automatically. NeoLeads connects natively with the CRMs, communication tools, and automation platforms your team runs on.',
  },
};

export default function IntegrationsPage() {
  return (
    <>
      <main className="ig-page">

        {/* ============ SECTION 2 — Hero ============ */}
        <section className="ig-hero">
          <div className="container" data-reveal-stagger="110" data-reveal-onload>
            <h1 data-reveal>Connect NeoLeads With<br />Your <span className="accent">Favorite Tools</span></h1>
            <p className="hero-sub" data-reveal>
              Automate your outreach, sync your data, and eliminate manual work with NeoLeads integrations.
            </p>
            <div className="ig-hero-ctas" data-reveal>
              <button className="btn-primary">Try NeoLeads Now</button>
              <button className="btn-light">Start Free Trial</button>
            </div>
          </div>
        </section>

        {/* ============ SECTION 4 — Two Feature Blurbs ============ */}
        <section className="ig-blurbs">
          <div className="container">
            <div className="ig-blurbs-grid" data-reveal-stagger="120">
              <div className="ig-blurb" data-reveal>
                <div className="ig-blurb-icon" aria-hidden="true"><Icon name="zap" /></div>
                <h2>Boost Productivity</h2>
                <p>NeoLeads integrations help you connect effortlessly with your favorite sales, CRM, communication, automation, and lead tools — so you can automate faster, convert smarter, and scale without limits.</p>
              </div>
              <div className="ig-blurb" data-reveal>
                <div className="ig-blurb-icon" aria-hidden="true"><Icon name="refresh-cw" /></div>
                <h2>Stay Synced</h2>
                <p>From prospecting to pipeline, keep your data consistent and conversations contextual across every touchpoint in seconds with NeoLeads integrations.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ SECTION 5 — Filterable Integration Grid ============ */}
        <IntegrationsGrid />

        {/* ============ SECTION 6 — Enterprise CTA Band ============ */}
        <EnterpriseCta />

        {/* ============ SECTION 8 — Final CTA ============ */}
        <section className="ig-final-cta">
          <div className="container" data-reveal-stagger="100">
            <h2 data-reveal>Powerful automated workflows that drive sales.</h2>
            <p data-reveal>Try NeoLeads' AI-led outbound system today.</p>
            <div className="ig-final-cta-buttons" data-reveal>
              <a href="/pricing" className="btn-primary">View Pricing Plans</a>
              <button className="btn-light">Start Your Free Trial</button>
            </div>
          </div>
        </section>

        {/* ============ SECTION 9 — FAQ ============ */}
        <IntegrationsFaq />

      </main>
      <ClientScripts />
    </>
  );
}
