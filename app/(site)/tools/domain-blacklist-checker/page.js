import ClientScripts from '@/components/ClientScripts';
import EnterpriseCta from '@/components/EnterpriseCta';
import ToolHero from '@/components/tools/ToolHero';
import BlacklistCheckerTool from '@/components/tools/BlacklistCheckerTool';
import ToolCrossSell from '@/components/tools/ToolCrossSell';
import ToolHowItWorks from '@/components/tools/ToolHowItWorks';
import ToolEducation from '@/components/tools/ToolEducation';
import ToolScenarios from '@/components/tools/ToolScenarios';
import ToolFinalCta from '@/components/tools/ToolFinalCta';
import ToolFaq from '@/components/tools/ToolFaq';

export const metadata = {
  title: 'Free Domain Blacklist Checker | Scan 15 Major Blacklists',
  description:
    "Check if your domain or IP is blacklisted for free. Scan against 15 major spam blacklists instantly with NeoLeads' free Blacklist Checker. Spamhaus not included — see why below.",
  openGraph: {
    title: 'Free Domain Blacklist Checker | Is Your Domain Blacklisted?',
    description:
      'Scan your domain or IP against 15 major email blacklists in seconds. Find out exactly which list flagged you and what to do next.',
  },
};

// Kept in sync with lib/tools/blacklist.js's SPAMHAUS_DISCLAIMER — same
// wording used in the result UI and here in the written page copy, so a
// reader who checks the FAQ before ever running the tool already knows
// Spamhaus isn't included, rather than being surprised by it only after
// getting a result.
const SPAMHAUS_NOTE =
  "This tool doesn't include Spamhaus — the single most significant blacklist — because Spamhaus's free-tier terms restrict its use to non-commercial, small-scale senders. We recommend checking check.spamhaus.org directly as well, especially if you're seeing delivery problems specifically to Outlook or Microsoft 365 addresses.";

const FAQ_ITEMS = [
  {
    q: 'What is a domain or IP blacklist?',
    a: 'A blacklist (or DNSBL) is a database maintained by an independent organization that tracks IPs and domains associated with spam or abusive sending. Receiving mail servers check these lists in real time and may block or filter mail from anything listed.',
  },
  {
    q: 'Why doesn\'t this tool check Spamhaus?',
    a: SPAMHAUS_NOTE,
  },
  {
    q: 'How do I know if a blacklist listing is serious?',
    a: 'It depends heavily on which specific list flagged you. Major, widely-enforced lists like Barracuda and SpamCop can cause real delivery problems since many mail providers and security gateways actively check them. Smaller or more narrowly-used lists may have minimal practical impact. This tool tells you exactly which list(s) flagged you, and classifies each by real-world severity, so you can gauge impact instead of getting a generic yes/no.',
  },
  {
    q: 'How do I get removed from a blacklist?',
    a: "Each blacklist has its own delisting process, typically involving a request form on the blacklist operator's own website, sometimes after confirming the underlying issue has been resolved. Removal is rarely automatic — you usually need to proactively request it once you've fixed whatever caused the listing. This tool links directly to the removal page for each list that flags you.",
  },
  {
    q: "Can I be blacklisted even if I haven't sent any spam myself?",
    a: "Yes. Shared hosting environments, a previous domain owner's sending history, a compromised account, or even another sender on the same IP range can sometimes result in a listing that isn't directly your fault. This is more common with shared or budget hosting/sending infrastructure than with dedicated resources.",
  },
  {
    q: 'How often should I check my blacklist status?',
    a: "Checking before launching a new domain, immediately after any unexplained deliverability drop, and periodically as routine maintenance (especially for high-volume senders) are all reasonable habits. There's no need to check obsessively, but catching a listing early meaningfully shortens how long it affects your sending.",
  },
  {
    q: 'Does a blacklist listing affect my whole domain, or just specific emails?',
    a: 'It depends on whether the listing is IP-based or domain-based. An IP-based listing can affect all mail sent from that IP, regardless of which domain it\'s associated with — which is one reason dedicated sending infrastructure (rather than shared IPs) reduces this risk.',
  },
];

export default function DomainBlacklistCheckerPage() {
  return (
    <>
      <main className="tool-page">

        {/* ============ SECTION 1 — Hero + the tool itself ============ */}
        <ToolHero
          headline="Free Domain Blacklist Checker — Scan 15 Major Lists Instantly"
          subheadline="Check whether your domain or IP address is blacklisted with NeoLeads' free Blacklist Checker. We scan against 15 major spam blacklists and tell you exactly which one flagged you, if any. No sign-up required — get instant results."
        >
          <BlacklistCheckerTool />
          <p className="tool-hero-disclaimer">
            <strong>Heads up:</strong> {SPAMHAUS_NOTE}
          </p>
        </ToolHero>

        {/* ============ SECTION 2 — Related tools cross-sell ============ */}
        <ToolCrossSell
          header="If You're Blacklisted, Check the Rest of Your Setup Too"
          body="Blacklisting is often just one symptom of a broader deliverability issue. Check these next."
          cards={[
            {
              href: '/tools/email-verifier',
              icon: 'badge-check',
              title: 'Email Verifier',
              desc: 'Check whether a single email address is valid and deliverable before you send to it.',
              linkLabel: 'Verify an Email',
            },
            {
              href: '/tools/bounce-rate-calculator',
              icon: 'mail-x',
              title: 'Bounce Rate Calculator',
              desc: 'Calculate your campaign\'s bounce rate and see how it compares to safe sending thresholds.',
              linkLabel: 'Calculate Bounce Rate',
            },
          ]}
        />

        {/* ============ SECTION 3 — How it works ============ */}
        <ToolHowItWorks
          header="3 Simple Steps to Check Your Blacklist Status"
          steps={[
            { title: 'Enter Your Domain or IP', desc: 'Type the domain or IP address you want to check into the field above.' },
            { title: 'Run the Check', desc: 'Click "Check Blacklist" and we\'ll scan against 15 major blacklists in real time.' },
            { title: 'Review the Results', desc: 'See exactly which lists (if any) have flagged you, how severe each listing is, and what to do next.' },
          ]}
        />

        {/* ============ SECTION 4 — Educational content ============ */}
        <ToolEducation
          header="Understanding Blacklists and How They Affect Deliverability"
          body={
            <>
              A blacklist (technically a DNSBL, or DNS-based Blackhole List) is a database
              maintained by an independent organization that tracks IP addresses and domains
              associated with spam, malware, or abusive sending behavior. Receiving mail servers
              around the world consult these lists in real time — when an email arrives, the
              server checks whether the sending IP or domain appears on any blacklist it trusts,
              and may reject the message outright or route it straight to spam based on the
              result.
              <br /><br />
              Not all blacklists carry equal weight. Some are widely trusted and actively enforced
              by major mail providers and security gateways — a listing there can cause
              significant, immediate delivery problems. Others are smaller, more narrowly used, or
              more lenient about removal, and their impact varies considerably depending on which
              receiving servers actually consult them.{' '}
              <strong>Note:</strong> {SPAMHAUS_NOTE}
            </>
          }
          bullets={[
            { title: 'Real-Time Enforcement', desc: 'Many receiving mail servers check blacklist status on every incoming connection, meaning a fresh listing can affect deliverability within minutes, not days.' },
            { title: 'Severity Varies by List', desc: 'A listing on a widely-trusted, actively-enforced blacklist is a serious problem requiring immediate attention. A listing on a smaller, less-enforced list may have minimal practical impact.' },
            { title: 'Both IPs and Domains Can Be Listed', desc: 'Blacklists track both sending IP addresses and sending domains — checking both is important, especially if you\'ve recently changed sending infrastructure or providers.' },
            { title: 'Listings Are Usually Removable', desc: 'Most blacklists have a delisting process once the underlying issue (compromised account, spam complaints, bad list hygiene) has been addressed — but removal isn\'t automatic and often requires proactively requesting it.' },
          ]}
        />

        {/* ============ SECTION 5 — Real-world scenarios ============ */}
        <ToolScenarios
          header="Real-Life Scenarios Where Blacklist Checking Is Critical"
          scenarios={[
            { title: 'A Sudden, Unexplained Deliverability Drop', desc: 'If open rates and replies suddenly fall off a cliff with no obvious change to your campaigns or list, a fresh blacklisting is one of the first things worth ruling out — it\'s a common, invisible cause that has nothing to do with your messaging or targeting.' },
            { title: 'Before Launching a New Sending Domain', desc: 'Occasionally a newly registered or recently purchased domain inherits a blacklist listing from a previous owner. Checking before you start sending from a new domain avoids inheriting someone else\'s reputation problem on day one.' },
            { title: 'After a High Bounce Rate Campaign', desc: 'A campaign that generated an unusually high bounce rate — from a stale or unverified list — is a common trigger for a fresh blacklisting shortly afterward. Checking your status after any high-bounce incident catches the problem before it compounds across further sends.' },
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
