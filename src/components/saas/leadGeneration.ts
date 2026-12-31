import {
  ChartLine,
  Database,
  Handshake,
  Inbox,
  Megaphone,
  Search,
  ShieldCheck,
  Target,
  Users,
  Zap,
} from "lucide-react";
import type { CardItem, PageFaq, PageLink } from "./ContentPage";
import { DIAGNOSTIC_LINK, GROWTH_AUDIT_LINK } from "./data";

/**
 * `/lead-generation` — the commercial page for "lead generation for service
 * businesses" / "marketing for tradies, clinics, coaches". It carries the
 * Consistent Lead Flow offer, which lives in full on /managed-crm#leadgen.
 */

export const LEAD_GEN_META = {
  title: "Lead Generation Australia | Growth Monster",
  description:
    "B2B lead generation Australia for service businesses: the three channels that work, what managed Meta ads cost, and how to tell if it pays for itself.",
  path: "/lead-generation",
  published: "2026-12-23",
};

export const LEAD_GEN_HERO = {
  eyebrow: "The problem · Lead generation Australia",
  headline: {
    lead: "Lead generation Australia —",
    accent: "b2b and service businesses",
  },
  sub: "Three channels produce almost all the work in a service business: search, paid social and your own database. Each one has a different cost, a different speed and a different kind of lead. Here is what each actually does — and what we run when you would rather it was handled.",
  primary: { label: "Take the suitability quiz", href: DIAGNOSTIC_LINK },
  secondary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  heroNote:
    "All pricing in AUD, ex GST. Ad spend is paid directly to Meta on your own account and is never marked up.",
  heroCard: {
    title: "At a glance",
    facts: [
      {
        label: "The three channels",
        value:
          "Local search and reviews, paid social (Meta), and your existing database.",
      },
      {
        label: "Managed ads",
        value:
          "Consistent Lead Flow: $2,997/mo for the first 90 days, then $1,997/mo on a 12-month term, plus ad spend.",
      },
      {
        label: "Minimum ad budget",
        value:
          "$66/day — about $2,000/mo. Below that, Meta cannot gather enough data to optimise.",
      },
      {
        label: "The catch",
        value:
          "Paid leads only pay for themselves once you can answer in minutes and follow up for weeks.",
      },
    ],
  },
};

export const LEAD_GEN_CHANNELS: CardItem[] = [
  {
    icon: Search,
    title: "Local search and reviews",
    body: "Someone searches for what you do, in your suburb, today. Highest intent, lowest cost per lead, slowest to build — a complete Google profile, service pages and recent reviews do most of the work.",
  },
  {
    icon: Megaphone,
    title: "Paid social (Meta)",
    body: "You interrupt someone who was not looking for you, with an offer good enough to stop them. Fastest to switch on, needs a real budget and a real offer, and produces the most leads per dollar — and the most waste if nobody follows up.",
  },
  {
    icon: Database,
    title: "Your own database",
    body: "Past customers, unclosed quotes and people who enquired and went quiet. The cheapest leads you will ever generate, because you already paid to acquire them once.",
  },
];

export const LEAD_GEN_TRUTHS: CardItem[] = [
  {
    icon: Zap,
    title: "Speed beats budget",
    body: "The business that replies in one minute wins more work than the business that spends twice as much. Response time is the cheapest lever in lead generation and the one most businesses ignore.",
  },
  {
    icon: Inbox,
    title: "Follow-up is where the money is",
    body: "Most enquiries do not convert on the first touch. A sequence that keeps going until they book or say no typically recovers more revenue than any new campaign you could launch this month.",
  },
  {
    icon: ChartLine,
    title: "Cost per booked job, not cost per lead",
    body: "A $40 lead that books is cheaper than a $10 lead that never answers the phone. Judge every channel on booked jobs and the revenue behind them.",
  },
  {
    icon: ShieldCheck,
    title: "More leads into a leak costs more",
    body: "If enquiries already go unanswered, buying more of them just makes the leak bigger and louder. Fix capture and follow-up first — it is the same work either way, but in the right order.",
  },
];

export const LEAD_GEN_FIT: CardItem[] = [
  {
    icon: Target,
    title: "Managed ads make sense when…",
    body: "The numbers work and the system can handle the volume.",
    bullets: [
      "Your average job value justifies a $2,000–$3,000/mo ad budget",
      "You can answer — or automate an answer to — a lead within five minutes",
      "Follow-up already runs without you remembering",
      "You can take on more work in the next 90 days",
    ],
  },
  {
    icon: Users,
    title: "Not yet when…",
    body: "Spending on ads would be paying to prove a leak exists.",
    bullets: [
      "Nobody follows up on enquiries today",
      "Your average job value is a few hundred dollars or less",
      "The calendar is already full and delivery is the bottleneck",
      "You would need to borrow to fund the ad spend",
    ],
  },
];

export const LEAD_GEN_COST_HEAD = [
  "Option",
  "Management",
  "Ad spend",
  "Who runs it",
];

export const LEAD_GEN_COST_ROWS: string[][] = [
  [
    "Do it yourself in the app",
    "From $167/mo",
    "Your call — no minimum",
    "You, with the Learning Hub",
  ],
  [
    "Consistent Lead Flow (managed ads)",
    "$2,997/mo, then $1,997/mo",
    "$2,000–$3,000/mo, paid to Meta",
    "Us — strategy, creative, optimisation",
  ],
  [
    "Managed CRM + Consistent Lead Flow",
    "$5,994/mo, then $3,994/mo",
    "$2,000–$3,000/mo, paid to Meta",
    "Us, end to end — follow-up included",
  ],
];

export const LEAD_GEN_COST_CAPTION =
  "All pricing in AUD, ex GST. Consistent Lead Flow runs on the same ladder as Reduce Marketing Overwhelm: $2,997/mo for the first 90 days, month-to-month, then $1,997/mo on a 12-month term, then month-to-month with 30 days' notice. Ad spend goes directly to Meta on your own ad account and is never marked up or charged as a percentage. We only start it once your follow-up engine can handle the volume, because paid leads without a follow-up engine just get wasted.";

export const LEAD_GEN_FAQS: PageFaq[] = [
  {
    q: "What is lead generation for a service business?",
    a: "It is the system that turns strangers into enquiries and enquiries into booked jobs: a channel that reaches people who need what you do, a capture layer so no enquiry is lost, and a follow-up engine that answers in seconds and chases until they book. In a service business the follow-up matters more than the channel, because most enquiries do not convert on the first touch.",
  },
  {
    q: "Which lead generation channel works best in Australia?",
    a: "For trades and clinics, local search and Google reviews usually produce the cheapest booked jobs because the intent is already there. For coaches, consultants and higher-value services, Meta ads and partnerships tend to work better because the buyer does not search for the category. For almost everyone, the existing database is the cheapest source of all — it is just the least used.",
  },
  {
    q: "How much does managed lead generation cost?",
    a: "Consistent Lead Flow is $2,997/mo for the first 90 days, month-to-month, then $1,997/mo on a 12-month term, then month-to-month with 30 days' notice — in AUD ex GST. Ad spend is separate: the recommended budget is $100/day — about $3,000/mo — with a $2,000/mo minimum, because below that Meta cannot gather enough data to optimise. Ad spend is paid directly to Meta on your own account and is never marked up.",
  },
  {
    q: "How quickly will I get leads from Meta ads?",
    a: "The first enquiries usually arrive within days of launch, but the first two to three weeks are the learning period while the algorithm finds your buyer. Judge performance on cost per booked job after 30 days, not on leads in week one — and make sure speed-to-lead is switched on before the first click.",
  },
  {
    q: "Do I need a CRM before I run ads?",
    a: "Yes, in some form. Without one place where every lead lands with its source attached, you cannot tell which campaign produced which booked job — so you cannot optimise, and you will keep paying for the wrong audience. That is why we wire lead forms straight into the pipeline before launch.",
  },
  {
    q: "Can you run ads without managing my CRM?",
    a: "We can, but we would rather not. Paid leads without a follow-up engine get wasted, so we only start Consistent Lead Flow once follow-up is proven — usually alongside Reduce Marketing Overwhelm. If you already have a CRM and a follow-up system that works, we will happily run the ads alongside it.",
  },
  {
    q: "What if the numbers do not work?",
    a: "Then we say so on the growth audit, before a dollar is spent. If your average job value is a few hundred dollars, or you cannot take on more work in the next 90 days, ads are the wrong next move — local search, reviews and reactivation will do more for less.",
  },
];

export const LEAD_GEN_RELATED: PageLink[] = [
  {
    label: "Trade services playbook",
    href: "/industries/trade-services",
    note: "Missed calls, quotes and reviews, mapped for trades.",
  },
  {
    label: "Coaches & consultants playbook",
    href: "/industries/coaches-consultants",
    note: "Booking, nurture and referrals for advice businesses.",
  },
  {
    label: "Consistent Lead Flow — the detail",
    href: "/managed-crm#leadgen",
    note: "The full managed ads breakdown: inclusions, ad spend and the four steps.",
  },
  {
    label: "Speed to lead",
    href: "/speed-to-lead",
    note: "Answer every enquiry in seconds before you spend on more of them.",
  },
];

export const LEAD_GEN_CLOSING = {
  title: "Find out whether paid leads will pay for themselves",
  body: "Take the suitability quiz for an instant read on your stage, or book a 60-minute growth audit and we will run the numbers on your average job value, close rate and follow-up before recommending a dollar of ad spend.",
  primary: { label: "Take the suitability quiz", href: DIAGNOSTIC_LINK },
  secondary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
};
