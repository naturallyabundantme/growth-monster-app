import {
  CalendarClock,
  ChartLine,
  Compass,
  Globe,
  GraduationCap,
  Library,
  Users,
  Zap,
} from "lucide-react";

/**
 * "Build it in-house" — the done-with-you path. We architect and engineer the
 * self-improving growth machine inside the business, train the team, then coach
 * it month by month. Pricing is scoped on the growth audit, in AUD ex GST.
 */

export const IN_HOUSE_AUD_NOTE = "All pricing in AUD, ex GST";

export const IN_HOUSE_INTRO =
  "We architect and engineer the self-improving growth machine inside your business — your account, your data, your team trained to run it — then coach you month by month so it keeps getting better instead of quietly decaying.";

export const IN_HOUSE_POINTS = [
  "Built in your account — you own it",
  "Your team trained and documented",
  "Coached every month, not handed over",
];

export const IN_HOUSE_WHY = [
  {
    icon: Compass,
    title: "You own the asset",
    body: "The system is built in your app, on your domain, with your data. Nothing is rented from us, so the value stays on your balance sheet.",
  },
  {
    icon: GraduationCap,
    title: "Your team runs it",
    body: "Every workflow is documented as an SOP and trained with the people who use it — so the machine keeps running when roles change or someone leaves.",
  },
  {
    icon: ChartLine,
    title: "It improves itself",
    body: "Each month we review the numbers, find the leak and tighten the system, so next month starts better than this one.",
  },
];

export type BuildStage = {
  id: string;
  stage: string;
  name: string;
  term: string;
  desc: string;
  bullets: string[];
};

export const IN_HOUSE_STAGES: BuildStage[] = [
  {
    id: "blueprint",
    stage: "Stage 1",
    name: "Audit & blueprint",
    term: "Week 1",
    desc: "We map your funnel, follow-up and numbers, then write the blueprint: the exact system your business needs, in the order it should be built.",
    bullets: [
      "Funnel, follow-up and pipeline review",
      "Numbers audit — where leads leak",
      "A written build plan you keep",
    ],
  },
  {
    id: "build",
    stage: "Stage 2",
    name: "Build & wire",
    term: "Weeks 2–4",
    desc: "We build it inside your app: CRM structure, pipelines, speed-to-lead automations, funnels, booking calendars and dashboards.",
    bullets: [
      "CRM, pipeline and contact architecture",
      "Speed-to-lead SMS and email automations",
      "Funnels, lead magnets and booking flows",
      "Dashboards wired to real numbers",
    ],
  },
  {
    id: "train",
    stage: "Stage 3",
    name: "Train & document",
    term: "Weeks 4–6",
    desc: "Your team is trained on the system and every process is written down as an SOP in your Process Resource Library — so it runs the same way when you are not in the room.",
    bullets: [
      "Hands-on training with your team",
      "SOPs written for how you actually work",
      "Handover checklist, nothing left implicit",
    ],
  },
  {
    id: "coach",
    stage: "Stage 4",
    name: "Coach & improve",
    term: "Monthly",
    desc: "Monthly live group growth sessions review the numbers, find the next leak and fix it. The system keeps improving because someone is accountable for it.",
    bullets: [
      "One live group growth session every month",
      "Numbers review and next 30-day plan",
      "Workflow and automation tuning",
    ],
  },
];

export const IN_HOUSE_INCLUDES = [
  {
    icon: Compass,
    title: "Growth system blueprint",
    body: "A written plan of the system your business needs — offers, funnel, follow-up and reporting — before anything gets built.",
  },
  {
    icon: Users,
    title: "CRM & pipeline architecture",
    body: "Contacts, pipelines, stages and tags structured so reporting means something and nothing gets lost in a spreadsheet.",
  },
  {
    icon: Zap,
    title: "Speed-to-lead automation build",
    body: "Instant SMS and email the moment an enquiry lands, plus the follow-up sequences that keep it moving to a booking.",
  },
  {
    icon: Globe,
    title: "Funnels, lead magnets & website",
    body: "Landing pages, opt-ins and the site build wired straight into your CRM, so every lead lands in the pipeline with a source attached.",
  },
  {
    icon: Library,
    title: "SOPs & Process Resource Library",
    body: "Every process documented and filed in your library, so a new team member can pick it up without a handover meeting.",
  },
  {
    icon: ChartLine,
    title: "Dashboards & reporting",
    body: "Live dashboards on leads, pipeline and revenue — the numbers you need to decide what to do next, not last quarter's story.",
  },
  {
    icon: GraduationCap,
    title: "Team training & handover",
    body: "We train the people who will run it, then hand over the keys with a checklist — no dependency on us to keep it alive.",
  },
  {
    icon: CalendarClock,
    title: "Monthly live group growth session",
    body: "Included on the Professional plan ($197/mo): one live group session a month where we review your real pipelines and numbers with you.",
  },
];

export type InHouseComparisonRow = {
  label: string;
  inHouse: string;
  managed: string;
};

export const IN_HOUSE_COMPARISON: InHouseComparisonRow[] = [
  {
    label: "Who builds it",
    inHouse: "We build it with your team",
    managed: "We build it for you",
  },
  {
    label: "Who runs it day to day",
    inHouse: "Your team",
    managed: "Our team",
  },
  {
    label: "Where it lives",
    inHouse: "Your account, your data",
    managed: "Your account, managed by us",
  },
  {
    label: "Best for",
    inHouse: "Businesses with a team ready to own the system",
    managed: "Businesses with no internal marketing or admin team",
  },
  {
    label: "Ongoing rhythm",
    inHouse: "Monthly live group growth session",
    managed: "Full ongoing management and reporting",
  },
  {
    label: "Investment",
    inHouse: "Scoped on your growth audit",
    managed: "Phase 1 $2,997/mo, then $1,997/mo",
  },
];

export const IN_HOUSE_PLAN_NOTE =
  "The build runs alongside your Growth Monster App plan — Professional ($197/mo) includes one live group growth session every month. The build engagement itself is scoped on your 60-minute growth audit, and nothing is added to your plan without a signed scope.";

export const IN_HOUSE_CLOSING =
  "Book a 60-minute growth audit and we will tell you honestly whether building it in-house is the right call — or whether managed, or the app on its own, is the better answer for your business.";
