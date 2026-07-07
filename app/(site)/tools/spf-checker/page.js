import ClientScripts from '@/components/ClientScripts';
import EnterpriseCta from '@/components/EnterpriseCta';
import ToolHero from '@/components/tools/ToolHero';
import SpfCheckerTool from '@/components/tools/SpfCheckerTool';
import ToolCrossSell from '@/components/tools/ToolCrossSell';
import ToolHowItWorks from '@/components/tools/ToolHowItWorks';
import ToolEducation from '@/components/tools/ToolEducation';
import ToolScenarios from '@/components/tools/ToolScenarios';
import ToolFinalCta from '@/components/tools/ToolFinalCta';
import ToolFaq from '@/components/tools/ToolFaq';

export const metadata = {
  title: 'Free SPF Checker Tool | Verify Your SPF Record Instantly',
  description:
    "Check your domain's SPF record for free with NeoLeads' SPF Checker. Confirm it's valid, correctly formatted, and won't block your own emails.",
  openGraph: {
    title: 'Free SPF Checker Tool | Verify Your SPF Record',
    description:
      "Validate your SPF record with NeoLeads' free SPF Checker. Confirm your authorized senders are configured correctly and improve email deliverability instantly.",
  },
};

const FAQ_ITEMS = [
  {
    q: 'What is an SPF record?',
    a: 'An SPF (Sender Policy Framework) record is a DNS TXT record that lists which mail servers are authorized to send email on behalf of your domain. It helps receiving mail servers verify that an email claiming to be from your domain actually came from an approved source.',
  },
  {
    q: 'How do I check if my domain has an SPF record?',
    a: 'Enter your domain into the SPF Checker above and click "Check SPF." The tool will query your domain\'s DNS TXT records in real time and tell you whether a valid SPF record exists, and flag any issues if it finds one.',
  },
  {
    q: 'What does "too many DNS lookups" mean in an SPF record?',
    a: 'SPF records have a hard limit of 10 DNS lookups total, including nested lookups from include mechanisms. Exceeding this limit causes the SPF check to fail (a "permerror"), even if the record looks otherwise correct. If your record is close to or over this limit, consider consolidating your authorized senders or using an SPF flattening service.',
  },
  {
    q: "What's the difference between ~all, -all, and +all in an SPF record?",
    a: 'These are qualifiers that tell receiving servers how strictly to enforce the SPF policy. -all (hard fail) tells servers to reject mail from unauthorized senders outright. ~all (soft fail) tells servers to accept but flag/mark unauthorized mail as suspicious. +all allows any server to send as your domain and should almost never be used — it defeats the purpose of having SPF at all.',
  },
  {
    q: 'Can I have more than one SPF record?',
    a: 'No — a domain should only ever have one SPF record. Having multiple SPF TXT records on the same domain causes SPF validation to fail entirely, even if each individual record is valid. If you need to authorize multiple senders, combine them into a single record using multiple include mechanisms.',
  },
  {
    q: 'Do I need SPF if I already have DKIM and DMARC set up?',
    a: 'Yes. SPF, DKIM, and DMARC work together, not as substitutes for each other. SPF authorizes sending servers, DKIM verifies message integrity with a cryptographic signature, and DMARC tells receiving servers what to do if either check fails. All three are recommended for full email authentication, and major providers like Gmail and Yahoo have required them for bulk senders since 2024.',
  },
];

export default function SpfCheckerPage() {
  return (
    <>
      <main className="tool-page">

        {/* ============ SECTION 1 — Hero + the tool itself ============ */}
        <ToolHero
          headline="Free SPF Checker to Verify Your Email Authentication"
          subheadline="Check and validate your domain's SPF record with NeoLeads' free SPF Checker. Confirm your authorized senders are set up correctly and reduce the risk of spoofing and deliverability issues. No sign-up required — get instant results."
        >
          <SpfCheckerTool />
        </ToolHero>

        {/* ============ SECTION 2 — Related tools cross-sell ============ */}
        <ToolCrossSell
          header="Protect Your Domain With a Complete Authentication Setup"
          body="An SPF record alone isn't the full picture. DKIM and DMARC work alongside SPF to fully authenticate your domain and protect it from spoofing. Check the rest of your setup below."
          cards={[
            {
              href: '/tools/dkim-record-lookup',
              icon: 'key-round',
              title: 'DKIM Record Lookup',
              desc: 'Check if your DKIM record is set up correctly and being applied to outgoing mail.',
              linkLabel: 'Check DKIM Record',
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
          header="3 Simple Steps to Verify Your SPF Record"
          steps={[
            { title: 'Enter Your Domain Name', desc: 'Type your domain into the field above to start the check.' },
            { title: 'Run the Check', desc: 'Click "Check SPF" and we\'ll query your domain\'s DNS TXT records in real time.' },
            { title: 'Review the Results', desc: "See whether your SPF record is valid, missing, or misconfigured, with specific guidance on what to fix if something's wrong." },
          ]}
        />

        {/* ============ SECTION 4 — Educational content ============ */}
        <ToolEducation
          header="Understanding SPF Records and Why They Matter"
          body="SPF (Sender Policy Framework) is a DNS TXT record that lists which mail servers are authorized to send email on behalf of your domain. When a receiving mail server gets an email claiming to be from your domain, it checks the SPF record to confirm the sending server is actually on the approved list. Without a correctly configured SPF record, your domain is more vulnerable to spoofing, and legitimate emails you send are more likely to be flagged as suspicious or land in spam."
          bullets={[
            { title: 'Sender Authorization', desc: 'SPF explicitly lists which mail servers and services are allowed to send email as your domain, blocking unauthorized senders from impersonating you.' },
            { title: 'Spam Prevention', desc: 'A valid SPF record signals to inbox providers that your emails come from a legitimate, authorized source — directly improving your chances of landing in the primary inbox.' },
            { title: 'Domain Protection', desc: 'Without SPF, anyone can send emails that appear to come from your domain, damaging your reputation and putting your recipients at risk of phishing attempts sent in your name.' },
            { title: 'Multi-Service Support', desc: "Most businesses send email through multiple services — your own mail server, a marketing platform, a cold outreach tool. SPF's include mechanism lets you authorize all of them under one record." },
          ]}
        />

        {/* ============ SECTION 5 — Real-world scenarios ============ */}
        <ToolScenarios
          header="Real-Life Scenarios Where SPF Validation Is Critical"
          scenarios={[
            { title: 'Adding a New Sending Tool', desc: 'When you connect a new outreach platform, marketing tool, or CRM that sends email on your behalf, that service needs to be added to your SPF record. Forgetting this step is one of the most common causes of a sudden, unexplained drop in deliverability right after adopting a new tool.' },
            { title: 'Migrating Email Providers', desc: "Switching from one email provider to another (e.g., Google Workspace to Microsoft 365, or vice versa) requires updating your SPF record to reflect the new provider's servers. An outdated SPF record left over from a previous provider can cause legitimate emails to fail authentication." },
            { title: 'Running Cold Outreach at Scale', desc: "If you're sending outbound campaigns through a dedicated sending tool, that tool's servers must be explicitly authorized in your SPF record. Missing this authorization is one of the fastest ways to see high bounce rates and poor inbox placement on an otherwise well-built campaign." },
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
