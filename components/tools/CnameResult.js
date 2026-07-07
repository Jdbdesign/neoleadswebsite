import Link from 'next/link';
import Icon from '../Icon';
import ToolResultCard from './ToolResultCard';

// CNAME-specific rendering of the shared result card. Deliberately narrow:
// this tool reports where a CNAME points and nothing more — it does not
// attempt to judge whether that target is "correct" for any outreach
// platform. Only two states exist (found / not_found), unlike SPF/DKIM/DMARC's
// three, since a general DNS alias record is either present or it isn't.
export default function CnameResult({ result }) {
  if (result.status === 'not_found') {
    return (
      <ToolResultCard state="not_found" title="No CNAME Record Found">
        <p>
          We couldn't find a CNAME record for <strong>{result.subdomain}</strong>.
        </p>
        <p>
          If you're trying to set up a custom tracking domain for cold email, you'll need to add a
          CNAME record pointing this subdomain to your sending platform's tracking target.
        </p>
      </ToolResultCard>
    );
  }

  return (
    <ToolResultCard state="found" title="CNAME Record Found">
      <p className="tool-result-cname-chain">
        <code>{result.subdomain}</code>
        <Icon name="arrow-right" />
        <span className="tool-result-cname-label">CNAME</span>
        <Icon name="arrow-right" />
        <code>{result.target}</code>
      </p>

      <ul className="tool-result-facts">
        <li><Icon name="check" /> This subdomain has a CNAME record pointing to <code>{result.target}</code>.</li>
      </ul>

      <p>
        This tool only confirms that a CNAME record exists and shows where it points — it doesn't
        know which target your specific outreach platform expects. Compare the target above against
        what your platform's domain setup instructions specify to confirm it's correct.
      </p>

      <p className="tool-result-upsell">
        Setting up a custom tracking domain is part of getting your sending infrastructure right.{' '}
        <Link href="/sendrit">Sendrit</Link> handles mailbox and domain setup, including tracking
        domains, so nothing gets misconfigured along the way.
      </p>
    </ToolResultCard>
  );
}
