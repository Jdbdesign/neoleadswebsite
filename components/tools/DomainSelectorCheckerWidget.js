'use client';

// Two-input variant of DomainCheckerWidget, for tools that need a domain PLUS
// a secondary identifier to run a real lookup — DKIM Record Lookup is the
// first case (domain + optional selector). Mirrors DomainCheckerWidget's
// state machine and markup conventions exactly (idle/loading/done/error, same
// class naming scheme) so it reads as a natural sibling rather than a
// one-off. Future two-input tools can reuse this directly.

import { useState } from 'react';
import Icon from '../Icon';

export default function DomainSelectorCheckerWidget({
  domainPlaceholder = 'example.com',
  secondaryLabel = 'Selector (optional)',
  secondaryPlaceholder = 'google',
  helperText,
  buttonLabel = 'Check',
  buttonLoadingLabel = 'Checking...',
  onCheck,
  renderResult,
}) {
  const [domain, setDomain] = useState('');
  const [secondary, setSecondary] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | done | error
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!domain.trim() || status === 'loading') return;
    setStatus('loading');
    setError(null);
    setResult(null);
    try {
      const data = await onCheck(domain.trim(), secondary.trim());
      setResult(data);
      setStatus('done');
    } catch (err) {
      setError(err?.message || 'Something went wrong. Please try again.');
      setStatus('error');
    }
  }

  return (
    <div className="tool-widget">
      <form className="tool-widget-form" onSubmit={handleSubmit}>
        <div className="tool-widget-fields">
          <div className="tool-widget-field">
            <label className="tool-widget-label" htmlFor="tool-domain-input">
              Enter your domain name
            </label>
            <input
              id="tool-domain-input"
              className="tool-widget-input"
              type="text"
              inputMode="url"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder={domainPlaceholder}
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              disabled={status === 'loading'}
            />
          </div>
          <div className="tool-widget-field tool-widget-field--secondary">
            <label className="tool-widget-label" htmlFor="tool-selector-input">
              {secondaryLabel}
            </label>
            <input
              id="tool-selector-input"
              className="tool-widget-input"
              type="text"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder={secondaryPlaceholder}
              value={secondary}
              onChange={(e) => setSecondary(e.target.value)}
              disabled={status === 'loading'}
            />
          </div>
        </div>

        {helperText && <p className="tool-widget-helper">{helperText}</p>}

        <button
          type="submit"
          className="btn-primary tool-widget-btn tool-widget-btn--full"
          disabled={status === 'loading' || !domain.trim()}
        >
          {status === 'loading' ? (
            <>
              <Icon name="loader-circle" className="tool-spin" />
              {buttonLoadingLabel}
            </>
          ) : (
            buttonLabel
          )}
        </button>
      </form>

      {status === 'error' && (
        <div className="tool-widget-error" role="alert">
          <Icon name="circle-x" />
          <span>{error}</span>
        </div>
      )}

      {status === 'done' && result && (
        <div className="tool-widget-result">{renderResult(result)}</div>
      )}
    </div>
  );
}
