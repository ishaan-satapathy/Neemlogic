/**
 * All NeemLogic copy, taken from the client's own pages (../content/*.txt and the two case studies).
 * Edit text here; components never hard-code client copy.
 */

export const site = {
  name: "NeemLogic",
  email: "info@neemlogic.com",
  copyright: "© 2026 NeemLogic. All rights reserved.",
  title: "NeemLogic — AI-enabled business processes for scalable operations",
};

export const links = {
  home: "/",
  whatWeDo: "/what-we-do",
  approach: "/our-approach",
  work: "/our-work",
  howItWorks: "/#how-it-works",
  talk: "/contact",
};

export const nav = [
  { label: "Home", href: links.home },
  { label: "What we do", href: links.whatWeDo },
  { label: "Our approach", href: links.approach },
  { label: "Our work", href: links.work },
];
export const talk = { label: "Talk to us", href: links.talk };

export const hero = {
  tag: "AI-enabled business transformation",
  lines: ["AI Enabled Business", "Processes for"],
  accent: "Scalable Operations",
  typed: {
    prefix: "We connect your core processes with AI-enabled systems — for ",
    phrases: ["efficiency.", "visibility.", "execution."],
  },
  cta: "Map my first AI workflow",
  watch: "Watch how it works",
};

export type Process = {
  id: string;
  short: string;
  image: string;
  title: string;
  tagline: string;
  outcomes: string[];
  /** The client has no agent name for Customer & partner management yet. */
  agent?: { name: string; does: string };
  features: [title: string, detail: string][];
  worksWith?: string[];
};

export const operate = {
  eyebrow: "Where we operate",
  title: "Agentic AI across your core business processes",
  text: "Reimagine core processes with agentic AI — from assessment through to production, using agentic frameworks and vibe coding for rapid delivery.",
  worksWithLabel: "Works with",
};

export const processes: Process[] = [
  {
    id: "procurement",
    short: "Procurement",
    image: "phone",
    title: "Procurement & vendors",
    tagline: "Structure and visibility for vendors and approvals.",
    outcomes: ["Faster vendor approvals", "Cleaner spend visibility", "Fewer audit surprises"],
    agent: { name: "Procurement Agent", does: "Routes approvals, screens vendors, flags risk" },
    features: [
      ["Vendor onboarding", "Intake and compliance checks"],
      ["Purchase approvals", "Auto-routed by spend"],
      ["Vendor comparison", "AI shortlist, no long RFPs"],
      ["Vendor performance", "Issues flagged before renewal"],
    ],
  },
  {
    id: "inventory",
    short: "Inventory",
    image: "boxes",
    title: "Inventory",
    tagline: "Demand-aware stock that frees up working capital.",
    outcomes: ["Less excess stock", "Fewer stockouts", "Better visibility"],
    agent: { name: "Inventory Agent", does: "Watches stock, triggers reorders, flags mismatches" },
    features: [
      ["Smart reordering", "Triggers from stock and sales"],
      ["Stock visibility", "One view across locations"],
      ["Slow-moving stock", "Ageing stock flagged early"],
      ["Discrepancy detection", "Count vs system mismatches"],
    ],
  },
  {
    id: "supply-chain",
    short: "Supply chain",
    image: "model",
    title: "Supply chain",
    tagline: "Coordination that replaces manual status-chasing.",
    outcomes: ["Earlier delay visibility", "Faster disruption response", "Cleaner handoffs"],
    agent: { name: "Logistics Agent", does: "Tracks orders, predicts delays, alerts the team" },
    features: [
      ["Shipment tracking", "Inbound orders in one place"],
      ["Delay alerts", "Risks flagged from supplier patterns"],
      ["Supplier comms", "Traceable confirmations"],
      ["Fulfilment handoff", "Receiving to dispatch triggers"],
    ],
  },
  {
    id: "planning",
    short: "Operational planning",
    image: "plans",
    title: "Operational planning",
    tagline: "Plans that stay in step with stock, capacity and demand.",
    outcomes: ["Fewer schedule clashes", "Earlier shortage warnings", "Clearer plan vs actual"],
    agent: { name: "Planning Agent", does: "Builds schedules, checks capacity, flags plan gaps" },
    features: [
      ["Production scheduling", "Jobs sequenced against stock and capacity"],
      ["Demand and capacity", "Forecasts matched to what can be built"],
      ["Plan vs actual", "Variances flagged while they can be fixed"],
    ],
  },
  {
    id: "order-to-cash",
    short: "Order-to-cash",
    image: "laptop",
    title: "Order-to-cash",
    tagline: "From order to payment, connected end to end.",
    outcomes: ["Faster invoicing", "Shorter DSO", "Fewer billing disputes"],
    agent: { name: "Orders Agent", does: "Validates orders, chases invoices, matches payments" },
    features: [
      ["Order processing", "Price, credit, stock checked"],
      ["Invoicing and follow-up", "Raised and chased automatically"],
      ["Collections priority", "Overdue accounts ranked by risk"],
      ["Cash reconciliation", "Payments matched to invoices"],
    ],
  },
  {
    id: "customers",
    short: "Customer & partner",
    image: "team",
    title: "Customer & partner management",
    tagline: "Every renewal and follow-up stays on track.",
    outcomes: ["No missed renewals", "Earlier at-risk signals", "Better partner pipeline"],
    features: [
      ["Account health", "Disengagement flagged early"],
      ["Renewals", "Timelines and tasks automated"],
      ["Partner pipeline", "Deal status kept current"],
      ["Feedback routing", "Issues sent to the right owner"],
    ],
  },
  {
    id: "accounting",
    short: "Accounting",
    image: "writing",
    title: "Accounting",
    tagline: "Our own accounting module, connected to the platforms you already use.",
    outcomes: ["Fewer manual entries", "Faster month-end close", "One source of truth"],
    agent: { name: "Finance Agent", does: "Codes entries, reconciles accounts, flags exceptions" },
    features: [
      ["QuickBooks integration", "Two-way sync with QuickBooks"],
      ["Auto-reconciliation", "Entries matched, exceptions flagged"],
      ["Finance reporting", "Live view of the numbers"],
    ],
    worksWith: ["Zorwins accounting", "QuickBooks", "Other accounting platforms"],
  },
];

/** The reel in the hero window and in "The growth gap". Images are in public/images. */
export const reel = {
  title: "How NeemLogic works",
  slides: [
    { image: "phone", id: "procurement" },
    { image: "boxes", id: "inventory" },
    { image: "model", id: "supply-chain" },
    { image: "plans", id: "planning" },
    { image: "laptop", id: "order-to-cash" },
    { image: "writing", id: "accounting" },
  ].map(({ image, id }) => {
    const agent = processes.find((p) => p.id === id)!.agent!;
    return { image, title: agent.name, text: agent.does };
  }),
};

export const board = {
  folders: [
    { label: "Procurement", image: "plans" },
    { label: "Inventory", image: "boxes" },
    { label: "Accounting", image: "writing" },
    { label: "Supply chain", image: "model" },
  ],
  chat: [
    { me: false, text: "Your business has grown." },
    { me: true, text: "Its processes haven’t." },
    { me: false, text: "Most AI pilots stall before go-live" },
    { me: true, text: "First live AI workflow in 30 days" },
  ],
  mascot: ["Talk to us", "Human in the loop", "You own it", "Weeks, not quarters"],
  note: "Weeks, not quarters.",
  listTitle: "Domains we cover",
  core: "AI Core",
  coreNote: "Human in the loop",
  agentsTag: "AI agents",
  agentic: "Agentic AI",
  polaroid: "Your first 90 days",
  selection: "Headline",
};

export const gap = {
  eyebrow: "The growth gap",
  title: "Your business has grown.",
  accent: "Its processes haven’t.",
  lead: "We start with the process itself: how your business actually runs, where friction compounds, and how agentic AI can redesign it.",
  leadNote: "Delivery takes weeks, not months.",
  text: "Four connected services that turn AI from conversation into production — reimagining your core processes with agentic AI, building the custom applications that bring them to life, running the platforms they depend on, and putting the right talent alongside your team to deliver it all.",
  items: [
    ["Data silos", "Data sits in separate systems, so nobody sees the full picture"],
    ["Integration gaps", "AI tools run outside your ERP and CRM, so they can’t act on live data"],
    ["Limited AI expertise", "Too many tools to choose from, and too few people who know them"],
    ["Pilot to production", "Most AI pilots stall before go-live because integration and controls come too late"],
  ],
  link: "See what we do",
  /** Image, title, text. Order follows the grid areas a, b, c, f, e, h, g, i. */
  tiles: [
    ["sketch", "30 days", "from process audit to a live agentic workflow in production"],
    ["laptop", "4–6 weeks", "to rebuild a legacy custom app with vibe-coded, AI-native architecture"],
    ["team", "Human in the loop", "every agent ships with transparent overrides, approvals, and audit trails"],
    ["notebooks", "You own it", "clean codebases, clear documentation, and no lock-in to our team"],
    ["model", "Integration by design", "Connected to your ERP, CRM and data from day one."],
    ["tablet", "AI-native applications", "Agentic AI at the core, not bolted on."],
    ["plans", "ADLC", "AI Development Life Cycle: engineers paired with AI agents across the whole build cycle to compress delivery dramatically"],
    ["wall", "Full-stack ownership", "One team from discovery to ongoing support."],
  ],
};

export const work = {
  eyebrow: "Our work",
  title: "From disconnected tools to connected operations",
  text: "How manufacturers run procurement, inventory, production and accounting on one connected, AI-powered platform.",
  projects: [
    {
      title: "Quote to cash on one platform, with AI in every function.",
      client: "Active Green Products",
      kind: "Manufacturing",
      image: "boxes",
      figures: [
        ["25%", "less dead stock, with AI flagging slow-moving items early"],
        ["70%", "faster month-end close after replacing Tally"],
      ],
      tags: ["Procurement", "Inventory", "Job work", "Order to cash", "Accounting", "AI agents"],
    },
    {
      title: "From gut-feel scheduling to data-driven production.",
      client: "Plastic printing factory",
      kind: "Packaging",
      image: "coffee",
      figures: [
        ["9% → 7.4%", "targeted material wastage, an 18% reduction from the pre-go-live baseline"],
        ["+15–20%", "targeted monthly output in tons, against the pre-go-live average"],
      ],
      tags: ["Procurement", "Inventory", "Order to cash", "Production planning", "Wastage and margin", "AI agents"],
    },
  ],
};

export const ninety = {
  eyebrow: "Your first 90 days",
  title: "From process audit to measurable impact.",
  text: "Go live fast, embed it in how your team works, then prove the results.",
  steps: [
    { image: "laptop", days: 30, stage: "Deploy", text: "First AI-enabled processes live" },
    { image: "team", days: 60, stage: "Adopt", text: "Teams onboarded, workflows tuned" },
    { image: "desk", days: 90, stage: "Measure", text: "Clear operational impact" },
  ],
  unit: "days",
};

export const build = {
  hint: "Move your cursor",
  /** Photos behind the cards that follow the pointer. */
  images: ["boxes", "notebooks", "tablet", "team", "plans", "coffee"],
  eyebrow: "What we build",
  title: "Two ways we put AI to work in your business.",
  offers: [
    {
      title: "AI-enabled applications",
      text: "Ready-to-run apps with agents built into every workflow.",
      tags: ["Agentic workflows", "ERP / CRM integration", "Human-in-the-loop"],
    },
    {
      title: "AI-enabled custom development",
      text: "Bespoke software, built fast by engineers working with AI.",
      tags: ["AI-augmented engineering", "Weeks, not quarters", "Purpose-built stack"],
    },
  ],
};

export const ares = {
  eyebrow: "The ARES methodology",
  title: "Structured thinking. Tangible results.",
  text: "ARES is our transformation methodology. It moves from deep process understanding to live AI-enabled systems, with a measurable outcome at every phase.",
  phases: [
    {
      letter: "A",
      name: "Assess",
      title: "Understand before acting",
      items: [
        "Evaluate current processes, technology and maturity",
        "Find inefficiencies and cross-functional friction",
        "Benchmark and prioritise opportunities",
      ],
    },
    {
      letter: "R",
      name: "Reimagine",
      title: "Design for what’s next",
      items: [
        "Define the future-state vision and roadmap",
        "Redesign processes with AI, automation and data",
        "Tie every initiative to a business objective",
      ],
    },
    {
      letter: "E",
      name: "Execute",
      title: "Build and deploy",
      items: [
        "Implement scalable digital and AI solutions",
        "Integrate platforms, data and workflows",
        "Drive agile delivery and adoption",
      ],
    },
    {
      letter: "S",
      name: "Scale",
      title: "Sustain and grow",
      items: [
        "Institutionalise capabilities and measurement",
        "Extend adoption across teams",
        "Secure long-term value and innovation",
      ],
    },
  ],
};

export const start = {
  eyebrow: "Get started",
  title: "Find your first workflow to",
  accent: "put on autopilot.",
  text: "Tell us where operations feel slowest. We’ll show you where agentic AI helps most, with a clear path to live workflows in 30 days.",
  primary: "Map my first AI workflow",
  secondary: "See what we do",
};

export const contact = {
  eyebrow: "Let’s talk",
  title: "Tell us what you’re",
  accent: "trying to build.",
  text: "Reimagining a process, scoping an app, or exploring where AI fits? A short note is enough to start a real conversation.",
  facts: [
    "We reply within one business day",
    "First live AI workflow in 30 days",
    "Your details stay private and are never shared",
  ],
  writeTo: "or write to",
  fields: {
    name: ["Name", "Please enter your name"],
    email: ["Email", "Please enter a valid email"],
    phone: ["Contact number", "Please enter a valid contact number"],
    company: ["Company", "Please enter your company"],
    interest: ["I’m interested in", "Please choose one"],
    message: ["What are you trying to build?", ""],
  },
  selectOne: "Select one",
  messageHint: "A line or two is enough",
  codes: [
    ["IN", "+91"], ["US/CA", "+1"], ["UK", "+44"], ["UAE", "+971"], ["KSA", "+966"],
    ["SG", "+65"], ["AU", "+61"], ["DE", "+49"], ["FR", "+33"], ["ZA", "+27"],
    ["JP", "+81"], ["MY", "+60"], ["LK", "+94"], ["BD", "+880"], ["NP", "+977"],
  ],
  interests: [
    "AI-enabled business processes",
    "Custom application development",
    "Enterprise applications (Oracle, ServiceNow, Salesforce)",
    "Technology workforce / managed services",
    "Accounting and QuickBooks integration",
    "Something else",
  ],
  consent: "By sending this you agree that NeemLogic may contact you about your enquiry. We don’t share your details.",
  openIn: "Open my message in",
  apps: [
    ["app", "My email app (Outlook desktop, Apple Mail, etc.)"],
    ["office", "Outlook / Microsoft 365 on the web (work or school)"],
    ["outlook", "Outlook.com / Hotmail (personal)"],
    ["gmail", "Gmail"],
    ["yahoo", "Yahoo Mail"],
  ],
  submit: "Send message",
  after: "We’ll reply within one business day.",
};
