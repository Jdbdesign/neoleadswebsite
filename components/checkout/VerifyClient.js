'use client';

// Email Verification Pending (Section 3a). Polls the server for verification
// status so that when the user clicks the link — in this tab, another tab, or
// on their phone — the flow auto-redirects to checkout with no manual return.
// Also handles the expired/invalid-link state (Section 3c).

import { useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Icon from '../Icon';

export default function VerifyClient() {
  const params = useSearchParams();
  const router = useRouter();
  const email = params.get('email') || 'your email';
  const cartId = params.get('cart') || '';
  const verifyPath = params.get('verify') || ''; // demo-only convenience link
  const expired = params.get('state') === 'expired';

  const [cooldown, setCooldown] = useState(0);
  const [resent, setResent] = useState(false);
  const redirected = useRef(false);

  // Poll verification status (Section 3a real-time detection).
  useEffect(() => {
    if (expired || !email) return undefined;
    const check = async () => {
      try {
        const res = await fetch(`/api/auth/status?email=${encodeURIComponent(email)}`);
        const data = await res.json();
        if (data.verified && !redirected.current) {
          redirected.current = true;
          router.push(`/checkout?cart=${cartId}`);
        }
      } catch {
        /* keep polling */
      }
    };
    check();
    const id = setInterval(check, 3000);
    return () => clearInterval(id);
  }, [email, cartId, expired, router]);

  // Resend cooldown timer (60s).
  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const id = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(id);
  }, [cooldown]);

  const resend = () => {
    setResent(true);
    setCooldown(60);
    // DEMO-MODE: no mail is sent; the original verification link is still valid.
  };

  if (expired) {
    return (
      <div className="co-col-main" style={{ maxWidth: 480, margin: '0 auto' }}>
        <div className="co-verify">
          <div className="co-verify-icon"><Icon name="link-2-off" aria-hidden="true" /></div>
          <h1>Link expired or already used</h1>
          <p>This verification link has expired or was already used. Request a fresh one to continue.</p>
          <div className="co-verify-actions">
            <button className="co-resend" onClick={() => router.push(`/signup?cart=${cartId}`)}>
              Send a new verification email →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="co-col-main" style={{ maxWidth: 480, margin: '0 auto' }}>
      <div className="co-verify">
        <div className="co-verify-icon"><Icon name="mail" aria-hidden="true" /></div>
        <h1>Check your inbox</h1>
        <p>
          We sent a verification link to <span className="co-verify-email">{email}</span>.
          Click it to verify your account and continue to checkout.
        </p>

        <div className="co-poll" aria-live="polite">
          <span className="co-dot" aria-hidden="true" /> Waiting for verification…
        </div>

        <div className="co-verify-actions">
          <button className="co-resend" onClick={resend} disabled={cooldown > 0}>
            {cooldown > 0 ? `Resend email (${cooldown}s)` : resent ? 'Resend email' : "Didn't get it? Resend email"}
          </button>
          <button className="co-linkbtn" onClick={() => router.push(`/signup?cart=${cartId}`)}>
            Wrong email? Go back and edit →
          </button>
        </div>

        {verifyPath && (
          <div className="co-demo-hint">
            <Icon name="info" aria-hidden="true" /> Demo mode — no real email is sent.
            <a href={verifyPath}>Open the verification link →</a>
            <div style={{ marginTop: 6 }}>
              (Open it in a new tab to watch this screen auto-redirect once verified.)
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
