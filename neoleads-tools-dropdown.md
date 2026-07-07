# NEOLEADS — "TOOLS" NAVIGATION DROPDOWN
### Reference structure: Smartlead.ai Tools mega menu

**Nav item:** `Tools` (dropdown)
**Accent color:** `#6C2BDF` (violet/purple)
**Reference:** Smartlead's Tools dropdown organizes free utility tools into 3 categories — Email Authentication, Email Deliverability, and Content Enhancement — each one a free, single-purpose tool that ranks well in search and funnels visitors toward signup. NeoLeads mirrors that structure with a 4th category added, since lead discovery and signal intelligence are NeoLeads' actual differentiators and deserve their own free-tool presence.

---

## 0. Positioning Note (read first)

**Why this dropdown matters beyond navigation:** every tool listed here is meant to exist as a real, standalone free page (e.g., `/tools/spf-checker`) that ranks in search for people troubleshooting a specific technical problem — "why is my SPF record failing," "check my domain blacklist status." These pages have almost nothing to do with selling NeoLeads directly; their job is to solve one narrow problem for free, build trust, and then offer a soft upgrade path into the relevant NeoLeads product (a blacklist checker naturally upsells into Warmrit; an email verifier naturally upsells into Verifyrit).

**Build sequencing recommendation:** don't build all ~24 tools at once. Prioritize the ones most likely to drive organic search traffic first — SPF Checker, DMARC Checker, Email Verifier, and Blacklist Checker are consistently among the highest-search-volume tools in this category across the industry. Build and validate those four before expanding to the rest.

**Honesty flag:** every tool must actually function correctly before publishing — a broken "DKIM Generator" that produces invalid records does real damage to a visitor's email setup and to NeoLeads' credibility. Do not launch a tool page as live until it's been tested against real domains.

---

## Dropdown Structure

**4 category columns, each with a header and a list of tool links, plus a footer link.**

```
┌─────────────────────┬─────────────────────┬─────────────────────┬─────────────────────┐
│ Email Authentication │ Email Deliverability │ Content & AI Writing│ Lead & Signal Tools  │
│ Tools                │ Tools                │ Tools                │ (NeoLeads exclusive)│
├─────────────────────┼─────────────────────┼─────────────────────┼─────────────────────┤
│ SPF Checker          │ Email Verifier       │ AI Cold Email        │ ICP Fit Score        │
│ DKIM Record Lookup   │ Blacklist Checker    │  Generator            │  Calculator          │
│ DMARC Checker        │ Bounce Rate          │ AI Subject Line       │ Buying Signal        │
│ SPF Record Generator │  Calculator          │  Generator            │  Lookup              │
│ DKIM Generator       │ Open Rate Calculator │ Subject Line          │ Company Funding      │
│ DMARC Record         │ Click-to-Open Rate   │  Analyser             │  Tracker             │
│  Generator            │  Calculator          │ Spam Phrase Checker   │ Decision-Maker       │
│ CNAME Checker        │ Spam Complaint Rate  │ Email Signature       │  Finder              │
│ SSL Checker           │  Calculator          │  Generator            │                      │
│ Domain Blacklist     │ Inbox Placement      │ Grammar Checker       │                      │
│  Checker              │  Tester              │                       │                      │
└─────────────────────┴─────────────────────┴─────────────────────┴─────────────────────┘

                          [ Explore All Tools → ]
```

---

## Column 1: Email Authentication Tools

*Free diagnostic tools for the DNS records that determine whether your emails get delivered at all.*

**SPF Checker**
`Shield` icon
*Verify your domain's SPF record is configured correctly and won't block your own emails.*

**DKIM Record Lookup**
`KeyRound` icon
*Check that your DKIM signature is set up and being applied to outgoing mail.*

**DMARC Checker**
`ShieldCheck` icon
*See your current DMARC policy and whether it's enforced, monitored, or missing entirely.*

**SPF Record Generator**
`FileCode` icon
*Build a correctly formatted SPF record for your domain in seconds — no syntax guesswork.*

**DKIM Generator**
`KeySquare` icon
*Generate a DKIM key pair and the exact DNS record needed to activate it.*

**DMARC Record Generator**
`FileCheck` icon
*Create a DMARC record with the right policy level for your sending volume and risk tolerance.*

**CNAME Checker**
`Link` icon
*Confirm your CNAME records are pointing where they should for tracking and subdomain setup.*

**SSL Checker**
`Lock` icon
*Check your domain's SSL certificate status and expiration date.*

**Domain Blacklist Checker**
`ShieldAlert` icon
*Scan your sending domain against 80+ major blacklists in seconds.*

---

## Column 2: Email Deliverability Tools

*Free calculators and checkers for the metrics that determine whether your campaigns are actually working.*

**Email Verifier**
`BadgeCheck` icon
*Check whether a single email address is valid and deliverable before you send to it. Powered by Verifyrit.*

**Blacklist Checker**
`SearchX` icon
*Check any domain or IP against major email blacklists instantly.*

**Bounce Rate Calculator**
`MailX` icon
*Calculate your campaign's bounce rate and see how it compares to safe sending thresholds.*

**Open Rate Calculator**
`MailOpen` icon
*Calculate your email open rate and benchmark it against industry averages.*

**Click-to-Open Rate Calculator**
`MousePointerClick` icon
*Measure how many of your opens are actually converting into clicks.*

**Spam Complaint Rate Calculator**
`AlertTriangle` icon
*Check whether your spam complaint rate is putting your sender reputation at risk.*

**Inbox Placement Tester**
`Inbox` icon
*Send a test campaign and see exactly where it lands — primary, promotions, or spam. Powered by Snaarpmail.*

---

## Column 3: Content & AI Writing Tools

*Free AI-powered writing tools for cold email copy that doesn't read like a template.*

**AI Cold Email Generator**
`Sparkles` icon
*Generate a personalized cold email opener in seconds. Powered by NeoBrain AI.*

**AI Subject Line Generator**
`Wand2` icon
*Get subject line options optimized for opens, not spam filters.*

**Subject Line Analyser**
`ScanSearch` icon
*Paste a subject line and get a spam-risk and open-rate prediction score.*

**Spam Phrase Checker**
`FileWarning` icon
*Scan your email copy for words and phrases that commonly trigger spam filters.*

**Email Signature Generator**
`PenTool` icon
*Build a clean, professional email signature in a few clicks.*

**Grammar Checker**
`SpellCheck` icon
*Catch grammar and tone issues in your outreach copy before you hit send.*

---

## Column 4: Lead & Signal Tools *(NeoLeads Exclusive)*

*Free tools built around NeoLeads' core differentiator — buying signals and lead intelligence.*

**ICP Fit Score Calculator**
`Target` icon
*Paste a company's basic details and get an instant ICP fit score against common B2B profiles.*

**Buying Signal Lookup**
`Radar` icon
*Search a company name and see any recent funding, hiring, or leadership signals on record.*

**Company Funding Tracker**
`TrendingUp` icon
*Check a company's most recent funding round, amount, and date.*

**Decision-Maker Finder**
`UserSearch` icon
*Find the likely decision-maker for a given role at a company — a free taste of what Zeus does at scale.*

---

## Footer Link
**`Explore All Tools →`** — routes to `/tools`, a master directory page listing every tool across all 4 categories, filterable by category (same filtering pattern as the Integrations page).

---

## Build Notes for Claude Design / Claude Code

- **Dropdown layout:** 4 columns matching the reference site's proportions — reuse the same mega-menu component structure already built for the Products and Solutions dropdowns, just with 4 columns instead of whatever those used, and no "featured" hero card since this menu is link-density-first, not narrative-first.
- **Every tool listed must exist as a real, working page before its link goes live.** Do not ship dropdown links to 404s. Recommended build order: SPF Checker, DMARC Checker, Email Verifier, and Blacklist Checker first (highest search-volume, highest trust-building value), then expand outward.
- **Each tool page should end with a soft, relevant upsell** — not a hard paywall. E.g., the Blacklist Checker's result page should mention Warmrit if a domain is flagged; the Email Verifier should mention Verifyrit for bulk verification beyond a single address; the AI Cold Email Generator should mention Sendrit for turning the generated line into a full sequence. Keep the tool itself genuinely free and useful — the upsell is a footnote, not the point of the page.
- **Column 4 (Lead & Signal Tools) is NeoLeads' unique addition** relative to the Smartlead reference — no competitor in this space offers free signal/ICP tools, so this is a genuine differentiation opportunity worth prioritizing in SEO content strategy, not just an afterthought category.
- **Icons are all direct Lucide React matches** — ready to drop into the build without substitution.
- **Accent color `#6C2BDF`** on: category headers, hover states on tool links, the "Explore All Tools" footer link, and any CTA/upsell button on individual tool result pages.
- **`/tools` master directory page** (the "Explore All Tools" destination) should mirror the same filterable-category-grid pattern already used on the Integrations page — reuse that component rather than building a new one.
