import ClientScripts from '@/components/ClientScripts';
import EnterpriseCta from '@/components/EnterpriseCta';
import ToolHero from '@/components/tools/ToolHero';
import CnameCheckerTool from '@/components/tools/CnameCheckerTool';
import ToolCrossSell from '@/components/tools/ToolCrossSell';
import ToolHowItWorks from '@/components/tools/ToolHowItWorks';
import ToolEducation from '@/components/tools/ToolEducation';
import ToolScenarios from '@/components/tools/ToolScenarios';
import ToolFinalCta from '@/components/tools/ToolFinalCta';
import ToolFaq from '@/components/tools/ToolFaq';

export const metadata = {
  title: 'Free CNAME Checker Tool | Validate DNS & Tracking Domains',
  description:
    "Check your CNAME record for free. Verify your custom tracking domain is correctly configured for cold email with NeoLeads' free CNAME Checker.",
  openGraph: {
    title: 'Free CNAME Checker Tool | Verify Your DNS Setup',
    description:
      "Validate your CNAME record and confirm your custom tracking domain is pointing correctly. Free, instant results — no sign-up required.",
  },
};

const FAQ_ITEMS = [
  {
    q: 'What is a CNAME record?',
    a: "A CNAME (Canonical Name) record is a DNS record that points one domain or subdomain to another domain, acting as an alias. It's a general-purpose DNS mechanism used for many things, including custom tracking domains for cold email platforms.",
  },
  {
    q: 'Is a CNAME record the same as SPF, DKIM, or DMARC?',
    a: "No. SPF, DKIM, and DMARC are specifically email authentication mechanisms. A CNAME record is a general DNS tool most relevant to cold email in the context of custom tracking domains — it isn't part of the authentication chain itself.",
  },
  {
    q: 'Why do I need a custom tracking domain for cold email?',
    a: "Using your outreach platform's default shared tracking domain means your link reputation is tied to every other sender using that same domain. A custom tracking domain, set up via a CNAME record, isolates your own sending reputation and typically improves deliverability.",
  },
  {
    q: 'What should my CNAME record point to?',
    a: "This depends entirely on your outreach platform — each one provides a specific target for you to point your CNAME to during setup. Check your platform's domain configuration settings for the exact value.",
  },
  {
    q: "I set up my CNAME record, why isn't tracking working yet?",
    a: 'DNS changes can take anywhere from a few minutes to 24–48 hours to fully propagate, depending on your DNS provider and TTL (time-to-live) settings. If your CNAME check shows the record is correctly in place but tracking still isn\'t working after 48 hours, verify the target value matches exactly what your platform requires.',
  },
  {
    q: 'Can I use the same tracking domain across multiple sending tools?',
    a: 'This isn\'t recommended. Each outreach platform typically expects its own dedicated CNAME target, and using one tracking domain across multiple tools can cause tracking conflicts or failures.',
  },
];

export default function CnameCheckerPage() {
  return (
    <>
      <main className="tool-page">

        {/* ============ SECTION 1 — Hero + the tool itself ============ */}
        <ToolHero
          headline="Free CNAME Checker to Validate Your DNS Records"
          subheadline="Check whether your CNAME record is correctly configured with NeoLeads' free CNAME Checker — most commonly used to verify a custom tracking domain for cold email campaigns. No sign-up required — get instant results."
        >
          <CnameCheckerTool />
        </ToolHero>

        {/* ============ SECTION 2 — Related tools cross-sell ============ */}
        {/* Links to the generator tools, not the other checkers — this page
            is framed around "setting up sending infrastructure," not
            "here's the rest of the authentication chain" (CNAME isn't part
            of that chain, per the positioning note). */}
        <ToolCrossSell
          header="Protect Your Domain With a Complete Setup"
          body="A tracking domain is only one part of a healthy sending setup. Make sure your core authentication records are in order too."
          cards={[
            {
              href: '/tools/spf-record-generator',
              icon: 'file-code',
              title: 'SPF Record Generator',
              desc: 'Build a correctly formatted SPF record for your domain in seconds.',
              linkLabel: 'Generate SPF Record',
            },
            {
              href: '/tools/dkim-generator',
              icon: 'key-square',
              title: 'DKIM Generator',
              desc: 'Generate a DKIM key pair and the exact DNS record needed to activate it.',
              linkLabel: 'Generate DKIM Record',
            },
          ]}
        />

        {/* ============ SECTION 3 — How it works ============ */}
        <ToolHowItWorks
          header="3 Simple Steps to Verify Your CNAME Record"
          steps={[
            { title: 'Enter Your Subdomain', desc: 'Type the subdomain you want to check (e.g., click.yourdomain.com) into the field above.' },
            { title: 'Run the Check', desc: 'Click "Check CNAME" and we\'ll query the DNS record in real time.' },
            { title: 'Review the Results', desc: 'See exactly where your subdomain is pointing, and whether it matches what you expect.' },
          ]}
        />

        {/* ============ SECTION 4 — Educational content ============ */}
        <ToolEducation
          header="Understanding CNAME Records and Custom Tracking Domains"
          body={
            <>
              A CNAME (Canonical Name) record is a type of DNS record that points one domain or
              subdomain to another, acting as an alias. Unlike SPF, DKIM, and DMARC, a CNAME record
              isn't specifically an email authentication mechanism — it's a general-purpose DNS
              tool used for many things, from pointing a <code>www</code> subdomain to a hosting
              provider, to the specific use case most relevant to cold email:{' '}
              <strong>custom tracking domains.</strong>
              <br /><br />
              When a cold outreach platform tracks whether a recipient opened an email or clicked a
              link, it typically routes that tracking through a specific URL. If every sender uses
              the platform's default shared tracking domain, your emails' link reputation is tied
              to every other sender using that same domain — including senders who may be flagged
              as spam. Setting up your own custom tracking domain via a CNAME record isolates your
              reputation from other senders and is a widely recommended deliverability practice.
            </>
          }
          bullets={[
            { title: 'Domain Aliasing', desc: "A CNAME record lets one subdomain point to another domain entirely, without needing to know or manage the target's underlying IP address." },
            { title: 'Reputation Isolation', desc: 'A custom tracking domain via CNAME means your link-tracking reputation is separate from every other sender on a shared platform domain.' },
            { title: 'Branded Links', desc: "Custom tracking domains also make tracked links look more trustworthy to recipients — a link through click.yourcompany.com looks more legitimate than one through a generic third-party tracking domain." },
            { title: 'Easy Migration', desc: 'If you switch cold email platforms, updating a single CNAME record redirects your tracking domain to the new provider, without needing to change anything else in your sending setup.' },
          ]}
        />

        {/* ============ SECTION 5 — Real-world scenarios ============ */}
        <ToolScenarios
          header="Real-Life Scenarios Where CNAME Validation Is Critical"
          scenarios={[
            { title: 'Setting Up a Custom Tracking Domain for the First Time', desc: 'When configuring a new cold outreach platform, most providers ask you to add a CNAME record pointing a subdomain (like click. or track.) to their tracking infrastructure. Verifying this record is correctly in place before launching a campaign confirms your open/click tracking will work and your reputation is properly isolated.' },
            { title: 'Switching Cold Email Platforms', desc: "When migrating from one outreach tool to another, your CNAME record needs to be updated to point to the new platform's tracking target. A leftover CNAME pointing to your old provider can cause tracking to silently fail, or in some cases cause tracked links to route through a domain you no longer control." },
            { title: "Diagnosing Why Link Tracking Isn't Working", desc: "If open or click tracking suddenly stops reporting data, a misconfigured or missing CNAME record is one of the first things worth checking — it's a common, easy-to-overlook cause that has nothing to do with the campaign content itself." },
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
