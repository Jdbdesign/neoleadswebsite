'use client';

// Client-side glue: combines DomainSelectorCheckerWidget with the
// DKIM-specific fetch call and result renderer. Same pattern as
// SpfCheckerTool — kept as its own small client component since Server
// Components can't pass functions across the boundary.

import DomainSelectorCheckerWidget from './DomainSelectorCheckerWidget';
import DkimResult from './DkimResult';

async function checkDkimDomain(domain, selector) {
  const res = await fetch('/api/tools/dkim-record-lookup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ domain, selector }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data.result;
}

export default function DkimCheckerTool() {
  return (
    <DomainSelectorCheckerWidget
      domainPlaceholder="example.com"
      secondaryLabel="Selector (optional)"
      secondaryPlaceholder="google"
      helperText="Don't know your selector? Leave it blank — we'll try the most common ones automatically."
      buttonLabel="Check DKIM"
      buttonLoadingLabel="Checking..."
      onCheck={checkDkimDomain}
      renderResult={(result) => <DkimResult result={result} />}
    />
  );
}
