export type PlanId = "tester" | "starter" | "professional" | "expert";
export type PathId = "managed" | "inhouse";
export type PathRecommendation = PathId | "both" | "none";

export const PLAN_RANK: PlanId[] = [
  "expert",
  "professional",
  "starter",
  "tester",
];

export const PLAN_REASONS: Record<PlanId, string> = {
  tester:
    "The cheapest way to test every CRM feature properly. One user, 1,500 contacts, plus a free setup session and a free custom website build.",
  starter:
    "Room for two users and 3,000 contacts, with every CRM feature plus the Learning Hub, Resource Library, support portal, free setup session and free custom website build from day one.",
  professional:
    "Built for a real team: 10 users, 10,000 contacts, unlimited automations, full reporting, a free setup session and a free custom website build.",
  expert:
    "Unlimited users and contacts, priority support, lowest usage rates and one live growth session every month.",
};

export interface Choice {
  label: string;
  scores: Partial<Record<PlanId, number>>;
  fit: number;
}

export interface SurveyStep {
  id: string;
  title: string;
  subtitle?: string;
  kind: "choice" | "text";
  placeholder?: string;
  choices?: Choice[];
}

export const STEPS: SurveyStep[] = [
  {
    id: "role",
    title: "Which role best describes you?",
    subtitle: "We tailor the recommendation to how you actually work.",
    kind: "choice",
    choices: [
      {
        label: "Entrepreneur / founder",
        scores: { tester: 2, starter: 2, professional: 1 },
        fit: 2,
      },
      {
        label: "Business development manager",
        scores: { professional: 2, expert: 1 },
        fit: 2,
      },
      {
        label: "Marketing manager",
        scores: { professional: 2, expert: 1 },
        fit: 2,
      },
      {
        label: "Operations / team lead",
        scores: { starter: 1, professional: 2 },
        fit: 1,
      },
      { label: "Other", scores: { starter: 1, professional: 1 }, fit: 1 },
    ],
  },
  {
    id: "team",
    title: "How many people will use the app?",
    kind: "choice",
    choices: [
      { label: "Just me", scores: { tester: 3, starter: 2 }, fit: 2 },
      { label: "2-5 people", scores: { starter: 3, professional: 1 }, fit: 2 },
      { label: "6-20 people", scores: { professional: 3 }, fit: 2 },
      { label: "More than 20", scores: { expert: 3, professional: 1 }, fit: 2 },
    ],
  },
  {
    id: "industry",
    title: "What industry are you in?",
    subtitle:
      "Optional, but it helps us point you at the right templates and SOPs.",
    kind: "text",
    placeholder: "e.g. professional services, real estate, coaching, trades",
  },
  {
    id: "goal",
    title: "What is the number one outcome you want?",
    kind: "choice",
    choices: [
      {
        label: "More qualified leads",
        scores: { professional: 2, expert: 1 },
        fit: 2,
      },
      {
        label: "Better follow-up and conversion",
        scores: { starter: 2, professional: 2 },
        fit: 3,
      },
      {
        label: "Replace disconnected tools",
        scores: { professional: 3 },
        fit: 3,
      },
      {
        label: "Clear reporting and visibility",
        scores: { professional: 2, expert: 2 },
        fit: 3,
      },
      {
        label: "Build systems without hiring",
        scores: { expert: 3 },
        fit: 2,
      },
    ],
  },
  {
    id: "timeline",
    title: "When would you want this running?",
    kind: "choice",
    choices: [
      { label: "This week", scores: { professional: 1, expert: 2 }, fit: 3 },
      { label: "This month", scores: { starter: 1, professional: 2 }, fit: 3 },
      { label: "Next quarter", scores: { starter: 2, tester: 1 }, fit: 2 },
      { label: "Just researching", scores: { tester: 3 }, fit: 1 },
    ],
  },
  {
    id: "budget",
    title: "What monthly software spend feels right?",
    subtitle: "A plan you resent is a plan you cancel — be honest.",
    kind: "choice",
    choices: [
      { label: "Under $30", scores: { tester: 3, starter: 1 }, fit: 2 },
      { label: "$30-$100", scores: { starter: 3 }, fit: 2 },
      { label: "$100-$200", scores: { professional: 2, expert: 2 }, fit: 2 },
      { label: "$200+", scores: { expert: 3 }, fit: 1 },
    ],
  },
];

export const MAX_FIT = STEPS.filter((s) => s.kind === "choice").length * 3;

export const PATH_REASONS: Record<PathId, string> = {
  managed:
    "Your answers point to a managed stack — you want the growth system running without building it yourself.",
  inhouse:
    "Your answers point to an in-house build — you have a team and want to own the system, with our team architecting it alongside you.",
};

/**
 * Done-for-you (managed CRM) vs done-with-you (built inside your business).
 * Index-aligned with the choices in STEPS above.
 */
const PATH_SIGNALS: Record<string, Partial<Record<PathId, number>>[]> = {
  role: [{ inhouse: 1 }, { managed: 1 }, { inhouse: 1 }, { inhouse: 1 }, {}],
  team: [{ managed: 2 }, { inhouse: 1 }, { inhouse: 2 }, { inhouse: 3 }],
  goal: [{ managed: 1 }, {}, { managed: 1 }, {}, { managed: 3 }],
  timeline: [{ managed: 2 }, { inhouse: 1 }, { inhouse: 1 }, {}],
  budget: [{}, {}, { inhouse: 1 }, { inhouse: 2, managed: 1 }],
};

export const CUSTOM_FIELD_IDS = {
  role: "FFOouDSz81yq8jm7TS1y",
  team: "3AZRt29s2tCoJHm7LZgA",
  industry: "nExVzQDVmIH31DdNp7Wv",
  goal: "t2NDWEGt1Lb39BkzClE1",
  timeline: "jPb5L9KsuE7MM4VMPU5Y",
  budget: "bbnYhtnk03MIAK48GQzr",
  plan: "7drrP1omLf3LLO4oQqzd",
  fitScore: "FqBNRgX5zgoPsnC0TUUD",
};

export const CUSTOM_FIELD_LABELS = {
  role: "Role",
  team: "Team Size",
  industry: "Industry",
  goal: "Primary Goal",
  timeline: "Implementation Timeline",
  budget: "Monthly Budget",
  plan: "Recommended Plan",
  fitScore: "Suitability Score",
};

export const scoreAnswers = (answers: Record<string, number>) => {
  const planScores: Record<PlanId, number> = {
    tester: 0,
    starter: 0,
    professional: 0,
    expert: 0,
  };
  let fitPoints = 0;

  for (const [stepId, choiceIdx] of Object.entries(answers)) {
    const surveyStep = STEPS.find((s) => s.id === stepId);
    const choice = surveyStep?.choices?.[choiceIdx];
    if (!choice) continue;
    fitPoints += choice.fit;
    for (const [planId, pts] of Object.entries(choice.scores)) {
      planScores[planId as PlanId] += pts ?? 0;
    }
  }

  const ranked = (Object.keys(planScores) as PlanId[]).sort((a, b) => {
    if (planScores[b] !== planScores[a]) return planScores[b] - planScores[a];
    return PLAN_RANK.indexOf(a) - PLAN_RANK.indexOf(b);
  });

  return {
    ranked,
    fitPct: Math.round((fitPoints / MAX_FIT) * 100),
  };
};

/**
 * Only recommend a done-for-you or done-with-you engagement when the answers
 * actually point that way — otherwise people are told to run it themselves.
 */
export const recommendPath = (
  answers: Record<string, number>,
): { path: PathRecommendation; reason?: string } => {
  const signals: Record<PathId, number> = { managed: 0, inhouse: 0 };

  for (const [stepId, choiceIdx] of Object.entries(answers)) {
    const stepSignals = PATH_SIGNALS[stepId]?.[choiceIdx];
    if (!stepSignals) continue;
    for (const [id, pts] of Object.entries(stepSignals)) {
      signals[id as PathId] += pts ?? 0;
    }
  }

  if (Math.max(signals.managed, signals.inhouse) < 2) {
    return { path: "none" };
  }

  const gap = signals.managed - signals.inhouse;
  if (gap >= 2) return { path: "managed", reason: PATH_REASONS.managed };
  if (gap <= -2) return { path: "inhouse", reason: PATH_REASONS.inhouse };
  return { path: "both" };
};
