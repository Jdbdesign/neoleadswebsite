// Shared Enterprise CTA band — used on both the pricing page and integrations
// page. Identical markup and styling across both pages (per spec requirement).
import Icon from './Icon';

export default function EnterpriseCta() {
  return (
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

          {/* Dashboard-preview illustration */}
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
  );
}
