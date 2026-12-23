import {
  Compass,
  GraduationCap,
  Hammer,
  Handshake,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  GROWTH_AUDIT_LINK,
  IN_HOUSE_LINK,
  INTRO_OPTIN_LINK,
  MANAGED_CRM_LINK,
} from "./data";
import { GROWTH_PORTAL_LINK } from "./portalLinks";

/**
 * The homepage is consultancy-led: one ascension model from $0 to $10M ARR.
 * Revenue stage is the spine; the level of help that fits that stage sits
 * inside it.
 */

export type AscensionStage = {
  id: string;
  range: string;
  stage: string;
  /** What is actually happening in the business at this stage. */
  reality: string;
  /** The level of help that fits. */
  help: string;
  helpDetail: string;
  /** What it costs to work with us at this stage. */
  price: string;
  priceNote: string;
  bullets: string[];
  cta: string;
  href: string;
  external?: boolean;
  icon: LucideIcon;
};

export const ASCENSION_INTRO =
  "You do not need a different agency at every stage — you need the right level of help at the right stage. Here is the ladder we walk with founders and service businesses, from the first $1 to $10M ARR, and what changes at each rung.";

export const ASCENSION_STAGES: AscensionStage[] = [
  {
    id: "stage-0",
    range: "$0 – $250k",
    stage: "Find the thing that works",
    reality:
      "You are the whole growth team. Leads arrive by referral and luck, follow-up is whatever you remember to do, and a quiet week feels like the end of the business.",
    help: "Free Growth Portal",
    helpDetail:
      "Our templates, SOPs, training and guidance — free, no card. Build the first version of your lead capture and follow-up yourself, then move onto a self-serve plan when the volume justifies it.",
    price: "$0",
    priceNote: "Tester $7/mo · Starter $27/mo when you are ready",
    bullets: [
      "Free templates, SOPs and workflow blueprints",
      "Training and a place to ask questions",
      "Move onto a plan only when it pays for itself",
    ],
    cta: "Start free in the Growth Portal",
    href: GROWTH_PORTAL_LINK,
    external: true,
    icon: GraduationCap,
  },
  {
    id: "stage-250k",
    range: "$250k – $1M",
    stage: "Plug the follow-up leak",
    reality:
      "Demand exists, but it leaks: enquiries answered hours late, quotes never chased, a database full of people who already said yes once and never heard from you again.",
    help: "Self-serve app + coaching",
    helpDetail:
      "You run the system, we coach it. Expert and Professional include the 1-on-1 onboarding session, the custom website build and — on Professional — a live growth session every month where we architect the system with you.",
    price: "From $167/mo",
    priceNote: "Expert $167 · Professional $197 + PAYG usage",
    bullets: [
      "Speed-to-lead SMS and email the moment an enquiry lands",
      "Pipelines, nurture sequences and database reactivation",
      "Monthly live growth session on Professional",
    ],
    cta: "See the app plans",
    href: INTRO_OPTIN_LINK,
    icon: Rocket,
  },
  {
    id: "stage-1m",
    range: "$1M – $3M",
    stage: "Take marketing off your plate",
    reality:
      "There is a team, more channels and no single source of truth. Marketing has quietly become a second job nobody owns, and the reporting you need for decisions does not exist.",
    help: "Managed CRM — done for you",
    helpDetail:
      "We build, launch and run the whole lead-to-booked-job engine: CRM, speed-to-lead, newsletters, reactivation and reporting, on one invoice. Month-to-month for the first 90 days, then a $1,000/mo discount when you lock in.",
    price: "$2,997/mo",
    priceNote: "First 90 days, then $1,997/mo — AUD ex GST",
    bullets: [
      "Full CRM management and workflow maintenance",
      "Newsletters and reactivation written and scheduled for you",
      "Consistent Lead Flow add-on when the pipeline needs volume",
    ],
    cta: "See the managed proposal",
    href: MANAGED_CRM_LINK,
    icon: Layers,
  },
  {
    id: "stage-3m",
    range: "$3M – $10M",
    stage: "Own the machine",
    reality:
      "Growth now depends on systems your team can run without you. You need the engine built inside your business, documented, trained — and a growth partner in the room every month to keep improving it.",
    help: "Built for you, in-house",
    helpDetail:
      "We audit and blueprint, build and wire, train your people and document every process as an SOP — then coach it month by month. You own the system and the data, and it keeps improving without us.",
    price: "Scoped on your audit",
    priceNote: "Build engagement + your app plan — AUD ex GST",
    bullets: [
      "Architecture, build and wiring inside your own account",
      "Team trained and every process written as an SOP",
      "Monthly live growth session keeps it compounding",
    ],
    cta: "See the in-house build",
    href: IN_HOUSE_LINK,
    icon: Hammer,
  },
];

export const ASCENSION_NOTE =
  "Every stage runs on the same engine — the Growth Monster App. What changes is how much of the build and the running you hand over. All pricing in AUD, ex GST.";

/** The consultancy promises — why founders stay. */
export const CONSULTANCY_PROMISES: {
  icon: LucideIcon;
  title: string;
  body: string;
}[] = [
  {
    icon: ShieldCheck,
    title: "Sustainable, not scorched earth",
    body: "Growth that needs you to work nights is not growth, it is a countdown. We build systems that hold when you step away — because a business that only runs on your adrenaline is not an asset.",
  },
  {
    icon: Target,
    title: "Systems, not campaigns",
    body: "Campaigns stop when the budget stops. We architect the capture, follow-up, nurture and reporting that keeps producing after the launch is over.",
  },
  {
    icon: Handshake,
    title: "We tell you when it is not a fit",
    body: "Every engagement starts with a 60-minute growth audit. If the honest answer is the free portal, a self-serve plan, or nothing at all, that is what you will hear.",
  },
  {
    icon: Users,
    title: "One partner from $0 to $10M",
    body: "No re-tendering your marketing every 12 months. The same team, the same engine, and a level of help that steps up as your business does.",
  },
];

export const HOME_HERO_STATS = [
  { value: "$0 → $10M", label: "ARR ascension model" },
  { value: "4 stages", label: "One partner, one engine" },
  { value: "60 min", label: "Growth audit, no pitch" },
];

export const HOME_FAQS: { q: string; a: string }[] = [
  {
    q: "What does Growth Monster actually do?",
    a: "We help ambitious founders and service businesses grow sustainably — without burning out the person running the business. That means growth systems: lead capture, speed-to-lead follow-up, nurture, pipelines, reporting and the team to run them. We deliver them three ways: self-serve on the Growth Monster App, fully managed for you, or built inside your business and handed over.",
  },
  {
    q: "What is the ascension model?",
    a: "One ladder from $0 to $10M ARR. At $0–$250k you start free in the Growth Portal and build the basics yourself. At $250k–$1M you run the app with coaching and a monthly live growth session. At $1M–$3M we take marketing off your plate with Managed CRM. At $3M–$10M we build the system inside your business, train your team and coach it monthly. You move up when the business needs it, not when a contract renews.",
  },
  {
    q: "Do I have to buy software to work with you?",
    a: "No. You can start free in the Growth Portal with our templates, SOPs and training, and never pay us a cent. If you want the engine, the Growth Monster App plans start at $7/mo. If you want us to do the work, Managed CRM starts at $2,997/mo for the first 90 days. The audit tells you which one genuinely fits.",
  },
  {
    q: "How is this different from hiring an agency?",
    a: "An agency sells you campaigns and retainers. We build the system that produces leads and bookings, then either hand you the keys or run it with you. You own the data, the automations and the process documentation — so the value stays in your business instead of leaving when the contract does.",
  },
  {
    q: "What happens in the 60-minute growth audit?",
    a: "We review your funnel, follow-up, database and numbers, then tell you honestly which stage you are at and what would actually move the needle. You leave with a clear next step — a free portal, a self-serve plan, Managed CRM, an in-house build, or nothing at all if that is the honest answer.",
  },
  {
    q: "How do you help with burnout specifically?",
    a: "By removing the work that only exists because there is no system: chasing enquiries, remembering follow-ups, rebuilding the same report every month. We automate the repetitive layer, document the process so it does not live in your head, and coach your team to run it — so growth stops depending on your hours.",
  },
  {
    q: "Is there a lock-in?",
    a: "No lock-in to start. Self-serve app plans are month-to-month, and Managed CRM starts month-to-month for the first 90 days. After that you can lock in a 12-month term for a $1,000/mo discount — your choice, once the system has proven itself.",
  },
  {
    q: "Do registered charities get help free?",
    a: "Yes. Registered charities use the Growth Monster App free, including onboarding, training and ongoing support. And every plan helps rewild the planet with PlanetWild.",
  },
];

export const HOME_CLOSING = {
  icon: Compass,
  title: "Find out which stage you are at",
  body: "Book a 60-minute growth audit and we will map your funnel, follow-up and numbers against the ascension model — then tell you the honest next step, including when it is the free one.",
  primary: { label: "Book a 60-minute growth audit", href: GROWTH_AUDIT_LINK },
  secondary: { label: "Take the suitability quiz", href: "/diagnostic" },
};

export const HOME_EYEBROW_ICON = Sparkles;
