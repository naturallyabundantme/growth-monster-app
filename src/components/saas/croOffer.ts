import { ChartLine, Handshake, Layers, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * The fractional CRO offer. It is deliberately quarantined on its own page:
 * it is only sold at $200,000+/mo revenue, so it must never lead the homepage
 * or be read as the commercial model for the $167–$197 app plans.
 */

export const CRO_INTRO =
  "Past $200,000 a month, growth stops being a marketing problem. Marketing, sales and retention become separate departments with separate numbers, and nobody owns the revenue number end to end. A fractional chief revenue officer sits in that gap — without a $300,000 salary, a 12-month search or another layer of management.";

export const CRO_POINTS = [
  "Reserved for $200,000+/mo revenue",
  "Scoped and agreed in writing",
  "Your team runs the work",
];

export const CRO_WHO: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: ChartLine,
    title: "You are past $200,000 a month",
    body: "Roughly $2.4M ARR and up, with a team already in seats. The constraint is no longer effort — it is coordination, and the quality of the decisions made at the top.",
  },
  {
    icon: Layers,
    title: "Marketing, sales and retention are separate",
    body: "Three budgets, three dashboards and three versions of the truth. Nobody can tell you what a booked job actually costs end to end.",
  },
  {
    icon: Users,
    title: "You have operators, not an owner",
    body: "Good people running their own functions, but no single person accountable for the revenue number across all of them.",
  },
  {
    icon: Handshake,
    title: "You want the seat filled now",
    body: "A full-time CRO is a long search and a large commitment. This fills the seat while you decide whether you ever need to hire one.",
  },
];

export const CRO_INCLUDES = [
  "Owns the revenue number across marketing, sales and retention",
  "Board-ready reporting, forecasting and pipeline conversion audits",
  "A 90-day revenue plan with one owner, one number and one scoreboard",
  "Sits in your leadership meetings and coaches your leaders, not just your campaigns",
  "Works inside the growth system we built — or audits and fixes the one you already have",
  "Direct access between sessions, not a monthly email and an invoice",
];

export const CRO_CADENCE = [
  {
    step: "01",
    title: "Growth audit",
    body: "60 minutes on your funnel, follow-up, database and numbers. You get an honest read on whether a fractional CRO is warranted at all — and what to fix first if it is not.",
  },
  {
    step: "02",
    title: "90-day revenue plan",
    body: "One page: the revenue number, the three constraints standing in front of it, who owns each one, and the scoreboard we review every month.",
  },
  {
    step: "03",
    title: "Monthly cadence",
    body: "A leadership session, a pipeline and conversion audit, and a refreshed forecast. Each quarter we reset the plan against the number.",
  },
];

export const CRO_PRICING = {
  price: "By engagement",
  note: "Scoped after your growth audit and agreed in writing before we start — so the model fits the size of the job, not a generic retainer.",
  detail:
    "Only offered at $200,000+/mo revenue (≈$2.4M ARR) and above. Below that, the in-house build, Managed CRM or the app with coaching is almost always the better spend.",
};

export const CRO_FAQS: { q: string; a: string }[] = [
  {
    q: "How is the fractional CRO priced?",
    a: "By engagement. We scope it after your growth audit and agree the model and the number in writing before we start, so it matches the size of the job rather than a fixed retainer that ignores it.",
  },
  {
    q: "Do we have to run the Growth Monster App?",
    a: "No. We audit the system you already have. If it is working, we run the revenue cadence on top of it; if it is leaking, fixing it becomes the first item in the 90-day plan.",
  },
  {
    q: "What is the difference between this and the in-house build?",
    a: "The in-house build installs the system and trains your team to run it. The fractional CRO owns the revenue number and sits in your leadership meetings. Most businesses do the build first, then move into this.",
  },
  {
    q: "How much of our team's time does it take?",
    a: "One 60-minute leadership session a month, a quarterly planning session, and access between sessions. Your team does the work; we own the number and the cadence.",
  },
  {
    q: "What if we are not at $200,000 a month yet?",
    a: "Then this is not the offer. Take the suitability quiz or book the growth audit — at your stage the in-house build, Managed CRM or the app with coaching will move the needle faster and cost far less.",
  },
];
