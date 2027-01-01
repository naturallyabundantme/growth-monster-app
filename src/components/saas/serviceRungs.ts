/**
 * The smaller rungs of the ladder — the weekly and per-member services that sit
 * between the app plans and full managed. All prices in AUD; the price shown is
 * the total charged.
 *
 * Array order is the grid order (3 across on desktop), so the two headline
 * offers — Lead Generation and Managed Growth Systems — sit down the left-hand
 * column.
 */

export type ServiceRung = {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  tagline: string;
  desc: string;
  bullets: string[];
  notIncluded: string;
  badge?: string;
  /** The step up from fixing one leak — highlighted in the grid. */
  featured?: boolean;
  /** Optional CTA on the card itself. */
  cta?: string;
  href?: string;
  /** Ladder stage ids this rung fits, used by the diagram on /how-we-help. */
  fitsStages: string[];
};

export const SERVICE_RUNGS: ServiceRung[] = [
  {
    id: "lead-gen",
    name: "Lead Generation — one campaign",
    price: "$100/week",
    priceNote: "≈ $433/mo · 14-day free trial, then rolling weekly",
    tagline: "One Meta lead campaign, managed",
    desc: "The cheapest way to find out whether paid traffic works for you. We manage one Meta lead campaign end to end — one offer, one destination, one audience or service area — and watch it weekly.",
    bullets: [
      "One Meta lead campaign: setup, ad copy, targeting, lead form and pixel checks",
      "Static images only; your own video can run as supplied, unedited",
      "Nothing launches without your written approval",
      "$0 on day 7, first $100 on day 14 — cancel in writing before day 14 and pay no management fee",
    ],
    notIncluded:
      "Not video editing, extra campaigns or platforms, landing-page rebuilds, and no results guarantee. Ad spend is separate, paid by you directly to Meta.",
    badge: "14-day free trial",
    fitsStages: ["stage-1k", "stage-10k"],
  },
  {
    id: "follow-up",
    name: "Follow-Up & Nurturing",
    price: "$197/week",
    priceNote: "≈ $854/mo · rolling weekly, no lock-in",
    tagline: "One pipeline, kept moving",
    desc: "For businesses that already have a pipeline but keep finding leads stuck in it. We watch one pipeline, keep the follow-up and nurture automations running and tell you what is stuck.",
    bullets: [
      "One pipeline managed end to end",
      "New enquiry, quote follow-up, nurture sequence and missed-call text-back checked and kept running",
      "Weekly check that nothing is sitting unanswered",
      "Monthly summary, plus up to 2 small tweaks a month (wording, timing, tags)",
    ],
    notIncluded:
      "Not a new build, extra pipelines, content, ads, website work or daily inbox management — that is Reduce Marketing Overwhelm.",
    fitsStages: ["stage-1k", "stage-10k"],
  },
  {
    id: "cro-testing",
    name: "CRO Audit & Testing",
    price: "$197/week",
    priceNote: "≈ $854/mo · rolling weekly, no lock-in",
    tagline: "One page, one test a month",
    desc: "For a page or funnel that gets traffic but does not convert. We audit it monthly, pick the one change most likely to move the number, and report the result in plain figures.",
    bullets: [
      "One page or funnel in scope",
      "Monthly audit: message, offer, proof, friction and tracking check",
      "One prioritised test a month with a clear hypothesis",
      "Results reported in plain numbers, not dashboards you have to interpret",
    ],
    notIncluded:
      "Not a full website rebuild, a new funnel build, ad spend or ads management — and no guaranteed lift.",
    fitsStages: ["stage-10k", "stage-50k"],
  },
  {
    id: "managed",
    name: "Managed Growth Systems",
    price: "$2,997/mo",
    priceNote:
      "First 90 days, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate",
    tagline: "We run the automations. We train your team to use them.",
    desc: "Fixing one leak is a start. This is the whole engine: our team builds and manages your automations end to end, then trains your people on how to use them profitably — so the system keeps working when we are not in the room.",
    bullets: [
      "Managed automations — built, launched and maintained by our team",
      "Team training on how to use them profitably, not just how to click them",
      "Speed-to-lead, quote follow-up, newsletters and reactivation all running",
      "One invoice, one team, no surprise rebilling",
    ],
    notIncluded:
      "Not ad spend, not ads management (that is Consistent Lead Flow), and not unlimited strategy time.",
    badge: "The whole engine",
    featured: true,
    cta: "See the managed proposal",
    href: "/managed-crm",
    fitsStages: ["stage-10k"],
  },
  {
    id: "ads-creative",
    name: "Ads Growth — creative director",
    price: "$2,997/mo",
    priceNote:
      "Per platform · first 90 days, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate",
    tagline: "Three campaigns, tested creative",
    desc: "For businesses ready to find what actually works instead of guessing. Meta and Google are separate units, each with its own clock from its start date.",
    bullets: [
      "Three campaigns per platform: offer, retargeting and awareness",
      "Generated video and static images, plus editing",
      "Creative testing on angles and variants — kill and scale on evidence",
      "Budget paced inside the cap you approve",
    ],
    notIncluded:
      "Not ad spend, unlimited edits, new offer creation, and no results guarantee. Ad spend is separate, paid by you directly to Meta or Google.",
    fitsStages: ["stage-50k", "stage-100k"],
  },
  {
    id: "coaching",
    name: "Leadership Performance Coaching",
    price: "$2,997/mo",
    priceNote:
      "Per leader · first 90 days, then $1,997/mo on a 12-month term, then $1,997/mo month-to-month",
    tagline: "For the people who run it",
    desc: "Coaching and accountability for the owner and leaders who carry the growth number — client communication, present execution, team skills and follow-through.",
    bullets: [
      "One leader per unit — owner and manager are two units",
      "Client communication and mindful, present execution",
      "Team skills and commitments reviewed",
      "Follow-through held to, not just discussed",
    ],
    notIncluded:
      "Not strategy (that is already inside Reduce Marketing Overwhelm), not therapy or clinical services, and not doing the leader's job for them.",
    fitsStages: ["stage-50k", "stage-100k-200k"],
  },
];

/** Rungs that fit a given ladder stage, for the diagram on /how-we-help. */
export const rungsForStage = (stageId: string): ServiceRung[] =>
  SERVICE_RUNGS.filter((rung) => rung.fitsStages.includes(stageId));

export const SERVICE_RUNGS_NOTE =
  "Every price is in AUD and is the total charged. Ad spend is always separate and paid by you directly to the platform — we never mark it up. Extra work is quoted before it starts, so there are no surprise invoices.";

export const SERVICE_RUNGS_HEADING = {
  eyebrow: "The smaller rungs",
  lead: "Start with the one leak",
  accent: "that is costing you jobs",
  sub: "You do not have to buy the whole engine to fix one thing. These are priced by the week or per member, so you can start where the pain actually is and add the next rung when it earns its place.",
};
