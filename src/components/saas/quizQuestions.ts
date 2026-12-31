import type { AddOnId } from "./AddOnServices";

export type PlanId = "tester" | "starter" | "professional" | "expert";

/**
 * The six things someone can actually buy or use. The quiz's real output is a
 * solution, not a plan tier: the plan only matters once self-serve wins.
 */
export type SolutionId =
  "managed" | "leadgen" | "strategy" | "inhouse" | "selfserve" | "portal";

export interface AnswerOption {
  label: string;
  hint?: string;
  scores: Partial<Record<PlanId, number>>;
  /** Signals for the paid add-on services (managed CRM, lead generation). */
  addOns?: Partial<Record<AddOnId, number>>;
  /** Weight toward each solution — this is what the recommendation is built on. */
  solutions?: Partial<Record<SolutionId, number>>;
  /**
   * The solution this answer is asking for outright. Only the desired-future
   * question sets it: intent routes the result, pain and budget qualify it.
   */
  intent?: SolutionId;
  /** Revenue band this answer sits in — powers the growth-stage readout. */
  stage?: string;
  fit: number;
}

export interface Question {
  id: string;
  /** Short label used when echoing the answer back as a reason. */
  short: string;
  title: string;
  subtitle?: string;
  options: AnswerOption[];
}

/**
 * Twelve questions, in the order a founder would actually think about them:
 * who they are, what the business turns over, who runs it, how leads are handled
 * today, how fast they answer, what is sitting in the list, what hurts most,
 * where they want to be, what they will spend, how much help they want, whether
 * they need leads, and when they want it live.
 */
export const QUESTIONS: Question[] = [
  {
    id: "role",
    short: "Your role",
    title: "Which best describes your role?",
    subtitle: "The app is built for three kinds of growth people.",
    options: [
      {
        label: "Entrepreneur or founder",
        hint: "You are the whole growth team",
        scores: { tester: 2, starter: 2, expert: 1 },
        solutions: { selfserve: 2, managed: 1, portal: 1 },
        fit: 2,
      },
      {
        label: "Business development manager",
        hint: "You are measured on pipeline",
        scores: { expert: 2, professional: 1 },
        solutions: { selfserve: 2, strategy: 1 },
        fit: 2,
      },
      {
        label: "Marketing manager",
        hint: "You need to prove campaign return",
        scores: { expert: 2, professional: 1 },
        solutions: { selfserve: 2, strategy: 1 },
        fit: 2,
      },
      {
        label: "Operations or team lead",
        hint: "You keep the systems running",
        scores: { starter: 1, expert: 2 },
        solutions: { selfserve: 2, inhouse: 1 },
        fit: 1,
      },
    ],
  },
  {
    id: "stage",
    short: "Growth stage",
    title: "What is the business turning over in a typical month?",
    subtitle:
      "Monthly revenue before expenses. This is the single best signal of what level of help actually fits — and what would be premature.",
    options: [
      {
        label: "$0 — just starting",
        hint: "No consistent revenue yet",
        scores: { tester: 3, starter: 1 },
        solutions: { portal: 3, selfserve: 1 },
        stage: "stage-0",
        fit: 1,
      },
      {
        label: "$1 – $1,000/mo",
        hint: "First customers, nothing tracked",
        scores: { tester: 2, starter: 3 },
        solutions: { selfserve: 3, portal: 1 },
        stage: "stage-1k",
        fit: 2,
      },
      {
        label: "$1,000 – $10,000/mo",
        hint: "Real demand, but it leaks",
        scores: { starter: 2, professional: 2, expert: 1 },
        solutions: { selfserve: 3, strategy: 1 },
        stage: "stage-10k",
        fit: 3,
      },
      {
        label: "$10,000 – $50,000/mo",
        hint: "A team, more channels, no single source of truth",
        scores: { professional: 2, expert: 2 },
        addOns: { managed: 1 },
        solutions: { managed: 3, selfserve: 1 },
        stage: "stage-50k",
        fit: 3,
      },
      {
        label: "$50,000 – $100,000/mo",
        hint: "The system works — volume is the constraint",
        scores: { professional: 2, expert: 2 },
        addOns: { leadgen: 2 },
        solutions: { leadgen: 3, managed: 1 },
        stage: "stage-100k",
        fit: 2,
      },
      {
        label: "$100,000 – $200,000/mo",
        hint: "Growth depends on systems your team can run",
        scores: { professional: 3, expert: 2 },
        solutions: { inhouse: 3, strategy: 1 },
        stage: "stage-100k-200k",
        fit: 2,
      },
      {
        label: "$200,000+/mo",
        hint: "Marketing, sales and retention need one owner",
        scores: { professional: 3 },
        solutions: { inhouse: 2, strategy: 3 },
        stage: "stage-200k-plus",
        fit: 1,
      },
    ],
  },
  {
    id: "team",
    short: "Team size",
    title: "How many people will use it?",
    options: [
      {
        label: "Just me",
        scores: { tester: 3, starter: 2 },
        solutions: { selfserve: 2, managed: 1, portal: 1 },
        fit: 2,
      },
      {
        label: "2 – 5 people",
        scores: { starter: 3, expert: 1 },
        solutions: { selfserve: 2, managed: 2 },
        fit: 2,
      },
      {
        label: "6 – 20 people",
        scores: { expert: 3 },
        solutions: { selfserve: 2, inhouse: 2, strategy: 1 },
        fit: 2,
      },
      {
        label: "More than 20",
        scores: { professional: 3, expert: 1 },
        solutions: { selfserve: 1, inhouse: 3, strategy: 1 },
        fit: 2,
      },
    ],
  },
  {
    id: "stack",
    short: "How you manage leads today",
    title: "How do you manage leads and follow-up today?",
    options: [
      {
        label: "Spreadsheets, inbox and memory",
        hint: "Nothing is really connected",
        scores: { tester: 2, starter: 2 },
        solutions: { managed: 3, selfserve: 2 },
        fit: 2,
      },
      {
        label: "A patchwork of 5+ tools",
        hint: "They do not talk to each other",
        scores: { expert: 3 },
        solutions: { selfserve: 3, strategy: 1 },
        fit: 3,
      },
      {
        label: "One CRM, but it is not automated",
        scores: { expert: 2, professional: 1 },
        solutions: { selfserve: 3, managed: 1 },
        fit: 2,
      },
      {
        label: "Mostly automated already",
        scores: { professional: 3 },
        solutions: { selfserve: 2, strategy: 2 },
        fit: 1,
      },
    ],
  },
  {
    id: "speed",
    short: "Speed to lead",
    title: "How fast does a new enquiry get a reply?",
    subtitle:
      "Speed to lead is the biggest single lever on booked work. Most businesses guess wrong here.",
    options: [
      {
        label: "Within 5 minutes",
        hint: "Automated, or someone watching the inbox",
        scores: { expert: 2, professional: 2 },
        solutions: { selfserve: 2, strategy: 1 },
        fit: 2,
      },
      {
        label: "Same day",
        hint: "Usually before close of business",
        scores: { starter: 1, expert: 2 },
        solutions: { selfserve: 2, managed: 1 },
        fit: 2,
      },
      {
        label: "Within 24 hours",
        hint: "It waits until someone gets to it",
        scores: { starter: 2, expert: 2 },
        solutions: { managed: 2, selfserve: 2 },
        fit: 3,
      },
      {
        label: "Days later — or never",
        hint: "It depends who sees it first",
        scores: { starter: 2, professional: 1 },
        addOns: { managed: 2 },
        solutions: { managed: 3, selfserve: 1 },
        fit: 3,
      },
      {
        label: "We do not know",
        hint: "Nobody measures it",
        scores: { expert: 2 },
        solutions: { managed: 2, selfserve: 1, strategy: 1 },
        fit: 2,
      },
    ],
  },
  {
    id: "database",
    short: "Existing database",
    title:
      "How many past customers and old leads are sitting in a list somewhere?",
    subtitle:
      "An unused list is the cheapest work you will ever book — reactivation usually pays for the system.",
    options: [
      {
        label: "Under 100",
        scores: { tester: 2, starter: 2 },
        solutions: { selfserve: 2, portal: 1 },
        fit: 2,
      },
      {
        label: "100 – 1,000",
        scores: { starter: 2, expert: 2 },
        solutions: { selfserve: 2, managed: 1 },
        fit: 2,
      },
      {
        label: "1,000 – 5,000",
        scores: { expert: 2, professional: 2 },
        addOns: { managed: 2 },
        solutions: { managed: 3, selfserve: 1 },
        fit: 3,
      },
      {
        label: "More than 5,000",
        scores: { professional: 3, expert: 1 },
        addOns: { managed: 2 },
        solutions: { managed: 3 },
        fit: 3,
      },
      {
        label: "It is scattered everywhere",
        hint: "Spreadsheets, inbox, an old CRM",
        scores: { starter: 2, expert: 2 },
        solutions: { managed: 2, selfserve: 2 },
        fit: 2,
      },
    ],
  },
  {
    id: "bottleneck",
    short: "Biggest pain",
    title: "What is costing you the most growth right now?",
    subtitle: "This is the pain we build the recommendation around.",
    options: [
      {
        label: "Not enough leads",
        scores: { expert: 2, professional: 1 },
        addOns: { leadgen: 2 },
        solutions: { leadgen: 3, selfserve: 1 },
        fit: 2,
      },
      {
        label: "Leads slip through follow-up",
        scores: { starter: 2, expert: 2 },
        solutions: { managed: 2, selfserve: 2 },
        fit: 3,
      },
      {
        label: "Too many disconnected tools",
        scores: { expert: 3 },
        solutions: { selfserve: 3 },
        fit: 3,
      },
      {
        label: "No visibility into what is working",
        scores: { expert: 2, professional: 2 },
        solutions: { strategy: 3, selfserve: 1 },
        fit: 3,
      },
      {
        label: "No time to build the systems",
        scores: { professional: 3 },
        addOns: { managed: 2 },
        solutions: { managed: 3 },
        fit: 2,
      },
    ],
  },
  {
    id: "future",
    short: "Where you want to be",
    title: "In 12 months, what does winning look like?",
    subtitle:
      "Not where you are today — where you want the business to be. The two answers often point at different solutions.",
    options: [
      {
        label: "Jobs book themselves — I never chase a lead",
        hint: "The machine runs without me",
        scores: { professional: 2, expert: 1 },
        solutions: { managed: 3, selfserve: 1 },
        intent: "managed",
        fit: 3,
      },
      {
        label: "My team runs a growth system we own",
        hint: "Built inside the business, ours to improve",
        scores: { professional: 2, expert: 1 },
        solutions: { inhouse: 3, selfserve: 1 },
        intent: "inhouse",
        fit: 3,
      },
      {
        label: "I run it myself, with templates and SOPs",
        hint: "I want the system, not a retainer",
        scores: { starter: 2, expert: 1 },
        solutions: { selfserve: 3, portal: 1 },
        intent: "selfserve",
        fit: 2,
      },
      {
        label: "More of the right enquiries every week",
        hint: "The calendar needs filling",
        scores: { professional: 2, expert: 1 },
        addOns: { leadgen: 2 },
        solutions: { leadgen: 3, managed: 1 },
        intent: "leadgen",
        fit: 2,
      },
      {
        label: "I just want to learn the basics first",
        hint: "No commitment yet",
        scores: { tester: 3, starter: 1 },
        solutions: { portal: 3, selfserve: 1 },
        intent: "portal",
        fit: 1,
      },
    ],
  },
  {
    id: "budget",
    short: "Budget",
    title: "What monthly spend feels right?",
    subtitle: "Be honest — a plan you resent is a plan you cancel.",
    options: [
      {
        label: "Under $100",
        scores: { tester: 3, starter: 1 },
        solutions: { portal: 2, selfserve: 2 },
        fit: 2,
      },
      {
        label: "$100 – $200",
        scores: { starter: 2, expert: 1 },
        solutions: { selfserve: 3 },
        fit: 2,
      },
      {
        label: "$200 – $500",
        scores: { expert: 2, professional: 1 },
        solutions: { selfserve: 3, strategy: 1 },
        fit: 2,
      },
      {
        label: "$500 – $1,000",
        scores: { expert: 2, professional: 2 },
        solutions: { selfserve: 2, strategy: 2 },
        fit: 2,
      },
      {
        label: "$1,000 – $2,000",
        scores: { professional: 3 },
        solutions: { selfserve: 2, strategy: 2, managed: 1 },
        fit: 1,
      },
      {
        label: "$2,000+ — I want it handled",
        hint: "Managed service territory",
        scores: { professional: 3, expert: 1 },
        solutions: { managed: 3, leadgen: 1 },
        fit: 1,
      },
    ],
  },
  {
    id: "help",
    short: "How much help you want",
    title: "How much hands-on help do you want?",
    options: [
      {
        label: "I will figure it out myself",
        scores: { tester: 2, starter: 2 },
        solutions: { portal: 2, selfserve: 2 },
        fit: 2,
      },
      {
        label: "Give me templates and SOPs",
        scores: { starter: 2, expert: 2 },
        solutions: { selfserve: 2, portal: 1 },
        fit: 2,
      },
      {
        label: "I want live group growth sessions",
        hint: "Professional plan, $197/mo",
        scores: { professional: 3 },
        solutions: { selfserve: 2, strategy: 3 },
        fit: 2,
      },
      {
        label: "Run it for me — Reduce Marketing Overwhelm",
        hint: "Managed service, $1,997/mo ongoing (AUD)",
        scores: { expert: 2, professional: 1 },
        addOns: { managed: 3 },
        solutions: { managed: 3 },
        fit: 2,
      },
    ],
  },
  {
    id: "leadgen",
    short: "Lead generation",
    title: "Do you need more leads at the top of the funnel?",
    subtitle:
      "This is what decides whether Consistent Lead Flow is worth quoting.",
    options: [
      {
        label: "No — we already get enough enquiries",
        hint: "Follow-up and conversion are the real problem",
        scores: {},
        solutions: { selfserve: 1 },
        fit: 2,
      },
      {
        label: "Yes — we need more qualified leads",
        hint: "Managed Meta ads, $2,997/mo for 90 days then $1,997/mo + ad spend",
        scores: { expert: 1, professional: 1 },
        addOns: { leadgen: 3 },
        solutions: { leadgen: 3 },
        fit: 2,
      },
      {
        label: "Not sure — we have never tested paid lead gen",
        scores: {},
        addOns: { leadgen: 1 },
        solutions: { leadgen: 1, selfserve: 1 },
        fit: 1,
      },
    ],
  },
  {
    id: "readiness",
    short: "Timeline",
    title: "When would you want the system live?",
    subtitle:
      "A system you start next quarter is a system you will still be chasing next quarter.",
    options: [
      {
        label: "This month",
        hint: "Ready to move now",
        scores: { professional: 2, expert: 2 },
        solutions: { managed: 2, selfserve: 2 },
        fit: 3,
      },
      {
        label: "Next 30 – 60 days",
        scores: { professional: 1, expert: 2 },
        solutions: { managed: 2, selfserve: 2 },
        fit: 3,
      },
      {
        label: "Next quarter",
        scores: { starter: 2, expert: 1 },
        solutions: { selfserve: 2, managed: 1 },
        fit: 2,
      },
      {
        label: "Just researching for now",
        hint: "No start date yet",
        scores: { tester: 3 },
        solutions: { portal: 3, selfserve: 1 },
        fit: 1,
      },
    ],
  },
];
