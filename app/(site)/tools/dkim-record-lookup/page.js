import ClientScripts from '@/components/ClientScripts';
import EnterpriseCta from '@/components/EnterpriseCta';
import ToolHero from '@/components/tools/ToolHero';
import DkimCheckerTool from '@/components/tools/DkimCheckerTool';
import ToolCrossSell from '@/components/tools/ToolCrossSell';
import ToolHowItWorks from '@/components/tools/ToolHowItWorks';
import ToolEducation from '@/components/tools/ToolEducation';
import ToolScenarios from '@/components/tools/ToolScenarios';
import ToolFinalCta from '@/components/tools/ToolFinalCta';
import ToolFaq from '@/components/tools/ToolFaq';

export const metadata = {
  title: 'Free DKIM Record Lookup Tool | Check Your DKIM Setup',
  description:
    "Look up and validate your domain's DKIM record for free. Confirm your DKIM signature is active and correctly configured with NeoLeads' DKIM Checker.",
  openGraph: {
    title: 'Free DKIM Record Lookup Tool | Verify Your DKIM Signature',
    description:
      "Check whether your DKIM record exists and is valid. NeoLeads' free DKIM Lookup tool helps you confirm your emails are cryptographically signed and trusted.",
  },
};

const FAQ_ITEMS = [
  {
    q: 'What is a DKIM record?',
    a: 'A DKIM (DomainKeys Identified Mail) record is a DNS TXT record containing a public cryptographic key. It allows receiving mail servers to verify a digital signature attached to your outgoing emails, confirming the message genuinely came from your domain and wasn\'t altered in transit.',
  },
  {
    q: 'What is a DKIM selector, and why do I need one to check my record?',
    a: 'A selector is a label that identifies which specific DKIM key to look up, since a domain can have multiple DKIM keys for different sending services. The record lives at selector._domainkey.yourdomain.com — without the selector, there\'s no way to know which specific subdomain to query. If you don\'t know yours, this tool will automatically try the most common selectors used by major providers.',
  },
  {
    q: 'Where do I find my DKIM selector?',
    a: 'Check your email service provider\'s DKIM or "email authentication" setup page — it\'s almost always displayed there when you enable DKIM signing. Common selectors include google (Google Workspace), selector1/selector2 (Microsoft 365), and provider-specific selectors for marketing or outreach platforms.',
  },
  {
    q: 'Why does my DKIM check show "no record found" even though I have DKIM enabled?',
    a: 'This usually means your provider uses a custom selector that wasn\'t in our automatic check list. Look up your exact selector in your provider\'s settings and enter it manually in the selector field to check again.',
  },
  {
    q: "What's a safe DKIM key length?",
    a: '2048-bit RSA keys are the current recommended standard. 1024-bit keys are increasingly considered weak and some providers have begun deprecating support for them — if your check shows a 1024-bit key, consider regenerating with 2048-bit for better long-term security and deliverability.',
  },
  {
    q: 'Do I need DKIM if I already have SPF set up?',
    a: 'Yes. SPF and DKIM check different things — SPF verifies which servers are authorized to send as your domain, while DKIM verifies the message itself hasn\'t been altered and genuinely originated from an authorized source. Both are recommended together, alongside DMARC, for full authentication.',
  },
];

export default function DkimRecordLookupPage() {
  return (
    <>
      <main className="tool-page">

        {/* ============ SECTION 1 — Hero + the tool itself ============ */}
        <ToolHero
          headline="Free DKIM Record Lookup to Verify Your Email Signature"
          subheadline="Check whether your domain's DKIM record is active and correctly configured with NeoLeads' free DKIM Lookup tool. Confirm your emails are cryptographically signed, reducing the risk of spoofing and improving deliverability. No sign-up required — get instant results."
        >
          <DkimCheckerTool />
        </ToolHero>

        {/* ============ SECTION 2 — Related tools cross-sell ============ */}
        <ToolCrossSell
          header="Complete Your Email Authentication Setup"
          body="DKIM works alongside SPF and DMARC to fully authenticate your domain. Check the rest of your setup below."
          cards={[
            {
              href: '/tools/spf-checker',
              icon: 'shield',
              title: 'SPF Checker',
              desc: "Verify your domain's SPF record is configured correctly and won't block your own emails.",
              linkLabel: 'Check SPF Record',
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
          header="3 Simple Steps to Verify Your DKIM Record"
          steps={[
            { title: 'Enter Your Domain (and Selector, if You Know It)', desc: "Type your domain into the field above. If you know your DKIM selector, add it too — if not, leave it blank." },
            { title: 'Run the Check', desc: 'Click "Check DKIM." If no selector was provided, we\'ll automatically try the most common ones used by major email providers.' },
            { title: 'Review the Results', desc: "See whether a valid DKIM record was found, along with its key strength, and specific guidance if something needs fixing." },
          ]}
        />

        {/* ============ SECTION 4 — Educational content ============ */}
        {/* Selector explainer is the most important copy on this page —
            rendered in full, not compressed, per the content spec. */}
        <ToolEducation
          header="Understanding DKIM Records and Selectors"
          body={
            <>
              DKIM (DomainKeys Identified Mail) adds a cryptographic signature to your outgoing
              emails, allowing the receiving mail server to verify that the message genuinely came
              from your domain and wasn't altered in transit. Unlike SPF, which lives at your
              domain's root, a DKIM record lives at a specific subdomain called a{' '}
              <strong>selector</strong> — formatted as{' '}
              <code>selector._domainkey.yourdomain.com</code>. The selector is essentially a label
              that lets you run multiple DKIM keys at once (for example, one for your main email
              provider and a different one for a marketing tool), each independently verifiable.
              <br /><br />
              <strong>Where to find your DKIM selector:</strong> Your email service provider's
              admin panel almost always shows it during DKIM setup — look for a section called
              "DKIM," "Email Authentication," or "Custom Domain Signing." Google Workspace
              typically uses <code>google</code>, Microsoft 365 often uses a selector like{' '}
              <code>selector1</code> or <code>selector2</code>, and most cold outreach or
              marketing platforms will display their specific selector when you set up domain
              authentication.
            </>
          }
          bullets={[
            { title: 'Message Integrity', desc: "DKIM's cryptographic signature confirms your email content wasn't tampered with between when it was sent and when it was received." },
            { title: 'Sender Verification', desc: "A valid DKIM signature proves the email genuinely originated from your domain's authorized systems, not a spoofed source." },
            { title: 'Deliverability Boost', desc: 'Major inbox providers weigh DKIM authentication heavily when deciding whether to place an email in the primary inbox or filter it as suspicious.' },
            { title: 'Multiple Keys, One Domain', desc: 'The selector system lets you run separate DKIM keys for different sending services under the same domain, so you can authenticate your main email, marketing platform, and outreach tool independently.' },
          ]}
        />

        {/* ============ SECTION 5 — Real-world scenarios ============ */}
        <ToolScenarios
          header="Real-Life Scenarios Where DKIM Validation Is Critical"
          scenarios={[
            { title: 'Setting Up a New Email Provider', desc: 'When migrating to a new email provider or connecting a new sending tool, DKIM signing needs to be explicitly enabled and its selector published in your DNS. Skipping this step means your emails go out unsigned, immediately weakening your authentication posture even if SPF is set up correctly.' },
            { title: 'Rotating DKIM Keys for Security', desc: "Security best practice recommends periodically rotating DKIM keys. If you've recently rotated keys but the old selector's record is still active (or the new one hasn't propagated), some emails may fail DKIM validation during the transition — worth checking after any key rotation." },
            { title: 'Running Multiple Sending Tools Under One Domain', desc: "If you're sending from your primary email provider and a separate cold outreach platform under the same domain, each needs its own DKIM selector properly configured. Missing DKIM on the outreach tool specifically — while your main email works fine — is a common, hard-to-spot cause of poor campaign deliverability." },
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
