import {
  Briefcase,
  ChartLine,
  ClipboardCheck,
  Compass,
  GraduationCap,
  Handshake,
  Target,
  Users,
} from "lucide-react";
import type { CardItem, PageFaq, PageLink, StepItem } from "./ContentPage";
import {
  CRO_LINK,
  DIAGNOSTIC_LINK,
  GROWTH_AUDIT_LINK,
  IN_HOUSE_LINK,
  MANAGED_CRM_LINK,
} from "./data";

/**
 * `/business-growth-consultant` — wave 4 of the page map, and the only page
 * aimed at the "person" bucket. People searching this are past the tool
 * shopping and want a human, so the page has to be honest about what a
 * consultant is, what a coach is, and what each stage actually costs.
 */

export const CONSULTANT_META = {
  title: "Business Growth Consultant Australia | Growth Monster",
  description:
    "A business growth consultant for founder-led Australian service businesses: we find the constraint, install the growth system and coach the team.",
  path: "/business-growth-consultant",
};

export const CONSULTANT_HERO = {
  eyebrow: "The person · Business growth consultant",
  headline: {
    lead: "A business growth consultant for",
    accent: "founder-led service businesses",
  },
  sub: "Most owners do not need another strategy deck or a weekly accountability call. They need the constraint found, the system installed and the team trained to run it — so growth stops depending on how many hours the owner works. Here is how we do it, what it costs at each stage, and when a business coach is the better call.",
  primary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  secondary: { label: "Take the suitability quiz", href: DIAGNOSTIC_LINK },
  heroNote:
    "One team from your first dollar to $1M a month. If the free Growth Portal is the right next step, we will say so on the call.",
  heroCard: {
    title: "At a glance",
    facts: [
      {
        label: "Who it is for",
        value:
          "Founder-led service businesses, roughly $10,000 to $200,000 a month, where the owner is still the bottleneck.",
      },
      {
        label: "What we do",
        value:
          "Find the constraint, install the growth system, train the team, then hold the monthly cadence.",
      },
      {
        label: "What it costs",
        value:
          "App from $167/mo · Managed CRM from $2,997/mo · in-house build scoped on your audit · fractional CRO at $200,000+/mo.",
      },
      {
        label: "What it is not",
        value:
          "Not a pep talk, not a 40-page deck, and not a 12-month contract before you have seen the system work.",
      },
    ],
  },
};

export const CONSULTANT_ROLES: CardItem[] = [
  {
    icon: Briefcase,
    title: "Business consultant — systems and process",
    body: "A consultant improves the machine: the CRM, the follow-up, the reporting and the handoffs between marketing, sales and delivery. You hire the outcome, not the hours.",
  },
  {
    icon: GraduationCap,
    title: "Business coach — thinking and cadence",
    body: "A coach improves the operator: your judgement, your leadership and your rhythm of review. Valuable when the owner is the bottleneck — and it is what the monthly live group growth session is for.",
  },
  {
    icon: ChartLine,
    title: "Fractional CRO — the revenue number",
    body: "Past $200,000 a month, someone has to own revenue end to end across marketing, sales and retention. That is a different seat again, and we only fill it at that size.",
  },
];

export const CONSULTANT_ROLES_NOTE =
  "Most founder-led businesses need the first one before the second one works. A coach cannot fix a follow-up process that loses half your enquiries, and a system cannot fix a business with no idea which number it is chasing.";

export const CONSULTANT_STEPS: StepItem[] = [
  {
    title: "Start with the constraint, not the wish list",
    body: "A 60-minute growth audit on your enquiry volume, response time, close rate, database and team. We leave with one constraint named — the thing actually capping revenue — not a list of fourteen improvements with no order to them.",
  },
  {
    title: "Fix the leak before you buy the traffic",
    body: "Almost always the first fix is the follow-up: speed to lead, missed call text back, quote follow-up and database reactivation. Buying more leads into a leaking funnel is how quiet months happen.",
  },
  {
    title: "Install the system, not the advice",
    body: "Pipelines, automations, bookings, reviews and reporting, built inside the Growth Monster App or your own account. It has to keep working on the week you are on holidays.",
  },
  {
    title: "Train the team and document it",
    body: "Every process becomes an SOP in the Process Resource Library, and the person who runs it is named. A system only the owner understands is not a system — it is a second job.",
  },
  {
    title: "Hold a cadence",
    body: "A monthly review against one scoreboard: enquiries, response time, booked jobs and revenue per source. The cadence is what stops the business drifting back to how it was.",
  },
];

export const CONSULTANT_INSTALLS = [
  "One CRM record per enquiry, with the source attached",
  "Speed-to-lead SMS and email in seconds, not hours",
  "Missed call text back on every business number",
  "Quote follow-up that runs until they book or say no",
  "Database reactivation: past customers and unclosed quotes",
  "Booking calendar with reminders and no-show follow-up",
  "Automatic review requests after the job is done",
  "One scoreboard: enquiries, booked rate, revenue per source",
  "Team rhythms and SOPs so the system survives you",
];

export const CONSULTANT_STAGE_HEAD = [
  "Monthly revenue",
  "What fits there",
  "What it costs",
  "Where to look",
];

export const CONSULTANT_STAGE_ROWS: string[][] = [
  [
    "$0 — just starting",
    "Free Growth Portal: templates, SOPs, training and guidance",
    "Free",
    "Free Growth Portal",
  ],
  [
    "$1–$1,000/mo",
    "Get online and automate: forms, funnels, booking calendar",
    "From $167/mo",
    "The app",
  ],
  [
    "$1,000–$10,000/mo",
    "$197 app plus one live group growth session every month",
    "$197/mo",
    "The app with coaching",
  ],
  [
    "$10,000–$50,000/mo",
    "Reduce Marketing Overwhelm: we build and run the engine",
    "From $2,997/mo, then $1,997/mo",
    "Managed CRM",
  ],
  [
    "$50,000–$100,000/mo",
    "Buy the pipeline: managed Meta ads wired into the CRM",
    "$2,997/mo, then $1,997/mo, plus ad spend",
    "Consistent Lead Flow",
  ],
  [
    "$100,000–$200,000/mo",
    "Built for you — system plus team, trained and documented",
    "Scoped on your audit",
    "Build it in-house",
  ],
  [
    "$200,000+/mo",
    "Fractional CRO owns the revenue number end to end",
    "By engagement",
    "Fractional CRO",
  ],
];

export const CONSULTANT_STAGE_CAPTION =
  "Bands are monthly revenue. Each stage is a different amount of us, not a different quality of work — and you can move up or down as the business changes.";

export const CONSULTANT_DIFFERENT: CardItem[] = [
  {
    icon: Target,
    title: "One constraint at a time",
    body: "You get one named constraint and the fix for it, not a 40-page audit that leaves you with fourteen projects and no sequence to run them in.",
  },
  {
    icon: Handshake,
    title: "No lock-in before proof",
    body: "Managed CRM runs month-to-month for the first 90 days and the app plans are month-to-month from day one. You commit when the system has earned it, not before.",
  },
  {
    icon: Users,
    title: "The team runs it, not us",
    body: "The goal is a business that improves itself. We build, train and document so the system keeps working after the engagement ends.",
  },
  {
    icon: ClipboardCheck,
    title: "We will tell you not to hire us",
    body: "If the free Growth Portal or a $167 plan solves it, that is the answer we give. A consultant who needs every business to become a consulting project is measuring the wrong thing.",
  },
];

export const CONSULTANT_FAQS: PageFaq[] = [
  {
    q: "What does a business growth consultant actually do?",
    a: "Finds the constraint capping revenue, then installs the systems that remove it — CRM, follow-up, booking, reviews and reporting — and trains the team to run them. The deliverable is a working system and a scoreboard, not a slide deck.",
  },
  {
    q: "What is the difference between a business coach and a business consultant in Australia?",
    a: "A consultant improves systems and processes; a coach improves leadership thinking and cadence. In practice, a coach helps you make better decisions and keeps accountability, while a consultant changes the machine so those decisions have something to land on. Most founder-led businesses need the machine fixed first.",
  },
  {
    q: "How do I know whether I need a coach, a consultant or a fractional CRO?",
    a: "Take the four-question check on this page. In short: if every decision still comes back to you, you need the cadence of a coach; if enquiries and quotes are going quiet, you need a consultant to fix the machine; and past $200,000 a month, if marketing, sales and retention each report somewhere different, you need a fractional CRO to own the revenue number. The growth audit confirms it either way.",
  },
  {
    q: "How much does a business growth consultant cost?",
    a: "At Growth Monster it depends on your stage rather than a day rate: the app from $167/mo, Managed CRM from $2,997/mo for the first 90 days then $1,997/mo, an in-house build scoped on your audit, and fractional CRO by engagement at $200,000+/mo. The 60-minute growth audit is where the number gets specific.",
  },
  {
    q: "How long before we see results?",
    a: "The first fix — speed to lead and missed call text back — usually shows up in booked jobs inside a fortnight, because it recovers enquiries you were already paying for. A full system with reactivation and reporting typically takes one to two weeks to build and a quarter to prove.",
  },
  {
    q: "What size business do you work with?",
    a: "From someone earning their first dollar to businesses past $200,000 a month. The level of help changes with the stage — free portal, app, app with coaching, managed, built for you, fractional CRO — so you are never paying for a consulting engagement you do not need yet.",
  },
  {
    q: "Do you only work with Australian businesses?",
    a: "Australia is home and most clients are here, so the advice is built around Australian conditions: AUD pricing ex GST, local phone numbers, and how tradies, clinics and professional services actually buy. We also work with service businesses in New Zealand, the UK and the US.",
  },
  {
    q: "What if we cannot afford a consultant yet?",
    a: "Then do not hire one. The free Growth Portal has the templates, SOPs and training, and the app starts at $167/mo. Book the audit anyway — we will tell you what to fix first with what you already have.",
  },
];

export const CONSULTANT_RELATED: PageLink[] = [
  {
    label: "Managed CRM",
    href: MANAGED_CRM_LINK,
    note: "We build and run the engine for you — month-to-month for the first 90 days.",
  },
  {
    label: "Build it in-house",
    href: IN_HOUSE_LINK,
    note: "We install the system in your account and train your team to own it.",
  },
  {
    label: "Fractional CRO",
    href: CRO_LINK,
    note: "Past $200,000 a month: someone owns the revenue number end to end.",
  },
  {
    label: "CRM pricing Australia",
    href: "/crm-pricing-australia",
    note: "Every plan in AUD, ex GST, with setup included.",
  },
];

export const CONSULTANT_CLOSING = {
  title: "Find the one thing capping growth",
  body: "Book a 60-minute growth audit. We will look at your enquiry volume, follow-up, database and numbers, name the constraint, and tell you what to fix first — including when the free option is the right one.",
  primary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  secondary: { label: "Take the suitability quiz", href: DIAGNOSTIC_LINK },
};

export const CONSULTANT_ICON = Compass;
