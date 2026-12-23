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
        hint: "Meta ads add-on, +$2,000/mo + ad spend",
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
];

export const PLAN_RANK: PlanId[] = [
  "professional",
  "expert",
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
  expert: [
    "10 users and 10,000 contacts",
    "Unlimited automations and full reporting",
    "1-on-1 onboarding session + custom website ($1,994 value)",
  ],
  professional: [
    "Unlimited users and contacts",
    "1 live group growth session every month",
    "Priority support and lowest PAYG rates",
  ],
};

export const MAX_FIT = QUESTIONS.length * 3;

/* ------------------------------------------------------------------ *
 * Solution copy — what each outcome actually means for the visitor
 * ------------------------------------------------------------------ */

export const SOLUTION_COPY: Record<
  SolutionId,
  { label: string; headline: string; body: string }
> = {
  managed: {
    label: "Reduce Marketing Overwhelm — done for you",
    headline: "You want it built and run for you",
    body: "Your answers point to the managed path: follow-up that still depends on someone remembering, no time to build the systems, and a budget that covers a team doing the work. We build the machine, run it and report on it — one invoice, no surprise rebilling.",
  },
  leadgen: {
    label: "Reduce Marketing Overwhelm + Consistent Lead Flow",
    headline: "You need the engine and more enquiries",
    body: "Your answers point to the managed engine plus active lead generation: build the follow-up machine first, then feed it with Meta campaigns. Both are quoted together after a growth audit, so you never pay for leads your follow-up cannot handle.",
  },
  strategy: {
    label: "App plan + Growth + Strategy",
    headline: "You want the system and the thinking",
    body: "Your answers point to the app plus the strategy layer: you will run the platform, but the gap is knowing what to fix next and proving it with reporting. The Growth + Strategy upgrade adds a monthly 1-on-1 growth session, custom dashboards and reporting, and pipeline conversion audits with recommendations.",
  },
  inhouse: {
    label: "Build it in-house — done with you",
    headline: "You want to own the machine",
    body: "Your answers point to the done-with-you build: enough team to run it, and the appetite to own a growth system rather than rent one. We architect and engineer it inside your business, then train your people to run and improve it.",
  },
  selfserve: {
    label: "Self-serve app — you run it",
    headline: "You want the platform, not a retainer",
    body: "Your answers point to the self-serve path: you have the people, the budget or the appetite to run the system yourself. Every plan includes the Learning Hub, the Process Resource Library and the 24/7 support portal.",
  },
  portal: {
    label: "Free Growth Portal — start free",
    headline: "Start free, buy when it earns it",
    body: "Your answers say you are not ready to commit to a plan yet — and that is a fine place to start. The Growth Portal gives you the templates, SOPs and training free, so you can prove the process before you pay for software.",
  },
};

/** Tie-break order when two solutions score the same. */
const SOLUTION_ORDER: SolutionId[] = [
  "leadgen",
  "managed",
  "strategy",
  "inhouse",
  "selfserve",
  "portal",
];

export type QuizResult = {
  planScores: Record<PlanId, number>;
  ranked: PlanId[];
  fitPct: number;
  addOns: AddOnId[];
  solution: SolutionId;
  solutionScores: Record<SolutionId, number>;
  /** The answers that drove the recommendation, echoed back verbatim. */
  reasons: { question: string; answer: string }[];
  /** Honest constraints that ruled a solution out. */
  notes: string[];
};

/**
 * Scores the answers against six possible solutions, then applies the hard
 * constraints that decide what is genuinely available: managed needs a managed
 * budget, an in-house build needs people to run it, and strategy needs a plan
 * underneath it.
 */
export const scoreQuiz = (answers: Record<string, number>): QuizResult => {
  const planScores: Record<PlanId, number> = {
    tester: 0,
    starter: 0,
    professional: 0,
    expert: 0,
  };
  const addOnScores: Record<AddOnId, number> = { managed: 0, leadgen: 0 };
  const solutionScores: Record<SolutionId, number> = {
    managed: 0,
    leadgen: 0,
    strategy: 0,
    inhouse: 0,
    selfserve: 0,
    portal: 0,
  };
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
    for (const [solutionId, pts] of Object.entries(option.solutions ?? {})) {
      solutionScores[solutionId as SolutionId] += pts ?? 0;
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

  const budgetOption = QUESTIONS.find((q) => q.id === "budget")?.options[
    answers.budget
  ];
  const budgetHigh = budgetOption?.label.startsWith("$2,000") ?? false;
  const hasTeam = (answers.team ?? 0) >= 2;

  const eligible: Record<SolutionId, boolean> = {
    managed: budgetHigh,
    leadgen: budgetHigh,
    strategy: solutionScores.selfserve >= 2,
    inhouse: hasTeam,
    selfserve: true,
    portal: true,
  };

  const rankedSolutions = SOLUTION_ORDER.filter((id) => eligible[id]).sort(
    (a, b) => {
      if (solutionScores[b] !== solutionScores[a]) {
        return solutionScores[b] - solutionScores[a];
      }
      return SOLUTION_ORDER.indexOf(a) - SOLUTION_ORDER.indexOf(b);
    },
  );

  /* The desired future state is the intent; pain and budget qualify it. */
  const intent = QUESTIONS.find((q) => q.id === "future")?.options[
    answers.future
  ]?.intent;

  let solution: SolutionId = intent ?? rankedSolutions[0] ?? "selfserve";
  const notes: string[] = [];

  if ((solution === "managed" || solution === "leadgen") && !budgetHigh) {
    notes.push(
      "Managed starts at $2,997/mo for the first 90 days, then $1,997/mo. At the budget you chose, the app on its own is the honest starting point — you can upgrade to managed once the numbers justify it.",
    );
    solution = "selfserve";
  }

  /* Lead generation only makes sense on top of the managed engine. */
  if (solution === "leadgen" && solutionScores.managed < 4)
    solution = "managed";

  if (solution === "inhouse" && !hasTeam) {
    notes.push(
      "An in-house build needs someone to run and improve it. At your team size, the app plus the Learning Hub gets you moving faster.",
    );
    solution = "selfserve";
  }

  /* Pain adds the strategy layer on top of a self-serve plan. */
  if (
    solution === "selfserve" &&
    solutionScores.strategy >= 3 &&
    answers.help === 2
  ) {
    solution = "strategy";
  }

  const reasons = QUESTIONS.flatMap((q) => {
    const option = q.options[answers[q.id]];
    if (!option) return [];
    if ((option.solutions?.[solution] ?? 0) <= 0) return [];
    return [{ question: q.short, answer: option.label }];
  }).slice(0, 5);

  return {
    planScores,
    ranked,
    fitPct: Math.round((fitPoints / MAX_FIT) * 100),
    addOns,
    solution,
    solutionScores,
    reasons,
    notes,
  };
};
