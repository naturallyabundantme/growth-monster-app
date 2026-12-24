import {
  Clock,
  Compass,
  GraduationCap,
  Hammer,
  Handshake,
  Layers,
  Megaphone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  CRO_LINK,
  GROWTH_AUDIT_LINK,
  IN_HOUSE_LINK,
  MANAGED_CRM_LINK,
} from "./data";
import { APP_PRICING_LINK } from "./appPricingLink";
import { GROWTH_PORTAL_LINK } from "./portalLinks";

/**
 * The homepage is consultancy-led: one path from the first dollar to $1M a
 * month. Revenue stage is the spine; the level of help that fits that stage sits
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
  "Wherever the business is right now, there is a level of help that fits it — and that changes as you grow. Here is what each stage looks like from the inside, and what actually makes sense to do about it. Bands are monthly revenue.";

export const ASCENSION_STAGES: AscensionStage[] = [
  {
    id: "stage-0",
    range: "$0 — just starting",
    stage: "Start free and get the basics right",
    reality:
      "You are the whole growth team. Leads arrive by referral and luck, follow-up is whatever you remember to do, and there is no system to hand anyone.",
    help: "Free Growth Portal",
    helpDetail:
      "Our templates, SOPs, training and guidance — free, no card. Build the first version of your lead capture and follow-up yourself, then move onto the app once revenue is coming in.",
    price: "$0",
    priceNote: "No card, no trial clock",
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
    id: "stage-1k",
    range: "$1 – $1,000/mo",
    stage: "Get online and automate",
    reality:
      "You have your first customers, but the business lives in your head, a notebook and a phone. Nothing is tracked, so you cannot tell what actually produced the work.",
    help: "Growth Monster App",
    helpDetail:
      "Forms, websites, funnels and a booking calendar plus so much more: the app takes you online and puts the basics on rails — CRM, speed-to-lead follow-up and tracking that shows what is producing work. Tester or Starter intro plans (pricing unlocks after a quick opt-in), self-paced onboarding, no lock-in.",
    price: "From $167/mo",
    priceNote: "Expert $167 · Professional $197 + PAYG usage",
    bullets: [
      "Forms, websites, funnels and booking calendar",
      "CRM with automatic speed-to-lead follow-up",
      "Tracking that shows what produced the work",
    ],
    cta: "See the app plans",
    href: APP_PRICING_LINK,
    icon: Rocket,
  },
  {
    id: "stage-10k",
    range: "$1,000 – $10,000/mo",
    stage: "Run it with coaching",
    reality:
      "Demand is real but it leaks: enquiries answered hours late, quotes never chased, a database full of people who already said yes once and never heard from you again.",
    help: "$197 app + group coaching",
    helpDetail:
      "Professional ($197/mo) gives you the full app plus one live group growth session every month, where we coach you on architecting and engineering your own self-improving growth system — using your real pipelines, funnels, automations and numbers.",
    price: "$197/mo",
    priceNote: "Professional plan + PAYG usage",
    bullets: [
      "One live group growth session every month",
      "1-on-1 onboarding + custom website ($1,994 value)",
      "Unlimited users, contacts and automations",
    ],
    cta: "See the app plans",
    href: APP_PRICING_LINK,
    icon: Target,
  },
  {
    id: "stage-50k",
    range: "$10,000 – $50,000/mo",
    stage: "Take marketing off your plate",
    reality:
      "There is a team, more channels and no single source of truth. Marketing has quietly become a second job nobody owns, and the reporting you need for decisions does not exist.",
    help: "Reduce Marketing Overwhelm",
    helpDetail:
      "We build, launch and run the whole lead-to-booked-job engine: CRM, speed-to-lead, newsletters, reactivation and reporting, on one invoice. Month-to-month at $2,997 for the first 90 days, then $1,997 from month 4.",
    price: "$2,997/mo",
    priceNote: "First 90 days, then $1,997/mo on a 12-month term",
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
    id: "stage-100k",
    range: "$50,000 – $100,000/mo",
    stage: "Buy the pipeline",
    reality:
      "The system works, so the constraint is volume. You need more of the right conversations every week, and someone accountable for the cost per booked job.",
    help: "Ads — Consistent Lead Flow",
    helpDetail:
      "Meta lead-generation and retargeting campaigns built, written and managed for you, wired straight into your CRM so every lead lands in the pipeline and is followed up within seconds. Recommended ad spend $100/day, paid directly to Meta.",
    price: "+$2,000/mo",
    priceNote: "+ ad spend — recommended $100/day",
    bullets: [
      "Facebook and Instagram campaigns managed end to end",
      "Ad copy, static graphics and video captions",
      "Leads land in the CRM, followed up in seconds",
    ],
    cta: "See the lead generation offer",
    href: "/#leadgen",
    icon: Megaphone,
  },
  {
    id: "stage-100k-200k",
    range: "$100,000 – $200,000/mo",
    stage: "Own the machine",
    reality:
      "Growth now depends on systems your team can run without you. You need the engine built inside your business, documented and trained — and a growth partner in the room every month to keep improving it.",
    help: "Built for you — system + team",
    helpDetail:
      "We audit and blueprint, build and wire, train your people and document every process as an SOP — then coach it month by month. You own the system, the data and the team that runs it, and it keeps improving without us.",
    price: "Scoped on your audit",
    priceNote: "Build engagement + your app plan — AUD ex GST",
    bullets: [
      "Architecture, build and wiring inside your own account",
      "Team trained and every process written as an SOP",
      "Monthly live group growth session keeps it compounding",
    ],
    cta: "See the in-house build",
    href: IN_HOUSE_LINK,
    icon: Hammer,
  },
  {
    id: "stage-200k-plus",
    range: "$200,000+/mo",
    stage: "Own the revenue number",
    reality:
      "Marketing, sales and retention are separate departments with separate numbers, and nobody owns the revenue number end to end. This is the stage a fractional CRO earns its keep — from $200,000 a month, and beyond $1M/m.",
    help: "Fractional CRO",
    helpDetail:
      "A fractional chief revenue officer in the room: owning the growth number across marketing, sales and retention, with your team running the systems we built. Board-ready reporting, forecasting and the accountability that comes with it.",
    price: "By engagement",
    priceNote: "Scoped after your growth audit",
    bullets: [
      "Owns the revenue number across marketing and sales",
      "Board-ready reporting, forecasting and pipeline audits",
      "Coaches your leaders, not just your campaigns",
    ],
    cta: "See the fractional CRO offer",
    href: CRO_LINK,
    icon: Compass,
  },
];

export const ASCENSION_NOTE =
  "Everything here runs on the same app. What changes is how much of the building and the running you hand over. Bands are monthly revenue; all pricing in AUD, ex GST.";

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
    title: "One team from $0 to $1M a month",
    body: "No re-tendering your marketing every 12 months. The same team, the same engine, and a level of help that steps up as your business does — from a free portal to a fractional CRO.",
  },
];

export const HOME_HERO_STATS: {
  value: string;
  label: string;
  icon: LucideIcon;
}[] = [
  { value: "$0 → $1M", label: "Monthly revenue covered", icon: TrendingUp },
  { value: "7 stages", label: "One team, all the way up", icon: Layers },
  { value: "60 min", label: "Growth audit, no pitch", icon: Clock },
];

export const HOME_FAQS: { q: string; a: string }[] = [
  {
    q: "What does Growth Monster actually do?",
    a: "We help ambitious founders and service businesses grow sustainably — without burning out the person running the business. That means growth systems: lead capture, speed-to-lead follow-up, nurture, pipelines, reporting and the team to run them. We deliver them three ways: self-serve on the Growth Monster App, fully managed for you, or built inside your business and handed over.",
  },
  {
    q: "How do I know which level of help is right for me?",
    a: "It comes down to two things: what the business is doing each month, and how much of the work you want to keep doing yourself. Under $1,000/mo you start free in the Growth Portal, and the app from $167/mo takes you online, automating and tracking your performance. At $1,000–$10,000/mo you run the app with coaching on the $197 plan. At $10,000–$50,000/mo we take marketing off your plate and run it for you. Above that we buy the pipeline with ads, build the system inside your business, or put a fractional CRO in the room. You move up when the business needs it, not when a contract renews.",
  },
  {
    q: "Do I have to buy software to work with you?",
    a: "No. You can start free in the Growth Portal with our templates, SOPs and training, and never pay us a cent. If you want the engine, the Growth Monster App plans start at $167/mo, with lower-cost intro plans unlocked after a quick opt-in. If you want us to do the work, Managed CRM starts at $2,997/mo for the first 90 days. The audit tells you which one genuinely fits.",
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
  body: "Book a 60-minute growth audit and we will look at your funnel, your follow-up and your numbers, then tell you the honest next step — including when the free option is the right one.",
  primary: { label: "Book a 60-minute growth audit", href: GROWTH_AUDIT_LINK },
  secondary: { label: "Take the suitability quiz", href: "/diagnostic" },
};

export const HOME_EYEBROW_ICON = Sparkles;
