import {
  ChartLine,
  Database,
  Film,
  Megaphone,
  Repeat,
  Target,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import type { CardItem, PageFaq, PageLink } from "./ContentPage";
import { DIAGNOSTIC_LINK, GROWTH_AUDIT_LINK } from "./data";
import { LEAD_GEN_OFFER } from "./leadGenOffer";

/**
 * `/consistent-lead-flow` — the full proposal for the Consistent Lead Flow
 * add-on (managed Meta ads). Keyword target from Ubersuggest AU (31 Dec 2026):
 * primary `meta ads agency` (140/mo, SD 28) and `facebook ads agency australia`
 * (70/mo, SD 10); secondary `facebook ads management` (6,600/mo, SD 55) and
 * `lead generation agency` (260/mo, SD 26).
 */

export const CLF_META = {
  title: "Meta Ads Agency Australia | Consistent Lead Flow",
  description:
    "A Meta ads agency for Australian service businesses. What Consistent Lead Flow includes, what it costs in AUD, and the ad spend it needs to work.",
  path: "/consistent-lead-flow",
  published: "2026-12-31",
};

export const CLF_HERO = {
  eyebrow: "The offer · Meta ads agency Australia",
  headline: {
    lead: "A Meta ads agency that only starts",
    accent: "once follow-up works",
  },
  sub: "Consistent Lead Flow is our managed Meta ads service: campaigns, creative, lead forms and retargeting run for you and wired straight into your CRM. We start it after your follow-up engine is proven, because paid leads without follow-up just get wasted.",
  primary: {
    label: "Book a demo",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  secondary: {
    label: "Take the suitability quiz",
    href: DIAGNOSTIC_LINK,
  },
  heroNote:
    "All pricing in AUD. Ad spend is paid directly to Meta on your own ad account and is never marked up.",
  heroCard: {
    title: "Consistent Lead Flow at a glance",
    facts: [
      {
        label: "Management fee",
        value:
          "$2,997/mo for the first 90 days, month-to-month, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate.",
      },
      {
        label: "Ad spend",
        value:
          "Recommended $100/day (about $3,000/mo). Minimum floor $66/day (about $2,000/mo).",
      },
      {
        label: "Where it runs",
        value:
          "Facebook and Instagram, with lead forms wired into your CRM pipeline.",
      },
      {
        label: "Who runs it",
        value:
          "Us — strategy, ad copy, graphics, captions, retargeting, optimisation and monthly reporting.",
      },
    ],
  },
};

export const CLF_WHY = [
  "Most businesses that say “ads do not work” have never actually tested ads. They have tested ads into a leaking bucket: the enquiry arrives, nobody answers for six hours, the quote goes unchased, and the money is gone before the lead had a chance.",
  "Consistent Lead Flow is deliberately the second thing we sell, not the first. We look at your follow-up before we look at your budget. If an enquiry today waits hours for a reply, more enquiries just make the same problem bigger and louder.",
  "Once follow-up answers in seconds and chases until they book, paid traffic compounds instead of leaking. That is the point at which a Meta ads agency earns its fee.",
];

export const CLF_INCLUDED: CardItem[] = [
  {
    icon: Target,
    title: "Campaign strategy and account setup",
    body: "We build the account properly: pixel, conversion events, audiences and campaign structure, so the algorithm is optimising for booked jobs rather than clicks.",
  },
  {
    icon: Megaphone,
    title: "Ad copy and creative",
    body: "Copy written for your offer, not pulled from a template — plus static graphics and light video editing with captions from your own phone clips.",
  },
  {
    icon: Database,
    title: "Lead forms wired into your CRM",
    body: "Every lead lands in your pipeline with its source attached, so you can see which campaign produced which booked job. No spreadsheets, no manual exports.",
  },
  {
    icon: Repeat,
    title: "Retargeting",
    body: "A second campaign for the people who visited, watched or enquired and went quiet. It is usually the cheapest work in the account.",
  },
  {
    icon: Zap,
    title: "Speed-to-lead from the first click",
    body: "Instant SMS and email the moment a lead lands, switched on before launch — because the business that replies first wins the job.",
  },
  {
    icon: ChartLine,
    title: "Reporting on cost per booked job",
    body: "Monthly reporting on cost per lead and cost per booked job, not impressions. If a campaign cannot be traced to revenue, it does not stay.",
  },
];

export const CLF_PRICING_HEAD = [
  "Phase",
  "Term",
  "Management fee",
  "What happens",
];

export const CLF_PRICING_ROWS: string[][] = [
  [
    "Phase 1 — Launch & proof",
    "Months 1–3",
    "$2,997/mo",
    "Month-to-month, no lock-in. Campaigns built, creative made, lead forms wired into your CRM, retargeting live.",
  ],
  [
    "Phase 2 — 12-month term (optional)",
    "Months 4–15",
    "$1,997/mo",
    "Full ongoing management at a $12,000/year saving against the Phase 1 rate. Month-to-month is fine too.",
  ],
  [
    "Phase 3 — Ongoing",
    "Month 16+",
    "$1,997/mo",
    "Rolls month-to-month with 30 days' notice. No re-signing, no renegotiation.",
  ],
];

export const CLF_PRICING_CAPTION =
  "Same ladder as Reduce Marketing Overwhelm, priced separately from your app subscription. The 12-month term is a choice, never a condition — Phase 1 is month-to-month and so is Phase 3. All pricing in AUD.";

export const CLF_ADSPEND_HEAD = ["Ad budget", "Per day", "What it buys"];

export const CLF_ADSPEND_ROWS: string[][] = [
  [
    "Minimum floor",
    "$66/day (about $2,000/mo)",
    "Enough for Meta to gather data and optimise. Below this, results are mostly noise.",
  ],
  [
    "Recommended",
    "$100/day (about $3,000/mo)",
    "Enough for three campaigns and a real learning period, with room to test creative.",
  ],
];

export const CLF_ADSPEND_CAPTION =
  "Ad spend is paid directly to Meta on your own ad account. We never mark it up and never take a percentage of it. You own the ad account, the page, the pixel and the audiences.";

export const CLF_COMPARE_HEAD = ["Option", "Management", "What you get"];

export const CLF_COMPARE_ROWS: string[][] = [
  [
    "Lead Generation — one campaign",
    "$100/week (about $433/mo), 14-day free trial",
    "One Meta lead campaign managed end to end: one offer, one destination, one audience or service area. Static images only; your own video can run as supplied.",
  ],
  [
    "Consistent Lead Flow",
    "$2,997/mo for the first 90 days, then $1,997/mo",
    "Three campaigns — offer, retargeting and awareness — with ad copy, graphics, video captions, creative testing, CRM wiring and monthly reporting.",
  ],
];

export const CLF_COMPARE_CAPTION =
  "The honest distinction: $100 a week runs one campaign properly with static images. Consistent Lead Flow buys three campaigns, video and image testing, and editing, so we find what works instead of guessing.";

export const CLF_FIT: CardItem[] = [
  {
    icon: Users,
    title: "A good fit when…",
    body: "The numbers work and the system can handle the volume.",
    bullets: LEAD_GEN_OFFER.goodFit,
  },
  {
    icon: Wallet,
    title: "Not yet when…",
    body: "Spending on ads would be paying to prove a leak exists.",
    bullets: LEAD_GEN_OFFER.notFit,
  },
];

export const CLF_FAQS: PageFaq[] = [
  {
    q: "What does a Meta ads agency actually do?",
    a: "A Meta ads agency builds and runs your Facebook and Instagram advertising: campaign structure, audiences, ad copy, creative, lead forms, retargeting and optimisation. The part that matters is what happens after the click — if the agency hands you a spreadsheet of leads and nothing else, the leads go cold. Consistent Lead Flow includes the CRM wiring and speed-to-lead so every lead is answered in seconds and tracked to a booked job.",
  },
  {
    q: "How much does a Meta ads agency cost in Australia?",
    a: "Consistent Lead Flow is $2,997/mo for the first 90 days, month-to-month, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate — in AUD. Ad spend is separate and paid directly to Meta: recommended $100/day (about $3,000/mo), with a $66/day (about $2,000/mo) minimum floor. Our lead generation option is $100/week with a 14-day free trial for one Meta lead campaign.",
  },
  {
    q: "What is the minimum ad spend for Facebook ads to work?",
    a: "About $66/day — roughly $2,000 a month — is the floor. Below that Meta cannot gather enough data to optimise, so results are mostly noise. We recommend $100/day (about $3,000/mo) because it funds three campaigns and a genuine learning period with room to test creative.",
  },
  {
    q: "How long before Meta ads produce leads?",
    a: "The first enquiries usually arrive within days of launch, but the first two to three weeks are the learning period while the algorithm finds your buyer. Judge performance on cost per booked job after 30 days, not on leads in week one — and make sure speed-to-lead is switched on before the first click.",
  },
  {
    q: "Do I need a CRM before I run Meta ads?",
    a: "Yes, in some form. Without one place where every lead lands with its source attached, you cannot tell which campaign produced which booked job, so you cannot optimise and you keep paying for the wrong audience. That is why lead forms are wired straight into the pipeline before launch.",
  },
  {
    q: "Can you run Google Ads as well as Meta?",
    a: "Meta is what Consistent Lead Flow covers. Google is a separate unit at the creative-director rate — $2,997/mo per platform for the first 90 days, then $1,997/mo — because each platform needs its own campaigns, creative and optimisation. Running both is two units, not one.",
  },
  {
    q: "What if the numbers do not work for my business?",
    a: "Then we say so on the demo call, before a dollar is spent. If your average job value is a few hundred dollars, or you cannot take on more work in the next 90 days, ads are the wrong next move — local search, reviews and database reactivation will do more for less.",
  },
];

export const CLF_RELATED: PageLink[] = [
  {
    label: "Lead generation Australia",
    href: "/lead-generation",
    note: "The three channels that work, and how to tell which one your business needs first.",
  },
  {
    label: "Reduce Marketing Overwhelm",
    href: "/managed-crm",
    note: "The managed CRM engine that catches every lead the ads produce.",
  },
  {
    label: "Missed call text back & speed to lead",
    href: "/speed-to-lead",
    note: "Why the reply time matters more than the ad budget.",
  },
  {
    label: "CRM pricing Australia",
    href: "/crm-pricing-australia",
    note: "Every plan and every inclusion, in AUD, with what is billed separately.",
  },
];

export const CLF_CLOSING = {
  title: "Find out whether paid leads will pay for themselves",
  body: "Book a demo and we will run the numbers on your average job value, close rate and follow-up before recommending a dollar of ad spend. If free or organic is the right answer, we will say so.",
  primary: {
    label: "Book a demo",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  secondary: {
    label: "Take the suitability quiz",
    href: DIAGNOSTIC_LINK,
  },
};

/** Small icon exports used by the page body. */
export const CLF_ICONS = { film: Film };
