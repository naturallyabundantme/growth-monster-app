import type { AddOnId } from "./AddOnServices";
import { ASCENSION_STAGES, type AscensionStage } from "./homeContent";
import { QUESTIONS, type PlanId, type SolutionId } from "./quizQuestions";

export { QUESTIONS };
export type {
  AnswerOption,
  PlanId,
  Question,
  SolutionId,
} from "./quizQuestions";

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

export type DiagnosisRow = { label: string; value: string };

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
  /** The revenue band they picked, with what actually fits at that stage. */
  stage?: AscensionStage;
  /** The bottleneck, read back in plain English. */
  diagnosis: DiagnosisRow[];
};

/**
 * Scores the answers against six possible solutions, then applies the hard
 * constraints that decide what is genuinely available: managed needs a managed
 * budget, an in-house build needs people to run it, and strategy needs a plan
 * underneath it. Growth stage is read back separately so the visitor can see
 * where they sit and what fits there.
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

  /* The revenue band the visitor picked — the spine of the readout. */
  const stageId = QUESTIONS.find((q) => q.id === "stage")?.options[
    answers.stage
  ]?.stage;
  const stage = ASCENSION_STAGES.find((s) => s.id === stageId);
  const stageIndex = stage ? ASCENSION_STAGES.indexOf(stage) : -1;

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

  /* Stage honesty: the free portal is a start, not a destination, once there is
     real revenue on the table. */
  if (stage && stageIndex >= 3 && solution === "portal") {
    notes.push(
      `At ${stage.range} the free portal is a starting point, not the destination — the app pays for itself at this volume, and the missing system is what is holding growth back.`,
    );
  }

  /* Stage honesty: past $50k/mo, most owners hand the running over. */
  if (
    stage &&
    stageIndex >= 4 &&
    (solution === "selfserve" || solution === "strategy")
  ) {
    notes.push(
      `At ${stage.range} most businesses this size hand the running of it over. Worth a growth audit before you commit to running it yourself — the audit carries no obligation either way.`,
    );
  }

  const reasons = QUESTIONS.flatMap((q) => {
    const option = q.options[answers[q.id]];
    if (!option) return [];
    if ((option.solutions?.[solution] ?? 0) <= 0) return [];
    return [{ question: q.short, answer: option.label }];
  }).slice(0, 5);

  /* The bottleneck, read back in the visitor's own words. */
  const diagnosis = [
    { id: "bottleneck", label: "Biggest pain" },
    { id: "speed", label: "Speed to lead" },
    { id: "database", label: "Existing database" },
    { id: "stack", label: "Follow-up today" },
  ].flatMap(({ id, label }) => {
    const option = QUESTIONS.find((q) => q.id === id)?.options[answers[id]];
    return option ? [{ label, value: option.label }] : [];
  });

  return {
    planScores,
    ranked,
    fitPct: Math.round((fitPoints / MAX_FIT) * 100),
    addOns,
    solution,
    solutionScores,
    reasons,
    notes,
    stage,
    diagnosis,
  };
};
