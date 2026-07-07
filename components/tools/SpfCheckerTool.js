'use client';

// Client-side glue: combines the generic DomainCheckerWidget with the
// SPF-specific fetch call and result renderer. Kept as its own small client
// component (rather than passing functions as props from the server-component
// page) since Server Components can't pass functions across the boundary to
// Client Components. Each future tool page gets its own equally-small
// `<Tool>CheckerTool.js` wired the same way — DomainCheckerWidget itself stays
// fully generic.

import DomainCheckerWidget from './DomainCheckerWidget';
import SpfResult from './SpfResult';

async function checkSpfDomain(domain) {
  const res = await fetch('/api/tools/spf-checker', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ domain }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data.result;
}

export default function SpfCheckerTool() {
  return (
    <DomainCheckerWidget
      placeholder="example.com"
      buttonLabel="Check SPF"
      buttonLoadingLabel="Checking..."
      onCheck={checkSpfDomain}
      renderResult={(result) => <SpfResult result={result} />}
    />
  );
}
