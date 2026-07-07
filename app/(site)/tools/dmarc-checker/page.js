import ClientScripts from '@/components/ClientScripts';
import EnterpriseCta from '@/components/EnterpriseCta';
import ToolHero from '@/components/tools/ToolHero';
import DmarcCheckerTool from '@/components/tools/DmarcCheckerTool';
import ToolCrossSell from '@/components/tools/ToolCrossSell';
import ToolHowItWorks from '@/components/tools/ToolHowItWorks';
import ToolEducation from '@/components/tools/ToolEducation';
import ToolScenarios from '@/components/tools/ToolScenarios';
import ToolFinalCta from '@/components/tools/ToolFinalCta';
import ToolFaq from '@/components/tools/ToolFaq';

export const metadata = {
  title: 'Free DMARC Checker Tool | Check Your DMARC Policy',
  description:
    "Check your domain's DMARC record for free. See your policy, enforcement level, and reporting setup with NeoLeads' free DMARC Checker.",
  openGraph: {
    title: 'Free DMARC Checker Tool | Verify Your DMARC Policy',
    description:
      "Instantly check whether your domain has a DMARC record, what policy it enforces, and whether it meets Gmail and Yahoo's 2024 sender requirements.",
  },
};

const FAQ_ITEMS = [
  {
    q: 'What is a DMARC record?',
    a: 'DMARC (Domain-based Message Authentication, Reporting & Conformance) is a DNS TXT record that tells receiving mail servers what action to take when an email fails SPF or DKIM authentication, and provides reporting visibility into who is sending mail using your domain.',
  },
  {
    q: 'What\'s the difference between p=none, p=quarantine, and p=reject?',
    a: 'p=none takes no enforcement action but provides monitoring reports. p=quarantine routes failing messages to spam/junk rather than the inbox. p=reject blocks failing messages outright. Most teams start at p=none to gather visibility, then tighten gradually once they\'ve confirmed all legitimate senders are properly authenticated.',
  },
  {
    q: 'Is p=none a bad result?',
    a: 'Not necessarily. A p=none policy is a valid, intentional starting configuration used for monitoring — it satisfies Gmail and Yahoo\'s basic requirement that a DMARC record exist, and gives you visibility into your sending landscape. It\'s worth flagging that it provides no actual enforcement, but it\'s not an error to have it, especially early on.',
  },
  {
    q: 'Do I need DMARC if I already have SPF and DKIM configured?',
    a: 'Yes. SPF and DKIM check different things about the message itself, but neither tells the receiving server what to do if a check fails. DMARC is the policy layer that makes that decision, and it also requires "alignment" between the SPF/DKIM domain and the visible "From" domain — a check neither SPF nor DKIM performs on its own.',
  },
  {
    q: 'What are DMARC aggregate reports and how do I read them?',
    a: 'Aggregate reports (sent to whatever address is set in the rua= tag) are XML files summarizing which servers sent mail claiming to be from your domain, and whether each one passed or failed SPF/DKIM/alignment checks. Several free and paid DMARC report analyzers exist to turn these into readable dashboards, since raw XML isn\'t easy to review manually at any real volume.',
  },
  {
    q: 'Does my domain need DMARC if I don\'t send bulk email?',
    a: 'Even smaller senders benefit from DMARC, since it protects against domain spoofing regardless of volume. However, Gmail and Yahoo\'s mandatory requirement specifically applies to senders of 5,000+ emails per day to their users — below that threshold, DMARC is strongly recommended but not strictly required by those providers.',
  },
];

export default function DmarcCheckerPage() {
  return (
    <>
      <main className="tool-page">

        {/* ============ SECTION 1 — Hero + the tool itself ============ */}
        <ToolHero
          headline="Free DMARC Checker to Verify Your Domain's Policy"
          subheadline="Check whether your domain has a DMARC record, what policy it enforces, and whether your reporting is set up correctly — all with NeoLeads' free DMARC Checker. Confirm you meet Gmail and Yahoo's sender requirements. No sign-up required — get instant results."
        >
          <DmarcCheckerTool />
        </ToolHero>

        {/* ============ SECTION 2 — Related tools cross-sell ============ */}
        <ToolCrossSell
          header="Complete Your Email Authentication Setup"
          body="DMARC relies on SPF and DKIM being properly configured underneath it. Check the rest of your setup below."
          cards={[
            {
              href: '/tools/spf-checker',
              icon: 'shield',
              title: 'SPF Checker',
              desc: "Verify your domain's SPF record is configured correctly and won't block your own emails.",
              linkLabel: 'Check SPF Record',
            },
            {
              href: '/tools/dkim-record-lookup',
              icon: 'key-round',
              title: 'DKIM Record Lookup',
              desc: 'Check if your DKIM record is set up correctly and being applied to outgoing mail.',
              linkLabel: 'Check DKIM Record',
            },
          ]}
        />

        {/* ============ SECTION 3 — How it works ============ */}
        <ToolHowItWorks
          header="3 Simple Steps to Verify Your DMARC Policy"
          steps={[
            { title: 'Enter Your Domain Name', desc: 'Type your domain into the field above to start the check.' },
            { title: 'Run the Check', desc: 'Click "Check DMARC" and we\'ll query your domain\'s DNS TXT records in real time.' },
            { title: 'Review the Results', desc: 'See your policy level, enforcement strength, and reporting configuration, with specific guidance on what to improve.' },
          ]}
        />

        {/* ============ SECTION 4 — Educational content ============ */}
        <ToolEducation
          header="Understanding DMARC Policies and Enforcement Levels"
          body={
            <>
              DMARC (Domain-based Message Authentication, Reporting &amp; Conformance) is a DNS
              TXT record that tells receiving mail servers what to do when an email fails SPF or
              DKIM authentication — and gives you visibility into who's sending mail using your
              domain, including potential spoofers. DMARC doesn't replace SPF or DKIM; it sits on
              top of them, defining the consequence when either check fails.
              <br /><br />
              <strong>The three policy levels:</strong> <code>p=none</code> (monitoring) takes no
              enforcement action — failing messages are still delivered, but you receive aggregate
              reports showing who's sending mail as your domain. This is the recommended starting
              point. <code>p=quarantine</code> (partial enforcement) routes failing messages to
              spam/junk rather than rejecting them outright — a middle ground between visibility
              and full enforcement. <code>p=reject</code> (full enforcement) rejects failing
              messages outright and is the strongest protection level, recommended only after
              confirming via monitoring reports that all legitimate sending sources are properly
              authenticated. The <code>pct=</code> tag controls what percentage of failing mail the
              policy applies to, allowing a gradual rollout rather than an all-or-nothing switch.
              <br /><br />
              <strong>Why this matters for 2024–2025 sending:</strong> Gmail and Yahoo's bulk
              sender requirements, effective February 2024, require any domain sending 5,000+
              emails per day to their users to have a DMARC record in place — at minimum{' '}
              <code>p=none</code>. A missing DMARC record can result in bulk mail being rejected or
              heavily filtered, regardless of how well SPF and DKIM are configured.
            </>
          }
          bullets={[
            { title: 'p=none (Monitoring)', desc: 'No enforcement action is taken. Failing messages are still delivered normally, but you receive aggregate reports showing who\'s sending mail as your domain — the recommended starting point before tightening enforcement.' },
            { title: 'p=quarantine (Partial Enforcement)', desc: 'Messages failing DMARC checks are typically routed to spam/junk rather than the primary inbox, rather than being rejected outright. A middle ground between visibility and full enforcement.' },
            { title: 'p=reject (Full Enforcement)', desc: 'Messages failing DMARC checks are rejected outright and never delivered. The strongest protection level and recommended end state, once legitimate senders are confirmed authenticated.' },
            { title: 'The pct= Tag', desc: 'Controls what percentage of failing mail the policy applies to, allowing a gradual rollout (e.g., pct=25 applies the policy to only 25% of failing messages) rather than an all-or-nothing switch.' },
          ]}
        />

        {/* ============ SECTION 5 — Real-world scenarios ============ */}
        <ToolScenarios
          header="Real-Life Scenarios Where DMARC Validation Is Critical"
          scenarios={[
            { title: "Meeting Gmail and Yahoo's Bulk Sender Requirements", desc: 'If you send more than 5,000 emails a day to Gmail or Yahoo addresses, a DMARC record is mandatory, not optional, as of February 2024. Even a basic p=none record satisfies this requirement — but many teams don\'t realize their record is missing until deliverability drops sharply.' },
            { title: 'Moving From Monitoring to Enforcement', desc: 'After running p=none for a period and reviewing aggregate reports, many teams are ready to tighten their policy to p=quarantine or p=reject. Doing this without first checking that every legitimate sending source is properly authenticated risks blocking real mail — DMARC reports are the safety check before flipping that switch.' },
            { title: 'Discovering Unauthorized Use of Your Domain', desc: 'DMARC\'s aggregate reporting (the rua= tag) reveals every source claiming to send mail as your domain, including services you may have forgotten about or, in worse cases, active spoofing attempts. Reviewing these reports periodically is one of the few ways to catch unauthorized use of your domain before it becomes a larger problem.' },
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
