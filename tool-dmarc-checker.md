# DMARC CHECKER — Tool Page Content
### NeoLeads Free Tools Series — Tool Page #3

**Page slug:** /tools/dmarc-checker
**Reference structure:** Same template established by tool-spf-checker.md and tool-dkim-record-lookup.md
**Accent color:** `#6C2BDF` (violet/purple)
**Nav category:** Email Authentication Tools

---

## 0. Positioning Note (read first)

**Where DMARC fits relative to SPF and DKIM:** SPF authorizes senders, DKIM verifies message integrity — DMARC is the policy layer that sits on top of both and tells receiving servers what to actually *do* when a message fails one or both checks. This is also the tool where the "how strict is your policy" question matters more than "does a record exist at all," since a huge share of real-world DMARC records are set to `p=none` — meaning the record exists, is technically valid, but provides essentially zero actual protection because it doesn't instruct receivers to do anything when a check fails.

**This is the most important nuance to get right on this page:** unlike a missing SPF or DKIM record (which is unambiguously bad), a `p=none` DMARC record is a genuinely common, semi-intentional configuration — many teams start there deliberately while monitoring reports before tightening to `quarantine` or `reject`. So the result state for `p=none` should be framed as "technically present but providing no real enforcement yet" rather than an outright error — it's a monitoring mode, not a mistake, but it should be clearly flagged as insufficient for real protection.

**Critical context specific to 2024–2025:** Gmail and Yahoo's bulk sender requirements (effective February 2024) require a DMARC record to exist at all for anyone sending 5,000+ emails/day to their users — but they don't require a strict `reject` policy, just presence. This distinction is worth surfacing in the educational content, since a lot of visitors arriving at this tool will be here specifically because of a compliance notice from Google or Yahoo.

**Soft upsell:** same pattern as the other two — Warmrit and Snaarpmail for teams whose DMARC results reveal weak enforcement or authentication gaps.

---

## 1. SEO Metadata

**Title tag** (≤60 char):
`Free DMARC Checker Tool | Check Your DMARC Policy`

**Meta description** (≤160 char):
`Check your domain's DMARC record for free. See your policy, enforcement level, and reporting setup with NeoLeads' free DMARC Checker.`

**OG title:** `Free DMARC Checker Tool | Verify Your DMARC Policy`
**OG description:** `Instantly check whether your domain has a DMARC record, what policy it enforces, and whether it meets Gmail and Yahoo's 2024 sender requirements.`

**Primary keywords:** DMARC checker, DMARC record lookup, check DMARC policy, DMARC validator, free DMARC checker tool
**Secondary keywords:** DMARC policy levels, p=none vs p=reject, DMARC record example, Gmail Yahoo sender requirements, DMARC reporting setup

---

## SECTION 0 — Navigation
**Active nav highlight:** Tools → Email Authentication Tools → DMARC Checker

---

## SECTION 1 — Hero + The Tool Itself

**Headline:**
# Free DMARC Checker to Verify Your Domain's Policy

**Subheadline:**
Check whether your domain has a DMARC record, what policy it enforces, and whether your reporting is set up correctly — all with NeoLeads' free DMARC Checker. Confirm you meet Gmail and Yahoo's sender requirements. No sign-up required — get instant results.

**The tool interface:**

```
┌───────────────────────────────────────────────┐
│  Enter your domain name                        │
│  ┌───────────────────────────┐  ┌───────────┐ │
│  │ example.com                │  │Check DMARC│ │
│  └───────────────────────────┘  └───────────┘ │
└───────────────────────────────────────────────┘
```

**Result states to design for:**

**✅ Strong DMARC policy (quarantine or reject):**
```
✓ DMARC Record Found — Strong Enforcement

v=DMARC1; p=reject; rua=mailto:dmarc-reports@example.com; pct=100

Policy: reject (strongest — unauthenticated mail is
rejected outright)
Coverage: 100% of mail evaluated
Aggregate reports: configured

Your domain has strong DMARC enforcement and meets
Gmail/Yahoo sender requirements.
```

**⚠️ Monitoring-only policy (p=none):**
```
⚠ DMARC Record Found — Monitoring Only

v=DMARC1; p=none; rua=mailto:dmarc-reports@example.com

Policy: none (monitoring mode — no enforcement action
is taken on failing messages)

This is a valid, present DMARC record and satisfies
Gmail/Yahoo's basic "must exist" requirement. However,
p=none provides no real protection against spoofing —
failing messages are still delivered. Consider moving
to p=quarantine or p=reject once you've reviewed your
aggregate reports and confirmed all legitimate senders
are properly authenticated.

[Learn how to move to enforcement →]
```

**❌ No DMARC record found:**
```
✗ No DMARC Record Found

We couldn't find a DMARC record for this domain.

Without DMARC, your domain doesn't meet Gmail and
Yahoo's 2024 bulk sender requirements, and there's no
policy telling receiving servers what to do if an
email fails SPF or DKIM checks.

[Generate a DMARC Record →] (links to DMARC Record Generator tool)
```

**Trust bar (below the tool):**
`Trusted by [X]+ Businesses, from Best agencies to Fortune 500 Companies`
`[PLACEHOLDER — logo grid, omit until real logos exist]`

---

## SECTION 2 — Related Tools Cross-Sell

**Header:**
## Complete Your Email Authentication Setup

**Body:**
DMARC relies on SPF and DKIM being properly configured underneath it. Check the rest of your setup below.

**Card 1 — SPF Checker**
`Shield` icon
*Verify your domain's SPF record is configured correctly and won't block your own emails.*
`Check SPF Record →`

**Card 2 — DKIM Record Lookup**
`KeyRound` icon
*Check if your DKIM record is set up correctly and being applied to outgoing mail.*
`Check DKIM Record →`

---

## SECTION 3 — How It Works

**Header:**
## 3 Simple Steps to Verify Your DMARC Policy

**Step 1 — Enter Your Domain Name**
Type your domain into the field above to start the check.

**Step 2 — Run the Check**
Click "Check DMARC" and we'll query your domain's DNS TXT records in real time.

**Step 3 — Review the Results**
See your policy level, enforcement strength, and reporting configuration, with specific guidance on what to improve.

---

## SECTION 4 — Educational Content

**Header:**
## Understanding DMARC Policies and Enforcement Levels

**Body:**
DMARC (Domain-based Message Authentication, Reporting & Conformance) is a DNS TXT record that tells receiving mail servers what to do when an email fails SPF or DKIM authentication — and gives you visibility into who's sending mail using your domain, including potential spoofers. DMARC doesn't replace SPF or DKIM; it sits on top of them, defining the consequence when either check fails.

**The three policy levels:**

✓ **`p=none` (Monitoring):** No enforcement action is taken. Failing messages are still delivered normally, but you receive aggregate reports showing who's sending mail as your domain. This is the recommended starting point — it lets you see your full sending landscape before tightening enforcement and risking legitimate mail getting blocked.

✓ **`p=quarantine` (Partial Enforcement):** Messages failing DMARC checks are typically routed to spam/junk rather than the primary inbox, rather than being rejected outright. A middle ground between visibility and full enforcement.

✓ **`p=reject` (Full Enforcement):** Messages failing DMARC checks are rejected outright and never delivered. This is the strongest protection level and the recommended end state — but only after confirming, via monitoring reports, that all your legitimate sending sources are properly authenticated.

✓ **The `pct=` tag:** Controls what percentage of failing mail the policy applies to, allowing a gradual rollout (e.g., `pct=25` applies the policy to only 25% of failing messages) rather than an all-or-nothing switch.

**Why this matters for 2024–2025 sending:** Gmail and Yahoo's bulk sender requirements, effective February 2024, require any domain sending 5,000+ emails per day to their users to have a DMARC record in place — at minimum `p=none`. A missing DMARC record can result in bulk mail being rejected or heavily filtered, regardless of how well SPF and DKIM are configured.

---

## SECTION 5 — Real-World Scenarios

**Header:**
## Real-Life Scenarios Where DMARC Validation Is Critical

**Scenario 1 — Meeting Gmail and Yahoo's Bulk Sender Requirements**
If you send more than 5,000 emails a day to Gmail or Yahoo addresses, a DMARC record is mandatory, not optional, as of February 2024. Even a basic `p=none` record satisfies this requirement — but many teams don't realize their record is missing until deliverability drops sharply.

**Scenario 2 — Moving From Monitoring to Enforcement**
After running `p=none` for a period and reviewing aggregate reports, many teams are ready to tighten their policy to `p=quarantine` or `p=reject`. Doing this without first checking that every legitimate sending source (marketing tools, outreach platforms, transactional email services) is properly authenticated risks blocking real mail — DMARC reports are the safety check before flipping that switch.

**Scenario 3 — Discovering Unauthorized Use of Your Domain**
DMARC's aggregate reporting (the `rua=` tag) reveals every source claiming to send mail as your domain, including services you may have forgotten about or, in worse cases, active spoofing attempts. Reviewing these reports periodically is one of the few ways to catch unauthorized use of your domain before it becomes a larger security or reputation problem.

---

## SECTION 6 — Enterprise CTA Band
*(Reuse the same component from pricing, integrations, SPF Checker, and DKIM Record Lookup pages)*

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

**Q: What is a DMARC record?**
DMARC (Domain-based Message Authentication, Reporting & Conformance) is a DNS TXT record that tells receiving mail servers what action to take when an email fails SPF or DKIM authentication, and provides reporting visibility into who is sending mail using your domain.

**Q: What's the difference between `p=none`, `p=quarantine`, and `p=reject`?**
`p=none` takes no enforcement action but provides monitoring reports. `p=quarantine` routes failing messages to spam/junk rather than the inbox. `p=reject` blocks failing messages outright. Most teams start at `p=none` to gather visibility, then tighten gradually once they've confirmed all legitimate senders are properly authenticated.

**Q: Is `p=none` a bad result?**
Not necessarily. A `p=none` policy is a valid, intentional starting configuration used for monitoring — it satisfies Gmail and Yahoo's basic requirement that a DMARC record exist, and gives you visibility into your sending landscape. It's worth flagging that it provides no actual enforcement, but it's not an error to have it, especially early on.

**Q: Do I need DMARC if I already have SPF and DKIM configured?**
Yes. SPF and DKIM check different things about the message itself, but neither tells the receiving server what to *do* if a check fails. DMARC is the policy layer that makes that decision, and it also requires "alignment" between the SPF/DKIM domain and the visible "From" domain — a check neither SPF nor DKIM performs on its own.

**Q: What are DMARC aggregate reports and how do I read them?**
Aggregate reports (sent to whatever address is set in the `rua=` tag) are XML files summarizing which servers sent mail claiming to be from your domain, and whether each one passed or failed SPF/DKIM/alignment checks. Several free and paid DMARC report analyzers exist to turn these into readable dashboards, since raw XML isn't easy to review manually at any real volume.

**Q: Does my domain need DMARC if I don't send bulk email?**
Even smaller senders benefit from DMARC, since it protects against domain spoofing regardless of volume. However, Gmail and Yahoo's mandatory requirement specifically applies to senders of 5,000+ emails per day to their users — below that threshold, DMARC is strongly recommended but not strictly required by those providers.

---

## SECTION 10 — Footer
*(Same footer structure as the rest of the site)*

---

## Build Notes for Claude Code

- **Reuse the exact page structure and components from SPF Checker and DKIM Record Lookup** — this is the third page in the series and should feel identical in construction, differing only in lookup logic and content.
- **The lookup itself is simpler than DKIM's** (no selector needed) — DMARC records live at a predictable location: `_dmarc.{domain}`. Query that subdomain's TXT record directly.
- **Parse the found record for `v=DMARC1` and extract:**
  - The policy level (`p=`) — this determines which of the three result states to show
  - The `pct=` tag if present (default is 100 if absent)
  - Whether `rua=` (aggregate reporting) is configured
  - Whether a subdomain policy (`sp=`) differs from the main policy, worth surfacing if present since it's a common point of confusion
- **Three result states, but note the middle state's tone is different from SPF/DKIM's "needs attention":** `p=none` should be framed as "present but monitoring-only," not as an error state — use amber/warning coloring consistent with the other tools, but the copy tone should be informational rather than alarmed, since this is often an intentional, reasonable configuration.
- **Same DNS-over-HTTPS lookup approach and per-IP rate limiting as the other two tools** — no client-side lookups, backend route only.
- **Accent color `#6C2BDF`** on: the "Check DMARC" button, valid-result highlights, section headers, all CTA buttons — consistent with SPF Checker and DKIM Record Lookup.
- **This completes 3 of the 4 priority tools** — Email Verifier is the last one remaining before expanding to the rest of the tools catalog.
