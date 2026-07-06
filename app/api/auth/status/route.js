// Verification-status poll (Section 3a). The pending screen hits this so that
// when the user clicks the link in another tab/device, this tab detects the
// flip to `active` and auto-redirects to checkout — no manual refresh needed.

import { NextResponse } from 'next/server';
import { getUser } from '@/lib/checkout/store';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const email = request.nextUrl.searchParams.get('email');
  const user = getUser(email);
  return NextResponse.json({ status: user?.status || 'unknown', verified: user?.status === 'active' });
}
