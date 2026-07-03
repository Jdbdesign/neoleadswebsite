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

        {/* ============ CUSTOMER STORIES (shared with homepage) ============ */}
        <section className="section" id="testimonials">
          <div className="container">
            <div className="section-head" data-reveal-stagger="100">
              <span className="section-label" data-reveal>CUSTOMER STORIES</span>
              <h2 data-reveal>Don't just take our word for it.</h2>
            </div>
            <div className="grid-3" data-reveal-stagger="120">
              <article className="card testi-card" data-reveal>
                <div className="stars" aria-label="5 out of 5 stars"><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /></div>
                <p className="quote">"NeoLeads completely changed our outbound workflow. We went from 5% reply rate to over 23% in 3 weeks."</p>
                <div className="testi-author"><img className="av" src="/avatars/Container.png" alt="James T." /><div><div className="name">James T.</div><div className="role">VP Sales, TechCorp</div></div></div>
              </article>
              <article className="card testi-card" data-reveal>
                <div className="stars" aria-label="5 out of 5 stars"><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /></div>
                <p className="quote">"The pay-per-conversation model is genius. We only pay for actual results, not wasted software subscriptions."</p>
                <div className="testi-author"><img className="av" src="/avatars/Container-2.png" alt="Maria K." /><div><div className="name">Maria K.</div><div className="role">Founder, GrowthLab</div></div></div>
              </article>
              <article className="card testi-card" data-reveal>
                <div className="stars" aria-label="5 out of 5 stars"><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /></div>
                <p className="quote">"NeoBrain AI is scary good. It replies to leads like a human, qualifies them and books meetings on autopilot."</p>
                <div className="testi-author"><img className="av" src="/avatars/Container-1.png" alt="Derek W." /><div><div className="name">Derek W.</div><div className="role">Head of Growth, ScaleUp</div></div></div>
              </article>
              <article className="card testi-card" data-reveal>
                <div className="stars" aria-label="5 out of 5 stars"><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /></div>
                <p className="quote">"Setup was fast and the results came quickly. This is the future of outbound sales."</p>
                <div className="testi-author"><img className="av" src="/avatars/Container-6.png" alt="Priya S." /><div><div className="name">Priya S.</div><div className="role">Marketing Director, FintechHub</div></div></div>
              </article>
              <article className="card testi-card" data-reveal>
                <div className="stars" aria-label="5 out of 5 stars"><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /></div>
                <p className="quote">"Best investment we made this year. Our pipeline has never been healthier."</p>
                <div className="testi-author"><img className="av" src="/avatars/Container-3.png" alt="Carlos M." /><div><div className="name">Carlos M.</div><div className="role">CEO, LaunchPad</div></div></div>
              </article>
              <article className="card testi-card" data-reveal>
                <div className="stars" aria-label="5 out of 5 stars"><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /><Icon name="star" /></div>
                <p className="quote">"The unified inbox alone is worth it. Managing 10 mailboxes from one place is a game changer."</p>
                <div className="testi-author"><img className="av" src="/avatars/Container-7.png" alt="Sophie L." /><div><div className="name">Sophie L.</div><div className="role">Sales Lead, Nexvio</div></div></div>
              </article>
            </div>
          </div>
        </section>

        {/* ============ COMPLIANT (shared with homepage) ============ */}
        <section className="section alt" id="security">
          <div className="container">
            <div className="section-head" data-reveal-stagger="100">
              <span className="security-pill" data-reveal><Icon name="shield-check" /> Compliant</span>
              <h2 data-reveal>Keep your organization secure<br />and compliant.</h2>
            </div>
            <div className="badges-row" data-reveal-stagger="80">
              <span className="comp-badge" title="AICPA SOC" data-reveal><img src="/logos/compliance-1.png" alt="AICPA SOC 2 certified" /></span>
              <span className="comp-badge" title="PCI DSS" data-reveal><img src="/logos/compliance-2.png" alt="PCI DSS compliant" /></span>
              <span className="comp-badge" title="GDPR" data-reveal><img src="/logos/compliance-3.png" alt="GDPR compliant" /></span>
              <span className="comp-badge" title="Privacy" data-reveal><img src="/logos/compliance-4.png" alt="Data privacy" /></span>
              <span className="comp-badge" title="CSA STAR Level One" data-reveal><img src="/logos/compliance-5.png" alt="CSA STAR Level One" /></span>
              <span className="comp-badge" title="ISO/IEC 27001" data-reveal><img src="/logos/compliance-6.png" alt="ISO/IEC 27001 certified" /></span>
            </div>
          </div>
        </section>

        {/* ============ SECTION 11 — Weekly tip signup ============ */}
        <section className="pp-signup">
          <div className="container">
            <div className="pp-signup-band" data-reveal>
              <span className="pp-signup-label">Get 1 hot deliverability tip each week:</span>
              <form className="pp-signup-form" action="#" method="post">
                <input type="email" name="email" placeholder="Enter your email" required aria-label="Email address" />
                <button type="submit" className="btn-primary">Submit</button>
              </form>
            </div>
          </div>
        </section>

      </main>
      <ClientScripts />
    </>
  );
}
