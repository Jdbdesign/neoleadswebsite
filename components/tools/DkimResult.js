import Link from 'next/link';
import Icon from '../Icon';
import ToolResultCard from './ToolResultCard';

// DKIM-specific rendering of the shared 3-state result card. Mirrors
// SpfResult's structure closely — the only genuinely DKIM-specific parts are
// the selector display and the "which selectors did we try" not-found list.
export default function DkimResult({ result }) {
  if (result.status === 'not_found') {
    return (
      <ToolResultCard state="not_found" title="No DKIM Record Found">
        <p>
          We tried the following {result.selectorsTried.length === 1 ? 'selector' : 'common selectors'} and
          found no valid DKIM record at <strong>{result.domain}</strong>:
        </p>
        <p className="tool-result-record tool-result-record--inline">
          {result.selectorsTried.join(', ')}
        </p>
        <p>
          This usually means either DKIM signing isn't enabled on your email provider, or your
          provider uses a custom selector we didn't try. Check your email provider's DKIM setup
          page for your exact selector, then enter it above to check again.
        </p>
        <Link href="/tools/dkim-generator" className="btn-primary tool-result-cta">
          Generate a DKIM Key <Icon name="arrow-right" />
        </Link>
      </ToolResultCard>
    );
  }

  return (
    <ToolResultCard
      state={result.status}
      title={result.status === 'valid' ? 'DKIM Record Found — Valid' : 'DKIM Record Found — Needs Attention'}
    >
      <p className="tool-result-selector">
        Selector: <code>{result.selector}</code>
      </p>
      <code className="tool-result-record">{result.record}</code>

      {result.status === 'valid' ? (
        <ul className="tool-result-facts">
          <li><Icon name="check" /> Your domain has an active DKIM record.</li>
          <li><Icon name="check" /> Key type: {result.keyType.toUpperCase()}</li>
          {result.keyBits && (
            <li><Icon name="check" /> Key length: {result.keyBits}-bit (strong)</li>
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
