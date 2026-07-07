'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from './Icon';

const PRODUCTS = [
  { href: '/zeus-prospecting', icon: 'search', title: 'Zeus', desc: 'Find verified decision-makers before your competitors do' },
  { href: '/sendrit', icon: 'send', title: 'Sendrit', desc: 'AI-written, multichannel sequences that actually get replies' },
  { href: '/verifyrit', icon: 'badge-check', title: 'Verifyrit', desc: 'Clean every email address before it costs you a bounce' },
  { href: '/snaarpmail', icon: 'inbox', title: 'Snaarpmail', desc: 'Bulletproof sending infrastructure and one inbox for every reply' },
  { href: '/warmrit', icon: 'flame', title: 'Warmrit', desc: 'Build sender reputation so your emails land not spam' },
  { href: '/neobrain-ai', icon: 'brain-circuit', title: 'NeoBrain AI', desc: 'The AI layer that qualifies leads and scores every conversation' },
];

const SOLUTIONS = [
  { href: '/low-reply-rates', icon: 'message-circle-off', title: 'Low Reply Rates', desc: 'Turn cold outreach into conversations that actually start' },
  { href: '/manual-prospecting', icon: 'table-2', title: 'Manual Prospecting', desc: 'Find verified buyers in seconds, not spreadsheet hours' },
  { href: '/missed-hot-replies', icon: 'bell-off', title: 'Missed Hot Replies', desc: 'Never lose a warm reply in a flood of unread inboxes' },
  { href: '/stale-contact-data', icon: 'database', title: 'Stale Contact Data', desc: 'Stop wasting time on leads who left six months ago' },
  { href: '/generic-outreach', icon: 'copy-x', title: 'Generic Outreach', desc: 'Replace copy-paste templates with AI-researched messages' },
  { href: '/no-pipeline-visibility', icon: 'bar-chart-3', title: 'No Pipeline Visibility', desc: 'See every deal, signal, and conversation in one place' },
  { href: '/emails-landing-in-spam', icon: 'shield-x', title: 'Emails Landing in Spam', desc: 'Fix deliverability before it kills your sender reputation' },
  { href: '/high-bounce-rates', icon: 'mail-x', title: 'High Bounce Rates', desc: 'Clean every list before a single email leaves your domain' },
  { href: '/unqualified-lead-lists', icon: 'list-x', title: 'Unqualified Lead Lists', desc: "Score and rank leads by who's actually ready to buy" },
];

const CASE_STUDIES = [
  { href: '/case-studies/the-lean-startup', icon: 'rocket', title: 'The Lean Startup', desc: 'How a 2-person team replaced their SDR hire with Zeus and Sendrit' },
  { href: '/case-studies/the-agency-scale-up', icon: 'briefcase', title: 'The Agency Scale-Up', desc: 'How one agency ran outbound for 12 clients from a single NeoLeads seat' },
  { href: '/case-studies/the-deliverability-rescue', icon: 'shield-check', title: 'The Deliverability Rescue', desc: 'From 8.4% bounce rate and blacklisted domain to 96% inbox placement' },
  { href: '/case-studies/the-cold-start', icon: 'zap', title: 'The Cold Start', desc: 'Zero pipeline to 50 qualified conversations in under 6 weeks' },
  { href: "/case-studies/the-sales-leaders-stack-collapse", icon: 'layers', title: "The Sales Leader's Stack Collapse", desc: 'How a VP Sales replaced 5 tools with NeoLeads and cut costs by 60%' },
  { href: '/case-studies/the-reply-rate-turnaround', icon: 'mail-open', title: 'The Reply Rate Turnaround', desc: 'From 1.8% to 11.4% reply rate — same list, same offer, different system' },
];

const TOOLS_COLUMNS = [
  {
    key: 'email-auth',
    title: 'Email Authentication Tools',
    desc: 'Free diagnostic tools for the DNS records that determine whether your emails get delivered.',
    items: [
      { href: '/tools/spf-checker', icon: 'shield', title: 'SPF Checker', desc: 'Verify your SPF record is configured correctly' },
      { href: '/tools/dkim-record-lookup', icon: 'key-round', title: 'DKIM Record Lookup', desc: 'Check your DKIM signature setup' },
      { href: '/tools/dmarc-checker', icon: 'shield-check', title: 'DMARC Checker', desc: 'See your DMARC policy and enforcement status' },
      // { href: '/tools/spf-record-generator', icon: 'file-code', title: 'SPF Record Generator', desc: 'Build a correctly formatted SPF record' },
      // { href: '/tools/dkim-generator', icon: 'key-square', title: 'DKIM Generator', desc: 'Generate a DKIM key pair and DNS record' },
      // { href: '/tools/dmarc-record-generator', icon: 'file-check', title: 'DMARC Record Generator', desc: 'Create a DMARC record with the right policy' },
      { href: '/tools/cname-checker', icon: 'link', title: 'CNAME Checker', desc: 'Confirm your CNAME records are pointing correctly' },
      { href: '/tools/ssl-checker', icon: 'lock', title: 'SSL Checker', desc: 'Check SSL certificate status and expiration' },
      { href: '/tools/domain-blacklist-checker', icon: 'shield-alert', title: 'Domain Blacklist Checker', desc: 'Scan against 80+ major blacklists' },
    ],
  },
  {
    key: 'email-deliverability',
    title: 'Email Deliverability Tools',
    desc: 'Free calculators and checkers for campaign metrics.',
    items: [
      { href: '/tools/email-verifier', icon: 'badge-check', title: 'Email Verifier', desc: 'Check if an email address is valid and deliverable' },
      { href: '/tools/blacklist-checker', icon: 'search-x', title: 'Blacklist Checker', desc: 'Check any domain or IP against major blacklists' },
      { href: '/tools/bounce-rate-calculator', icon: 'mail-x', title: 'Bounce Rate Calculator', desc: 'Calculate and benchmark your bounce rate' },
      { href: '/tools/open-rate-calculator', icon: 'mail-open', title: 'Open Rate Calculator', desc: 'Calculate and benchmark your open rate' },
      { href: '/tools/click-to-open-rate-calculator', icon: 'mouse-pointer-click', title: 'Click-to-Open Rate Calculator', desc: 'Measure opens converting into clicks' },
      { href: '/tools/spam-complaint-rate-calculator', icon: 'triangle-alert', title: 'Spam Complaint Rate Calculator', desc: 'Check if your complaint rate is risky' },
      { href: '/tools/inbox-placement-tester', icon: 'inbox', title: 'Inbox Placement Tester', desc: 'See where your emails actually land' },
    ],
  },
  {
    key: 'content-ai',
    title: 'Content & AI Writing Tools',
    desc: 'Free AI-powered writing tools for cold email copy.',
    items: [
      { href: '/tools/ai-cold-email-generator', icon: 'sparkles', title: 'AI Cold Email Generator', desc: 'Generate a personalized cold email opener' },
      { href: '/tools/ai-subject-line-generator', icon: 'wand-sparkles', title: 'AI Subject Line Generator', desc: 'Get subject lines optimized for opens' },
      { href: '/tools/subject-line-analyser', icon: 'scan-search', title: 'Subject Line Analyser', desc: 'Get a spam-risk and open-rate prediction' },
      { href: '/tools/spam-phrase-checker', icon: 'file-warning', title: 'Spam Phrase Checker', desc: 'Scan for spam-triggering words and phrases' },
      { href: '/tools/email-signature-generator', icon: 'pen-tool', title: 'Email Signature Generator', desc: 'Build a professional email signature' },
      { href: '/tools/grammar-checker', icon: 'spell-check', title: 'Grammar Checker', desc: 'Catch grammar and tone issues in copy' },
    ],
  },
];

// Flatten all tool hrefs for active-state detection.
const ALL_TOOL_HREFS = TOOLS_COLUMNS.flatMap((col) => col.items.map((i) => i.href));

function MobileToolsAccordion({ pathname, onNav }) {
  const [expanded, setExpanded] = useState(null); // which column key is expanded

  return (
    <div className="mobile-tools-accordion">
      <span className="mobile-group-label">Tools</span>
      {TOOLS_COLUMNS.map((col) => (
        <div key={col.key} className="mobile-tools-cat">
          <button
            type="button"
            className={`mobile-tools-cat-trigger${expanded === col.key ? ' is-open' : ''}`}
            onClick={() => setExpanded((v) => (v === col.key ? null : col.key))}
            aria-expanded={expanded === col.key}
          >
            {col.title}
            <Icon name="chevron-down" />
          </button>
          <div className={`mobile-tools-cat-items${expanded === col.key ? ' is-open' : ''}`}>
            <div className="mobile-tools-cat-inner">
              {col.items.map((tool) => (
                <Link
                  key={tool.href}
                  className={`mobile-sub${pathname === tool.href ? ' is-active' : ''}`}
                  href={tool.href}
                  onClick={onNav}
                >
                  {tool.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ))}
      <Link className="mobile-sub mobile-tools-explore" href="/tools" onClick={onNav}>
        Explore All Tools
      </Link>
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  // Which mega-menu is open: 'products' | 'solutions' | null. Only one at a time.
  const [openMenu, setOpenMenu] = useState(null);
  const navLinksRef = useRef(null);

  // Active route highlighting: the dropdown item (and its parent trigger) that
  // matches the current page gets an `is-active` state. Off every other page,
  // nothing is highlighted. `usePathname` returns null before hydration, so the
  // first paint simply renders no active item.
  const pathname = usePathname();
  const isActive = (href) => href !== '#' && pathname === href;
  const productsActive = PRODUCTS.some((p) => p.href === pathname);
  const solutionsActive = SOLUTIONS.some((s) => s.href === pathname);
  const caseStudiesActive = CASE_STUDIES.some((c) => c.href === pathname);
  const toolsActive = ALL_TOOL_HREFS.includes(pathname) || pathname === '/tools';

  // Mega-menus: close on outside click or Escape (matches original behaviour).
  useEffect(() => {
    function onDocClick(e) {
      if (navLinksRef.current && !navLinksRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    }
    function onKey(e) {
      if (e.key === 'Escape') setOpenMenu(null);
    }
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <>
      <header className="navbar">
        <nav className="container" aria-label="Primary">
          <Link className="logo" href="/">NeoLeads</Link>

          <div className="nav-links" ref={navLinksRef}>
            <div
              className={`nav-item${openMenu === 'products' ? ' open' : ''}${productsActive ? ' is-active' : ''}`}
              id="productsNav"
            >
              <button
                className="nav-trigger"
                type="button"
                aria-haspopup="true"
                aria-expanded={openMenu === 'products'}
                aria-controls="productsMenu"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenMenu((v) => (v === 'products' ? null : 'products'));
                }}
              >
                Products{' '}
                <span className="caret" aria-hidden="true">
                  <Icon name="chevron-down" />
                </span>
              </button>

              <div className="mega-menu" id="productsMenu" role="menu" aria-label="Products">
                <div className="mega-grid">
                  {PRODUCTS.map((p) => (
                    <Link
                      key={p.title}
                      className={`mega-item${isActive(p.href) ? ' is-active' : ''}`}
                      role="menuitem"
                      aria-current={isActive(p.href) ? 'page' : undefined}
                      href={p.href}
                      onClick={() => setOpenMenu(null)}
                    >
                      <span className="mega-ic">
                        <Icon name={p.icon} />
                      </span>
                      <span className="mega-text">
                        <span className="mega-title">{p.title}</span>
                        <span className="mega-desc">{p.desc}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div
              className={`nav-item${openMenu === 'solutions' ? ' open' : ''}${solutionsActive ? ' is-active' : ''}`}
              id="solutionsNav"
            >
              <button
                className="nav-trigger"
                type="button"
                aria-haspopup="true"
                aria-expanded={openMenu === 'solutions'}
                aria-controls="solutionsMenu"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenMenu((v) => (v === 'solutions' ? null : 'solutions'));
                }}
              >
                Solutions{' '}
                <span className="caret" aria-hidden="true">
                  <Icon name="chevron-down" />
                </span>
              </button>

              <div className="mega-menu mega-wide" id="solutionsMenu" role="menu" aria-label="Solutions">
                <div className="mega-grid">
                  {SOLUTIONS.map((s) => (
                    <a
                      key={s.title}
                      className={`mega-item${isActive(s.href) ? ' is-active' : ''}`}
                      role="menuitem"
                      aria-current={isActive(s.href) ? 'page' : undefined}
                      href={s.href}
                      onClick={() => setOpenMenu(null)}
                    >
                      <span className="mega-ic">
                        <Icon name={s.icon} />
                      </span>
                      <span className="mega-text">
                        <span className="mega-title">{s.title}</span>
                        <span className="mega-desc">{s.desc}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div
              className={`nav-item${openMenu === 'casestudies' ? ' open' : ''}${caseStudiesActive ? ' is-active' : ''}`}
              id="caseStudiesNav"
            >
              <button
                className="nav-trigger"
                type="button"
                aria-haspopup="true"
                aria-expanded={openMenu === 'casestudies'}
                aria-controls="caseStudiesMenu"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenMenu((v) => (v === 'casestudies' ? null : 'casestudies'));
                }}
              >
                Case Studies{' '}
                <span className="caret" aria-hidden="true">
                  <Icon name="chevron-down" />
                </span>
              </button>

              <div className="mega-menu" id="caseStudiesMenu" role="menu" aria-label="Case Studies">
                <div className="mega-grid">
                  {CASE_STUDIES.map((c) => (
                    <Link
                      key={c.title}
                      className={`mega-item${isActive(c.href) ? ' is-active' : ''}`}
                      role="menuitem"
                      aria-current={isActive(c.href) ? 'page' : undefined}
                      href={c.href}
                      onClick={() => setOpenMenu(null)}
                    >
                      <span className="mega-ic">
                        <Icon name={c.icon} />
                      </span>
                      <span className="mega-text">
                        <span className="mega-title">{c.title}</span>
                        <span className="mega-desc">{c.desc}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link href="/pricing" className={isActive('/pricing') ? 'is-active' : undefined} aria-current={isActive('/pricing') ? 'page' : undefined}>Pricing</Link>
            <Link href="/integrations" className={isActive('/integrations') ? 'is-active' : undefined} aria-current={isActive('/integrations') ? 'page' : undefined}>Integration</Link>
            {/* <a href="#features">
              Resources{' '}
              <span className="caret" aria-hidden="true"><Icon name="chevron-down" /></span>
            </a> */}
            <div
              className={`nav-item${openMenu === 'tools' ? ' open' : ''}${toolsActive ? ' is-active' : ''}`}
              id="toolsNav"
            >
              <button
                className="nav-trigger"
                type="button"
                aria-haspopup="true"
                aria-expanded={openMenu === 'tools'}
                aria-controls="toolsMenu"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenMenu((v) => (v === 'tools' ? null : 'tools'));
                }}
              >
                Tools{' '}
                <span className="caret" aria-hidden="true">
                  <Icon name="chevron-down" />
                </span>
              </button>

              <div className="mega-menu mega-tools" id="toolsMenu" role="menu" aria-label="Tools">
                {/* Scrollable column area — isolated from page scroll via
                    overscroll-behavior: contain (see CSS). The footer below
                    sits outside this scroll region so it always stays visible. */}
                <div className="mega-tools-scroll">
                  <div className="mega-tools-grid">
                    {TOOLS_COLUMNS.map((col) => (
                      <div key={col.key} className={`mega-tools-col${col.exclusive ? ' mega-tools-col--exclusive' : ''}`}>
                        <div className="mega-tools-col-header">
                          <span className="mega-tools-col-title">{col.title}</span>
                          {col.exclusive && <span className="mega-tools-exclusive-badge">NeoLeads Exclusive</span>}
                        </div>
                        {col.items.map((tool) => (
                          <Link
                            key={tool.href}
                            className={`mega-tool-item${isActive(tool.href) ? ' is-active' : ''}`}
                            role="menuitem"
                            aria-current={isActive(tool.href) ? 'page' : undefined}
                            href={tool.href}
                            onClick={() => setOpenMenu(null)}
                          >
                            <span className="mega-tool-ic">
                              <Icon name={tool.icon} />
                            </span>
                            <span className="mega-tool-text">
                              <span className="mega-tool-title">{tool.title}</span>
                              <span className="mega-tool-desc">{tool.desc}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mega-tools-footer">
                  <Link href="/tools" onClick={() => setOpenMenu(null)}>
                    Explore All Tools <Icon name="arrow-right" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="nav-right">
            <a className="login" href="#">Log In</a>
            <button className="btn-primary nav-cta">Get Started</button>
            <button
              className="nav-toggle"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              id="navToggle"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <Icon name="menu" />
            </button>
          </div>
        </nav>
      </header>

      <div className={`mobile-menu${mobileOpen ? ' open' : ''}`} id="mobileMenu">
        <span className="mobile-group-label">Products</span>
        {PRODUCTS.map((p) => (
          <Link
            key={p.title}
            className={`mobile-sub${isActive(p.href) ? ' is-active' : ''}`}
            aria-current={isActive(p.href) ? 'page' : undefined}
            href={p.href}
            onClick={() => setMobileOpen(false)}
          >
            {p.title}
          </Link>
        ))}
        <span className="mobile-group-label">Solutions</span>
        {SOLUTIONS.map((s) => (
          <a
            key={s.title}
            className={`mobile-sub${isActive(s.href) ? ' is-active' : ''}`}
            aria-current={isActive(s.href) ? 'page' : undefined}
            href={s.href}
            onClick={() => setMobileOpen(false)}
          >
            {s.title}
          </a>
        ))}
        <span className="mobile-group-label">Case Studies</span>
        {CASE_STUDIES.map((c) => (
          <Link
            key={c.title}
            className={`mobile-sub${isActive(c.href) ? ' is-active' : ''}`}
            aria-current={isActive(c.href) ? 'page' : undefined}
            href={c.href}
            onClick={() => setMobileOpen(false)}
          >
            {c.title}
          </Link>
        ))}
        <Link href="/pricing" className={isActive('/pricing') ? 'is-active' : undefined} aria-current={isActive('/pricing') ? 'page' : undefined} onClick={() => setMobileOpen(false)}>Pricing</Link>
        <Link href="/integrations" className={isActive('/integrations') ? 'is-active' : undefined} aria-current={isActive('/integrations') ? 'page' : undefined} onClick={() => setMobileOpen(false)}>Integration</Link>
        {/* <a href="#features" onClick={() => setMobileOpen(false)}>Resources</a> */}
        <MobileToolsAccordion pathname={pathname} onNav={() => setMobileOpen(false)} />
        <a href="#pricing" onClick={() => setMobileOpen(false)}>Log In</a>
      </div>
    </>
  );
}
