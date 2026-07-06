'use client';

// Auth Gate (Section 2) — a single page with a Sign Up / Log In toggle, no
// navigation between them (matches Stripe/Linear/Vercel checkout auth). Email +
// password only. The Order Summary sidebar stays visible throughout so the user
// never loses sight of what they're unlocking. New email/password signups go to
// verification (Section 3); existing logins skip straight to checkout.

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '../Icon';
import OrderSummary from './OrderSummary';
import { useCart, cartQuery, clearStoredCartId } from '@/lib/checkout/cartClient';
import CheckoutLoading from './CheckoutLoading';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function scorePassword(pw) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return Math.min(s, 3); // 0..3 -> weak/ok/strong
}

export default function AuthClient() {
  const { cart, loading } = useCart();
  const router = useRouter();
  const [mode, setMode] = useState('signup'); // 'signup' | 'login'
  const [form, setForm] = useState({ name: '', email: '', password: '', terms: false });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const strength = useMemo(() => scorePassword(form.password), [form.password]);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  if (loading || !cart) return <CheckoutLoading />;

  const editPlan = () => router.push(`/pricing?${cartQuery(cart)}`);

  const submit = async (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'signup') {
      if (!form.name.trim()) return setError('Please enter your full name.');
      if (!EMAIL_RE.test(form.email)) return setError('Please enter a valid work email.');
      if (form.password.length < 8) return setError('Password must be at least 8 characters.');
      if (!form.terms) return setError('Please accept the Terms of Service to continue.');
    } else {
      if (!EMAIL_RE.test(form.email) || form.password.length < 1)
        return setError('Please enter your email and password.');
    }

    setSubmitting(true);
    try {
      if (mode === 'signup') {
        const res = await fetch('/api/auth/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, cartId: cart.id }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Sign-up failed.');
        // New signup -> email verification (Section 3), carrying cart + demo link.
        const q = new URLSearchParams({ email: data.email, cart: cart.id });
        if (data.verifyPath) q.set('verify', data.verifyPath);
        router.push(`/verify?${q.toString()}`);
      } else {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: form.email, password: form.password, cartId: cart.id }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Login failed.');
        // Existing user -> straight to checkout (Section 2b).
        router.push(`/checkout?${cartQuery(cart)}`);
      }
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  const isSignup = mode === 'signup';

  return (
    <div className="co-grid">
      <div className="co-col-main">
        <div className="co-auth-card">
          <div className="co-auth-head">
            <h1>{isSignup ? 'Create your account' : 'Welcome back'}</h1>
            <p>
              {isSignup
                ? 'Start your NeoLeads subscription in a couple of minutes.'
                : 'Log in to continue to checkout.'}
            </p>
          </div>

          {error && (
            <div className="co-error" role="alert">
              <Icon name="alert-circle" aria-hidden="true" /> {error}
            </div>
          )}

          <form className="co-form" onSubmit={submit} noValidate>
            {isSignup && (
              <div className="co-field">
                <label className="co-label" htmlFor="name">Full name</label>
                <input
                  id="name"
                  className="co-input"
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  placeholder="Jane Cooper"
                  autoComplete="name"
                />
              </div>
            )}

            <div className="co-field">
              <label className="co-label" htmlFor="email">{isSignup ? 'Work email' : 'Email'}</label>
              <input
                id="email"
                type="email"
                className="co-input"
                value={form.email}
                onChange={(e) => set('email', e.target.value)}
                placeholder="you@company.com"
                autoComplete="email"
              />
            </div>

            <div className="co-field">
              <label className="co-label" htmlFor="password">Password</label>
              <div className="co-input-wrap">
                <input
                  id="password"
                  type={showPw ? 'text' : 'password'}
                  className="co-input"
                  value={form.password}
                  onChange={(e) => set('password', e.target.value)}
                  placeholder={isSignup ? 'At least 8 characters' : 'Your password'}
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                />
                <button
                  type="button"
                  className="co-eye"
                  onClick={() => setShowPw((v) => !v)}
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  <Icon name={showPw ? 'eye-off' : 'eye'} />
                </button>
              </div>
              {isSignup && form.password.length > 0 && (
                <>
                  <div className="co-strength" aria-hidden="true">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className={`co-strength-bar${
                          i < strength ? (strength === 1 ? ' on-weak' : strength === 2 ? ' on-ok' : ' on-strong') : ''
                        }`}
                      />
                    ))}
                  </div>
                  <span className="co-strength-label">
                    {['Too short', 'Weak', 'Good', 'Strong'][form.password.length < 8 ? 0 : strength]} password
                  </span>
                </>
              )}
              {!isSignup && (
                <button type="button" className="co-forgot" onClick={() => setError('Password reset is out of scope for this demo.')}>
                  Forgot password?
                </button>
              )}
            </div>

            {isSignup && (
              <div className="co-check-row">
                <input
                  id="terms"
                  type="checkbox"
                  checked={form.terms}
                  onChange={(e) => set('terms', e.target.checked)}
                />
                <label htmlFor="terms">
                  I agree to the <a href="#" onClick={(e) => e.preventDefault()}>Terms of Service</a> and{' '}
                  <a href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a>.
                </label>
              </div>
            )}

            <button type="submit" className="co-submit" disabled={submitting}>
              {submitting ? 'Please wait…' : isSignup ? 'Create Account' : 'Log In'}
              {!submitting && <Icon name="arrow-right" aria-hidden="true" />}
            </button>
          </form>

          <p className="co-toggle-line">
            {isSignup ? 'Already have an account? ' : 'New here? '}
            <button
              type="button"
              className="co-toggle-link"
              onClick={() => {
                setError('');
                setMode(isSignup ? 'login' : 'signup');
              }}
            >
              {isSignup ? 'Log in →' : 'Create an account →'}
            </button>
          </p>
        </div>
      </div>

      <div className="co-col-side">
        <OrderSummary cart={cart} variant="auth" onEditPlan={editPlan} />
      </div>
    </div>
  );
}
