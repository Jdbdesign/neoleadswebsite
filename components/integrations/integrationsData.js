// Integrations page data — single source of truth for the filterable grid,
// FAQ content, and category definitions. Components render from this file so
// content changes never require touching component logic.

export const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'sales-crms', label: 'Sales/CRMs' },
  { key: 'communication', label: 'Communication' },
  { key: 'automation', label: 'Automation' },
  { key: 'leads', label: 'Leads' },
  { key: 'mailbox-providers', label: 'Mailbox Providers' },
];

// Each integration: { name, icon (lucide name), category, description, native? }
// Native integrations get a violet badge treatment.
export const INTEGRATIONS = [
  // Sales/CRMs
  {
    name: 'Salesforce',
    icon: 'cloud',
    category: 'sales-crms',
    description: 'Push NeoLeads leads, campaign activity, and reply data into Salesforce with native bi-directional sync.',
  },
  {
    name: 'HubSpot',
    icon: 'circle-dot',
    category: 'sales-crms',
    description: 'Automatically sync leads, deals, and activity between NeoLeads and HubSpot without switching tools.',
  },
  {
    name: 'Pipedrive',
    icon: 'git-branch',
    category: 'sales-crms',
    description: 'Sync leads, replies, and campaign activity between NeoLeads and Pipedrive in real time.',
  },
  {
    name: 'Zoho CRM',
    icon: 'layout-grid',
    category: 'sales-crms',
    description: 'Sync campaign data, leads, and reply events directly into Zoho CRM. Automate lead creation and keep your pipeline current.',
  },
  {
    name: 'Attio',
    icon: 'layers',
    category: 'sales-crms',
    description: 'Automatically sync contacts, activities, and deal stages as your campaigns run — full revenue team visibility.',
  },
  {
    name: 'GoHighLevel',
    icon: 'rocket',
    category: 'sales-crms',
    description: "Integrate NeoLeads' outreach engine with GoHighLevel's CRM and automation suite for full outbound sequences.",
  },

  // Communication
  {
    name: 'Slack',
    icon: 'message-square',
    category: 'communication',
    description: 'Get real-time reply and meeting notifications in Slack without leaving your workspace.',
  },
  {
    name: 'Cal.com / Kalender',
    icon: 'calendar',
    category: 'communication',
    native: true,
    description: 'Positive replies automatically trigger meeting booking links — turning a reply into a booked meeting in seconds.',
  },
  {
    name: 'Intercom',
    icon: 'message-circle',
    category: 'communication',
    description: 'Prospects who reply to campaigns are seamlessly handed off to your support or success teams with full context.',
  },
  {
    name: 'CloudTalk',
    icon: 'phone',
    category: 'communication',
    description: 'Automatically queue warm leads from replied campaigns for follow-up calls.',
  },
  {
    name: 'Dialpad',
    icon: 'phone-call',
    category: 'communication',
    description: 'Move prospects from NeoLeads sequences into voice and SMS follow-ups automatically.',
  },

  // Automation
  {
    name: 'Zapier',
    icon: 'zap',
    category: 'automation',
    description: 'Connect NeoLeads to 1,000+ apps. Push or pull data for lead management and campaign automation, no code required.',
  },
  {
    name: 'Supabase',
    icon: 'database',
    category: 'automation',
    description: 'Log campaign events, sync lead data, and trigger workflows from your own database — full control for technical teams.',
  },
  {
    name: 'Webhooks & API',
    icon: 'webhook',
    category: 'automation',
    native: true,
    description: "Build custom automations directly on top of NeoLeads' own API — every lead, reply, and campaign event is available as a webhook trigger.",
  },
  {
    name: 'OutboundSync',
    icon: 'refresh-cw',
    category: 'automation',
    description: 'Sync NeoLeads activity with HubSpot and Salesforce effortlessly. Track campaign performance and automate CRM tasks.',
  },

  // Leads
  {
    name: 'Zeus',
    icon: 'radar',
    category: 'leads',
    native: true,
    description: "NeoLeads' built-in lead discovery engine — AI-powered search and verified, signal-ranked contacts.",
  },
  {
    name: 'Clay',
    icon: 'shapes',
    category: 'leads',
    description: 'Find high-intent leads and craft hyper-personalized emails — push enriched lead data straight into a live campaign.',
  },
  {
    name: 'Listkit',
    icon: 'list',
    category: 'leads',
    description: "Combine Listkit's verified data with NeoLeads' sending engine. Launch campaigns in minutes with no spreadsheets.",
  },
  {
    name: 'Anymail Finder',
    icon: 'at-sign',
    category: 'leads',
    description: 'Verify and enrich prospect emails before they enter NeoLeads campaigns, reducing bounce rates.',
  },
  {
    name: 'LeadMagic',
    icon: 'wand-2',
    category: 'leads',
    description: 'Sync lead data in real time and automate campaign workflows between LeadMagic and NeoLeads.',
  },
  {
    name: 'ZenRows',
    icon: 'globe',
    category: 'leads',
    description: 'Scrape and enrich prospect data at scale, then push verified leads directly into NeoLeads campaigns.',
  },

  // Mailbox Providers
  {
    name: 'Gmail',
    icon: 'mail',
    category: 'mailbox-providers',
    description: 'Connect your Gmail account to NeoLeads with 1-click Google OAuth authentication — no app passwords needed.',
  },
  {
    name: 'Outlook',
    icon: 'mail',
    category: 'mailbox-providers',
    description: 'Seamlessly connect your Outlook account to NeoLeads with 1-click OAuth authentication.',
  },
  {
    name: 'Sendrit',
    icon: 'send',
    category: 'mailbox-providers',
    native: true,
    description: "NeoLeads' built-in mailbox setup and sending infrastructure — buy domains and configure mailboxes with SPF, DKIM, and DMARC handled automatically.",
  },
  {
    name: 'Warmrit',
    icon: 'flame',
    category: 'mailbox-providers',
    native: true,
    description: "NeoLeads' built-in warmup engine — every mailbox can be gradually warmed and continuously protected without a separate subscription.",
  },
];

export const INTEGRATIONS_FAQ = [
  {
    q: 'What tools does NeoLeads integrate with?',
    a: 'NeoLeads integrates with a wide range of sales, CRM, automation, and productivity tools — including Salesforce, HubSpot, Slack, Zapier, Clay, and Pipedrive — alongside its own native lead discovery, verification, warmup, and sending tools.',
  },
  {
    q: 'Does NeoLeads have a native HubSpot integration?',
    a: 'Yes. NeoLeads syncs leads, deals, and activity automatically between the two platforms, so you can send leads directly into a NeoLeads campaign from HubSpot without switching tools.',
  },
  {
    q: 'How does the NeoLeads and Clay integration work?',
    a: 'NeoLeads connects natively with Clay so you can find high-intent leads and craft hyper-personalized emails within a connected workflow — no copy-pasting or manual API setup required.',
  },
  {
    q: "Can I connect NeoLeads to tools that aren't on the integrations list?",
    a: 'Yes. NeoLeads supports Zapier, which connects to 1,000+ additional apps, plus native webhooks and API access for custom automation.',
  },
  {
    q: 'How do I connect Gmail or Outlook to NeoLeads?',
    a: 'Both connect via one-click OAuth authentication — no app passwords or complex configuration required.',
  },
  {
    q: 'Does NeoLeads integrate with Salesforce?',
    a: 'Yes, with native bi-directional sync keeping lead and activity data consistent between NeoLeads and Salesforce without manual entry.',
  },
  {
    q: 'Do I need third-party tools for lead discovery, verification, or warmup?',
    a: 'No — Zeus, Verifyrit, and Warmrit are built natively into NeoLeads, so you can run a full outbound operation without needing separate subscriptions for lead sourcing, email verification, or inbox warmup.',
  },
];
