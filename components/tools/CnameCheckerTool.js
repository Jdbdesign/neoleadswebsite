'use client';

// Client-side glue: combines the generic DomainCheckerWidget with the
// CNAME-specific fetch call and result renderer. Same pattern as
// SpfCheckerTool/DkimCheckerTool/DmarcCheckerTool. CNAME needs no selector or
// policy input, so it reuses the plain single-input DomainCheckerWidget.

import DomainCheckerWidget from './DomainCheckerWidget';
import CnameResult from './CnameResult';
import { parseToolApiResponse } from '@/lib/tools/apiClient';

async function checkCnameSubdomain(subdomain) {
  const res = await fetch('/api/tools/cname-checker', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ domain: subdomain }),
  });
  const data = await parseToolApiResponse(res);
  return data.result;
}

export default function CnameCheckerTool() {
  return (
    <DomainCheckerWidget
      label="Enter the subdomain to check"
      placeholder="click.example.com"
      buttonLabel="Check CNAME"
      buttonLoadingLabel="Checking..."
      onCheck={checkCnameSubdomain}
      renderResult={(result) => <CnameResult result={result} />}
    />
  );
}
