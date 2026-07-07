'use client';

// Generic domain-input tool widget — the reusable interactive centerpiece for
// every free tool page that works by looking something up for a domain
// (SPF Checker, DMARC Checker, Blacklist Checker, CNAME Checker, ...).
//
// This component owns ONLY the input/button/loading/error state machine. It
// knows nothing about SPF, DMARC, or any other tool-specific result shape —
// the caller passes an `onCheck(domain)` async function and a
// `renderResult(result)` render function, so dropping this into the next
// tool page is a matter of swapping those two props, not rebuilding the UI.

import { useState } from 'react';
import Icon from '../Icon';

export default function DomainCheckerWidget({
  label = 'Enter your domain name',
  placeholder = 'example.com',
  buttonLabel = 'Check',
  buttonLoadingLabel = 'Checking...',
  onCheck,
  renderResult,
}) {
  const [domain, setDomain] = useState('');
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
      const data = await onCheck(domain.trim());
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
        <label className="tool-widget-label" htmlFor="tool-domain-input">
          {label}
        </label>
        <div className="tool-widget-row">
          <input
            id="tool-domain-input"
            className="tool-widget-input"
            type="text"
            inputMode="url"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder={placeholder}
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            disabled={status === 'loading'}
          />
          <button
            type="submit"
            className="btn-primary tool-widget-btn"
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
        </div>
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
