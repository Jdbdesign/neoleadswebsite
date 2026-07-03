import Icon from '@/components/Icon';
import ClientScripts from '@/components/ClientScripts';
import PlanPicker from '@/components/pricing/PlanPicker';
import AddOnsCarousel from '@/components/pricing/AddOnsCarousel';
import PricingFaq from '@/components/pricing/PricingFaq';

export const metadata = {
  title: 'NeoLeads Pricing — Simple Plans That Scale With You',
  description:
    'Try NeoLeads for free and pick a plan later. Flexible, usage-based pricing across lead discovery, verification, warmup, and outreach — pay for what you use.',
  openGraph: {
    title: 'NeoLeads Pricing — Only Pay for What You Actually Need',
    description:
      "From a solo founder's first campaign to enterprise-scale outbound — one flexible pricing model that grows with your sending volume.",
  },
};

// NOTE: The trust-logo grid and award badges (spec Section 8) are deliberately
// omitted until real customers/recognition exist — per the content spec,
// don't fill them with placeholders.

export default function PricingPage() {
  return (
    <>
      <main className="pp-page">

        {/* ============ SECTION 0 — Announcement bar ============ */}
        <a className="pp-announce" href="#plans">
          <Icon name="rocket" aria-hidden="true" />
          <span><b>GET:</b> Unlimited contact storage + free verified prospects.</span>
          <span className="pp-announce-link">See pricing <Icon name="arrow-right" aria-hidden="true" /></span>
        </a>

        {/* ============ SECTION 2 — Hero ============ */}
        <section className="pp-hero">
          <div className="container" data-reveal-stagger="110" data-reveal-onload>
            <h1 data-reveal>Try for Free and<br />Pick a Plan <span className="accent">Later</span></h1>
            <p className="hero-sub" data-reveal>
              Simple plans, simple prices. Only pay for what you really need.
            </p>
          </div>
        </section>

        {/* ============ SECTIONS 3 + 4 — Plan slider & comparison table ============ */}
        <PlanPicker />

        {/* ============ SECTION 7 — Add-ons carousel ============ */}
        <AddOnsCarousel />

        {/* ============ SECTION 9 — Enterprise CTA band ============ */}
        <section className="pp-enterprise" id="enterprise">
          <div className="container">
            <div className="pp-ent-layout">
              <div className="pp-ent-copy" data-reveal-stagger="100">
                <h2 data-reveal>Let's Build Your Intelligent Enterprise Outreach Engine</h2>
                <p data-reveal>Get an AI-native operating system for your enterprise sales team.</p>
                <div data-reveal>
                  <button type="button" className="btn-primary pp-ent-cta">
                    Book a Demo <Icon name="arrow-right" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Dashboard-preview illustration — a working sketch of what the
                  "AI-native operating system" actually shows, not decoration. */}
              <div className="pp-ent-visual" data-reveal aria-hidden="true">
                <div className="pp-ent-glow" />
                <div className="pp-ent-row">
                  <div className="pp-ent-mini">
                    <span className="pp-ent-mini-label"><Icon name="megaphone" /> Campaigns</span>
                    <span className="pp-ent-mini-stat">Active: <b>16</b></span>
                    <span className="pp-ent-mini-stat muted">Paused: 4</span>
                  </div>
                  <div className="pp-ent-center">
                    <span className="pp-ent-center-title"><Icon name="brain-circuit" /> NeoBrain AI</span>
                    <span className="pp-ent-center-sub">Intelligent Enterprise Outreach Engine</span>
                    <span className="pp-ent-center-sub dim">AI-native operating system</span>
                    <span className="pp-ent-center-meta">
                      <span className="pp-ent-live"><i />Active</span>
                      <span className="pp-ent-runs">Runs: Daily</span>
                    </span>
                    <span className="pp-ent-integrations">
                      <Icon name="database" /><Icon name="slack" /><Icon name="zap" /><Icon name="calendar" />
                    </span>
                  </div>
                  <div className="pp-ent-mini">
                    <span className="pp-ent-mini-label"><Icon name="calendar-check" /> Meeting Booked</span>
                    <span className="pp-ent-mini-big">2</span>
                  </div>
                </div>
                <div className="pp-ent-row pp-ent-row-bottom">
                  <div className="pp-ent-gauge">
                    <svg viewBox="0 0 120 68">
                      <path d="M 12 60 A 48 48 0 0 1 108 60" fill="none" stroke="rgba(139,77,255,0.18)" strokeWidth="9" strokeLinecap="round" />
                      <path d="M 12 60 A 48 48 0 0 1 108 60" fill="none" stroke="#8B4DFF" strokeWidth="9" strokeLinecap="round" strokeDasharray="151" strokeDashoffset="24" />
                    </svg>
                    <span className="pp-ent-gauge-val">92%</span>
                    <span className="pp-ent-gauge-label">Sender Health</span>
                  </div>
                  <div className="pp-ent-chips">
                    <span className="pp-ent-chips-label">Auto-Optimized</span>
                    <Icon name="arrow-right" />
                    <span className="pp-ent-chip">Subject</span>
                    <span className="pp-ent-chip">Timing</span>
                    <span className="pp-ent-chip">Copy</span>
                  </div>
                  <div className="pp-ent-ring">
                    <svg viewBox="0 0 76 76">
                      <circle cx="38" cy="38" r="32" fill="none" stroke="rgba(139,77,255,0.18)" strokeWidth="7" />
                      <circle cx="38" cy="38" r="32" fill="none" stroke="#8B4DFF" strokeWidth="7" strokeLinecap="round" strokeDasharray="201" strokeDashoffset="58" transform="rotate(-90 38 38)" />
                    </svg>
                    <span className="pp-ent-ring-val">47</span>
                    <span className="pp-ent-ring-label">Replies Today</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ SECTION 10 — FAQ ============ */}
        <PricingFaq />

        {/* ============ SECTION 11 — Weekly tip signup ============ */}
        <section className="pp-signup">
          <div className="container">
            <div className="pp-signup-band" data-reveal>
              <span className="pp-signup-label">Get 1 hot deliverability tip each week:</span>
              <form className="pp-signup-form" action="#" method="post">
                <input type="email" name="email" placeholder="Enter your email" required aria-label="Email address" />
                <button type="submit" className="btn-primary">Submit</button>
              </form>
              <div className="pp-store-badges">
                <a href="#" className="pp-store-badge" aria-label="Get it on Google Play">
                  <Icon name="play" aria-hidden="true" />
                  <span><small>Available on</small>Google Play</span>
                </a>
                <a href="#" className="pp-store-badge" aria-label="Download on the App Store">
                  <Icon name="apple" aria-hidden="true" />
                  <span><small>Available on the</small>App Store</span>
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>
      <ClientScripts />
    </>
  );
}
