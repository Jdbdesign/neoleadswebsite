import Link from 'next/link';
import Icon from '../Icon';
import ToolResultCard from './ToolResultCard';

// SPF-specific rendering of the shared 3-state result card. This is the part
// that's genuinely tool-specific — everything else (the card shell, the
// input widget, the color system) is shared with future tool pages.
export default function SpfResult({ result }) {
  if (result.status === 'not_found') {
    return (
      <ToolResultCard state="not_found" title="No SPF Record Found">
        <p>
          We couldn't find an SPF record for <strong>{result.domain}</strong>. Without SPF, your
          domain is more vulnerable to spoofing, and your emails may be more likely to land in spam.
        </p>
        <Link href="/tools/spf-record-generator" className="btn-primary tool-result-cta">
          Generate an SPF Record <Icon name="arrow-right" />
        </Link>
      </ToolResultCard>
    );
  }

  const includeCount = result.mechanismSummary?.include || 0;

  return (
    <ToolResultCard
      state={result.status}
      title={result.status === 'valid' ? 'SPF Record Found — Valid' : 'SPF Record Found — Needs Attention'}
    >
      <code className="tool-result-record">{result.record}</code>

      {result.multipleRecords && (
        <p className="tool-result-note">
          <Icon name="triangle-alert" /> This domain has {result.records.length} separate SPF TXT
          records. Only the first is shown above, but multiple records cause SPF validation to fail
          regardless of content.
        </p>
      )}

      {result.status === 'valid' ? (
        <ul className="tool-result-facts">
          <li><Icon name="check" /> Your domain has a properly configured SPF record.</li>
          <li><Icon name="check" /> DNS lookups used: {result.lookupCount} of {result.lookupLimit} allowed</li>
          {includeCount > 0 && (
            <li><Icon name="check" /> Authorized senders: {includeCount} include mechanism{includeCount === 1 ? '' : 's'}</li>
          )}
          {result.qualifier && (
            <li><Icon name="check" /> Qualifier: <code>{result.qualifier}</code> ({result.qualifierLabel})</li>
          )}
        </ul>
      ) : (
        <div className="tool-result-issues">
          <p className="tool-result-issues-label">Issues detected:</p>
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
        {result.status === 'warning' ? (
          <>Deliverability issues like this often go hand-in-hand with poor inbox placement. <Link href="/warmrit">Warmrit</Link> can help rebuild sender reputation while you fix the record above.</>
        ) : (
          <>Want to confirm your emails are actually landing in the inbox? <Link href="/snaarpmail">Snaarpmail</Link> monitors deliverability across your whole sending infrastructure.</>
        )}
      </p>
    </ToolResultCard>
  );
}
