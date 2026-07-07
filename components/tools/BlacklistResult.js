import Link from 'next/link';
import Icon from '../Icon';
import ToolResultCard from './ToolResultCard';
import { CHECKED_ZONE_COUNT, SPAMHAUS_DISCLAIMER } from '@/lib/tools/blacklist';

// Blacklist-specific rendering of the shared result card.
//
// The "clean" state deliberately does NOT read as an unqualified all-clear.
// Per product direction: the headline is scoped ("Clean Across N Major
// Blacklists," not just "Clean"), and the Spamhaus disclaimer renders in the
// SAME card, at the SAME font weight/size as the "what was checked" facts
// list — not smaller, not greyed out, not a footnote — so it competes for
// attention with the good news rather than losing to it by default. This
// same disclaimer line also renders on listed_minor/listed_major, since the
// gap applies regardless of what our 15 zones found.
export default function BlacklistResult({ result }) {
  if (result.status === 'error') {
    return (
      <ToolResultCard state="not_found" title="Couldn't Complete This Check">
        <p>{result.errorMessage}</p>
      </ToolResultCard>
    );
  }

  const isClean = result.status === 'clean';
  const isMajor = result.status === 'listed_major';
  const checkedLabel = `${result.checkedCount} of ${CHECKED_ZONE_COUNT} major blacklists`;

  return (
    <ToolResultCard
      state={result.status}
      title={
        isClean
          ? `Clean Across ${result.checkedCount} Major Blacklists`
          : `Listed on ${result.listings.length} Blacklist${result.listings.length === 1 ? '' : 's'}${isMajor ? ' — Action Needed' : ''}`
      }
    >
      {result.resolvedFrom && (
        <p className="tool-result-note tool-result-note--info">
          <Icon name="circle-alert" /> <strong>{result.resolvedFrom.domain}</strong> resolves to{' '}
          <code>{result.resolvedFrom.ip}</code> — that's the IP we checked.
          {result.resolvedFrom.otherIps.length > 0 && (
            <> This domain also resolves to {result.resolvedFrom.otherIps.length} other IP
            {result.resolvedFrom.otherIps.length === 1 ? '' : 'es'}, which weren't checked in this pass.</>
          )}
        </p>
      )}

      {!isClean && (
        <div className="tool-result-issues">
          <p className="tool-result-issues-label">Your domain is flagged on:</p>
          <ul>
            {result.listings.map((l) => (
              <li key={l.name} className={`tool-issue tool-issue--${l.severity === 'high' ? 'high' : 'low'}`}>
                <Icon name={l.severity === 'high' ? 'circle-x' : 'triangle-alert'} />
                <span>
                  <strong>{l.name}</strong> ({l.severity === 'high' ? 'high impact — widely enforced' : 'lower impact — limited enforcement'})
                  {l.removalUrl && (
                    <>
                      {' — '}
                      <a href={l.removalUrl} target="_blank" rel="noopener noreferrer">See removal steps</a>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {isClean && (
        <ul className="tool-result-facts">
          <li><Icon name="check" />Checked against {checkedLabel}. Not found on any of them.</li>
        </ul>
      )}

      {/* Spamhaus disclaimer — always visible, same weight as the facts/
          issues list above, regardless of clean/minor/major status. */}
      <p className="tool-result-disclaimer">
        <Icon name="circle-alert" /> {SPAMHAUS_DISCLAIMER}
      </p>

      {result.failedZones.length > 0 && (
        <p className="tool-result-note">
          <Icon name="triangle-alert" /> {result.failedZones.length} list
          {result.failedZones.length === 1 ? '' : 's'} ({result.failedZones.join(', ')}) didn't
          respond in time and couldn't be checked this round.
        </p>
      )}

      {isMajor ? (
        <div className="tool-result-major-cta">
          <p>
            These are major blacklists actively used by large mail providers to block or heavily
            filter incoming mail. This is very likely contributing to any deliverability problems
            you're seeing.
          </p>
          <div className="tool-result-major-cta-buttons">
            <Link href="/warmrit#continuous-protection" className="btn-primary tool-result-cta">
              Recover With Warmrit's Reputation Mode <Icon name="arrow-right" />
            </Link>
            <Link href="/case-studies/the-deliverability-rescue" className="tool-result-secondary-link">
              Read the Deliverability Rescue case study <Icon name="arrow-right" />
            </Link>
          </div>
        </div>
      ) : (
        <p className="tool-result-upsell">
          {isClean ? (
            <>Want to catch a fresh listing the moment it happens, not after it hurts a campaign? <Link href="/snaarpmail">Snaarpmail</Link> monitors deliverability and reputation signals continuously.</>
          ) : (
            <>Even a minor listing is worth addressing before it compounds. <Link href="/warmrit">Warmrit</Link> can help rebuild and protect sender reputation while you work through removal.</>
          )}
        </p>
      )}
    </ToolResultCard>
  );
}
