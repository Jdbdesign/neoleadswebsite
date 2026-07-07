'use client';

// Client-side glue: combines the generic DomainCheckerWidget with the
// SSL-specific fetch call and result renderer. Same pattern as the other
// four tools' *CheckerTool.js wrappers. No selector or policy input needed,
// so this reuses the plain single-input DomainCheckerWidget.

import DomainCheckerWidget from './DomainCheckerWidget';
import SslResult from './SslResult';

async function checkSslDomain(domain) {
  const res = await fetch('/api/tools/ssl-checker', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ domain }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data.result;
}

export default function SslCheckerTool() {
  return (
    <DomainCheckerWidget
      label="Enter your website URL"
      placeholder="example.com"
      buttonLabel="Check SSL"
      buttonLoadingLabel="Checking..."
      onCheck={checkSslDomain}
      renderResult={(result) => <SslResult result={result} />}
    />
  );
}
