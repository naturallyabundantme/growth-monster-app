import {
  Bot,
  CalendarCheck,
  ChartLine,
  ClipboardCheck,
  Database,
  Handshake,
  Mail,
  Megaphone,
  MessageSquare,
  Phone,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { LEADERSHIP_COACHING } from "./leadershipCoaching";

/**
 * Managed CRM & Growth Systems proposal — Australian service-based businesses.
 * All pricing in AUD. This is the managed service, priced separately
 * from the app subscription.
 */

export const PROPOSAL_AUD_NOTE = "All pricing in AUD";

export const PROPOSAL_INTRO =
  "We build, launch, and manage your complete Lead-to-Booked-Job engine — CRM, automated speed-to-lead SMS, email newsletters, and database reactivation — on one simple invoice with zero surprise rebilling.";

export const PROPOSAL_PAINS = [
  {
    icon: Zap,
    title: "Slow follow-ups",
    body: "An enquiry that waits hours gets answered by whoever calls next. Speed-to-lead SMS replies in seconds, every time.",
  },
  {
    icon: Database,
    title: "Scattered spreadsheets",
    body: "One CRM, one database, one invoice. Pipeline hygiene and workflow maintenance are handled for you.",
  },
  {
    icon: ChartLine,
    title: "Quiet months",
    body: "Newsletters and monthly reactivation broadcasts keep the database warm, so the calendar does not go quiet.",
  },
];

export type ProposalPhase = {
  id: string;
  phase: string;
  name: string;
  term: string;
  price: string;
  unit: string;
  badge?: string;
  desc: string;
  bullets: string[];
  note: string;
};

export const PROPOSAL_PHASES: ProposalPhase[] = [
  {
    id: "launch",
    phase: "Phase 1",
    name: "Launch & Proof",
    term: "Months 1–3 · Month-to-month",
    price: "$2,997",
    unit: "/mo",
    badge: "Start here",
    desc: "We build the machine and prove it books jobs before you commit to anything longer than a month.",
    bullets: [
      "Complete CRM build or migration",
      "Dedicated AU phone number + domain authentication",
      "Speed-to-lead SMS & AI setup",
      "First newsletter cycle",
      "Database reactivation blast",
    ],
    note: "No lock-in — cancel at the end of any month.",
  },
  {
    id: "lockin",
    phase: "Phase 2",
    name: "12-Month Term",
    term: "Months 4+ · Month-to-month or 12-month lock-in",
    price: "$1,997",
    unit: "/mo",
    badge: "Save $12,000/yr",
    desc: "From month 4 the rate drops by $1,000 a month. Take it month-to-month, or lock it in for 12 months — the term protects the rate.",
    bullets: [
      "Full ongoing management of the same core scope",
      "$1,000/mo lower rate from month 4",
      "Same inclusions — nothing removed to hit the price",
    ],
    note: "A $12,000/year saving against the Phase 1 rate. Locking in for 12 months simply holds that rate for the year — month-to-month is fine too.",
  },
  {
    id: "ongoing",
    phase: "Phase 3",
    name: "Ongoing Partnership",
    term: "Month 16+ · Month-to-month",
    price: "$1,997",
    unit: "/mo",
    desc: "The partnership rolls on at the same $1,997 rate, month-to-month, with no re-signing friction and no surprise rebilling.",
    bullets: [
      "Rolls automatically month-to-month",
      "30 days' notice to stop",
      "No re-signing or renegotiation",
    ],
    note: "Stay as long as it is working. Leave with 30 days' notice when it is not.",
  },
];

export const PROPOSAL_ROADMAP_NOTE =
  "You shouldn't have to sign a 12-month contract on day one before seeing the machine run. Phase 1 is 90 days month-to-month at $2,997. From month 4 the rate drops to $1,997 — that is the $12,000 annual saving. You can take that rate month-to-month or lock it in for 12 months; the term protects the rate rather than buying a discount you would otherwise lose.";

/* ------------------------------------------------------------------ *
 * Phase comparison — the three phases, side by side
 * ------------------------------------------------------------------ */

export type ComparisonValue = boolean | string;

export type ProposalComparisonColumn = {
  id: string;
  phase: string;
  name: string;
  term: string;
  price: string;
  unit: string;
  /** Annualised cost at that phase's rate, e.g. "$35,964". */
  annual: string;
  /** Yearly saving against the Phase 1 rate, or null when there is none. */
  savings: string | null;
  badge?: string;
  highlight?: boolean;
  cta: string;
};

export const PROPOSAL_COMPARISON_COLUMNS: ProposalComparisonColumn[] = [
  {
    id: "launch",
    phase: "Phase 1",
    name: "Launch & Proof",
    term: "Months 1–3 · Month-to-month",
    price: "$2,997",
    unit: "/mo",
    annual: "$35,964",
    savings: null,
    cta: "Get started",
  },
  {
    id: "lockin",
    phase: "Phase 2",
    name: "12-Month Term",
    term: "Months 4+ · Month-to-month or 12-month lock-in",
    price: "$1,997",
    unit: "/mo",
    annual: "$23,964",
    savings: "$12,000/year",
    badge: "Best value",
    highlight: true,
    cta: "Get started",
  },
  {
    id: "ongoing",
    phase: "Phase 3",
    name: "Ongoing",
    term: "Month 16+ · Month-to-month",
    price: "$1,997",
    unit: "/mo",
    annual: "$23,964",
    savings: "$12,000/year",
    cta: "Book a demo",
  },
];

/** Rows run in the same order as PROPOSAL_COMPARISON_COLUMNS. */
export const PROPOSAL_COMPARISON_ROWS: {
  label: string;
  values: ComparisonValue[];
}[] = [
  {
    label: "Term",
    values: ["Months 1–3", "Months 4–15", "Month 16+"],
  },
  {
    label: "Commitment",
    values: ["Month-to-month", "Optional 12-month lock-in", "Month-to-month"],
  },
  {
    label: "Investment",
    values: ["$2,997/mo", "$1,997/mo", "$1,997/mo"],
  },
  {
    label: "Annual equivalent",
    values: ["~$35,964", "~$23,964", "~$23,964"],
  },
  {
    label: "Savings vs Phase 1",
    values: ["—", "$12,000/year", "$12,000/year"],
  },
  {
    label: "CRM build & migration",
    values: ["Included", "Maintained", "Maintained"],
  },
  { label: "AU phone number", values: [true, true, true] },
  { label: "Speed-to-lead SMS & AI", values: [true, true, true] },
  { label: "Email newsletters", values: [true, true, true] },
  { label: "SMS follow-ups & reactivation", values: [true, true, true] },
  { label: "Up to 1,500 SMS/mo", values: [true, true, true] },
  {
    label: "Database reactivation blast",
    values: ["Included at launch", "On request", "On request"],
  },
  {
    label: "Term commitment",
    values: ["None", "12 months", "None"],
  },
  {
    label: "Cancel policy",
    values: ["End of any month", "End of term", "30 days' notice"],
  },
];

export const PROPOSAL_COMPARISON_NOTE =
  "Same core scope in every phase — nothing is removed to hit the lower rate. Annual equivalents are 12 × the monthly rate, in AUD.";

export const PROPOSAL_CORE = [
  {
    icon: Users,
    title: "Full CRM Management",
    body: "Pipeline hygiene, lead tracking, contact management and ongoing workflow maintenance — kept clean by us, not by you.",
  },
  {
    icon: Zap,
    title: "Speed-to-Lead Automations",
    body: "Instant SMS and email responses the moment an enquiry lands, so prospects book before they call a competitor.",
  },
  {
    icon: Mail,
    title: "Email Newsletters",
    body: "Copywriting, formatting and scheduling of regular newsletters that keep your database warm and generating repeat work.",
  },
  {
    icon: MessageSquare,
    title: "SMS Follow-Ups & Reactivation",
    body: "Targeted SMS follow-up sequences plus a monthly broadcast to re-engage past customers and unclosed quotes.",
  },
  {
    icon: Star,
    title: "Reviews & Social Proof",
    body: "Automated review requests after every completed job, review widgets on your site and social proof flowing into your follow-ups — so your best work keeps selling for you.",
  },
  {
    icon: Phone,
    title: "All-Inclusive Infrastructure (Fair Use)",
    body: "One dedicated Australian phone number, standard inbound/outbound call minutes, routine AI workflow usage and up to 1,500 SMS segments a month — no surprise software bills.",
  },
];

export const PROPOSAL_FAIR_USE_NOTE =
  "Large one-off database blasts above the 1,500 SMS segment allowance are approved in advance and billed at cost.";

export const PROPOSAL_ADDONS = [
  {
    icon: TrendingUp,
    name: "Growth + Strategy Upgrade",
    price: "+$1,000/mo",
    tagline: "Higher-level strategy",
    desc: "For businesses that want the thinking, not just the running of the machine.",
    bullets: [
      "1x monthly 1-on-1 growth session (45–60 min)",
      "Custom dashboards & reporting — performance and ROI",
      "Pipeline conversion audits with recommendations",
      "Priority workflow tweaks",
    ],
  },
  {
    icon: Megaphone,
    name: "Meta Ads Management",
    price: "$2,997/mo",
    tagline: "Active lead generation",
    desc: "Full lead-generation and retargeting campaigns on Facebook and Instagram, wired straight into your CRM. Same ladder as the managed core: $2,997/mo for the first 90 days, month-to-month, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate.",
    bullets: [
      "Campaign build, ad copy and static graphics",
      "Light video editing and captions from your raw phone clips",
      "Direct CRM integration — every lead lands in the pipeline",
      "Recommended ad spend: $100/day ($3,000/mo) paid directly to Meta",
    ],
  },
  {
    icon: Users,
    name: LEADERSHIP_COACHING.name,
    price: LEADERSHIP_COACHING.price,
    tagline: "Coaching for the leaders",
    desc: "Coaching and accountability for the owner and leaders who carry the growth number. Priced per leader: $2,997/mo for the first 90 days, then $1,997/mo on a 12-month term, then $1,997/mo month-to-month.",
    bullets: LEADERSHIP_COACHING.bullets,
  },
];

export const PROPOSAL_AD_SPEND_NOTE =
  "Ad spend is paid directly to Meta — we never mark it up. Minimum floor: $66/day ($2,000/mo).";

export const PROPOSAL_STEPS = [
  {
    icon: CalendarCheck,
    title: "Confirm your start date",
    body: "Confirm your Phase 1 start date and any optional add-ons. No 12-month commitment on day one.",
  },
  {
    icon: ClipboardCheck,
    title: "15-minute onboarding",
    body: "Complete our 15-minute onboarding checklist — domain access, brand assets and your customer list export.",
  },
  {
    icon: Rocket,
    title: "Go live in 30 days",
    body: "We build the system, test every automation, and launch your first reactivation campaign inside your first 30 days.",
  },
];

export const PROPOSAL_GUARANTEE_POINTS = [
  "One invoice — no surprise rebilling",
  "Month-to-month for the first 90 days",
  "$1,000/mo discount once the system is proven",
];

export const PROPOSAL_CLOSING = "Questions? Reply directly or book a demo.";

/** Small icon exports used by the proposal page. */
export const PROPOSAL_ICONS = {
  shield: ShieldCheck,
  refresh: RefreshCw,
  bot: Bot,
  handshake: Handshake,
};
