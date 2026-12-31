/**
 * The four-question "coach, consultant or CRO?" check on
 * `/business-growth-consultant`. It is deliberately short: the page has already
 * explained the difference, so this only has to place the visitor on one of the
 * three seats and hand them the demo call.
 */

export type CroQuizId = "coach" | "consultant" | "cro";

export interface CroQuizOption {
  label: string;
  hint?: string;
  scores: Partial<Record<CroQuizId, number>>;
}

export interface CroQuizQuestion {
  id: string;
  title: string;
  subtitle?: string;
  options: CroQuizOption[];
}

export const CRO_QUIZ_QUESTIONS: CroQuizQuestion[] = [
  {
    id: "stage",
    title: "Where is the business right now?",
    subtitle: "Monthly revenue, before expenses.",
    options: [
      {
        label: "Under $10,000/mo",
        hint: "Early, and mostly on you",
        scores: { coach: 2, consultant: 1 },
      },
      {
        label: "$10,000 – $50,000/mo",
        hint: "Real demand, but it leaks",
        scores: { consultant: 3 },
      },
      {
        label: "$50,000 – $200,000/mo",
        hint: "A team, and more channels than systems",
        scores: { consultant: 2, cro: 1 },
      },
      {
        label: "$200,000+/mo",
        hint: "Marketing, sales and retention all need one owner",
        scores: { cro: 3 },
      },
    ],
  },
  {
    id: "stuck",
    title: "What is actually stuck?",
    options: [
      {
        label: "Me — every decision comes back to my desk",
        hint: "The owner is the bottleneck",
        scores: { coach: 3, consultant: 1 },
      },
      {
        label: "The follow-up — leads and quotes go quiet",
        hint: "Enquiries are lost after they arrive",
        scores: { consultant: 3 },
      },
      {
        label: "Revenue has no owner across the team",
        hint: "Marketing, sales and retention sit apart",
        scores: { cro: 3, consultant: 1 },
      },
      {
        label: "Nothing is measured, so we are guessing",
        hint: "No scoreboard anyone trusts",
        scores: { consultant: 2, coach: 1 },
      },
    ],
  },
  {
    id: "team",
    title: "Who is there to run it with you?",
    options: [
      {
        label: "Just me",
        scores: { coach: 2, consultant: 1 },
      },
      {
        label: "A small team, no marketing person",
        scores: { consultant: 3 },
      },
      {
        label: "A capable team that needs direction",
        scores: { consultant: 2, coach: 1 },
      },
      {
        label: "A leadership team, but no revenue owner",
        scores: { cro: 3 },
      },
    ],
  },
  {
    id: "want",
    title: "What do you want from us?",
    options: [
      {
        label: "Accountability and better decisions",
        hint: "Someone in my corner each month",
        scores: { coach: 3 },
      },
      {
        label: "The system built and run for me",
        hint: "Fix the machine, then keep it running",
        scores: { consultant: 3 },
      },
      {
        label: "Someone to own the revenue number",
        hint: "A seat at the leadership table",
        scores: { cro: 3 },
      },
      {
        label: "Not sure yet — tell me what you see",
        scores: { consultant: 2, coach: 1 },
      },
    ],
  },
];

/** Ties fall to the consultant: it is the page's primary offer. */
const TIE_BREAK: CroQuizId[] = ["consultant", "coach", "cro"];

export const scoreCroQuiz = (answers: Record<string, number>): CroQuizId => {
  const scores: Record<CroQuizId, number> = { coach: 0, consultant: 0, cro: 0 };

  for (const [questionId, optionIndex] of Object.entries(answers)) {
    const option = CRO_QUIZ_QUESTIONS.find((q) => q.id === questionId)?.options[
      optionIndex
    ];
    if (!option) continue;
    for (const [id, points] of Object.entries(option.scores)) {
      scores[id as CroQuizId] += points ?? 0;
    }
  }

  return TIE_BREAK.reduce((best, id) =>
    scores[id] > scores[best] ? id : best,
  );
};

export const CRO_QUIZ_RESULTS: Record<
  CroQuizId,
  {
    label: string;
    headline: string;
    body: string;
    price: string;
    bullets: string[];
    secondary: { label: string; href: string };
  }
> = {
  coach: {
    label: "A coach — cadence and thinking",
    headline: "You need the cadence before the build",
    body: "Your answers say the constraint is you: the decisions, the follow-through and the rhythm of review. A consultant would hand you a system you do not have the hours to run yet. Start with the thinking and the accountability, then build once the direction is clear.",
    price: "$197/mo app + one live group growth session every month",
    bullets: [
      "A live group growth session each month on the $197 plan",
      "The Learning Hub, Resource Library and 24/7 support portal",
      "The app so the follow-up stops depending on your memory",
    ],
    secondary: { label: "See the $197 plan", href: "/app#pricing" },
  },
  consultant: {
    label: "A consultant — systems and process",
    headline: "You need the machine fixed first",
    body: "Your answers point at the machine, not the mindset: enquiries arriving and going quiet, tools that do not talk to each other, and no scoreboard anyone trusts. That is a build, not a pep talk — and it is the work that makes any coaching afterwards land on something real.",
    price:
      "Managed CRM from $2,997/mo · in-house build scoped on your demo call",
    bullets: [
      "Speed to lead, missed call text back and quote follow-up",
      "One CRM, one scoreboard, and the database reactivated",
      "SOPs and team rhythms so it keeps running without you",
    ],
    secondary: { label: "See Managed CRM", href: "/managed-crm" },
  },
  cro: {
    label: "A fractional CRO — the revenue number",
    headline: "You need one owner for revenue",
    body: "Your answers describe a business past $200,000 a month where marketing, sales and retention each report somewhere different, so nobody owns the number. That is a fractional CRO seat: a 90-day revenue plan, board-ready reporting and a forecast the leadership team can run against.",
    price: "Fractional CRO — by engagement, at $200,000+/mo revenue",
    bullets: [
      "A 90-day revenue plan across marketing, sales and retention",
      "Board-ready reporting, forecasting and pipeline conversion audits",
      "A seat in your leadership rhythm, not another agency retainer",
    ],
    secondary: { label: "See fractional CRO", href: "/cro" },
  },
};
