// Generic 3-state result card shell — reusable across all lookup-style tools.
// `state` drives the color system (green/violet=valid, amber=warning,
// red=not-found/error) consistently with the rest of the site's status
// pattern. Callers pass their own icon, title, and body content; this
// component only owns the state-to-color mapping and card chrome.

import Icon from '../Icon';

const STATE_CONFIG = {
  valid: { icon: 'circle-check-big', className: 'tool-result--valid', badge: 'Valid' },
  warning: { icon: 'circle-alert', className: 'tool-result--warning', badge: 'Needs Attention' },
  not_found: { icon: 'circle-x', className: 'tool-result--not-found', badge: 'Not Found' },
  error: { icon: 'circle-x', className: 'tool-result--not-found', badge: 'Error' },
  // DMARC-specific state names — same green/amber color families as
  // valid/warning above, but distinct badge copy since "Needs Attention"
  // would misrepresent p=none as a mistake rather than a deliberate,
  // often-correct monitoring configuration (per content spec).
  strong_enforcement: { icon: 'circle-check-big', className: 'tool-result--valid', badge: 'Strong Enforcement' },
  monitoring_only: { icon: 'circle-alert', className: 'tool-result--warning', badge: 'Monitoring Only' },
  // CNAME Checker has no "valid vs invalid" distinction (a general DNS
  // alias either exists or doesn't) — "Found" avoids implying the tool
  // judged the target as correct for any particular platform.
  found: { icon: 'circle-check-big', className: 'tool-result--valid', badge: 'Found' },
  // SSL Checker states. "invalid" covers expired/self-signed/hostname
  // mismatch AND "no HTTPS at all" as a single red state with distinct copy
  // per case (not a 4th visual state) — see lib/tools/ssl.js and
  // SslResult.js for how `reason` drives the message.
  expiring_soon: { icon: 'circle-alert', className: 'tool-result--warning', badge: 'Expiring Soon' },
  invalid: { icon: 'circle-x', className: 'tool-result--not-found', badge: 'Issue Detected' },
  // Blacklist Checker states. "clean" intentionally does NOT reuse the
  // generic "valid" badge copy — BlacklistResult.js renders its own
  // qualified headline ("Clean Across 15 Major Blacklists") plus an
  // equal-weight Spamhaus disclaimer, since an unqualified "Clean" badge
  // here would overstate certainty (see lib/tools/blacklist.js header).
  clean: { icon: 'circle-check-big', className: 'tool-result--valid', badge: 'Clean' },
  listed_minor: { icon: 'circle-alert', className: 'tool-result--warning', badge: 'Listed — Minor' },
  listed_major: { icon: 'circle-x', className: 'tool-result--not-found', badge: 'Listed — Action Needed' },
};

export default function ToolResultCard({ state, title, children }) {
  const cfg = STATE_CONFIG[state] || STATE_CONFIG.error;
  return (
    <div className={`tool-result ${cfg.className}`}>
      <div className="tool-result-head">
        <span className="tool-result-icon"><Icon name={cfg.icon} /></span>
        <div>
          <span className="tool-result-badge">{cfg.badge}</span>
          {title && <h3 className="tool-result-title">{title}</h3>}
        </div>
      </div>
      <div className="tool-result-body">{children}</div>
    </div>
  );
}
