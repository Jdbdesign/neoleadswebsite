import Link from 'next/link';
import Icon from '../Icon';
import ToolResultCard from './ToolResultCard';

// SSL-specific rendering of the shared result card.
//
// Per the content spec's request for a design call: "no HTTPS at all"
// (reason: NO_HTTPS or TIMEOUT) and "handshake worked but the cert is
// broken" (EXPIRED / hostname mismatch / self-signed / untrusted) are
// DIFFERENT problems needing different fixes — but both stay inside the
// single red "invalid" visual state rather than becoming a 4th state, with
// `reason` driving which copy renders. This keeps the 3-state color system
// consistent with every other tool page while still being accurate about
// what's actually wrong and what to do about it.
function formatDate(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

const NO_HTTPS_REASONS = new Set(['NO_HTTPS', 'TIMEOUT']);

export default function SslResult({ result }) {
  if (result.status === 'invalid') {
    const isNoHttps = NO_HTTPS_REASONS.has(result.reason);

    return (
      <ToolResultCard state="invalid" title={isNoHttps ? 'No HTTPS Found' : 'SSL Certificate Issue Detected'}>
        {isNoHttps ? (
          <>
            <p>
              We couldn't complete an HTTPS connection to <strong>{result.domain}</strong>.
            </p>
            <p className="tool-result-note">
              <Icon name="triangle-alert" /> {result.reasonMessage}
            </p>
            <p>
              This is different from an expired certificate — this domain either isn't set up for
              HTTPS at all, or didn't respond. It needs a certificate issued for the first time (or
              a check that the site is actually reachable), rather than a renewal.
            </p>
          </>
        ) : (
          <>
            <p>
              We found a problem with this site's SSL certificate:
            </p>
            <p className="tool-result-note">
              <Icon name="triangle-alert" /> {result.reasonMessage}
            </p>
            {(result.subject || result.issuer) && (
              <ul className="tool-result-facts">
                {result.subject && <li><Icon name="circle-alert" />Issued to: <code>{result.subject}</code></li>}
                {result.issuer && <li><Icon name="circle-alert" />Issued by: <code>{result.issuer}</code></li>}
              </ul>
            )}
            <p>
              Prospects clicking a link to this site right now will see a "Your connection is not
              private" warning in their browser — likely to stop them from proceeding, and to make
              your entire campaign look untrustworthy. Fix this before your next send.
            </p>
          </>
        )}
        <p className="tool-result-upsell">
          A broken link destination undermines a campaign the same way a deliverability problem
          does. <Link href="/sendrit">Sendrit</Link> and <Link href="/snaarpmail">Snaarpmail</Link>{' '}
          can help make sure the rest of your sending setup holds up too.
        </p>
      </ToolResultCard>
    );
  }

  const isExpiringSoon = result.status === 'expiring_soon';
  const validFrom = formatDate(result.validFrom);
  const validTo = formatDate(result.validTo);

  return (
    <ToolResultCard
      state={result.status}
      title={isExpiringSoon ? 'SSL Certificate Valid — Expiring Soon' : 'SSL Certificate Valid'}
    >
      <ul className="tool-result-facts">
        <li><Icon name="check" />Issued to: <code>{result.subject}</code></li>
        <li><Icon name="check" />Issued by: <code>{result.issuer}</code></li>
        {validFrom && <li><Icon name="check" />Valid from: {validFrom}</li>}
        {validTo && (
          <li>
            {isExpiringSoon ? <Icon name="circle-alert" /> : <Icon name="check" />}
            Expires: {validTo} ({result.daysRemaining} day{result.daysRemaining === 1 ? '' : 's'} remaining)
          </li>
        )}
      </ul>

      {isExpiringSoon ? (
        <p>
          Your certificate is still valid, but renews in less than 2 weeks. If it lapses before
          renewal, visitors clicking your campaign links will see a security warning instead of
          your page.
        </p>
      ) : (
        <p>
          Your certificate is valid and your site will show the secure padlock to visitors.
        </p>
      )}

      <p className="tool-result-upsell">
        {isExpiringSoon ? (
          <>Worth a calendar reminder before it lapses. <Link href="/sendrit">Sendrit</Link> and{' '}
          <Link href="/snaarpmail">Snaarpmail</Link> can help make sure the rest of your sending
          setup stays just as reliable.</>
        ) : (
          <>Want the rest of your outbound infrastructure just as solid? <Link href="/sendrit">Sendrit</Link>{' '}
          and <Link href="/snaarpmail">Snaarpmail</Link> handle mailbox and domain setup end to end.</>
        )}
      </p>
    </ToolResultCard>
  );
}
