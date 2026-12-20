/**
 * Managed CRM fit check — the self-qualification quiz for the done-for-you
 * offer (Australian service-based businesses, AUD ex GST).
 *
 * Eight questions, three outcomes: Strong fit, Good fit — let's talk, and
 * Not quite yet. Hard blockers (product business, outside Australia, budget
 * below the entry point, still researching) always route to "Not quite yet".
 */

export type FitTier = "strong" | "good" | "notyet";
export type AddOnSignal = "strategy" | "meta";

export interface Choice {
  label: string;
  hint?: string;
  /** 0–3 fit points. */
  points: number;
  /** Short phrase shown back to the visitor when this answer scores 3. */
  strength?: string;
  /** A hard disqualifier — any blocker caps the outcome at "not quite yet". */
  blocker?: string;
  /** Points at an optional add-on worth quoting on the call. */
  addOn?: AddOnSignal;
}

export interface SurveyStep {
  id: string;
  title: string;
  subtitle?: string;
  choices: Choice[];
}

export const STEPS: SurveyStep[] = [
  {
    id: "business",
    title: "What kind of business do you run?",
    subtitle:
      "Managed CRM is built for service businesses that book jobs or appointments.",
    choices: [
      {
        label: "Trade or home services",
        hint: "Plumbing, electrical, landscaping, cleaning, building",
        points: 3,
        strength: "Trade and home services — the market this is built for",
      },
      {
        label: "Professional services",
        hint: "Legal, accounting, consulting, agencies",
        points: 3,
        strength: "Professional services — the market this is built for",
      },
      {
        label: "Health, beauty or wellness",
        hint: "Clinics, salons, allied health, coaching",
        points: 3,
        strength: "Health, beauty and wellness — a booked-appointment business",
      },
      {
        label: "Another service business",
        hint: "Any business that books jobs or appointments",
        points: 2,
        strength: "A service business that books jobs",
      },
      {
        label: "Product-based or e-commerce",
        hint: "We sell products, not booked jobs",
        points: 0,
        blocker:
          "Managed CRM is built for service businesses that book jobs and appointments — a product catalogue is a different build.",
      },
    ],
  },
  {
    id: "location",
    title: "Where do you operate?",
    subtitle:
      "Phase 1 includes a dedicated Australian phone number and AU onboarding.",
    choices: [
      {
        label: "Australia",
        points: 3,
        strength:
          "Australian business — Phase 1 pricing and the AU number apply",
      },
      {
        label: "Australia and New Zealand",
        points: 2,
        strength: "Australian and NZ operations",
      },
      {
        label: "Outside Australia",
        points: 0,
        blocker:
          "Phase 1 pricing, the dedicated AU phone number and our onboarding are set up for Australian businesses.",
      },
    ],
  },
  {
    id: "team",
    title: "How big is the team that would use it?",
    choices: [
      { label: "Just me", points: 1 },
      {
        label: "2 – 5 people",
        points: 2,
        strength: "A small team of 2–5",
      },
      {
        label: "6 – 20 people",
        points: 3,
        strength: "A team of 6–20 people to run the pipeline",
      },
      {
        label: "More than 20",
        points: 3,
        strength: "A team of more than 20 to run the pipeline",
      },
    ],
  },
  {
    id: "leads",
    title: "How many new enquiries do you get in a typical month?",
    subtitle: "Rough numbers are fine — this sets the size of the machine.",
    choices: [
      { label: "Under 20", points: 1 },
      {
        label: "20 – 50",
        points: 2,
        strength: "20–50 new enquiries a month",
      },
      {
        label: "50 – 150",
        points: 3,
        strength: "50–150 new enquiries a month",
      },
      {
        label: "More than 150",
        points: 3,
        strength: "More than 150 new enquiries a month",
      },
      { label: "We do not track it", points: 0 },
    ],
  },
  {
    id: "followup",
    title: "How do you handle follow-up today?",
    choices: [
      {
        label: "Spreadsheets, inbox and memory",
        hint: "Nothing is really connected",
        points: 3,
        strength: "Follow-up is still manual — the biggest gap we close",
      },
      {
        label: "One CRM, but it is all manual",
        hint: "Someone has to remember to follow up",
        points: 2,
        strength: "A CRM that is still manual",
      },
      {
        label: "A patchwork of tools that do not talk",
        points: 3,
        strength: "Tools that do not talk to each other",
      },
      {
        label: "Mostly automated already",
        points: 1,
      },
    ],
  },
  {
    id: "challenge",
    title: "What is costing you the most right now?",
    choices: [
      {
        label: "Slow follow-up on new enquiries",
        hint: "Leads go cold before anyone calls",
        points: 3,
        strength: "Slow follow-up is costing you jobs",
      },
      {
        label: "Quiet months and no repeat work",
        hint: "The database goes unused",
        points: 3,
        strength: "A database waiting to be reactivated",
      },
      {
        label: "Quotes and leads slipping through",
        points: 3,
        strength: "Quotes and leads slipping through the pipeline",
      },
      {
        label: "No visibility into what is working",
        points: 2,
        strength: "No visibility into what is working",
        addOn: "strategy",
      },
      {
        label: "Not enough leads at the top",
        hint: "We need more conversations to start",
        points: 1,
        addOn: "meta",
      },
    ],
  },
  {
    id: "budget",
    title: "What monthly investment feels right for a managed service?",
    subtitle:
      "Phase 1 is $2,997/mo for the first 90 days, then $1,997/mo. All pricing in AUD, ex GST.",
    choices: [
      {
        label: "Under $500",
        points: 0,
        blocker:
          "Managed CRM starts at $2,997/mo. Below that, the Growth Monster App on its own is the better spend.",
      },
      { label: "$500 – $1,500", points: 1 },
      {
        label: "$1,500 – $2,000",
        points: 2,
        strength: "Budget close to the Phase 1 rate",
      },
      {
        label: "$2,000 – $3,000",
        points: 3,
        strength: "Budget fits Phase 1 without stretching",
      },
      {
        label: "$3,000+",
        points: 3,
        strength: "Budget fits Phase 1 with room for add-ons",
      },
      { label: "Not sure yet", points: 1 },
    ],
  },
  {
    id: "readiness",
    title: "When would you want the system live?",
    choices: [
      {
        label: "This month",
        points: 3,
        strength: "Ready to start this month",
      },
      {
        label: "Next 30 – 60 days",
        points: 3,
        strength: "Ready to start in the next 30–60 days",
      },
      {
        label: "Next quarter",
        points: 2,
        strength: "Ready to start next quarter",
      },
      {
        label: "Just researching for now",
        points: 0,
        blocker:
          "You are still researching — come back when you have a start date in mind and we will build it then.",
      },
    ],
  },
];

export const MAX_POINTS = STEPS.length * 3;
export const STRONG_THRESHOLD = 20;
export const GOOD_THRESHOLD = 13;

export const TIER_COPY: Record<
  FitTier,
  { label: string; headline: string; body: string }
> = {
  strong: {
    label: "Strong fit",
    headline: "Managed CRM is built for a business like yours",
    body: "You are an Australian service business with real enquiry volume and follow-up that still depends on someone remembering. That is exactly the gap the managed core closes — and the reactivation campaign gives you revenue back inside the first 30 days.",
  },
  good: {
    label: "Good fit — let's talk",
    headline: "Most of the pieces are already in place",
    body: "There is a real gap we can close, but one or two answers need a conversation before we quote. A 15-minute walkthrough is enough to tell you honestly whether Phase 1 makes sense for your business.",
  },
  notyet: {
    label: "Not quite yet",
    headline: "This is not the right spend for you today",
    body: "We would rather tell you now than sell you a retainer you resent. Fix what is missing below and come back — Phase 1 will make a lot more sense then.",
  },
};

export type QuizResult = {
  tier: FitTier;
  points: number;
  maxPoints: number;
  scorePct: number;
  blockers: string[];
  strengths: string[];
  addOns: AddOnSignal[];
};

/** Scores the fit check and returns the outcome tier plus the reasons why. */
export const scoreQuiz = (answers: Record<string, number>): QuizResult => {
  let points = 0;
  const blockers: string[] = [];
  const strengths: string[] = [];
  const addOns: AddOnSignal[] = [];

  for (const step of STEPS) {
    const choice = step.choices[answers[step.id]];
    if (!choice) continue;
    points += choice.points;
    if (choice.blocker) blockers.push(choice.blocker);
    if (choice.points >= 2) strengths.push(choice.strength ?? choice.label);
    if (choice.addOn && !addOns.includes(choice.addOn)) {
      addOns.push(choice.addOn);
    }
  }

  const scorePct = Math.round((points / MAX_POINTS) * 100);

  const tier: FitTier =
    blockers.length > 0
      ? "notyet"
      : points >= STRONG_THRESHOLD
        ? "strong"
        : points >= GOOD_THRESHOLD
          ? "good"
          : "notyet";

  return {
    tier,
    points,
    maxPoints: MAX_POINTS,
    scorePct,
    blockers,
    strengths: strengths.slice(0, 5),
    addOns,
  };
};
