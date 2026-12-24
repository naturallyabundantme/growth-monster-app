import { GROWTH_AUDIT_LINK, MANAGED_CRM_LINK } from "./data";
import { APP_PRICING_LINK } from "./appPricingLink";

/**
 * Growth Monster compared with the CRMs people actually shortlist — one by one —
 * plus a grouped comparison against a stack of single-purpose tools.
 *
 * Pricing shown for competitors is indicative entry pricing in USD, taken from
 * publicly listed starting tiers. It moves with billing cycle, region, seat
 * count and contact volume, so it is a guide only — always check the vendor.
 */

export const CRM_COMPARE_INTRO =
  "You are probably weighing Growth Monster against HubSpot, Pipedrive, Zoho or a stack of small tools held together with Zapier. Here is the honest version of each comparison — including the cases where the other tool is the better buy.";

export const CRM_PRICING_NOTE =
  "Competitor pricing is indicative entry pricing in USD from publicly listed starting tiers, and changes with billing cycle, region, seats and contact volume. Growth Monster pricing is AUD, ex GST. Check each vendor for current rates before you decide.";

export const CRM_ROW_LABELS = [
  "Pricing model",
  "Contacts & database",
  "Email marketing",
  "SMS & speed-to-lead",
  "Websites & funnels",
  "Bookings & calendar",
  "Automation",
  "AI",
  "Human help & coaching",
  "Setup time",
] as const;

/** The Growth Monster column — identical in every comparison. */
export const GROWTH_MONSTER_VALUES = [
  "From $167/mo AUD ex GST. Every feature on every tier; email, SMS and AI billed PAYG at published rates.",
  "From 1,500 contacts on the entry plan up to unlimited on Professional, with database reactivation built in.",
  "Newsletters, sequences and broadcasts included — PAYG per send, no separate email platform.",
  "Two-way SMS, missed-call textback and instant speed-to-lead included — PAYG per segment.",
  "Websites, landing pages and funnels in the same app, built by chat.",
  "Booking calendars, reminders and no-show follow-up built in.",
  "Workflows built by AI Builder or by hand, across every channel.",
  "Ask AI builds pages, funnels and workflows; AI agents answer and follow up.",
  "Learning Hub, SOP library and 24/7 support portal on every plan. Professional adds a monthly live group growth session.",
  "Self-paced onboarding guide; 1-on-1 setup session plus a custom website on Expert and Professional.",
];

export type CrmCompetitor = {
  /** Anchor id used by the jump nav. */
  id: string;
  name: string;
  category: string;
  tagline: string;
  entryPrice: string;
  bestFor: string;
  /** One line for the short-version table. */
  difference: string;
  theirWins: string[];
  ourWins: string[];
  /** One value per CRM_ROW_LABELS entry. */
  values: string[];
  chooseThem: string;
  chooseUs: string;
};

export const CRM_COMPETITORS: CrmCompetitor[] = [
  {
    id: "hubspot",
    name: "HubSpot",
    category: "All-in-one CRM & marketing",
    tagline:
      "The cleanest interface in the category, and the one most people compare us to first.",
    entryPrice: "Free tier; paid hubs from ~$20/user/mo (USD)",
    bestFor: "Growing SMBs with aligned sales and marketing teams",
    difference:
      "Everything in one app at a flat low price — HubSpot charges per hub, per seat and per contact tier.",
    theirWins: [
      "Best-in-class UX — genuinely pleasant for a sales team to live in.",
      "Marketing Hub email, sequences and reporting are deep and well documented.",
      "Enormous integration ecosystem and a real free tier to start on.",
      "Meetings link and basic contact tracking work before you pay anything.",
    ],
    ourWins: [
      "One price, every feature — no hub-by-hub upgrade ladder.",
      "SMS, missed-call textback and speed-to-lead are native, not an integration.",
      "Websites, funnels, bookings and AI build in the same app as the CRM.",
      "Human help included: SOP library, 24/7 portal and a live group growth session.",
    ],
    values: [
      "Free tier, then paid hubs from ~$20/user/mo (USD). Costs climb with contacts and each hub you add.",
      "Marketing contact tiers with overage charges once you exceed your tier.",
      "Strong — Marketing Hub email, sequences and workflows.",
      "Limited in AU — SMS is not native and needs a third-party integration.",
      "CMS Hub is a separate paid hub; landing pages sit in Marketing Hub.",
      "Meetings link included, even on the free tier.",
      "Excellent workflow builder, but gated to paid Professional and above.",
      "Breeze AI assistant and agents on the higher tiers.",
      "Docs, academy and paid onboarding — no coaching included.",
      "Days to weeks to configure hubs, properties and workflows.",
    ],
    chooseThem:
      "You have a marketing team that will live in the tool daily, you need deep multi-touch attribution, and a per-seat, per-hub bill is fine.",
    chooseUs:
      "You want one bill, native SMS and funnels, and someone to actually help you build and run it.",
  },
  {
    id: "salesforce",
    name: "Salesforce",
    category: "Enterprise CRM",
    tagline:
      "The enterprise standard. Unmatched depth, and a matching implementation bill.",
    entryPrice: "From ~$25/user/mo (USD), plus admin and implementation",
    bestFor: "Large or rapidly scaling teams with complex operations",
    difference:
      "No administrator required — and no implementation project before you see value.",
    theirWins: [
      "Deepest customisation and reporting of any CRM on the market.",
      "Thousands of integrations and a huge partner and admin ecosystem.",
      "Einstein and Agentforce give serious predictive and agentic AI.",
      "Handles genuinely complex, multi-team sales processes.",
    ],
    ourWins: [
      "Live in days, not a quarter — no consultant, no admin hire.",
      "Marketing, SMS, funnels and bookings are in the box, not separate licences.",
      "Flat, published pricing instead of a quote and a services contract.",
      "Coaching and SOPs included, so the system actually gets used.",
    ],
    values: [
      "From ~$25/user/mo (USD), scaling fast. Implementation and an admin are usually extra.",
      "Effectively unlimited records, but you pay per seat.",
      "Marketing Cloud is a separate product on a separate contract.",
      "Marketing Cloud Mobile Studio — an enterprise add-on.",
      "Experience Cloud, separately licensed.",
      "Needs a scheduling add-on or an integration.",
      "Flow Builder is powerful, and needs an admin to keep it healthy.",
      "Einstein and Agentforce — powerful, enterprise priced.",
      "Partner ecosystem and admins; no coaching included.",
      "Weeks to months, usually with a consultant or a dedicated admin.",
    ],
    chooseThem:
      "You are enterprise-scale with complex, multi-team processes, existing Salesforce investment, and someone whose job is running it.",
    chooseUs:
      "You are a service business that needs the engine working this month, not a platform programme.",
  },
  {
    id: "zoho",
    name: "Zoho CRM",
    category: "All-in-one CRM & suite",
    tagline:
      "The value play: deep customisation and a whole suite of apps behind it.",
    entryPrice: "Free for 3 users; paid from ~$20/user/mo (USD)",
    bestFor: "Budget-conscious teams that like assembling their own suite",
    difference:
      "One app that already includes the marketing, SMS and funnel pieces Zoho sells separately.",
    theirWins: [
      "Excellent value per dollar, with a genuinely usable free tier.",
      "Deep customisation and Zia analytics on the higher plans.",
      "Zoho One bundles accounting, helpdesk and more for one low seat price.",
      "Strong fit if you already run other Zoho products.",
    ],
    ourWins: [
      "No module shopping — email, SMS, funnels and bookings are already inside.",
      "AI Builder writes the workflows instead of you configuring modules.",
      "One support portal and one invoice instead of a suite of subscriptions.",
      "Setup help and a custom website on the higher plans.",
    ],
    values: [
      "Free for 3 users, then ~$20/user/mo (USD). Zoho One bundles the rest.",
      "Records scale with plan; storage limits apply.",
      "Zoho Campaigns is a separate product.",
      "Add-on via Zoho Campaigns or a third-party provider.",
      "Zoho Sites is a separate product.",
      "Zoho Bookings is a separate product.",
      "Workflow rules and blueprints — good value for the price.",
      "Zia assistant on the higher tiers.",
      "Docs and support tickets; no coaching included.",
      "Days — several modules to wire together.",
    ],
    chooseThem:
      "You want maximum configurability per dollar and are happy to assemble and maintain the suite yourself.",
    chooseUs:
      "You would rather one app did the whole job, with AI building the workflows and humans helping you.",
  },
  {
    id: "pipedrive",
    name: "Pipedrive",
    category: "Visual sales CRM",
    tagline: "The easiest pipeline to learn. Sales-first, and proud of it.",
    entryPrice: "From ~$24/user/mo (USD)",
    bestFor: "Small sales teams that want a simple drag-and-drop pipeline",
    difference:
      "Same simple pipeline, plus the marketing, SMS and website layer Pipedrive leaves to add-ons.",
    theirWins: [
      "Fastest onboarding of any CRM here — a rep is productive in an hour.",
      "Clean, visual kanban pipeline that sales teams actually keep updated.",
      "Solid sales workflow automation without a consultant.",
      "Very good mobile app for field and trade sales.",
    ],
    ourWins: [
      "Marketing is not an afterthought — newsletters, SMS and funnels are native.",
      "Speed-to-lead SMS fires the moment an enquiry lands.",
      "Websites and opt-in pages come from the same app, not a separate builder.",
      "Coaching, SOPs and a support portal included with the plan.",
    ],
    values: [
      "From ~$24/user/mo (USD), per seat.",
      "Contact limits by tier; leads and deals are tracked separately.",
      "Email sync plus campaigns as an add-on.",
      "Not native — needs an integration.",
      "No website or funnel builder.",
      "Scheduler is an add-on.",
      "Solid sales workflow automation.",
      "AI sales assistant on the higher tiers.",
      "Support and academy; no coaching included.",
      "Hours to days — quick to learn.",
    ],
    chooseThem:
      "You run a pure sales team, marketing already lives elsewhere, and simplicity beats breadth.",
    chooseUs:
      "Leads arrive through marketing, and you want capture, follow-up and booking in one place.",
  },
  {
    id: "monday-crm",
    name: "monday CRM",
    category: "Visual work OS CRM",
    tagline:
      "Colourful, flexible boards that people enjoy using — with lighter marketing underneath.",
    entryPrice: "From ~$12–28/user/mo (USD)",
    bestFor:
      "Teams already working in monday who want deals on the same boards",
    difference:
      "Boards are quick, but they are not a marketing engine — ours is.",
    theirWins: [
      "Extremely quick to set up and genuinely pleasant to look at.",
      "Highly customisable boards for deals, projects and handovers in one place.",
      "Automation recipes are approachable for non-technical teams.",
      "Great if your operations already run on monday.",
    ],
    ourWins: [
      "Native email marketing, SMS and speed-to-lead — no recipes required.",
      "Websites, funnels and booking calendars included.",
      "Automation quotas do not cap your follow-up.",
      "AI that builds the workflow, not just a block inside a board.",
    ],
    values: [
      "From ~$12–28/user/mo (USD), seat-based with board tiers.",
      "Contacts live on boards; limits by seat tier.",
      "Email integration and templates; mass email on higher tiers.",
      "Not native — needs an integration.",
      "No website or funnel builder.",
      "No native booking calendar.",
      "Automation recipes with monthly action quotas.",
      "AI blocks and assistants on higher tiers.",
      "Support and templates; no coaching included.",
      "Hours — boards are quick, but you build the structure yourself.",
    ],
    chooseThem:
      "Your business already runs on monday boards and you want deals sitting beside your projects.",
    chooseUs:
      "You need the marketing and follow-up engine, not just a place to display deals.",
  },
  {
    id: "attio",
    name: "Attio",
    category: "AI-native CRM",
    tagline:
      "The modern, data-first CRM startups love. Fast, flexible, and light on marketing.",
    entryPrice: "Free tier; paid from ~$36/user/mo (USD)",
    bestFor: "Tech-forward startups with a data-minded team",
    difference:
      "Same modern feel, but built for service businesses that need SMS, funnels and bookings.",
    theirWins: [
      "Flexible data model with automatic enrichment — very little manual entry.",
      "Fast, modern interface that technical teams enjoy.",
      "Strong API and integration story for product-led companies.",
      "AI-native research and record building.",
    ],
    ourWins: [
      "Built for lead-to-booked-job service businesses, not product-led SaaS.",
      "Native SMS, newsletters, funnels and booking calendars.",
      "No per-seat maths as your team grows — unlimited users on Professional.",
      "Human onboarding, SOPs and a live group growth session.",
    ],
    values: [
      "Free tier, then ~$36/user/mo (USD).",
      "Flexible records built for enrichment.",
      "Email sync and sequences; no newsletter engine.",
      "Not native.",
      "No website or funnel builder.",
      "No native booking calendar.",
      "Workflow automations on paid tiers.",
      "AI-native enrichment and research.",
      "Docs and support; no coaching included.",
      "Hours — modern and fast to adopt.",
    ],
    chooseThem:
      "You are a product-led tech company whose team is comfortable with data models and APIs.",
    chooseUs:
      "You sell services, leads arrive by phone and form, and follow-up speed decides the job.",
  },
  {
    id: "close",
    name: "Close",
    category: "Outbound sales CRM",
    tagline: "Built for outbound: calling, SMS and sequences in one place.",
    entryPrice: "From ~$49/user/mo (USD)",
    bestFor: "Outbound-heavy sales teams living on the phone",
    difference:
      "We match the native SMS and calling, then add marketing, funnels and a website.",
    theirWins: [
      "Native two-way SMS and calling — a real strength, not an integration.",
      "Excellent sequences for outbound prospecting.",
      "AI call summaries and drafting that save real admin time.",
      "Unlimited smart views and a clean lead workflow.",
    ],
    ourWins: [
      "Inbound marketing engine: newsletters, funnels, opt-ins and reactivation.",
      "Websites and landing pages built by chat.",
      "Booking calendars and no-show follow-up included.",
      "Lower entry price, with setup help and coaching on the higher plans.",
    ],
    values: [
      "From ~$49/user/mo (USD) — a higher entry point.",
      "Unlimited smart views and leads; priced per seat.",
      "Built-in sequences and templates.",
      "Native two-way SMS — a genuine strength.",
      "No website or funnel builder.",
      "Call scheduling and a dialler built in.",
      "Sequences and workflow automation.",
      "AI call summaries and drafting.",
      "Support only; no coaching included.",
      "Hours — outbound-first by design.",
    ],
    chooseThem:
      "Your growth is outbound prospecting at volume and your team is on the phone all day.",
    chooseUs:
      "Your growth comes from inbound enquiries and a database you already own.",
  },
  {
    id: "activecampaign",
    name: "ActiveCampaign",
    category: "Email & automation platform",
    tagline:
      "Some of the best email journeys anywhere, with a light CRM attached.",
    entryPrice: "From ~$29/mo (USD), rising with contacts",
    bestFor: "Email-led businesses with sophisticated nurture",
    difference:
      "Comparable email automation, plus a real CRM, SMS, funnels and bookings underneath.",
    theirWins: [
      "Best-in-class email automation, segmentation and deliverability.",
      "Visual journey builder that marketers genuinely like.",
      "AI content suggestions and predictive sending.",
      "Strong split-testing and reporting for email.",
    ],
    ourWins: [
      "A full CRM and pipeline, not a contact list with deals bolted on.",
      "Native SMS, missed-call textback and speed-to-lead.",
      "Websites, funnels and booking calendars in the same app.",
      "PAYG sending instead of contact-tier pricing that punishes list growth.",
    ],
    values: [
      "From ~$29/mo (USD), rising with contact count.",
      "Contact-based pricing — costs step up as the list grows.",
      "Best-in-class email journeys and segmentation.",
      "SMS add-on, primarily US-centric.",
      "Landing pages and forms; no full site builder.",
      "No native booking calendar.",
      "Excellent visual automation.",
      "AI content and predictive sending.",
      "Support and academy; no coaching included.",
      "Days — automation takes real design work.",
    ],
    chooseThem:
      "Email is your primary channel and you need the deepest journey builder available.",
    chooseUs:
      "You need email plus SMS, bookings and a website, run from one place by one team.",
  },
  {
    id: "creatio",
    name: "Creatio",
    category: "No-code process platform",
    tagline:
      "No-code process automation with AI agents, aimed at mid-market and enterprise.",
    entryPrice: "Quote-based; typically ~$25–50+/user/mo (USD)",
    bestFor: "Mid-market teams with complex, documented processes",
    difference:
      "No-code automation without an implementation project or per-seat licence.",
    theirWins: [
      "Genuinely strong no-code process and workflow design.",
      "AI agents and copilot built into the platform.",
      "Handles complex, regulated, multi-step business processes.",
      "Flexible deployment and enterprise integration options.",
    ],
    ourWins: [
      "Live in days on a published price, with no implementation project.",
      "Marketing, SMS, funnels and websites included rather than licensed.",
      "AI Builder writes the workflow for you in plain language.",
      "Coaching and SOPs so your team can own it after handover.",
    ],
    values: [
      "Quote-based; typically ~$25–50+/user/mo (USD).",
      "Enterprise data model with effectively unlimited records.",
      "Native email marketing and templates.",
      "Native SMS via provider integration.",
      "Landing pages and portals.",
      "Meeting scheduling built in.",
      "No-code process automation — its core strength.",
      "AI agents and copilot.",
      "Partner implementation; no coaching included.",
      "Weeks — it is an implementation project.",
    ],
    chooseThem:
      "You are mid-market or enterprise with complex processes and a partner to implement them.",
    chooseUs:
      "You want the process automated this month, by AI, without a project plan.",
  },
];

/* ------------------------------------------------------------------ *
 * The stack of small tools
 * ------------------------------------------------------------------ */

export type StackJob = {
  job: string;
  tools: string;
  cost: string;
  growthMonster: string;
};

export const STACK_JOBS: StackJob[] = [
  {
    job: "Website & landing pages",
    tools: "Webflow or WordPress",
    cost: "$25–$80",
    growthMonster: "Websites and landing pages in the same app",
  },
  {
    job: "Funnels & opt-in pages",
    tools: "ClickFunnels or Leadpages",
    cost: "$97–$147",
    growthMonster: "Funnels and opt-in pages built by chat",
  },
  {
    job: "CRM & pipeline",
    tools: "HubSpot or Pipedrive",
    cost: "$20–$90 per user",
    growthMonster: "CRM, pipelines and deals included",
  },
  {
    job: "Email marketing",
    tools: "Mailchimp or Klaviyo",
    cost: "$20–$150",
    growthMonster: "Newsletters and sequences, PAYG per send",
  },
  {
    job: "SMS & missed-call textback",
    tools: "Twilio or Podium",
    cost: "$50–$400",
    growthMonster: "Two-way SMS and speed-to-lead, PAYG per segment",
  },
  {
    job: "Booking & calendar",
    tools: "Calendly",
    cost: "$12–$20 per user",
    growthMonster: "Booking calendars and reminders included",
  },
  {
    job: "Video calls & recordings",
    tools: "Zoom",
    cost: "$15–$25 per user",
    growthMonster: "Bookings, reminders and follow-up in one place",
  },
  {
    job: "Automation glue",
    tools: "Zapier or Make",
    cost: "$30–$100+",
    growthMonster: "AI Builder workflows inside the app — no glue",
  },
  {
    job: "Forms & surveys",
    tools: "Typeform",
    cost: "$25–$99",
    growthMonster: "Forms and surveys built in",
  },
  {
    job: "Reporting & dashboards",
    tools: "Google Sheets or Looker Studio",
    cost: "$0–$60",
    growthMonster: "Dashboards and ROI reporting built in",
  },
  {
    job: "AI assistant",
    tools: "ChatGPT Plus",
    cost: "$20–$30",
    growthMonster: "Ask AI working on your own data, not a blank chat",
  },
  {
    job: "Tasks & follow-up",
    tools: "Notion or Asana",
    cost: "$10–$25 per user",
    growthMonster: "Tasks and follow-up on the contact record",
  },
];

export const STACK_COST_NOTE =
  "A typical service business stack lands somewhere between $300 and $900 a month in subscriptions — before you count the hours spent keeping the tools in sync, or the leads that quietly fall between them.";

export const STACK_BREAKS = [
  "A lead lands in one tool and never reaches the next one, so nobody follows up.",
  "There is no single record of truth — the story lives across five logins.",
  "Every tool bills per seat, so hiring a person adds four subscriptions.",
  "Someone has to own the Zaps, and when they leave, the automations break.",
  "Reporting is stitched together by hand, so it is always a month behind.",
  "Missed-call textback and speed-to-lead are the first things to fall over.",
];

export const STACK_WHEN_RIGHT =
  "A stack is the right answer when you only need one job done well — just email, just video, just accounting — or when you already run a deep enterprise platform with a team to operate it. The stack stops making sense the moment you need the pieces to talk to each other and nobody owns the wiring.";

export const CRM_COMPARE_CLOSING = {
  title: "Still weighing it up?",
  body: "Take the suitability quiz for an instant read on whether the app, the managed service or the free portal fits. Or book a 60-minute growth audit and we will tell you honestly which tool — including a competitor — makes sense for your business.",
  primary: { label: "Take the suitability quiz", href: "/diagnostic" },
  secondary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
  },
  tertiary: { label: "See the app plans", href: APP_PRICING_LINK },
  managed: { label: "See the managed proposal", href: MANAGED_CRM_LINK },
};
