# NEOLEADS — PRICING-TO-PAYMENT FLOW SPECIFICATION
### Full user journey: Plan Selection → Sign Up/Login → Email Verification → Checkout → Payment → Success

**Purpose:** This doc specifies every screen, state, and decision point between a user clicking "Choose [Plan]" on the live pricing page and landing in their dashboard with a paid subscription. Hand this to Claude Code section by section — each screen is self-contained enough to build independently, but the state that must persist across screens is called out explicitly.
**Accent color:** `#6C2BDF` (violet/purple) throughout
**Reference pricing page:** https://neoleadswebsite.vercel.app/pricing (already live — this flow picks up from the "Choose [Plan]" button click)

---

## 0. Flow Overview (read first)

```
Pricing Page
     │
     ▼ (click "Choose [Plan]")
Auth Gate ──────────────┐
     │                  │
  New user          Existing user
     │                  │
     ▼                  ▼
Sign Up Page       Login Page
     │                  │
     ▼                  │
Email Verification      │
     │                  │
     └────────┬─────────┘
              ▼
        Checkout Page
    (plan + add-ons + summary)
              │
              ▼
        Payment Method
        Selection
              │
              ▼
        Payment Details
        Entry
              │
              ▼
        Order Confirmation
        Review (final review
        before charging)
              │
              ▼
        Processing State
              │
        ┌─────┴─────┐
        ▼           ▼
    Success      Failure
     Page       (retry/edit)
        │
        ├──► "Go to Dashboard" (link only —
        │     dashboard itself is out of scope)
        │
        └──► "Download Invoice" (PDF)
```

**Scope boundary for this entire spec:** everything up to and including the Success page is in scope. The dashboard itself is a separate, future build — the Success page's "Go to Dashboard" button just needs to be a working link, nothing more.

**Critical state to carry through the entire flow:** selected plan tier, selected stopper (for Smart/Prime), billing cycle (monthly/yearly), and any add-ons selected — all of this must survive the sign-up/login/verification detour and still be waiting at checkout. Store this in a persisted client-side state (e.g., URL query params + localStorage fallback) keyed to a temporary session/cart ID, not just in-memory React state, since email verification may involve the user leaving the tab entirely to check their inbox.

---

## 1. Entry Point: Plan Selection on Pricing Page

**Trigger:** User drags the slider to their desired plan/stopper, then clicks `Choose Base` / `Choose Pro` / `Choose Smart` / `Choose Prime`.

**On click, capture and persist:**
- `planTier`: "base" | "pro" | "smart" | "prime"
- `stopperIndex`: (only relevant for smart/prime — which of the 4 or 25 stoppers was active)
- `billingCycle`: "monthly" | "yearly"
- `sendVolume`, `verifiedEmailVolume`: the resolved numbers for that stopper (for display later, not re-derived)
- `basePrice`: the resolved price for that stopper

**Action:** Check auth state.
- **If no active session** → route to `/signup?plan=smart&stopper=1&billing=monthly` (query params carry the cart state)
- **If active session exists** → skip auth entirely, route straight to `/checkout?plan=smart&stopper=1&billing=monthly`

---

## 2. Auth Gate

**Screen: Combined Sign Up / Login choice**

This isn't necessarily a separate screen — it can be a single page with a toggle, matching how most modern SaaS checkout flows work (Stripe, Linear, Vercel all do this well).

**Layout:**
- Left side (60%): the auth form itself
- Right side (40%, desktop only — stacks on mobile): a persistent "Order Summary" sidebar showing the plan they selected, so the value they're about to unlock stays visible throughout auth — this reduces drop-off since the user doesn't lose context of what they're signing up for

**Order Summary sidebar (persists through auth, checkout, and payment — build this as one reusable component):**
```
┌─────────────────────────────┐
│ Your Plan                   │
│                              │
│ Smart — Monthly              │
│ 150,000 sends/month          │
│ 50,000 verified emails FREE  │
│                              │
│ $144/month                   │
│                              │
│ [Edit plan →]                │
└─────────────────────────────┘
```
`[Edit plan →]` routes back to the pricing page with the current selection pre-loaded on the slider.

### 2a. Sign Up Form (default state for new users)

**Fields:**
- Full name
- Work email
- Password (with strength indicator)
- Company name (optional at this stage — can be collected post-verification instead to reduce friction)
- Checkbox: `I agree to the Terms of Service and Privacy Policy` (required, unchecked by default)

**Primary CTA:** `Create Account`
**Secondary link (below form):** `Already have an account? Log in →` (toggles to login form, same page, no navigation)

**Social auth options (recommended, above or below the email form with a divider):**
`Continue with Google` · `Continue with Microsoft`
*(If using social auth, skip directly to Section 4 — Checkout — since email is already verified by the provider. Only email/password signups need Section 3.)*

**On submit:**
- Validate email format and password strength client-side before hitting the API
- Create account in a `pending_verification` state
- Send verification email
- Route to Email Verification Pending screen (Section 3)

### 2b. Login Form (toggled state for existing users)

**Fields:**
- Email
- Password
- `Forgot password?` link (small, right-aligned under password field)

**Primary CTA:** `Log In`
**Secondary link:** `New here? Create an account →` (toggles back to sign-up)

**On submit:**
- Authenticate
- If credentials valid → skip straight to Checkout (Section 4), carrying the plan state from query params
- If invalid → inline error under the password field: `"That email and password combination doesn't match. Try again or reset your password."` — never confirm/deny which specific field was wrong, for security

---

## 3. Email Verification

### 3a. Verification Pending Screen

**Shown immediately after sign-up submission.**

**Content:**
```
📧 Check your inbox

We sent a verification link to
{{user_email}}

Click the link in that email to verify
your account and continue to checkout.

Didn't get it? [Resend email] (60s cooldown)

Wrong email? [Go back and edit →]
```

**Order Summary sidebar:** still visible, unchanged, reinforcing "your plan is waiting."

**Behind the scenes:** This screen should poll or use a websocket/webhook to detect verification completion in real time — if the user verifies in another tab, this tab should automatically redirect to checkout without requiring a manual refresh or re-login. This is a meaningful UX detail: don't make the user come back to this exact tab and click something after verifying.

### 3b. Verification Email Content

**Subject line:** `Verify your email to activate your NeoLeads account`
**Body:**
```
Hi {{first_name}},

One click to verify your email and get back to
setting up your Smart plan.

[Verify Email & Continue →]

This link expires in 24 hours. If you didn't
create a NeoLeads account, you can safely ignore
this email.
```

**On link click:** Verifies the email server-side, marks account as `active`, and redirects the browser to `/checkout?plan=smart&stopper=1&billing=monthly` (the same query params that were attached when they first left the pricing page) — **not** to a generic "you're verified!" landing page. Get them straight back into the flow they started.

### 3c. Expired/Invalid Link State

If the user clicks an expired or already-used link:
```
This link has expired or was already used.

[Send a new verification email →]
```

---

## 4. Checkout Page

**This is the most complex screen in the flow — plan confirmation + add-on selection + running price total.**

**Layout: two-column, matching the Order Summary pattern established during auth**

### Left column — Plan & Add-ons selection

**Section 1: Your Plan** *(collapsed summary card, matches what they picked)*
```
┌──────────────────────────────────────┐
│ Smart Plan — Monthly          [Edit] │
│ 150,000 sends · 50,000 verified free │
│                          $144/month  │
└──────────────────────────────────────┘
```
`[Edit]` link routes back to pricing page slider with current state pre-loaded, returns to checkout on re-confirmation.

**Section 2: Add-Ons** *(optional, matches the 5 add-on products from the pricing page)*

Each add-on is a toggleable card — unchecked by default. When toggled on, its own sub-configuration appears (mirroring the exact UI pattern from the pricing page's add-on tabs) and its price is added to the running total live.

```
┌──────────────────────────────────────┐
│ ☐ Zeus — Lead Discovery Credits      │
│   Find verified decision-makers      │
│                                        │
│   [If checked, expand:]              │
│   Credits: [slider: 500–50,000+]     │
│   ○ One-Time   ○ Monthly (Save 17%)  │
│   1,000 leads/month → +$41/month     │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│ ☐ Sendrit — Mailbox Setup            │
│   Buy & configure sending mailboxes  │
│                                        │
│   [If checked, expand:]              │
│   Provider: [Google ▾] [Fresh ▾]     │
│   Quantity: [– 1 +]                  │
│   → +$4.50/mailbox/month + $13/domain│
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│ ☐ Snaarpmail — Deliverability Testing│
│   [Growth $49] [Pro $174] [Export $599]│
│   (radio select, one tier)            │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│ ☐ Verifyrit — Verification Credits   │
│   [slider: 6K–960K credits]          │
│   ○ One-Time   ○ Monthly (Save 17%)  │
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│ ☐ Warmrit — Dedicated Server         │
│   $39/server/month                    │
│   Quantity: [– 1 +]                   │
└──────────────────────────────────────┘
```

**Interaction rule:** Every toggle/slider/quantity change updates the Order Summary total on the right column **instantly**, with a brief highlight animation on the number that changed — this is the single most important interaction on this page, since it's where "the price accumulates" as you specified.

### Right column — Order Summary (sticky, follows scroll)

```
┌─────────────────────────────────┐
│ Order Summary                    │
│                                   │
│ Smart Plan (Monthly)      $144   │
│ Zeus — 1,000 leads/mo       $41  │
│ Warmrit — 1 server          $39  │
│ ─────────────────────────────    │
│ Subtotal                   $224  │
│ Tax (calculated at payment)  —   │
│ ─────────────────────────────    │
│ Total due today            $224  │
│                                   │
│ [Continue to Payment →]          │
│                                   │
│ 🔒 Secure checkout               │
└─────────────────────────────────┘
```

**Billing cycle toggle** should also live here (Monthly / Yearly — Save 17%), since changing it recalculates every line item, not just the base plan.

**Primary CTA:** `Continue to Payment →` — disabled/greyed until at minimum the base plan is confirmed (add-ons are always optional).

---

## 5. Payment Method Selection

**Screen shown after "Continue to Payment."**

**Header:** `How would you like to pay?`

**Payment method cards (grid, 5 options as you specified):**

```
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│   VISA   │ │Mastercard│ │  Stripe  │ │  PayPal  │ │Flutterwave│
└──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────┘
```

**Important implementation note:** Visa and Mastercard aren't payment *processors* — they're card networks. In practice, Stripe is the processor that actually handles Visa/Mastercard card entry. So the real user-facing choice is more like:

- **Card** (accepts Visa, Mastercard, Amex — processed via Stripe) — show Visa/Mastercard/Amex logos as trust marks on this option, not as separate buttons
- **PayPal** (separate OAuth-style redirect flow)
- **Flutterwave** (for African market payment methods — cards, mobile money, bank transfer — relevant given NeoLeads' Lagos-based context)

**Recommended actual card layout:**
```
┌────────────────────────────────────┐
│ 💳 Credit or Debit Card             │
│    Visa · Mastercard · Amex          │
│    Powered by Stripe                 │
└────────────────────────────────────┘
┌────────────────────────────────────┐
│ 🅿️ PayPal                           │
└────────────────────────────────────┘
┌────────────────────────────────────┐
│ 🌍 Flutterwave                      │
│    Cards · Bank Transfer · Mobile   │
│    Money                             │
└────────────────────────────────────┘
```

Selecting one expands the relevant input form inline (not a new page) — keeps the Order Summary visible and avoids losing checkout momentum.

---

## 6. Payment Details Entry

### 6a. Card Payment (Stripe)

**Fields (use Stripe Elements/Payment Element for PCI compliance — never build raw card inputs yourself):**
- Card number
- Expiry
- CVC
- Cardholder name
- Billing address (country, postal code minimum — full address if required by card network for AVS)
- Checkbox: `Save this card for future payments` (checked by default for subscription products)

**Order Summary** remains visible in the sidebar, unchanged.

**Primary CTA:** `Review Order →` (not "Pay Now" yet — per your spec, there's a confirmation review step before the actual charge)

### 6b. PayPal

Clicking PayPal opens PayPal's standard redirect/popup OAuth flow. On successful PayPal authorization, return the user to the NeoLeads checkout with PayPal selected and authorized, then proceed to the same Review step.

### 6c. Flutterwave

Similarly, Flutterwave's hosted payment page or inline widget handles the actual payment method selection (card, bank transfer, mobile money) within its own flow, returning an authorization token to NeoLeads before proceeding to Review.

---

## 7. Order Confirmation / Final Review

**This is the detailed "review before you pay" screen you specifically asked for — full breakdown, no surprises.**

**Header:** `Review your order`

```
┌─────────────────────────────────────────────┐
│ Plan                                          │
│ Smart Plan — Monthly billing                  │
│ 150,000 sends/month · 50,000 verified emails  │
│                                    $144.00     │
│                                                │
│ Add-ons                                       │
│ Zeus — 1,000 leads/month (Monthly)            │
│                                     $41.00     │
│ Warmrit — 1 dedicated server                  │
│                                     $39.00     │
│ ─────────────────────────────────────────     │
│ Subtotal                          $224.00     │
│ Estimated tax                       $8.96     │
│ ─────────────────────────────────────────     │
│ Total due today                   $232.96     │
│                                                │
│ Billed to: Visa ending in 4242                │
│ Next billing date: [date, 1 month from today] │
│                                                │
│ ☐ I understand this is a recurring monthly    │
│   subscription and can be cancelled anytime   │
│   from my dashboard.                          │
│                                                │
│         [← Back]      [Confirm & Pay →]       │
└─────────────────────────────────────────────┘
```

**Important details to get right here:**
- Show exactly which card/method will be charged, with the last 4 digits — no ambiguity
- Show the next billing date explicitly, since this is a recurring subscription, not a one-time purchase
- The confirmation checkbox (recurring billing acknowledgment) should be **required** before the final button becomes clickable — this is both good practice and often a legal requirement depending on jurisdiction (e.g., EU/UK subscription regulations)
- `Confirm & Pay →` is the actual charge-triggering button — everything before this point has been review only

---

## 8. Processing State

**Shown immediately after clicking "Confirm & Pay."**

Brief, unskippable loading state — do not let the user navigate away or double-click during this window.

```
        ⟳ (spinner, violet #6C2BDF)

     Processing your payment...

   Please don't close this window.
```

**Behind the scenes:** This is where the actual charge request goes to Stripe/PayPal/Flutterwave, the subscription record is created, and the account is provisioned. Typical duration: 1–4 seconds for cards, potentially longer for redirect-based methods.

---

## 9. Outcome A: Payment Success

**Header:** `🎉 You're all set!`

```
┌─────────────────────────────────────────┐
│              ✓ (large checkmark,          │
│                 violet #6C2BDF)           │
│                                            │
│         Payment Successful                │
│                                            │
│   Welcome to NeoLeads, {{first_name}}.    │
│   Your Smart plan is now active.          │
│                                            │
│   Order #NL-2026-004821                   │
│   Charged: $232.96 to Visa •••• 4242      │
│                                            │
│   [Go to Dashboard →]  (primary button)   │
│   [Download Invoice ↓]  (secondary link)  │
│                                            │
│   A receipt has also been sent to         │
│   {{user_email}}                          │
└─────────────────────────────────────────┘
```

**Two explicit exit paths, exactly as you specified:**
1. **`Go to Dashboard →`** (primary, filled violet button) — routes to `/dashboard`, the main app
2. **`Download Invoice ↓`** (secondary, outlined/text link) — triggers a PDF download of the invoice immediately, without navigating away from the success page (so a user can download the invoice *and then* still click through to the dashboard, rather than the two being mutually exclusive)

**Invoice PDF should include:** NeoLeads business details, customer billing details, itemized plan + add-ons breakdown (matching the review screen exactly), tax line, total, payment method (last 4 digits), transaction ID, and date — standard invoice compliance fields.

**Also trigger in the background (not visible to user, but must happen):**
- Confirmation email sent with receipt attached
- Account fully provisioned and plan entitlements activated (API access, sending limits, etc. unlocked immediately — don't make them wait)

**Scope note:** `Go to Dashboard →` just needs to be a working link to `/dashboard`. The dashboard itself is a separate, future build — not part of this flow. Nothing past that click needs to be designed or built here.

---

## 10. Outcome B: Payment Failure

**Header:** `⚠️ Payment couldn't be processed`

```
┌─────────────────────────────────────────┐
│              ✕ (red/amber icon)           │
│                                            │
│      Your payment didn't go through       │
│                                            │
│   {{specific_decline_reason if available  │
│      and safe to show, e.g. "Your card    │
│      was declined" — never expose raw     │
│      processor error codes to the user}}  │
│                                            │
│   Nothing has been charged.               │
│                                            │
│   [Try a different payment method →]      │
│   [Edit card details →]                   │
│                                            │
│   Need help? Contact support@neoleads.com │
└─────────────────────────────────────────┘
```

**Critical UX rule:** The user's cart state (plan + add-ons) must NOT be lost on payment failure. Route them back to Section 6 (Payment Details) or Section 5 (Payment Method Selection) with everything else pre-filled — never send a failed payment back to the very beginning of checkout.

---

## 11. Edge Cases & States to Design For

- **User abandons checkout mid-flow and returns later:** Cart state (plan, stopper, add-ons) should persist for a reasonable window (e.g., 24–48 hours) tied to their account, so returning to `/pricing` or `/checkout` restores their selections rather than starting over.
- **User already has an active subscription and selects a new plan:** This isn't a "new purchase" flow — it's a plan change/upgrade flow. The checkout screen should clearly show proration ("You'll be charged a prorated $X today, then $Y/month going forward") rather than treating it as a fresh charge. This may warrant a distinct but related flow — flag to Claude Code as a follow-up spec if needed.
- **Yearly billing selected:** All prices throughout checkout, review, and the success screen should reflect the yearly total (with the 17% discount applied) and clarify it's billed annually, not monthly — avoid any ambiguity about whether "$1,440/year" or "$120/month equivalent" is being charged.
- **Add-on quantity/configuration changes after reaching Payment Method screen:** If the user navigates back to Checkout (Section 4) from a later step to change something, all downstream state (payment method selection, entered card details if using a persistent form) should either be preserved or clearly reset with a notice — don't silently carry stale totals forward.

---

## Build Notes for Claude Code

- **Build the Order Summary sidebar as one reusable component first** — it appears, in slightly different states, on the auth screen, checkout screen, payment screen, and review screen. Getting this component right once saves significant rework.
- **Use Stripe Elements (or Stripe Payment Element) for all card entry** — do not build custom card number/CVC inputs. This is a PCI compliance requirement, not a preference.
- **Persist cart state via URL query params + a server-side session/cart record**, not purely client-side state — the email verification step requires the flow to survive a full page navigation (possibly in a different tab/window from a different device if the user checks email on their phone).
- **The real-time price accumulation on the Checkout page (Section 4) is the most important interaction in this entire flow** — every add-on toggle, slider drag, or quantity change must update the Order Summary total instantly, matching the live-update feel already established on the main pricing page's slider.
- **Never let "Confirm & Pay" be the first time the user sees a full price breakdown** — the Review screen (Section 7) exists specifically so nothing about the final charge is a surprise. This is both good UX and reduces chargeback/dispute risk.
- **Accent color `#6C2BDF`** across: primary CTAs at every step, the success checkmark, active/selected states on payment method cards, the processing spinner, and progress indicators if a step-progress bar is added to the top of the checkout flow.
- **Consider adding a persistent step-progress indicator** (e.g., "Step 2 of 4: Payment") across the checkout/payment/review screens, so users always know how much is left — this reduces abandonment on multi-step checkout flows generally.
- **Scope reminder:** this build ends at the Success page. "Go to Dashboard" only needs to be a working link to `/dashboard` — do not build the dashboard, an onboarding checklist, or anything past that click as part of this task.
