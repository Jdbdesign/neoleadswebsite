'use client';

// Client-side glue: combines the generic DomainCheckerWidget with the
// blacklist-specific fetch call and result renderer. Same pattern as the
// other five tools' *CheckerTool.js wrappers. Accepts either a domain or a
// bare IPv4 address (the backend normalizes/branches on that), so the
// widget's placeholder/label reflect both accepted input types.

import DomainCheckerWidget from './DomainCheckerWidget';
import BlacklistResult from './BlacklistResult';
import { parseToolApiResponse } from '@/lib/tools/apiClient';

async function checkBlacklistTarget(target) {
  const res = await fetch('/api/tools/domain-blacklist-checker', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ domain: target }),
  });
  const data = await parseToolApiResponse(res);
  return data.result;
}

export default function BlacklistCheckerTool() {
  return (
    <DomainCheckerWidget
      label="Enter your domain or IP address"
      placeholder="example.com"
      buttonLabel="Check Blacklist"
      buttonLoadingLabel="Scanning..."
      onCheck={checkBlacklistTarget}
      renderResult={(result) => <BlacklistResult result={result} />}
    />
  );
}
