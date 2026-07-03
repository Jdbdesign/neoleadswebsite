// Pricing page data — single source of truth for the plan slider, comparison
// table, and add-on carousel. Components render whatever is in here, so
// swapping in final business numbers never requires touching component logic.
//
// ⚠️ DATA ACCURACY FLAGS (from the content spec — do not ship as final):
//   • PRIME_STOPPERS (all 25 rows) are linearly interpolated between two anchor
//     points (stopper 1: 510K/$315 and stopper 25: 5.1M/$2,443). Needs finance
//     sign-off — real volume curves usually taper at the high end.
//   • ZEUS_TIERS has zero anchor data — entirely illustrative placeholders.
//   • VERIFYRIT_TIERS has one confirmed anchor (12,000 credits = $33 one-time);
//     every other row is an estimated volume-discount curve.
//   Base, Pro, SMART_STOPPERS, Sendrit, Snaarpmail, and Warmrit numbers are
//   confirmed as provided — safe to use as-is.

export const YEARLY_DISCOUNT = 0.17; // "Save 17%" annual billing toggle

// ---------------------------------------------------------------------------
// Plan tiers. `trackShare` controls how much of the slider track each zone
// occupies (must sum to 1). Base/Pro are single-point zones so they stay
// narrow; Smart and Prime widen to fit their internal snap points.
// ---------------------------------------------------------------------------

const SMART_STOPPERS = [
  { sends: 150000, verified: 50000, price: 144 },
  { sends: 240000, verified: 80000, price: 189 },
  { sends: 330000, verified: 110000, price: 234 },
  { sends: 420000, verified: 140000, price: 279 },
];

// ⚠️ Interpolated — see flag at top of file.
const PRIME_STOPPERS = [
  { sends: 510000, verified: 170000, price: 315 },
  { sends: 701250, verified: 233750, price: 404 },
  { sends: 892500, verified: 297500, price: 492 },
  { sends: 1083750, verified: 361250, price: 581 },
  { sends: 1275000, verified: 425000, price: 670 },
  { sends: 1466250, verified: 488750, price: 758 },
  { sends: 1657500, verified: 552500, price: 847 },
  { sends: 1848750, verified: 616250, price: 936 },
  { sends: 2040000, verified: 680000, price: 1024 },
  { sends: 2231250, verified: 743750, price: 1113 },
  { sends: 2422500, verified: 807500, price: 1202 },
  { sends: 2613750, verified: 871250, price: 1290 },
  { sends: 2805000, verified: 935000, price: 1379 },
  { sends: 2996250, verified: 998750, price: 1468 },
  { sends: 3187500, verified: 1062500, price: 1556 },
  { sends: 3378750, verified: 1126250, price: 1645 },
  { sends: 3570000, verified: 1190000, price: 1734 },
  { sends: 3761250, verified: 1253750, price: 1822 },
  { sends: 3952500, verified: 1317500, price: 1911 },
  { sends: 4143750, verified: 1381250, price: 2000 },
  { sends: 4335000, verified: 1445000, price: 2088 },
  { sends: 4526250, verified: 1508750, price: 2177 },
  { sends: 4717500, verified: 1572500, price: 2266 },
  { sends: 4908750, verified: 1636250, price: 2354 },
  { sends: 5100000, verified: 1700000, price: 2443 },
];

export const PLANS = [
  {
    key: 'base',
    name: 'Base',
    trackShare: 0.1,
    verifiedNote: '+Add-on $59/mo',
    stoppers: [{ sends: 6000, verified: 2000, price: 32 }],
  },
  {
    key: 'pro',
    name: 'Pro',
    trackShare: 0.1,
    verifiedNote: '+Add-on $59/mo',
    stoppers: [{ sends: 90000, verified: 30000, price: 78 }],
  },
  {
    key: 'smart',
    name: 'Smart',
    trackShare: 0.26,
    popular: true,
    verifiedNote: 'FREE',
    stoppers: SMART_STOPPERS,
  },
  {
    key: 'prime',
    name: 'Prime',
    trackShare: 0.54,
    verifiedNote: 'FREE',
    stoppers: PRIME_STOPPERS,
  },
];

// Comparison table rows (Section 4). `values` are per-plan in PLANS order.
// The Price / CTA / sends / verified rows are rendered from stopper data
// directly, so only the static feature rows live here. Value shapes:
//   true / false            -> check / cross icon
//   string                  -> plain text
//   { text, note }          -> text with a muted note underneath
export const FEATURE_ROWS = [
  {
    label: 'Contacts Storage',
    values: ['2,000 contacts', '30,000 contacts', 'Unlimited ∞', 'Unlimited ∞'],
  },
  {
    label: 'Warmup Pool (Warmrit)',
    values: [
      'Foundation tier',
      'Growth tier',
      { text: 'Premium', note: 'Eligible for Ultrapremium' },
      { text: 'Premium', note: 'Eligible for Ultrapremium' },
    ],
  },
  { label: 'CRM Access', values: [false, true, true, true] },
  { label: 'CSM Call Access', values: [false, false, true, true] },
  {
    label: 'Private Infrastructure',
    values: [false, 'Add-on @$39', 'Add-on @$39', '3 Servers + OAuth included'],
  },
  {
    label: 'Clients / Workspace',
    values: [false, 'Add-on @$29', 'Add-on @$29', '3+ included'],
  },
  { label: 'API & Webhooks', values: [false, true, true, true] },
  { label: 'Dedicated Manager', values: [false, false, false, true] },
  { label: 'Private Slack Channel', values: [false, false, false, true] },
];

// ---------------------------------------------------------------------------
// Add-ons (Section 7)
// ---------------------------------------------------------------------------

// ⚠️ Illustrative only — no anchor pricing was provided for Zeus.
export const ZEUS_TIERS = [
  { credits: 500, label: '500', oneTime: 29, monthly: 24 },
  { credits: 1000, label: '1,000', oneTime: 49, monthly: 41 },
  { credits: 2500, label: '2,500', oneTime: 99, monthly: 82 },
  { credits: 5000, label: '5,000', oneTime: 179, monthly: 149 },
  { credits: 10000, label: '10,000', oneTime: 299, monthly: 249 },
  { credits: 25000, label: '25,000', oneTime: 599, monthly: 499 },
  { credits: 50000, label: '50,000+', contactSales: true },
];

// ⚠️ Only 12,000 = $33 one-time is confirmed; the rest is an estimated curve.
export const VERIFYRIT_TIERS = [
  { credits: 6000, label: '6K', oneTime: 18, monthly: 15 },
  { credits: 12000, label: '12K', oneTime: 33, monthly: 27 },
  { credits: 24000, label: '24K', oneTime: 60, monthly: 50 },
  { credits: 48000, label: '48K', oneTime: 110, monthly: 91 },
  { credits: 96000, label: '96K', oneTime: 200, monthly: 166 },
  { credits: 192000, label: '192K', oneTime: 360, monthly: 299 },
  { credits: 480000, label: '480K', oneTime: 800, monthly: 664 },
  { credits: 960000, label: '960K', oneTime: 1500, monthly: 1245 },
];
export const VERIFYRIT_DEFAULT_INDEX = 1; // 12,000 credits, One Time

export const SENDRIT_CARDS = [
  { provider: 'Google Provider', status: 'fresh', domain: '$13/domain/year', mailbox: '$4.50/mailbox/month' },
  { provider: 'Outlook Provider', status: 'fresh', domain: '$13/domain/year', mailbox: '$4.50/mailbox/month' },
  { provider: 'Outlook Provider', status: 'fresh', domain: '$16/domain/year', mailbox: '$5.00/mailbox/month' },
  { provider: 'SMTP Provider', status: 'fresh', domain: '$19/domain/year', mailbox: '$3.99/mailbox/month' },
  { provider: 'Outlook Provider', status: 'prewarmed', domain: '$18/domain/year', mailbox: '$9.00/mailbox/month' },
  { provider: 'Google Provider', status: 'prewarmed', domain: '$18/domain/year', mailbox: '$9.00/mailbox/month' },
];

export const SNAARPMAIL_CARDS = [
  {
    name: 'Growth',
    price: 49,
    features: ['120 Campaign Sequence Tests', 'Up to 50 Sender Accounts/Test'],
  },
  {
    name: 'Pro',
    price: 174,
    popular: true,
    features: [
      'Unlimited Campaign Sequence Tests',
      'Up to 200 Sender Accounts/Test',
      'Placement Optimised Copy',
      'Campaign Copy Warmup',
      'Full API Access',
      'Full Whitelabel Access',
    ],
  },
  {
    name: 'Export',
    price: 599,
    features: [
      'Unlimited Campaign Sequence Tests',
      'Up to 500 Sender Accounts/Test',
      'Placement Optimised Copy',
      'Campaign Copy Warmup',
      'Full API Access',
      'Full Whitelabel Access',
    ],
  },
];

export const WARMRIT_CARD = {
  name: 'Pro',
  price: '$39',
  priceUnit: '/Server/month',
  popular: true,
  blurb: 'Ideal for businesses seeking improved deliverability and reliability.',
  features: [
    'Dedicated IP for optimal performance',
    'Enhanced email deliverability',
    'Fully customizable settings',
    '24/7 priority support',
  ],
};

export const ADDONS = [
  {
    key: 'zeus',
    name: 'Zeus',
    icon: 'search',
    desc: 'Find verified decision-makers with AI-powered search and real-time buying signals.',
    kind: 'credit-slider',
    tiers: ZEUS_TIERS,
    defaultIndex: 1,
    creditNoun: 'leads',
  },
  {
    key: 'sendrit',
    name: 'Sendrit',
    icon: 'send',
    desc: 'Seamless experience to buy and set up your favorite Google, Outlook, and SMTP mailboxes in 2 clicks.',
    kind: 'sendrit-grid',
  },
  {
    key: 'snaarpmail',
    name: 'Snaarpmail',
    icon: 'inbox',
    desc: "Use accurate email placement data to improve your deliverability and consistently land in your lead's primary folder, closing more deals.",
    kind: 'card-grid',
  },
  {
    key: 'verifyrit',
    name: 'Verifyrit',
    icon: 'badge-check',
    desc: 'Improve your deliverability with advanced email verification.',
    kind: 'credit-slider',
    tiers: VERIFYRIT_TIERS,
    defaultIndex: VERIFYRIT_DEFAULT_INDEX,
    creditNoun: 'credits',
  },
  {
    key: 'warmrit',
    name: 'Warmrit',
    icon: 'flame',
    desc: 'Take control of your email deliverability with enterprise-grade infrastructure with dedicated servers.',
    kind: 'single-card',
  },
];

// FAQ (Section 10) — two columns of the accordion.
export const FAQ_COLUMNS = [
  [
    {
      q: 'How much does NeoLeads cost?',
      a: 'NeoLeads starts at $32/month on the Base plan and scales up through Pro, Smart, and Prime tiers based on your monthly sending volume — from 6,000 emails/month up to 5.1 million. Drag the slider above to see live pricing for your specific volume needs.',
    },
    {
      q: 'Do I have to pay per email account or mailbox?',
      a: 'Mailbox setup and hosting is available as an add-on through Sendrit, priced per domain per year and per mailbox per month — separate from your core NeoLeads plan, so you only pay for the sending infrastructure you actually need.',
    },
    {
      q: 'What is the difference between a lead credit and a verified email credit?',
      a: "A lead credit (via Zeus) represents one new decision-maker contact discovered through search. A verified email credit (included free on Smart and Prime plans, or purchasable via Verifyrit) represents one contact run through validation to confirm it's deliverable before entering a campaign.",
    },
    {
      q: 'How does email rotation work in NeoLeads?',
      a: "Sendrit automatically rotates sending across your connected mailboxes and IPs to distribute volume safely, protecting each individual sender's reputation and staying within safe daily sending limits per account.",
    },
  ],
  [
    {
      q: 'Does NeoLeads require a long-term commitment?',
      a: 'No — plans are available on a monthly basis with no long-term contract required. An annual billing option is available at a 17% discount for teams who want to lock in savings.',
    },
    {
      q: 'What is the pricing for whitelabeling, and which plan includes it?',
      a: "Full whitelabel access is included in Snaarpmail's Pro and Export tiers ($174/month and $599/month respectively) — allowing agencies to present deliverability reporting under their own brand.",
    },
    {
      q: 'Does NeoLeads include email verification?',
      a: "Yes — verified prospect emails are included free on Smart and Prime plans, scaling with your tier. Additional verification credits beyond your plan's included volume are available through Verifyrit on a pay-as-you-go basis.",
    },
    {
      q: 'What types of businesses use NeoLeads?',
      a: 'NeoLeads is used by solo founders running their first outbound campaigns, sales teams scaling multichannel outreach, and agencies managing outbound for multiple clients from a single seat — the tiered, usage-based pricing is designed to fit all three.',
    },
  ],
];
