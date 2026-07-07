import Link from 'next/link';
import Icon from '../Icon';
import ToolResultCard from './ToolResultCard';

const POLICY_LABEL = {
  reject: 'reject (strongest — unauthenticated mail is rejected outright)',
  quarantine: 'quarantine (failing mail is routed to spam/junk)',
  none: 'none (monitoring mode — no enforcement action is taken)',
};

// DMARC-specific rendering of the shared result card. The `monitoring_only`
// branch (p=none) is the important nuance on this page: it must read as
// informational, not alarmed — this is a common, often deliberate
// configuration, not a mistake. Copy is written to say so explicitly rather
// than just relying on the amber color to imply "not great."
export default function DmarcResult({ result }) {
  if (result.status === 'not_found') {
    return (
      <ToolResultCard state="not_found" title="No DMARC Record Found">
        <p>
          We couldn't find a DMARC record for <strong>{result.domain}</strong>.
        </p>
        <p>
          Without DMARC, your domain doesn't meet Gmail and Yahoo's 2024 bulk sender requirements,
          and there's no policy telling receiving servers what to do if an email fails SPF or DKIM
          checks.
        </p>
        <Link href="/tools/dmarc-record-generator" className="btn-primary tool-result-cta">
          Generate a DMARC Record <Icon name="arrow-right" />
        </Link>
      </ToolResultCard>
    );
  }

  const isStrong = result.status === 'strong_enforcement';

  return (
    <ToolResultCard
      state={result.status}
      title={isStrong ? 'DMARC Record Found — Strong Enforcement' : 'DMARC Record Found — Monitoring Only'}
    >
      <code className="tool-result-record">{result.record}</code>

      {result.multipleRecords && (
        <p className="tool-result-note">
          <Icon name="triangle-alert" /> This domain has {result.records.length} separate DMARC TXT
          records at _dmarc.{result.domain}. Only the first is shown above, but multiple records
          cause validation to fail regardless of content.
        </p>
      )}

      <ul className="tool-result-facts">
        <li>
          {isStrong ? <Icon name="check" /> : <Icon name="circle-alert" />}
          Policy: <code>{POLICY_LABEL[result.policy] || result.policy}</code>
        </li>
        <li><Icon name="check" /> Coverage: {result.pct}% of mail evaluated</li>
        <li>
          {result.ruaConfigured ? <Icon name="check" /> : <Icon name="circle-alert" />}
          Aggregate reports: {result.ruaConfigured ? 'configured' : 'not configured'}
        </li>
        {result.hasDistinctSubdomainPolicy && (
          <li>
            <Icon name="check" /> Subdomain policy differs: <code>sp={result.subdomainPolicy}</code>{' '}
            (subdomains are held to a different standard than the main domain — worth confirming
            that's intentional)
          </li>
        )}
      </ul>

      {isStrong ? (
        <p>
          Your domain has strong DMARC enforcement and meets Gmail/Yahoo sender requirements.
        </p>
      ) : (
        <>
          <p>
            This is a valid, present DMARC record and satisfies Gmail/Yahoo's basic "must exist"
            requirement — this isn't an error. However, <code>p=none</code> takes no enforcement
            action: messages that fail SPF or DKIM are still delivered normally. It's a reasonable
            and common starting point while you review aggregate reports and confirm every
            legitimate sending source is properly authenticated, before moving to{' '}
            <code>p=quarantine</code> or <code>p=reject</code>.
          </p>
          <Link href="/tools/dmarc-record-generator" className="tool-result-secondary-link">
            Learn how to move to enforcement <Icon name="arrow-right" />
          </Link>
        </>
      )}

      {result.issues?.length > 0 && (
        <div className="tool-result-issues">
          <ul>
            {result.issues.map((issue) => (
              <li key={issue.type} className={`tool-issue tool-issue--${issue.severity}`}>
                <Icon name="triangle-alert" />
                <span>{issue.message}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="tool-result-upsell">
        {isStrong ? (
          <>Want to confirm your emails are actually landing in the inbox? <Link href="/snaarpmail">Snaarpmail</Link> monitors deliverability across your whole sending infrastructure.</>
        ) : (
          <>Tightening enforcement safely starts with confirming every sender is authenticated. <Link href="/warmrit">Warmrit</Link> and <Link href="/snaarpmail">Snaarpmail</Link> can help make sure your legitimate mail keeps landing while you do.</>
        )}
      </p>
    </ToolResultCard>
  );
}
