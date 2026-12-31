/**
 * The smaller rungs of the ladder — the weekly and per-member services that sit
 * between the app plans and full managed. All prices in AUD; the price shown is
 * the total charged.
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
};

export const SERVICE_RUNGS: ServiceRung[] = [
  {
    id: "follow-up",
    name: "Follow-Up Management",
    price: "$197/week",
    priceNote: "≈ $854/mo · rolling weekly, no lock-in",
    tagline: "One pipeline, kept moving",
    desc: "For businesses that already have a pipeline but keep finding leads stuck in it. We watch one pipeline, keep the core follow-up automations running and tell you what is stuck.",
    bullets: [
      "One pipeline managed end to end",
      "New enquiry, quote follow-up and missed-call text-back checked and kept running",
      "Weekly check that nothing is sitting unanswered",
      "Monthly summary, plus up to 2 small tweaks a month (wording, timing, tags)",
    ],
    notIncluded:
      "Not a new build, extra pipelines, content, ads, website work or daily inbox management — that is Reduce Marketing Overwhelm.",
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
  },
  {
    id: "ads-entry",
    name: "Ads Management — entry",
    price: "$100/week",
    priceNote: "≈ $433/mo · 14-day free trial, then rolling weekly",
    tagline: "One campaign, run properly",
    desc: "The cheapest way to find out whether paid traffic works for you. One campaign, one offer, one destination, one audience or service area — set up, written and watched.",
    bullets: [
      "Setup and tidy, ad copy, targeting, pixel and lead-form checks",
      "Static images only; your own video can run as supplied, unedited",
      "Nothing launches without your written approval",
      "$0 on day 7, first $100 on day 14 — cancel in writing before day 14 and pay no management fee",
    ],
    notIncluded:
      "Not video editing, extra campaigns or platforms, landing-page rebuilds, and no results guarantee. Ad spend is separate, paid by you directly to Meta.",
    badge: "14-day free trial",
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
  },
  {
    id: "coaching",
    name: "Performance Coaching & Accountability",
    price: "$2,997/mo",
    priceNote:
      "Per member · first 90 days, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate",
    tagline: "For the people who run it",
    desc: "Coaching and accountability for the owner and managers who carry the growth number — client communication, present execution, team skills and follow-through.",
    bullets: [
      "One member per unit — owner and manager are two units",
      "Client communication and mindful, present execution",
      "Team skills and commitments reviewed",
      "Follow-through held to, not just discussed",
    ],
    notIncluded:
      "Not strategy (that is already inside Reduce Marketing Overwhelm), not therapy or clinical services, and not doing the member's job for them.",
  },
];

export const SERVICE_RUNGS_NOTE =
  "Every price is in AUD and is the total charged. Ad spend is always separate and paid by you directly to the platform — we never mark it up. Extra work is quoted before it starts, so there are no surprise invoices.";

export const SERVICE_RUNGS_HEADING = {
  eyebrow: "The smaller rungs",
  lead: "Start with the one leak",
  accent: "that is costing you jobs",
  sub: "You do not have to buy the whole engine to fix one thing. These are priced by the week or per member, so you can start where the pain actually is and add the next rung when it earns its place.",
};
