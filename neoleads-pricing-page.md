# NEOLEADS — PRICING PAGE CONTENT
### Reference structure: Smartlead.ai/pricing

**Page slug:** /pricing
**Accent color:** `#6C2BDF` (violet/purple) — replacing Smartlead's blue/green throughout
**Interaction model:** A single draggable slider selects a plan tier and, within the Smart and Prime tiers, a specific volume "stopper" — price and included volume update live as the slider moves and snaps to the nearest stopper.

---

## 0. Positioning Note (read first)

**On the numbers below:** You gave me two fixed data points for the Prime tier — stopper 1 (510K sends / 170K verified / $315) and stopper 25 (5.1M sends / 1.7M verified / $2,443). I calculated the 23 stoppers in between using linear interpolation (equal increments in both send volume and price across all 25 steps). This produces clean, internally consistent numbers, but it's a mathematical estimate, not a business decision — **confirm the full Prime table with finance/leadership before it goes live**, since real pricing curves often taper (larger volume tiers usually get a steeper per-unit discount, not a straight line). I've flagged this again at the relevant table.

**On the Verifyrit (Email Verification) add-on:** Only one data point was given (12K credits = $33 one-time). I've built out a full volume-discount curve around that single anchor, flagged clearly as an estimate. This needs real pricing input before publishing.

**Everything else** (Base, Pro, Smart's 4 stoppers, and the Sendrit/Snaarpmail/Warmrit add-on structures) uses the exact figures and structure you provided, remapped to NeoLeads branding.

---

## 1. SEO Metadata

**Title tag** (≤60 char):
`NeoLeads Pricing — Simple Plans That Scale With You`

**Meta description** (≤160 char):
`Try NeoLeads for free and pick a plan later. Flexible, usage-based pricing across lead discovery, verification, warmup, and outreach — pay for what you use.`

**OG title:** `NeoLeads Pricing — Only Pay for What You Actually Need`
**OG description:** `From a solo founder's first campaign to enterprise-scale outbound — one flexible pricing model that grows with your sending volume.`

---

## SECTION 0 — Top Announcement Bar
*(Maps to: Smartlead's purple top bar)*

`🚀 GET: Unlimited contact storage + free verified prospects. See pricing →`

---

## SECTION 1 — Navigation
**Nav:** `Products` `Solutions` `Case Studies` `Pricing` `Integration` `Resources` `Tools`
**Right side:** `Log In` · `Get Started` (primary button, violet `#6C2BDF`)

---

## SECTION 2 — Hero

**Headline:**
# Try for Free and Pick a Plan Later

**Subheadline:**
Simple plans, simple prices. Only pay for what you really need.

**Background treatment:** Dark gradient hero band (matches Smartlead's dark teal-to-black gradient), swap accent glow to violet `#6C2BDF`.

---

## SECTION 3 — The Plan Slider

**Header:** `Choose your growth plan`
**Toggle (top right of this section):** `Monthly` / `Yearly` (badge: `Save 17%`)

### How the slider works

A single horizontal drag control spans all four tiers left to right: **Base → Pro → Smart → Prime**. The track is divided into zones:

- **Base zone:** single fixed stop (no intermediate dragging — it's one point)
- **Pro zone:** single fixed stop
- **Smart zone:** 4 stoppers the handle snaps between
- **Prime zone:** 25 stoppers the handle snaps between

As the user drags:
- The two live stat rows above the table ("Send per month" and "Verified Prospect Emails per month") update in real time to reflect the currently-selected stopper
- The plan card matching the current zone highlights (border + "Choose [Plan]" button becomes primary/filled)
- Price under each plan name updates live only for the Smart and Prime cards, since Base and Pro are fixed

**Live stat row labels** (above the comparison table, matches Smartlead's row-above-table pattern):
- 📧 `Send per month`
- 👤 `Verified Prospect Emails per month`

---

## SECTION 4 — Plan Comparison Table

*(4 columns: Base, Pro, Smart, Prime — Smart is marked "Most Popular", badge in violet `#6C2BDF`)*

| Feature | Base | Pro | Smart *(Most Popular)* | Prime |
|---|---|---|---|---|
| **Price** | **$32**/month | **$78**/month | **$144–$279**/month *(scales with slider)* | **$315–$2,443**/month *(scales with slider)* |
| **CTA** | Choose Base | Choose Pro | Choose Smart | Choose Prime |
| **Contacts Storage** | 2,000 contacts | 30,000 contacts | Unlimited ∞ | Unlimited ∞ |
| **Emails Sent per Month** | 6,000 | 90,000 | 150,000 – 420,000 | 510,000 – 5,100,000 |
| **Verified Prospect Emails** | 2,000 *(+Add-on $59/mo)* | 30,000 *(+Add-on $59/mo)* | 50,000 – 140,000 — **FREE** | 170,000 – 1,700,000 — **FREE** |
| **Warmup Pool (Warmrit)** | Foundation tier | Growth tier | Premium *(Eligible for Ultrapremium)* | Premium *(Eligible for Ultrapremium)* |
| **CRM Access** | ❌ | ✅ | ✅ | ✅ |
| **CSM Call Access** | ❌ | ❌ | ✅ | ✅ |
| **Private Infrastructure** | ❌ | Add-on @$39 | Add-on @$39 | 3 Servers + OAuth included |
| **Clients / Workspace** | ❌ | Add-on @$29 | Add-on @$29 | 3+ included |
| **API & Webhooks** | ❌ | ✅ | ✅ | ✅ |
| **Dedicated Manager** | ❌ | ❌ | ❌ | ✅ |
| **Private Slack Channel** | ❌ | ❌ | ❌ | ✅ |

---

## SECTION 5 — Smart Tier: Full Stopper Table

*(4 stoppers — exactly as provided, no estimation needed)*

| Stopper | Send per Month | Verified Prospect Emails | Price |
|---|---|---|---|
| 1 | 150,000 | 50,000 — FREE | **$144**/month |
| 2 | 240,000 | 80,000 — FREE | **$189**/month |
| 3 | 330,000 | 110,000 — FREE | **$234**/month |
| 4 | 420,000 | 140,000 — FREE | **$279**/month |

**Pattern:** Each stopper adds +90,000 sends, +30,000 verified emails, and +$45/month over the previous one. Perfectly linear — no estimation required here.

---

## SECTION 6 — Prime Tier: Full Stopper Table

⚠️ **Calculated via linear interpolation between your two given anchor points (stopper 1 and stopper 25). Confirm with finance before publishing — see positioning note above.**

| Stopper | Send per Month | Verified Prospect Emails | Price |
|---|---|---|---|
| 1 | 510,000 | 170,000 — FREE | **$315**/month |
| 2 | 701,250 | 233,750 — FREE | **$404**/month |
| 3 | 892,500 | 297,500 — FREE | **$492**/month |
| 4 | 1,083,750 | 361,250 — FREE | **$581**/month |
| 5 | 1,275,000 | 425,000 — FREE | **$670**/month |
| 6 | 1,466,250 | 488,750 — FREE | **$758**/month |
| 7 | 1,657,500 | 552,500 — FREE | **$847**/month |
| 8 | 1,848,750 | 616,250 — FREE | **$936**/month |
| 9 | 2,040,000 | 680,000 — FREE | **$1,024**/month |
| 10 | 2,231,250 | 743,750 — FREE | **$1,113**/month |
| 11 | 2,422,500 | 807,500 — FREE | **$1,202**/month |
| 12 | 2,613,750 | 871,250 — FREE | **$1,290**/month |
| 13 | 2,805,000 | 935,000 — FREE | **$1,379**/month |
| 14 | 2,996,250 | 998,750 — FREE | **$1,468**/month |
| 15 | 3,187,500 | 1,062,500 — FREE | **$1,556**/month |
| 16 | 3,378,750 | 1,126,250 — FREE | **$1,645**/month |
| 17 | 3,570,000 | 1,190,000 — FREE | **$1,734**/month |
| 18 | 3,761,250 | 1,253,750 — FREE | **$1,822**/month |
| 19 | 3,952,500 | 1,317,500 — FREE | **$1,911**/month |
| 20 | 4,143,750 | 1,381,250 — FREE | **$2,000**/month |
| 21 | 4,335,000 | 1,445,000 — FREE | **$2,088**/month |
| 22 | 4,526,250 | 1,508,750 — FREE | **$2,177**/month |
| 23 | 4,717,500 | 1,572,500 — FREE | **$2,266**/month |
| 24 | 4,908,750 | 1,636,250 — FREE | **$2,354**/month |
| 25 | 5,100,000 | 1,700,000 — FREE | **$2,443**/month |

**Formula used** (for engineering reference): `sends = 510,000 + (stopper_index − 1) × 191,250` · `price = 315 + (stopper_index − 1) × 88.67` · `verified = sends ÷ 3` (rounded to nearest dollar/whole number for display).

**Recommendation before launch:** Consider whether Prime should taper (larger volume = cheaper per-unit rate) rather than stay perfectly linear — that's the more common SaaS volume-pricing pattern and may better reflect actual infrastructure cost curves at the high end. Flag this to whoever owns final pricing strategy.

---

## SECTION 7 — Explore Add-On Products

**Header:** `Explore our value-added features`
**Sub-label:** `Add-ons`

*(Horizontal tab/carousel selector — 5 tabs, one per NeoLeads product. Matches Smartlead's tabbed add-on carousel exactly.)*

**Tab order:** `Zeus` · `Sendrit` · `Snaarpmail` · `Verifyrit` · `Warmrit`

---

### 🔍 Add-On 1 — Zeus (Lead Discovery Credits)

**Card header:** `Zeus`
**Description:** `Find verified decision-makers with AI-powered search and real-time buying signals.`
**Buttons:** `Try For Free` · `Learn More →`

**Pricing mechanism:** Credit-based slider, matching the Verifyrit verification-credit UI pattern (see Section 9) — drag to select monthly lead search volume.

⚠️ **No anchor data was given for Zeus credit pricing — this tier structure is illustrative and needs real pricing input.**

| Credits/month | Price (One-Time) | Price (Monthly, Save 17%) |
|---|---|---|
| 500 leads | $29 | $24 |
| 1,000 leads | $49 | $41 |
| 2,500 leads | $99 | $82 |
| 5,000 leads | $179 | $149 |
| 10,000 leads | $299 | $249 |
| 25,000 leads | $599 | $499 |
| 50,000+ leads | `Contact Sales` | `Contact Sales` |

---

### 📤 Add-On 2 — Sendrit (Sending Mailbox Setup)

**Card header:** `Sendrit`
**Description:** `Seamless experience to buy and set up your favorite Google, Outlook, and SMTP mailboxes in 2 clicks.`
**Buttons:** `Try For Free` · `Learn More →`

*(6-card grid, exactly matching the SmartSenders reference structure)*

| Provider | Status | Domain Cost | Mailbox Cost |
|---|---|---|---|
| Google Provider | 🟢 Fresh | $13/domain/year | $4.50/mailbox/month |
| Outlook Provider | 🟢 Fresh | $13/domain/year | $4.50/mailbox/month |
| Outlook Provider | 🟢 Fresh | $16/domain/year | $5.00/mailbox/month |
| SMTP Provider | 🟢 Fresh | $19/domain/year | $3.99/mailbox/month |
| Outlook Provider | 🟠 Pre-warmed | $18/domain/year | $9.00/mailbox/month |
| Google Provider | 🟠 Pre-warmed | $18/domain/year | $9.00/mailbox/month |

*Note: "Fresh" mailboxes require standard warmup via Warmrit before campaign-ready. "Pre-warmed" mailboxes carry a premium since sender reputation is already established — campaign-ready immediately.*

---

### 📬 Add-On 3 — Snaarpmail (Inbox Placement & Deliverability Testing)

**Card header:** `Snaarpmail`
**Description:** `Use accurate email placement data to improve your deliverability and consistently land in your lead's primary folder, closing more deals.`
**Buttons:** `Try For Free` · `Learn More →`

*(3-card pricing grid, matching SmartDelivery reference exactly)*

**Card 1 — Growth**
`$49/month`
- 120 Campaign Sequence Tests ✅
- Up to 50 Sender Accounts/Test ✅

**Card 2 — Pro** *(badge: Most Popular — violet `#6C2BDF` highlight border)*
`$174/month`
- Unlimited Campaign Sequence Tests ✅
- Up to 200 Sender Accounts/Test ✅
- Placement Optimised Copy ✅
- Campaign Copy Warmup ✅
- Full API Access ✅
- Full Whitelabel Access ✅

**Card 3 — Export**
`$599/month`
- Unlimited Campaign Sequence Tests ✅
- Up to 500 Sender Accounts/Test ✅
- Placement Optimised Copy ✅
- Campaign Copy Warmup ✅
- Full API Access ✅
- Full Whitelabel Access ✅

---

### ✅ Add-On 4 — Verifyrit (Email Verification Credits)

**Card header:** `Verifyrit`
**Description:** `Improve your deliverability with advanced email verification.`
**Buttons:** `Try For Free` · `Learn More →`

**Pricing mechanism:** Horizontal credit slider — `One Time` / `Monthly (Save 17%)` toggle, drag between 6K and 960K credits.

⚠️ **Only one data point was provided (12K credits = $33 one-time). The table below builds a volume-discount curve around that anchor and is illustrative — confirm real per-tier pricing before publishing.**

| Credits | Price (One-Time) | Price (Monthly, Save 17%) |
|---|---|---|
| 6,000 | $18 | $15 |
| 12,000 | **$33** *(confirmed)* | $27 |
| 24,000 | $60 | $50 |
| 48,000 | $110 | $91 |
| 96,000 | $200 | $166 |
| 192,000 | $360 | $299 |
| 480,000 | $800 | $664 |
| 960,000 | $1,500 | $1,245 |

*Slider default position (matches reference screenshot): 12,000 credits, One Time selected.*

---

### 🔥 Add-On 5 — Warmrit (Dedicated Infrastructure)

**Card header:** `Warmrit`
**Description:** `Take control of your email deliverability with enterprise-grade infrastructure with dedicated servers.`
**Buttons:** `Try For Free` · `Learn More →`

*(Single-card pricing, matching SmartServers reference exactly)*

**Card — Pro** *(badge: Most Popular — violet `#6C2BDF`)*
`$39/Server/month`
*"Ideal for businesses seeking improved deliverability and reliability."*

- Dedicated IP for optimal performance ✅
- Enhanced email deliverability ✅
- Fully customizable settings ✅
- 24/7 priority support ✅

---

## SECTION 8 — Trust Bar

**Header (small, centered):** `Trusted by [X]+ Businesses, from Best agencies to Fortune 500 Companies`

*(Logo grid — 8 slots, 2 rows × 4 columns)*
`[PLACEHOLDER — logos to be added once real customers/partners exist. Omit this section from the live build rather than fill with placeholder logos.]`

---

## SECTION 9 — Enterprise CTA Band

**Header:**
## Let's Build Your Intelligent Enterprise Outreach Engine

**Subheadline:**
Get an AI-native operating system for your enterprise sales team.

**CTA button:** `Book a Demo`

**Visual (matches Smartlead's floating dashboard-preview graphic):**
A soft violet-glow illustration showing:
- Left mini-card: `Campaigns — Active: 16 · Paused: 4`
- Center card: `NeoBrain AI — Intelligent Enterprise Outreach Engine / AI-native operating system` with status `● Active` and `Runs: Daily`
- Right mini-card: `Meeting Booked: 2`
- Bottom-left gauge: `% Sender Health` (circular gauge, violet fill)
- Bottom-right ring: `Replies Today` (circular counter, violet ring)
- Bottom center chips: `Auto-Optimized` → `Subject` `Timing` `Copy`
- Small integration icons row beneath center card: CRM, Slack, Zapier, calendar icons

**Award badges row beneath (if applicable once earned):**
`[PLACEHOLDER — G2/industry recognition badges once NeoLeads has earned them. Omit until real.]`

---

## SECTION 10 — FAQ

**Header:** `Frequently Asked Questions`
*(2-column accordion layout)*

**Column 1:**

**Q: How much does NeoLeads cost?**
NeoLeads starts at $32/month on the Base plan and scales up through Pro, Smart, and Prime tiers based on your monthly sending volume — from 6,000 emails/month up to 5.1 million. Drag the slider above to see live pricing for your specific volume needs.

**Q: Do I have to pay per email account or mailbox?**
Mailbox setup and hosting is available as an add-on through Sendrit, priced per domain per year and per mailbox per month — separate from your core NeoLeads plan, so you only pay for the sending infrastructure you actually need.

**Q: What is the difference between a lead credit and a verified email credit?**
A lead credit (via Zeus) represents one new decision-maker contact discovered through search. A verified email credit (included free on Smart and Prime plans, or purchasable via Verifyrit) represents one contact run through validation to confirm it's deliverable before entering a campaign.

**Q: How does email rotation work in NeoLeads?**
Sendrit automatically rotates sending across your connected mailboxes and IPs to distribute volume safely, protecting each individual sender's reputation and staying within safe daily sending limits per account.

**Column 2:**

**Q: Does NeoLeads require a long-term commitment?**
No — plans are available on a monthly basis with no long-term contract required. An annual billing option is available at a 17% discount for teams who want to lock in savings.

**Q: What is the pricing for whitelabeling, and which plan includes it?**
Full whitelabel access is included in Snaarpmail's Pro and Export tiers ($174/month and $599/month respectively) — allowing agencies to present deliverability reporting under their own brand.

**Q: Does NeoLeads include email verification?**
Yes — verified prospect emails are included free on Smart and Prime plans, scaling with your tier. Additional verification credits beyond your plan's included volume are available through Verifyrit on a pay-as-you-go basis.

**Q: What types of businesses use NeoLeads?**
NeoLeads is used by solo founders running their first outbound campaigns, sales teams scaling multichannel outreach, and agencies managing outbound for multiple clients from a single seat — the tiered, usage-based pricing is designed to fit all three.

---

## SECTION 11 — Weekly Tip Signup Band

**Left side text:** `Get 1 hot deliverability tip each week:`
**Input field:** `[Enter your email]` + `Submit` button (violet `#6C2BDF`)
**Right side:** App store badges — `Available on Google Play` / `Available on the App Store`

---

## SECTION 12 — Footer

**Logo + tagline:** `NeoLeads` — *"We Find. We Engage. They Reply. We Grow."*

**Column 1 — Product:** Premium Deliverability At Scale · Unified Master Inbox · Customized White Labeling · Powerful APIs and Automation · Unlimited Email Warmups · Email Follow-Up Automation · Zeus Lead Search

**Column 2 — Comparisons:** NeoLeads vs Smartlead · NeoLeads vs Apollo.io · NeoLeads vs Instantly · NeoLeads vs Lemlist · NeoLeads vs Seamless.ai

**Column 3 — Resources:** Blogs · Cold Outreach Templates · Email Generator · FAQs · Tools and Comparisons · Guides and eBooks

**Column 4 — Company:** About · Affiliate Partners

**Column 5 — Legal:** Privacy Policy · Terms & Cs · Fair Use Policy · DPA · Don't Sell My Data

**Bottom bar:** `© 2026 NeoLeads. All rights reserved.` · Social icons: X · YouTube · Instagram · Facebook

---

## Build Notes for Claude Design

### Slider mechanics (critical — this is the core interactive element)
- Single draggable handle on one continuous horizontal track, visually divided into 4 unequal zones (Base / Pro / Smart / Prime) matching the reference screenshots' proportions
- Base and Pro zones are effectively single-point "snap zones" — dragging anywhere within that zone snaps to the one fixed value
- Smart zone has 4 internal snap points; Prime zone has 25 internal snap points (finer-grained snapping, smaller visual tick marks)
- On drag: the two live stat labels above the table (Send per month / Verified Prospect Emails per month) update in real time as pixel position, not just on snap-release — this creates the "live" feel seen in the reference screenshots
- On release/snap: the corresponding plan card border highlights, and that plan's price updates
- Use `#6C2BDF` for the track fill (left of handle), handle itself, and the highlighted card border — replacing Smartlead's blue/green

### Data accuracy flags (do not skip)
- **Section 6 (Prime full table)** is mathematically interpolated from two anchor points you provided — needs real business sign-off before this goes live. Flag this prominently to whoever owns pricing strategy; don't let it ship as final without confirmation.
- **Add-On 1 (Zeus credits)** has zero anchor data — entirely illustrative placeholder numbers. Needs real pricing input.
- **Add-On 4 (Verifyrit credits)** has one anchor point (12K = $33). The rest of the curve is estimated. Needs confirmation.
- Sendrit, Snaarpmail, and Warmrit add-on pricing all came directly from your reference screenshots and required no estimation — these are ready to use as-is (just rebrand the copy, keep the numbers).

### Visual consistency
- Reuse the violet `#6C2BDF` accent consistently across: the "Most Popular" badges, the slider track/handle, the highlighted plan card border, all primary CTA buttons, and the enterprise section's gauge/ring graphics.
- The enterprise CTA visual (Section 9) is the most complex custom illustration on the page — treat it as a genuine dashboard mockup, not decorative art, since it's doing real work showing what "AI-native operating system" means concretely (auto-optimized subject lines, sender health gauge, live reply counter).
- Trust logos and award badges are flagged as omit-until-real — don't fill with placeholder logos, since a sparse-but-honest page reads better than a fabricated one.
