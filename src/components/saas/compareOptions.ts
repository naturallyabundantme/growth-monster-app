import {
  Briefcase,
  Compass,
  GraduationCap,
  Hammer,
  Library,
  Rocket,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { GROWTH_AUDIT_LINK, IN_HOUSE_LINK, MANAGED_CRM_LINK } from "./data";
import { APP_PRICING_LINK } from "./appPricingLink";
import { GROWTH_PORTAL_LINK } from "./portalLinks";

/**
 * The four ways to work with Growth Monster, side by side:
 * 1. CRM unmanaged (self-serve app plans)
 * 2. Managed CRM (done for you)
 * 3. Built for you (done with you, in-house build)
 * 4. Free Growth Portal (support, guidance, training and resources)
 */

export const COMPARE_INTRO =
  "One engine, four ways to run it. Build it yourself on a self-serve plan, have us build and run it for you, have us build it inside your business and hand you the keys, or start free in the Growth Portal and do it yourself with our templates and guidance.";

export type CompareTier = {
  id: string;
  eyebrow: string;
  name: string;
  price: string;
  priceNote: string;
  tagline: string;
  bestFor: string;
  bullets: string[];
  cta: string;
  href: string;
  external?: boolean;
  highlight?: boolean;
  icon: LucideIcon;
  /** Rough split of who does the day-to-day work, as a percentage. */
  effort?: { you: number; us: number };
};

export const COMPARE_TIERS: CompareTier[] = [
  {
    id: "unmanaged",
    eyebrow: "Option 1 · Self-serve",
    name: "CRM unmanaged",
    price: "From $167/mo",
    priceNote:
      "Expert $167 · Professional $197 + PAYG · intro plans after opt-in",
    tagline: "You build it, you run it",
    bestFor: "An internal team or VA who will own the system",
    bullets: [
      "Every CRM, funnel, email, SMS, booking and AI feature",
      "Learning Hub, Process Resource Library and 24/7 support portal",
      "Self-paced onboarding guide — 1-on-1 setup on Expert & Professional",
      "Email, SMS and AI billed Pay As You Go at published rates",
    ],
    cta: "See the app plans",
    href: APP_PRICING_LINK,
    effort: { you: 100, us: 0 },
    icon: Users,
  },
  {
    id: "managed",
    eyebrow: "Option 2 · Done for you",
    name: "Reduce Marketing Overwhelm",
    price: "$2,997/mo",
    priceNote: "First 90 days, then $1,997/mo on a 12-month term — AUD ex GST",
    tagline: "We build it and run it for you",
    bestFor: "No internal marketing or admin team",
    bullets: [
      "Full CRM management, pipeline hygiene and workflow maintenance",
      "Speed-to-lead SMS and AI, newsletters and reactivation run for you",
      "AU phone number, call minutes, AI usage and 1,500 SMS/mo included",
      "Live inside 30 days — month-to-month for the first 90 days",
    ],
    cta: "See the managed proposal",
    href: MANAGED_CRM_LINK,
    highlight: true,
    effort: { you: 10, us: 90 },
    icon: Briefcase,
  },
  {
    id: "built",
    eyebrow: "Option 3 · Done with you",
    name: "Built for you",
    price: "Scoped on your audit",
    priceNote: "Build engagement + your app plan — AUD ex GST",
    tagline: "We build it inside your business, then hand you the keys",
    bestFor: "A team ready to own and run the system",
    bullets: [
      "Audit and blueprint, build and wire, train and document",
      "CRM, pipelines, speed-to-lead, funnels and dashboards built in your account",
      "Your team trained and every process written as an SOP",
      "Monthly live group growth session keeps it improving",
    ],
    cta: "See the in-house build",
    href: IN_HOUSE_LINK,
    effort: { you: 50, us: 50 },
    icon: Hammer,
  },
  {
    id: "portal",
    eyebrow: "Option 4 · Free",
    name: "Free Growth Portal",
    price: "$0",
    priceNote: "No card, no plan — support, guidance, training and resources",
    tagline: "Do it yourself, with our playbook",
    bestFor: "Not ready for a plan yet, or building it yourself",
    bullets: [
      "Free templates, SOPs and workflow blueprints",
      "Training and guidance to build it yourself",
      "Ask questions along the way",
      "Move up to a plan whenever you are ready",
    ],
    cta: "Open the Growth Portal",
    href: GROWTH_PORTAL_LINK,
    external: true,
    effort: { you: 100, us: 0 },
    icon: Library,
  },
];

/** Options 1–3, shown side by side. */
export const COMPARE_PAID_TIERS = COMPARE_TIERS.slice(0, 3);
/** Option 4 — the free Growth Portal, shown underneath the paid options. */
export const COMPARE_FREE_TIER = COMPARE_TIERS[3];

export type CompareValue = string | boolean;

export type CompareRow = {
  label: string;
  /** One value per tier, in COMPARE_TIERS order. */
  values: CompareValue[];
};

export const COMPARE_ROWS: CompareRow[] = [
  {
    label: "Who builds it",
    values: [
      "You build it",
      "We build it for you",
      "We build it with your team",
      "You build it, with our free resources",
    ],
  },
  {
    label: "Who runs it day to day",
    values: ["Your team", "Our team", "Your team", "Your team"],
  },
  {
    label: "Where it lives",
    values: [
      "Your app account",
      "Your app account, managed by us",
      "Your app account — you own it",
      "Free portal resources",
    ],
  },
  {
    label: "Investment",
    values: [
      "From $167/mo + PAYG usage",
      "$2,997/mo, then $1,997/mo",
      "App plan + build scoped on your audit",
      "Free",
    ],
  },
  {
    label: "Commitment",
    values: [
      "Month-to-month",
      "90 days month-to-month, then optional 12-month term",
      "Staged build, then monthly coaching",
      "None",
    ],
  },
  {
    label: "Time to live",
    values: [
      "Self-paced",
      "Inside 30 days",
      "About 6 weeks, staged",
      "Start today",
    ],
  },
  {
    label: "Speed-to-lead SMS & AI",
    values: [
      "You build it",
      "Built and managed for you",
      "Built with you, run by your team",
      false,
    ],
  },
  {
    label: "Newsletters & reactivation",
    values: [
      "You run them",
      "Copywritten and scheduled for you",
      "Built with you, run by your team",
      false,
    ],
  },
  {
    label: "Dashboards & reporting",
    values: [
      "You build them",
      "Custom ROI dashboard",
      "Wired to your real numbers",
      false,
    ],
  },
  {
    label: "Training & SOPs",
    values: [
      "Learning Hub + self-paced guide",
      "Managed for you",
      "Team trained, SOPs written",
      "Free templates, SOPs and training",
    ],
  },
  {
    label: "Support",
    values: [
      "24/7 support portal",
      "Dedicated management + 24/7 portal",
      "Monthly live group growth session + 24/7 portal",
      "Guidance and resources",
    ],
  },
];

export const COMPARE_NOTE =
  "The managed CRM and the in-house build both run alongside a Growth Monster App plan — the app is the engine, the service is who builds and runs it. All pricing in AUD, ex GST. On self-serve plans, email, SMS and AI are billed Pay As You Go at published rates.";

export type CompareDecision = {
  icon: LucideIcon;
  title: string;
  body: string;
  cta: string;
  href: string;
  external?: boolean;
};

export const COMPARE_DECISION: CompareDecision[] = [
  {
    icon: Users,
    title: "Choose CRM unmanaged if…",
    body: "You or your team will build and run it. You want every feature, the full Learning Hub and support portal, and the lowest monthly cost — paying only for the email, SMS and AI you actually use.",
    cta: "See the app plans",
    href: APP_PRICING_LINK,
  },
  {
    icon: Briefcase,
    title: "Choose Reduce Marketing Overwhelm if…",
    body: "You have no internal marketing or admin team and want the whole lead-to-booked-job engine built, launched and run for you — one invoice, no surprise rebilling.",
    cta: "See the managed proposal",
    href: MANAGED_CRM_LINK,
  },
  {
    icon: Compass,
    title: "Choose Built for you if…",
    body: "You have a team ready to own the system. We architect and engineer it inside your business, train your people, document every process, then coach it month by month.",
    cta: "See the in-house build",
    href: IN_HOUSE_LINK,
  },
  {
    icon: GraduationCap,
    title: "Start free if…",
    body: "You are not ready for a plan yet. The Growth Portal gives you our templates, SOPs, training and a place to ask questions — free, for as long as you need it.",
    cta: "Open the Growth Portal",
    href: GROWTH_PORTAL_LINK,
    external: true,
  },
];

export const COMPARE_CLOSING = {
  icon: Rocket,
  title: "Still not sure which one fits?",
  body: "Take the suitability quiz for an instant recommendation, or book a 60-minute growth audit and we will tell you honestly which of the four makes sense for your business — including when the answer is the free portal.",
  primary: { label: "Take the suitability quiz", href: "/diagnostic" },
  secondary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
  },
};
