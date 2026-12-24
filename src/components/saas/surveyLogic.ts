/**
 * Managed vs self-serve fit check — the self-qualification quiz for the two
 * ways to buy Growth Monster.
 *
 * Route 1 — Managed (done for you): we build and run the CRM, speed-to-lead
 * SMS, newsletters and reactivation. Australian service businesses only.
 * Route 2 — Self-serve: the app platform, run by your own team or VA.
 *
 * Nine questions, two outcomes. Every answer carries a weight toward each
 * route, so the result is a genuine split rather than a pass/fail score.
 */

export type RouteId = "managed" | "selfserve";
export type AddOnSignal = "strategy" | "meta";

export interface Choice {
  label: string;
  hint?: string;
  /** 0–3 weight toward the managed (done-for-you) route. */
  managed: number;
  /** 0–3 weight toward the self-serve route. */
  selfserve: number;
  /** Shown back to the visitor when this answer supports the winning route. */
  reason?: string;
  /** A hard constraint that rules the managed route out entirely. */
  managedBlocker?: string;
  /** Points at an optional managed add-on worth quoting on the call. */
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
      "Managed is built for service businesses that book jobs or appointments.",
    choices: [
      {
        label: "Trade or home services",
        hint: "Plumbing, electrical, landscaping, cleaning, building",
        managed: 3,
        selfserve: 1,
        reason: "Trade and home services — booked jobs and high enquiry volume",
      },
      {
        label: "Professional services",
        hint: "Legal, accounting, consulting, agencies",
        managed: 3,
        selfserve: 2,
        reason: "Professional services — a booked-appointment business",
      },
      {
        label: "Health, beauty or wellness",
        hint: "Clinics, salons, allied health, coaching",
        managed: 3,
        selfserve: 2,
        reason: "Health, beauty and wellness — a booked-appointment business",
      },
      {
        label: "Another service business",
        hint: "Any business that books jobs or appointments",
        managed: 2,
        selfserve: 2,
      },
      {
        label: "Product-based or e-commerce",
        hint: "We sell products, not booked jobs",
        managed: 0,
        selfserve: 3,
        reason:
          "Product businesses are better served self-serve — the managed build is for booked jobs",
      },
    ],
  },
  {
    id: "location",
    title: "Where do you operate?",
    subtitle:
      "Managed includes a dedicated Australian phone number and AU onboarding.",
    choices: [
      {
        label: "Australia",
        managed: 3,
        selfserve: 1,
        reason: "Australian business — managed pricing and the AU number apply",
      },
      {
        label: "Australia and New Zealand",
        managed: 2,
        selfserve: 2,
        reason: "Australian and NZ operations",
      },
      {
        label: "Outside Australia",
        managed: 0,
        selfserve: 3,
        managedBlocker:
          "Managed includes a dedicated Australian phone number and AU onboarding, so it is only available to Australian businesses. The app itself works anywhere.",
      },
    ],
  },
  {
    id: "team",
    title: "How many people would use the system?",
    subtitle: "This tells us whether you have people to run it day to day.",
    choices: [
      {
        label: "Just me",
        hint: "No team behind me",
        managed: 2,
        selfserve: 2,
      },
      {
        label: "2 – 5 people",
        hint: "Small team, no dedicated marketer",
        managed: 3,
        selfserve: 1,
        reason: "A small team with nobody dedicated to running the pipeline",
      },
      {
        label: "6 – 20 people",
        hint: "There is someone who could own it",
        managed: 1,
        selfserve: 3,
        reason: "A team of 6–20 with people who can run the pipeline",
      },
      {
        label: "More than 20",
        hint: "We have internal marketing or ops capacity",
        managed: 0,
        selfserve: 3,
        reason: "More than 20 people — internal capacity to run it yourselves",
      },
    ],
  },
  {
    id: "leads",
    title: "How many new enquiries do you get in a typical month?",
    subtitle: "Rough numbers are fine — this sets the size of the machine.",
    choices: [
      {
        label: "Under 20",
        managed: 1,
        selfserve: 3,
        reason: "Low enquiry volume — self-serve is enough at this size",
      },
      {
        label: "20 – 50",
        managed: 2,
        selfserve: 2,
        reason: "20–50 new enquiries a month",
      },
      {
        label: "50 – 150",
        managed: 3,
        selfserve: 1,
        reason: "50–150 new enquiries a month — enough to justify management",
      },
      {
        label: "More than 150",
        managed: 3,
        selfserve: 0,
        reason: "More than 150 enquiries a month — too much to handle manually",
      },
      {
        label: "We do not track it",
        managed: 1,
        selfserve: 3,
        reason:
          "No enquiry tracking yet — start on the app and measure before paying for management",
      },
    ],
  },
  {
    id: "followup",
    title: "How is follow-up handled today?",
    subtitle: "Be honest — this is usually where the money leaks.",
    choices: [
      {
        label: "Spreadsheets, inbox and memory",
        hint: "Nothing is really connected",
        managed: 3,
        selfserve: 1,
        reason: "Follow-up still depends on someone remembering",
      },
      {
        label: "One CRM, but it is all manual",
        hint: "Someone has to remember to follow up",
        managed: 2,
        selfserve: 2,
        reason: "A CRM that is still manual",
      },
      {
        label: "A patchwork of tools that do not talk",
        managed: 3,
        selfserve: 2,
        reason: "Tools that do not talk to each other",
      },
      {
        label: "Mostly automated already",
        hint: "We manage it ourselves",
        managed: 0,
        selfserve: 3,
        reason: "Follow-up is already automated — you can run the platform",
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
        managed: 3,
        selfserve: 1,
        reason: "Slow follow-up is costing you jobs",
      },
      {
        label: "Quiet months and no repeat work",
        hint: "The database goes unused",
        managed: 3,
        selfserve: 1,
        reason: "A database waiting to be reactivated",
      },
      {
        label: "Quotes and leads slipping through",
        managed: 2,
        selfserve: 2,
        reason: "Quotes and leads slipping through the pipeline",
      },
      {
        label: "No visibility into what is working",
        managed: 1,
        selfserve: 3,
        reason: "No visibility into what is working",
        addOn: "strategy",
      },
      {
        label: "No time or team to build and run it",
        hint: "We need it handled for us",
        managed: 3,
        selfserve: 0,
        reason: "No time or team to build and run the systems",
      },
      {
        label: "Not enough leads at the top",
        hint: "We need more conversations to start",
        managed: 2,
        selfserve: 2,
        addOn: "meta",
      },
    ],
  },
  {
    id: "future",
    title: "In 12 months, what does winning look like?",
    subtitle:
      "Not where you are today — where you want the business to be. The two answers often point at different routes.",
    choices: [
      {
        label: "It runs without me — jobs book themselves",
        hint: "The machine runs without you",
        managed: 3,
        selfserve: 0,
        reason: "You want the machine running without you",
      },
      {
        label: "My team runs a growth system we own",
        hint: "Built inside the business, ours to improve",
        managed: 1,
        selfserve: 3,
        reason: "You want your team running a system you own",
      },
      {
        label: "I run it myself, with templates and SOPs",
        hint: "You want the system, not a retainer",
        managed: 0,
        selfserve: 3,
        reason: "You want to run it yourself with templates and SOPs",
      },
      {
        label: "More of the right enquiries every week",
        hint: "The calendar needs filling",
        managed: 2,
        selfserve: 2,
        addOn: "meta",
        reason: "You want more of the right enquiries coming in",
      },
      {
        label: "I just want to learn the basics first",
        hint: "No commitment yet",
        managed: 0,
        selfserve: 3,
        reason: "You want to learn the basics before committing to a plan",
      },
    ],
  },
  {
    id: "budget",
    title: "What monthly investment feels right?",
    subtitle:
      "Managed starts at $2,997/mo for the first 90 days, then $1,997/mo. Self-serve starts at $167/mo, with lower-cost intro plans after a quick opt-in. All pricing in AUD, ex GST.",
    choices: [
      {
        label: "Under $500",
        managed: 0,
        selfserve: 3,
        managedBlocker:
          "Managed starts at $2,997/mo for the first 90 days. Under $2,000/mo the self-serve app is the honest answer — you can upgrade to managed once the budget is there.",
        reason:
          "Budget below the managed entry point — self-serve is the right spend",
      },
      {
        label: "$500 – $1,500",
        managed: 0,
        selfserve: 3,
        managedBlocker:
          "Managed starts at $2,997/mo for the first 90 days. Under $2,000/mo the self-serve app is the honest answer — you can upgrade to managed once the budget is there.",
        reason:
          "Budget below the managed entry point — self-serve is the right spend",
      },
      {
        label: "$1,500 – $2,000",
        managed: 1,
        selfserve: 3,
        managedBlocker:
          "Managed starts at $2,997/mo for the first 90 days. Under $2,000/mo the self-serve app is the honest answer — you can upgrade to managed once the budget is there.",
        reason: "Budget just under the managed entry point",
      },
      {
        label: "$2,000 – $3,000",
        managed: 3,
        selfserve: 1,
        reason: "Budget fits Phase 1 without stretching",
      },
      {
        label: "$3,000+",
        managed: 3,
        selfserve: 0,
        reason: "Budget fits Phase 1 with room for add-ons",
      },
      {
        label: "Not sure yet",
        managed: 1,
        selfserve: 2,
      },
    ],
  },
  {
    id: "readiness",
    title: "When would you want the system live?",
    choices: [
      {
        label: "This month",
        managed: 3,
        selfserve: 1,
        reason: "Ready to start this month",
      },
      {
        label: "Next 30 – 60 days",
        managed: 3,
        selfserve: 1,
        reason: "Ready to start in the next 30–60 days",
      },
      {
        label: "Next quarter",
        managed: 2,
        selfserve: 2,
        reason: "Ready to start next quarter",
      },
      {
        label: "Just researching for now",
        managed: 0,
        selfserve: 3,
        reason:
          "Still researching — start self-serve now and upgrade to managed when you have a start date",
      },
    ],
  },
];

export const MAX_ROUTE_POINTS = STEPS.length * 3;

export const ROUTE_COPY: Record<
  RouteId,
  { label: string; headline: string; body: string }
> = {
  managed: {
    label: "Managed — done for you",
    headline: "You want it built and run for you",
    body: "Your answers point to the managed path: real enquiry volume, follow-up that still depends on someone remembering, and a budget that covers a team doing the work. We build the machine, run it, and report on it — one invoice, no surprise rebilling.",
  },
  selfserve: {
    label: "Self-serve — you run it",
    headline: "You want the platform, not a retainer",
    body: "Your answers point to the self-serve path: you have the people, the budget or the appetite to run the system yourself. Four tiers, all with every CRM feature plus the Learning Hub, the Process Resource Library and the 24/7 support portal — Tester and Starter are self-paced, Expert and Professional add a 1-on-1 onboarding session and a custom website build ($1,994 of value).",
  },
};

/** Self-serve tiers, grouped by how much onboarding is included. */
export type SelfServeGroupId = "starter" | "pro";

export type SelfServeTier = {
  name: string;
  price: string;
  unit: string;
  group: SelfServeGroupId;
  note: string;
  onboarding: string;
  intro: boolean;
};

export const SELF_SERVE_GROUPS: {
  id: SelfServeGroupId;
  label: string;
  onboarding: string;
  desc: string;
  value?: string;
}[] = [
  {
    id: "starter",
    label: "Starter plans",
    onboarding: "Self-paced onboarding",
    desc: "Step-by-step setup instructions and the Learning Hub — you build it at your own pace, with no 1-on-1 sessions.",
  },
  {
    id: "pro",
    label: "Pro plans",
    onboarding: "1-on-1 onboarding + custom website",
    desc: "A 1-on-1 onboarding session with our team (value $997), plus a custom website build (value $997) — $1,994 of value included in the plan price.",
    value: "$1,994 of setup value",
  },
];

export const SELF_SERVE_TIERS: SelfServeTier[] = [
  {
    name: "Tester",
    price: "$7",
    unit: "/mo",
    group: "starter",
    onboarding: "Self-paced onboarding — step-by-step setup instructions",
    note: "1 user · 1,500 contacts · all CRM features",
    intro: true,
  },
  {
    name: "Starter",
    price: "$27",
    unit: "/mo",
    group: "starter",
    onboarding: "Self-paced onboarding — step-by-step setup instructions",
    note: "2 users · 3,000 contacts · all CRM features",
    intro: true,
  },
  {
    name: "Expert",
    price: "$167",
    unit: "/mo",
    group: "pro",
    onboarding:
      "1-on-1 onboarding session (value $997) + custom website build (value $997)",
    note: "10 users · 10,000 contacts · 30-day free trial",
    intro: false,
  },
  {
    name: "Professional",
    price: "$197",
    unit: "/mo",
    group: "pro",
    onboarding:
      "1-on-1 onboarding session (value $997) + custom website build (value $997)",
    note: "Unlimited users & contacts · 1 live group growth session a month",
    intro: false,
  },
];

export type QuizResult = {
  route: RouteId;
  managedPoints: number;
  selfservePoints: number;
  /** Share of all route points that leaned managed, 0–100. */
  managedPct: number;
  selfservePct: number;
  /** How decisive the split was, 50–100. */
  confidencePct: number;
  closeCall: boolean;
  reasons: string[];
  blockers: string[];
  addOns: AddOnSignal[];
};

/** Scores the answers and routes the visitor to managed or self-serve. */
export const scoreQuiz = (answers: Record<string, number>): QuizResult => {
  let managedPoints = 0;
  let selfservePoints = 0;
  const reasons: string[] = [];
  const blockers: string[] = [];
  const addOns: AddOnSignal[] = [];

  for (const step of STEPS) {
    const choice = step.choices[answers[step.id]];
    if (!choice) continue;
    managedPoints += choice.managed;
    selfservePoints += choice.selfserve;
    if (choice.managedBlocker) blockers.push(choice.managedBlocker);
    if (choice.addOn && !addOns.includes(choice.addOn)) {
      addOns.push(choice.addOn);
    }
  }

  const total = managedPoints + selfservePoints || 1;
  const managedPct = Math.round((managedPoints / total) * 100);
  const selfservePct = 100 - managedPct;

  /* A hard constraint always wins over the point split. */
  const route: RouteId =
    blockers.length > 0
      ? "selfserve"
      : managedPoints > selfservePoints
        ? "managed"
        : "selfserve";

  const winning = route === "managed" ? managedPoints : selfservePoints;
  const confidencePct = Math.round((winning / total) * 100);

  /* Reasons only make sense for the route that won. */
  for (const step of STEPS) {
    const choice = step.choices[answers[step.id]];
    if (!choice?.reason) continue;
    const supports =
      route === "managed"
        ? choice.managed > choice.selfserve
        : choice.selfserve >= choice.managed;
    if (supports) reasons.push(choice.reason);
  }

  return {
    route,
    managedPoints,
    selfservePoints,
    managedPct,
    selfservePct,
    confidencePct,
    closeCall: Math.abs(managedPoints - selfservePoints) <= 2,
    reasons: reasons.slice(0, 5),
    blockers,
    addOns,
  };
};
