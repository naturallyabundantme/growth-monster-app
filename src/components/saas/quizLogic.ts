import type { AddOnId } from "./AddOnServices";

export type PlanId = "tester" | "starter" | "professional" | "expert";

export interface AnswerOption {
  label: string;
  hint?: string;
  scores: Partial<Record<PlanId, number>>;
  /** Signals for the paid add-on services (managed CRM, lead generation). */
  addOns?: Partial<Record<AddOnId, number>>;
  fit: number;
}

export interface Question {
  id: string;
  title: string;
  subtitle?: string;
  options: AnswerOption[];
}

export const QUESTIONS: Question[] = [
  {
    id: "role",
    title: "Which best describes your role?",
    subtitle: "The app is built for three kinds of growth people.",
    options: [
      {
        label: "Entrepreneur or founder",
        hint: "You are the whole growth team",
        scores: { tester: 2, starter: 2, professional: 1 },
        fit: 2,
      },
      {
        label: "Business development manager",
        hint: "You are measured on pipeline",
        scores: { professional: 2, expert: 1 },
        fit: 2,
      },
      {
        label: "Marketing manager",
        hint: "You need to prove campaign return",
        scores: { professional: 2, expert: 1 },
        fit: 2,
      },
      {
        label: "Operations or team lead",
        hint: "You keep the systems running",
        scores: { starter: 1, professional: 2 },
        fit: 1,
      },
    ],
  },
  {
    id: "team",
    title: "How many people will use it?",
    options: [
      {
        label: "Just me",
        scores: { tester: 3, starter: 2 },
        fit: 2,
      },
      {
        label: "2 – 5 people",
        scores: { starter: 3, professional: 1 },
        fit: 2,
      },
      {
        label: "6 – 20 people",
        scores: { professional: 3 },
        fit: 2,
      },
      {
        label: "More than 20",
        scores: { expert: 3, professional: 1 },
        fit: 2,
      },
    ],
  },
  {
    id: "stack",
    title: "How do you manage leads and follow-up today?",
    options: [
      {
        label: "Spreadsheets, inbox and memory",
        hint: "Nothing is really connected",
        scores: { tester: 2, starter: 2 },
        fit: 2,
      },
      {
        label: "A patchwork of 5+ tools",
        hint: "They do not talk to each other",
        scores: { professional: 3 },
        fit: 3,
      },
      {
        label: "One CRM, but it is not automated",
        scores: { professional: 2, expert: 1 },
        fit: 2,
      },
      {
        label: "Mostly automated already",
        scores: { expert: 3 },
        fit: 1,
      },
    ],
  },
  {
    id: "bottleneck",
    title: "What is costing you the most growth right now?",
    options: [
      {
        label: "Not enough leads",
        scores: { professional: 2, expert: 1 },
        addOns: { leadgen: 2 },
        fit: 2,
      },
      {
        label: "Leads slip through follow-up",
        scores: { starter: 2, professional: 2 },
        fit: 3,
      },
      {
        label: "Too many disconnected tools",
        scores: { professional: 3 },
        fit: 3,
      },
      {
        label: "No visibility into what is working",
        scores: { professional: 2, expert: 2 },
        fit: 3,
      },
      {
        label: "No time to build the systems",
        scores: { expert: 3 },
        addOns: { managed: 2 },
        fit: 2,
      },
    ],
  },
  {
    id: "budget",
    title: "What monthly software spend feels right?",
    subtitle: "Be honest — a plan you resent is a plan you cancel.",
    options: [
      {
        label: "Under $30",
        scores: { tester: 3, starter: 1 },
        fit: 2,
      },
      {
        label: "$30 – $100",
        scores: { starter: 3 },
        fit: 2,
      },
      {
        label: "$100 – $200",
        scores: { professional: 2, expert: 2 },
        fit: 2,
      },
      {
        label: "$200+",
        scores: { expert: 3 },
        fit: 1,
      },
    ],
  },
  {
    id: "help",
    title: "How much hands-on help do you want?",
    options: [
      {
        label: "I will figure it out myself",
        scores: { tester: 2, starter: 2 },
        fit: 2,
      },
      {
        label: "Give me templates and SOPs",
        scores: { starter: 2, professional: 2 },
        fit: 2,
      },
      {
        label: "I want live growth sessions",
        hint: "Expert plan, $197/mo",
        scores: { expert: 3 },
        fit: 2,
      },
      {
        label: "Run it for me — Reduce Marketing Overwhelm",
        hint: "Managed service, $1,997/mo ongoing (AUD)",
        scores: { professional: 2, expert: 1 },
        addOns: { managed: 3 },
        fit: 2,
      },
    ],
  },
  {
    id: "leadgen",
    title: "Do you need more leads at the top of the funnel?",
    subtitle:
      "This is what decides whether Consistent Lead Flow is worth quoting.",
    options: [
      {
        label: "No — we already get enough enquiries",
        hint: "Follow-up and conversion are the real problem",
        scores: {},
        fit: 2,
      },
      {
        label: "Yes — we need more qualified leads",
        hint: "Meta ads add-on, +$2,000/mo + ad spend",
        scores: { professional: 1, expert: 1 },
        addOns: { leadgen: 3 },
        fit: 2,
      },
      {
        label: "Not sure — we have never tested paid lead gen",
        scores: {},
        addOns: { leadgen: 1 },
        fit: 1,
      },
    ],
  },
];

export const PLAN_RANK: PlanId[] = [
  "expert",
  "professional",
  "starter",
  "tester",
];

export const PLAN_REASONS: Record<PlanId, string[]> = {
  tester: [
    "Cheapest way to test every CRM feature properly",
    "1 user and 1,500 contacts is enough to prove the workflow",
    "Self-paced onboarding guide + full Learning Hub included",
  ],
  starter: [
    "Room for 2 users and 3,000 contacts",
    "Every CRM feature from day one",
    "Learning Hub, Resource Library, support portal + self-paced onboarding",
  ],
  professional: [
    "10 users and 10,000 contacts",
    "Unlimited automations and full reporting",
    "1-on-1 onboarding session + custom website ($1,994 value)",
  ],
  expert: [
    "Unlimited users and contacts",
    "1 live growth session every month",
    "Priority support and lowest PAYG rates",
  ],
};

export const MAX_FIT = QUESTIONS.length * 3;

export type QuizResult = {
  planScores: Record<PlanId, number>;
  ranked: PlanId[];
  fitPct: number;
  addOns: AddOnId[];
};

/** Scores plan fit and the paid add-ons from the same set of answers. */
export const scoreQuiz = (answers: Record<string, number>): QuizResult => {
  const planScores: Record<PlanId, number> = {
    tester: 0,
    starter: 0,
    professional: 0,
    expert: 0,
  };
  const addOnScores: Record<AddOnId, number> = { managed: 0, leadgen: 0 };
  let fitPoints = 0;

  for (const [qId, optIdx] of Object.entries(answers)) {
    const question = QUESTIONS.find((q) => q.id === qId);
    const option = question?.options[optIdx];
    if (!option) continue;
    fitPoints += option.fit;
    for (const [planId, pts] of Object.entries(option.scores)) {
      planScores[planId as PlanId] += pts ?? 0;
    }
    for (const [addOnId, pts] of Object.entries(option.addOns ?? {})) {
      addOnScores[addOnId as AddOnId] += pts ?? 0;
    }
  }

  const ranked = (Object.keys(planScores) as PlanId[]).sort((a, b) => {
    if (planScores[b] !== planScores[a]) return planScores[b] - planScores[a];
    return PLAN_RANK.indexOf(a) - PLAN_RANK.indexOf(b);
  });

  /* Only surface an add-on when the answers clearly point at it. */
  const addOns = (Object.keys(addOnScores) as AddOnId[]).filter(
    (id) => addOnScores[id] >= 3,
  );

  return {
    planScores,
    ranked,
    fitPct: Math.round((fitPoints / MAX_FIT) * 100),
    addOns,
  };
};
