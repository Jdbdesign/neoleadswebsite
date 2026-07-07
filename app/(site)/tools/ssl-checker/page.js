import ClientScripts from '@/components/ClientScripts';
import EnterpriseCta from '@/components/EnterpriseCta';
import ToolHero from '@/components/tools/ToolHero';
import SslCheckerTool from '@/components/tools/SslCheckerTool';
import ToolCrossSell from '@/components/tools/ToolCrossSell';
import ToolHowItWorks from '@/components/tools/ToolHowItWorks';
import ToolEducation from '@/components/tools/ToolEducation';
import ToolScenarios from '@/components/tools/ToolScenarios';
import ToolFinalCta from '@/components/tools/ToolFinalCta';
import ToolFaq from '@/components/tools/ToolFaq';

export const metadata = {
  title: 'Free SSL Checker Tool | Verify Certificate Status Instantly',
  description:
    "Check your website's SSL certificate status and expiration for free. Make sure your campaign links don't scare prospects away with security warnings.",
  openGraph: {
    title: 'Free SSL Checker Tool | Protect Every Link You Send',
    description:
      "Verify your SSL certificate is valid and not close to expiring — before a broken link destination undermines your next campaign. Free, instant results.",
  },
};

const FAQ_ITEMS = [
  {
    q: 'What does an SSL certificate do?',
    a: 'An SSL certificate encrypts the connection between a visitor\'s browser and a website, and enables the "https://" and padlock icon that browsers use as a trust indicator. Without a valid certificate, browsers display an active security warning rather than just omitting the padlock.',
  },
  {
    q: 'Why should I check SSL certificates for a cold email tool?',
    a: "Every link in a cold outreach campaign — landing pages, booking links, case studies — depends on the destination's SSL certificate being valid. A broken certificate turns a successful click into a browser security warning, undermining the trust a well-personalized email just built.",
  },
  {
    q: 'How do I know when my SSL certificate expires?',
    a: 'Enter your domain into the SSL Checker above — it will show the exact expiration date and how many days remain. Most certificate providers also send renewal reminder emails, but those are easy to miss if sent to an unmonitored inbox.',
  },
  {
    q: 'My certificate shows as valid, but visitors still see a warning. Why?',
    a: "This usually indicates a certificate chain issue — the certificate itself may be valid, but intermediate certificates required to fully verify it might be missing or misconfigured on the server. This is a more advanced diagnostic than this tool's scope; a full certificate chain audit tool or your hosting provider's support team can help resolve chain-specific issues.",
  },
  {
    q: 'Does SSL certificate status affect email deliverability directly?',
    a: 'Not typically the sending domain\'s deliverability directly, but it affects the destination pages your campaigns link to. Some security-conscious email filters and corporate firewalls do factor in link destination reputation, including SSL status, when scoring an email as safe or suspicious.',
  },
  {
    q: 'How often should I check my SSL certificate status?',
    a: "If you're using auto-renewing certificates (common with Let's Encrypt and most modern hosting), periodic spot-checks — especially before launching a major campaign — are a reasonable habit, since auto-renewal can silently fail without an obvious alert.",
  },
];

export default function SslCheckerPage() {
  return (
    <>
      <main className="tool-page">

        {/* ============ SECTION 1 — Hero + the tool itself ============ */}
        <ToolHero
          headline="Free SSL Checker to Protect Every Link You Send"
          subheadline="Check your website's SSL certificate status with NeoLeads' free SSL Checker. Confirm the pages you're linking to in your campaigns won't greet prospects with a security warning at the exact moment they click through. No sign-up required — get instant results."
        >
          <SslCheckerTool />
        </ToolHero>

        {/* ============ SECTION 2 — Related tools cross-sell ============ */}
        <ToolCrossSell
          header="Make Sure the Rest of Your Setup Is Solid Too"
          body="A broken link destination isn't the only thing that can undermine a well-personalized campaign. Check your core sending authentication too."
          cards={[
            {
              href: '/tools/domain-blacklist-checker',
              icon: 'shield-alert',
              title: 'Domain Blacklist Checker',
              desc: 'Scan your sending domain against 80+ major blacklists in seconds.',
              linkLabel: 'Check Blacklist Status',
            },
            {
              href: '/tools/dmarc-checker',
              icon: 'shield-check',
              title: 'DMARC Checker',
              desc: "See your DMARC policy and whether it's enforced, monitored, or missing entirely.",
              linkLabel: 'Check DMARC Record',
            },
          ]}
        />

        {/* ============ SECTION 3 — How it works ============ */}
        <ToolHowItWorks
          header="3 Simple Steps to Verify Your SSL Certificate"
          steps={[
            { title: 'Enter Your Website URL', desc: "Type the domain or URL you're linking to in your campaigns into the field above." },
            { title: 'Run the Check', desc: 'Click "Check SSL" and we\'ll verify the certificate in real time.' },
            { title: 'Review the Results', desc: "See whether your certificate is valid, how long until it expires, and what to fix if there's a problem." },
          ]}
        />

        {/* ============ SECTION 4 — Educational content ============ */}
        <ToolEducation
          header="Understanding SSL Certificates and Why They Matter for Outreach"
          body={
            <>
              An SSL certificate encrypts the connection between a visitor's browser and your
              website, and its presence is what displays the padlock icon and{' '}
              <code>"https://"</code> in a browser's address bar. Every modern browser actively
              checks certificate validity — and when a certificate is expired, misconfigured, or
              missing entirely, browsers show a prominent warning page before letting the visitor
              proceed, rather than a subtle icon change.
              <br /><br />
              For cold outreach specifically, this matters more than it might seem. Every link in a
              campaign — a landing page, a calendar booking link, a case study, even an unsubscribe
              link — is a moment where a recipient's trust in your message gets tested against the
              actual experience of clicking through. A personalized, well-researched email can
              generate a genuine click, only for a broken SSL certificate on the destination page to
              make the whole thing look like a phishing attempt.
            </>
          }
          bullets={[
            { title: 'Encryption', desc: "SSL certificates encrypt data passed between a visitor's browser and your server, protecting any information submitted on your page (like a booking form)." },
            { title: 'Trust Signal', desc: 'The padlock icon and "https://" prefix are one of the most recognized trust signals on the web — their absence, or an active warning in place of them, immediately raises suspicion.' },
            { title: 'Browser Warnings', desc: 'Modern browsers display a full-page warning (not just a missing icon) when a certificate is expired or invalid, actively discouraging visitors from proceeding.' },
            { title: 'Automatic Renewal Risk', desc: 'Many certificates auto-renew, but renewal can silently fail due to DNS changes, expired payment methods, or server misconfiguration — regular checks catch this before it becomes a live problem during an active campaign.' },
          ]}
        />

        {/* ============ SECTION 5 — Real-world scenarios ============ */}
        <ToolScenarios
          header="Real-Life Scenarios Where SSL Validation Is Critical"
          scenarios={[
            { title: 'Launching a Campaign With a New Landing Page', desc: "Before sending a campaign that links to a newly built landing page, checking that its SSL certificate is properly issued and active takes seconds — and avoids the embarrassing scenario of driving your best-performing campaign's traffic straight into a browser security warning." },
            { title: 'A Certificate Renewal Silently Failed', desc: "Auto-renewal is common but not foolproof — a DNS change, an expired billing method on the certificate provider's account, or a server misconfiguration can cause a renewal to fail without anyone noticing until a visitor reports the warning (or worse, until nobody reports it and prospects just quietly bounce off the page)." },
            { title: 'Using a Third-Party Booking or Landing Page Tool', desc: "If your campaign links to a page hosted on a third-party tool (a calendar booking service, a landing page builder) using a custom domain, that custom domain needs its own valid SSL certificate — a common point of failure when custom domains are connected but the certificate step gets missed during setup." },
          ]}
        />

        {/* ============ SECTION 6 — Enterprise CTA (shared component) ============ */}
        <EnterpriseCta />

        {/* Section 7 (testimonials) intentionally omitted — placeholder-only per spec */}

        {/* ============ SECTION 8 — Final CTA ============ */}
        <ToolFinalCta
          header="Powerful automated workflows that drive sales."
          subheadline="Try NeoLeads' AI-led outbound system today."
        />

        {/* ============ SECTION 9 — FAQ ============ */}
        <ToolFaq items={FAQ_ITEMS} />

      </main>
      <ClientScripts />
    </>
  );
}
