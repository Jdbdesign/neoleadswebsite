'use client';

// Client-side glue: combines the generic DomainCheckerWidget with the
// DMARC-specific fetch call and result renderer. Same pattern as
// SpfCheckerTool and DkimCheckerTool — kept as its own small client
// component since Server Components can't pass functions across the
// boundary. DMARC needs no selector (unlike DKIM), so it reuses the plain
// single-input DomainCheckerWidget, same as SPF Checker.

import DomainCheckerWidget from './DomainCheckerWidget';
import DmarcResult from './DmarcResult';

async function checkDmarcDomain(domain) {
  const res = await fetch('/api/tools/dmarc-checker', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ domain }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data.result;
}

export default function DmarcCheckerTool() {
  return (
    <DomainCheckerWidget
      placeholder="example.com"
      buttonLabel="Check DMARC"
      buttonLoadingLabel="Checking..."
      onCheck={checkDmarcDomain}
      renderResult={(result) => <DmarcResult result={result} />}
    />
  );
}
