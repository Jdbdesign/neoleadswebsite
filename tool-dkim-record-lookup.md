# DKIM RECORD LOOKUP — Tool Page Content
### NeoLeads Free Tools Series — Tool Page #2

**Page slug:** /tools/dkim-record-lookup
**Reference structure:** Same template established by tool-spf-checker.md (itself derived from Smartlead's CNAME Checker page)
**Accent color:** `#6C2BDF` (violet/purple)
**Nav category:** Email Authentication Tools

---

## 0. Positioning Note (read first)

**The key technical difference from SPF Checker that changes this page's design:** an SPF record lives at a domain's root and is easy to look up with just a domain name. A DKIM record does **not** — it lives at a specific subdomain called a *selector* (e.g., `google._domainkey.example.com`), and there's no single standard place to find it. Without knowing the selector, there's no DNS record to query at all.

This means the tool needs **two inputs, not one**: the domain AND the selector. Most users won't know their selector off the top of their head, so the page needs to briefly explain where to find it (their email service provider's DKIM setup page almost always shows it) and, ideally, the tool should attempt a list of common selectors automatically (`google`, `default`, `selector1`, `selector2`, `k1`, `mail`, `dkim`) as a fallback if the user doesn't provide one, before asking them to look it up manually.

**Get this right or the tool is actively unhelpful** — a DKIM lookup tool that requires a selector without explaining what that is, or without trying common ones first, will just confuse most non-technical visitors and make them bounce. This page's educational content (Section 4) needs to carry more weight than SPF Checker's did, specifically explaining selectors clearly.

**Soft upsell:** same as SPF Checker — Warmrit and Snaarpmail, since a missing or misconfigured DKIM signature is a direct deliverability problem.

---

## 1. SEO Metadata

**Title tag** (≤60 char):
`Free DKIM Record Lookup Tool | Check Your DKIM Setup`

**Meta description** (≤160 char):
`Look up and validate your domain's DKIM record for free. Confirm your DKIM signature is active and correctly configured with NeoLeads' DKIM Checker.`

**OG title:** `Free DKIM Record Lookup Tool | Verify Your DKIM Signature`
**OG description:** `Check whether your DKIM record exists and is valid. NeoLeads' free DKIM Lookup tool helps you confirm your emails are cryptographically signed and trusted.`

**Primary keywords:** DKIM checker, DKIM record lookup, DKIM validator, check DKIM record, free DKIM lookup tool
**Secondary keywords:** DKIM selector, what is a DKIM selector, DKIM record example, DKIM setup check, DKIM signature verification

---

## SECTION 0 — Navigation
**Active nav highlight:** Tools → Email Authentication Tools → DKIM Record Lookup

---

## SECTION 1 — Hero + The Tool Itself

**Headline:**
# Free DKIM Record Lookup to Verify Your Email Signature

**Subheadline:**
Check whether your domain's DKIM record is active and correctly configured with NeoLeads' free DKIM Lookup tool. Confirm your emails are cryptographically signed, reducing the risk of spoofing and improving deliverability. No sign-up required — get instant results.

**The tool interface:**

```
┌─────────────────────────────────────────────────────┐
│  Enter your domain name          Selector (optional) │
│  ┌─────────────────────┐        ┌─────────────────┐ │
│  │ example.com          │        │ google            │ │
│  └─────────────────────┘        └─────────────────┘ │
│                                                        │
│  Don't know your selector? Leave it blank — we'll     │
│  try the most common ones automatically.              │
│                                                        │
│                    ┌────────────────┐                │
│                    │ Check DKIM     │                │
│                    └────────────────┘                │
└─────────────────────────────────────────────────────┘
```

**Result states to design for:**

**✅ Valid DKIM record found:**
```
✓ DKIM Record Found — Valid
Selector: google

v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC...

Your domain has an active DKIM record.
Key type: RSA
Key length: 2048-bit (strong)
```

**⚠️ DKIM record found but has issues:**
```
⚠ DKIM Record Found — Needs Attention
Selector: default

v=DKIM1; k=rsa; p=MIGfMA0...

Issues detected:
• Key length appears to be 1024-bit — shorter keys are
  more vulnerable and increasingly rejected by major
  providers. Consider regenerating with a 2048-bit key.
```

**❌ No DKIM record found (common selectors tried):**
```
✗ No DKIM Record Found

We tried the following common selectors and found no
valid DKIM record at this domain:
google, default, selector1, selector2, k1, mail, dkim

This usually means either:
• DKIM signing isn't enabled on your email provider, or
• Your provider uses a custom selector we didn't try

Check your email provider's DKIM setup page for your
exact selector, then enter it above to check again.

[Generate a DKIM Key →] (links to DKIM Generator tool)
```

**Trust bar (below the tool):**
`Trusted by [X]+ Businesses, from Best agencies to Fortune 500 Companies`
`[PLACEHOLDER — logo grid, omit until real logos exist]`

---

## SECTION 2 — Related Tools Cross-Sell

**Header:**
## Complete Your Email Authentication Setup

**Body:**
DKIM works alongside SPF and DMARC to fully authenticate your domain. Check the rest of your setup below.

**Card 1 — SPF Checker**
`Shield` icon
*Verify your domain's SPF record is configured correctly and won't block your own emails.*
`Check SPF Record →`

**Card 2 — DMARC Checker**
`ShieldCheck` icon
*See your DMARC policy and whether it's enforced, monitored, or missing entirely.*
`Check DMARC Record →`

---

## SECTION 3 — How It Works

**Header:**
## 3 Simple Steps to Verify Your DKIM Record

**Step 1 — Enter Your Domain (and Selector, if You Know It)**
Type your domain into the field above. If you know your DKIM selector, add it too — if not, leave it blank.

**Step 2 — Run the Check**
Click "Check DKIM." If no selector was provided, we'll automatically try the most common ones used by major email providers.

**Step 3 — Review the Results**
See whether a valid DKIM record was found, along with its key strength, and specific guidance if something needs fixing.

---

## SECTION 4 — Educational Content

**Header:**
## Understanding DKIM Records and Selectors

**Body:**
DKIM (DomainKeys Identified Mail) adds a cryptographic signature to your outgoing emails, allowing the receiving mail server to verify that the message genuinely came from your domain and wasn't altered in transit. Unlike SPF, which lives at your domain's root, a DKIM record lives at a specific subdomain called a **selector** — formatted as `selector._domainkey.yourdomain.com`. The selector is essentially a label that lets you run multiple DKIM keys at once (for example, one for your main email provider and a different one for a marketing tool), each independently verifiable.

**Where to find your DKIM selector:** Your email service provider's admin panel almost always shows it during DKIM setup — look for a section called "DKIM," "Email Authentication," or "Custom Domain Signing." Google Workspace typically uses `google`, Microsoft 365 often uses a selector like `selector1` or `selector2`, and most cold outreach or marketing platforms will display their specific selector when you set up domain authentication.

**Bullet points (checkmark icons):**

✓ **Message Integrity:** DKIM's cryptographic signature confirms your email content wasn't tampered with between when it was sent and when it was received.

✓ **Sender Verification:** A valid DKIM signature proves the email genuinely originated from your domain's authorized systems, not a spoofed source.

✓ **Deliverability Boost:** Major inbox providers weigh DKIM authentication heavily when deciding whether to place an email in the primary inbox or filter it as suspicious.

✓ **Multiple Keys, One Domain:** The selector system lets you run separate DKIM keys for different sending services under the same domain, so you can authenticate your main email, marketing platform, and outreach tool independently.

---

## SECTION 5 — Real-World Scenarios

**Header:**
## Real-Life Scenarios Where DKIM Validation Is Critical

**Scenario 1 — Setting Up a New Email Provider**
When migrating to a new email provider or connecting a new sending tool, DKIM signing needs to be explicitly enabled and its selector published in your DNS. Skipping this step means your emails go out unsigned, immediately weakening your authentication posture even if SPF is set up correctly.

**Scenario 2 — Rotating DKIM Keys for Security**
Security best practice recommends periodically rotating DKIM keys. If you've recently rotated keys but the old selector's record is still active (or the new one hasn't propagated), some emails may fail DKIM validation during the transition — worth checking after any key rotation.

**Scenario 3 — Running Multiple Sending Tools Under One Domain**
If you're sending from your primary email provider and a separate cold outreach platform under the same domain, each needs its own DKIM selector properly configured. Missing DKIM on the outreach tool specifically — while your main email works fine — is a common, hard-to-spot cause of poor campaign deliverability.

---

## SECTION 6 — Enterprise CTA Band
*(Reuse the same component from pricing, integrations, and SPF Checker pages)*

**Header:** `Let's build your intelligent enterprise outreach engine`
**Subheadline:** `Get an AI-native operating system for your enterprise sales team.`
**CTA:** `Book a Demo`

---

## SECTION 7 — Customer Testimonials
`[PLACEHOLDER SECTION — omit entirely until real customer testimonials exist.]`

---

## SECTION 8 — Final CTA

**Header:** `Powerful automated workflows that drive sales.`
**Subheadline:** `Try NeoLeads' AI-led outbound system today.`
**CTAs:** `View Pricing Plans` · `Start Your Free Trial`

---

## SECTION 9 — FAQ

**Q: What is a DKIM record?**
A DKIM (DomainKeys Identified Mail) record is a DNS TXT record containing a public cryptographic key. It allows receiving mail servers to verify a digital signature attached to your outgoing emails, confirming the message genuinely came from your domain and wasn't altered in transit.

**Q: What is a DKIM selector, and why do I need one to check my record?**
A selector is a label that identifies which specific DKIM key to look up, since a domain can have multiple DKIM keys for different sending services. The record lives at `selector._domainkey.yourdomain.com` — without the selector, there's no way to know which specific subdomain to query. If you don't know yours, this tool will automatically try the most common selectors used by major providers.

**Q: Where do I find my DKIM selector?**
Check your email service provider's DKIM or "email authentication" setup page — it's almost always displayed there when you enable DKIM signing. Common selectors include `google` (Google Workspace), `selector1`/`selector2` (Microsoft 365), and provider-specific selectors for marketing or outreach platforms.

**Q: Why does my DKIM check show "no record found" even though I have DKIM enabled?**
This usually means your provider uses a custom selector that wasn't in our automatic check list. Look up your exact selector in your provider's settings and enter it manually in the selector field to check again.

**Q: What's a safe DKIM key length?**
2048-bit RSA keys are the current recommended standard. 1024-bit keys are increasingly considered weak and some providers have begun deprecating support for them — if your check shows a 1024-bit key, consider regenerating with 2048-bit for better long-term security and deliverability.

**Q: Do I need DKIM if I already have SPF set up?**
Yes. SPF and DKIM check different things — SPF verifies which servers are authorized to send as your domain, while DKIM verifies the message itself hasn't been altered and genuinely originated from an authorized source. Both are recommended together, alongside DMARC, for full authentication.

---

## SECTION 10 — Footer
*(Same footer structure as the rest of the site)*

---

## Build Notes for Claude Code

- **Reuse the SPF Checker page's component structure directly** — hero+tool, related-tools cross-sell, 3-step how-it-works, educational content, scenario cards, enterprise CTA, FAQ, footer. This page should feel like a natural sibling to SPF Checker, not a separate design.
- **The lookup logic is meaningfully different from SPF and needs its own backend handling:**
  1. If a selector is provided, query `{selector}._domainkey.{domain}` directly for a TXT record.
  2. If no selector is provided, attempt a list of common selectors in sequence (`google`, `default`, `selector1`, `selector2`, `k1`, `mail`, `dkim`) and return the first valid result found, or a "not found with common selectors" state if none match.
  3. Parse the found record for `v=DKIM1`, extract the key type (`k=`) and estimate key strength from the public key length (`p=`) — flag anything under 2048-bit as a "needs attention" state.
- **Same three result-state color system as SPF Checker** (green/violet valid, amber needs-attention, red not-found) for visual consistency across the tools section.
- **Rate limit this tool the same way as SPF Checker** — per-IP hourly cap to prevent abuse, especially important here since the "try common selectors" fallback means each check can trigger multiple DNS lookups instead of one.
- **The selector explainer in Section 1 and Section 4 is the most important content on this page** — test with a non-technical reader to make sure "what's a selector and where do I find mine" is genuinely clear, since this is the one concept most likely to confuse visitors compared to the simpler SPF Checker.
- **Accent color `#6C2BDF`** on: the "Check DKIM" button, valid-result highlights, section headers, all CTA buttons.
