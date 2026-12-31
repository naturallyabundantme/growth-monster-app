import {
  ChartLine,
  Inbox,
  Repeat,
  ShieldCheck,
  TrendingDown,
  Users,
  Zap,
} from "lucide-react";
import type {
  CardItem,
  OptionItem,
  PageFaq,
  PageLink,
  StepItem,
} from "./ContentPage";
import { DIAGNOSTIC_LINK, GROWTH_AUDIT_LINK, MANAGED_CRM_LINK } from "./data";
import { APP_PRICING_LINK } from "./appPricingLink";
import { GROWTH_PORTAL_LINK } from "./portalLinks";

/**
 * `/guides/consistent-leads-not-referrals` — the second top-of-funnel guide.
 * Same buyer, one step further along: they know referrals are unreliable and
 * want a system. Includes the lead maths, which is the part most guides skip.
 */

export const CONSISTENT_LEADS_META = {
  title: "How to Get More Customers — Consistent Work | Growth Monster",
  description:
    "How to get more customers for a service business: the four parts of a lead generation system, how many enquiries you need, and the order to build it in.",
  path: "/guides/consistent-leads-not-referrals",
  published: "2026-12-23",
};

export const CONSISTENT_LEADS_HERO = {
  eyebrow: "The problem · How to get more customers",
  headline: {
    lead: "How to get more customers —",
    accent: "not a referral lottery",
  },
  sub: "A referral lottery is a business where next month's revenue depends on who happens to mention your name. It feels fine in a good month and terrifying in a quiet one. A lead generation system replaces the lottery with four parts you can see, measure and turn up.",
  primary: {
    label: "Start free in the Growth Portal",
    href: GROWTH_PORTAL_LINK,
    external: true,
  },
  secondary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  heroNote:
    "The Growth Portal is free — templates, SOPs and training to build the first version yourself.",
  heroCard: {
    title: "At a glance",
    facts: [
      {
        label: "What a system is",
        value:
          "A source you control, a capture layer, a follow-up engine, and one number you trust.",
      },
      {
        label: "What it replaces",
        value:
          "Waiting for referrals, quoting into the dark, and guessing which month will be quiet.",
      },
      {
        label: "What it costs",
        value:
          "Free to start in the Growth Portal. The app is from $167/mo. Managed lead generation is $2,997/mo for the first 90 days, then $1,997/mo, plus ad spend.",
      },
      {
        label: "How long it takes",
        value:
          "Capture and follow-up: days. A predictable channel: 30–90 days of consistency.",
      },
    ],
  },
};

export const CONSISTENT_LEADS_COSTS: CardItem[] = [
  {
    icon: TrendingDown,
    title: "Quiet months you cannot plan for",
    body: "You find out the pipeline is empty when the calendar is already empty. By then the only options are discounting or waiting — both expensive.",
  },
  {
    icon: Users,
    title: "You cannot hire on a maybe",
    body: "A referral lottery gives you no basis for hiring an apprentice, a VA or a second van. You either carry the risk blind or turn work away in the good months.",
  },
  {
    icon: ChartLine,
    title: "You cannot tell what worked",
    body: "When work arrives by word of mouth, every marketing decision is a guess. You cannot double down on a channel you cannot see, or stop paying for one that never produced anything.",
  },
  {
    icon: ShieldCheck,
    title: "The business is worth less than it looks",
    body: "Revenue that depends on the owner's relationships does not transfer. A predictable acquisition system is the difference between a job and an asset.",
  },
];

export const CONSISTENT_LEADS_PARTS: CardItem[] = [
  {
    icon: Zap,
    title: "1. A source you control",
    body: "One channel you can turn up or down: local search, paid ads, a partnership, or your own database. Not “word of mouth” — that is an outcome, not a channel.",
  },
  {
    icon: Inbox,
    title: "2. A capture layer",
    body: "Every enquiry from every source lands in one place with the source attached — form, call, DM, missed call. If it lives in an inbox or a notebook, it is not a lead yet.",
  },
  {
    icon: Repeat,
    title: "3. A follow-up engine",
    body: "An automatic first response in seconds, then a sequence that keeps going until they book or say no. Most of the money in lead generation is in this part, not the ads.",
  },
  {
    icon: ChartLine,
    title: "4. One number you trust",
    body: "Cost per booked job, by source. Not clicks, not impressions, not leads — booked jobs. The moment you can see that number, decisions get easy.",
  },
];

export const CONSISTENT_LEADS_MATHS_HEAD = [
  "Monthly revenue target",
  "Average job value",
  "Close rate",
  "Enquiries needed / month",
];

export const CONSISTENT_LEADS_MATHS_ROWS: string[][] = [
  ["$10,000", "$500", "1 in 4", "80"],
  ["$20,000", "$1,000", "1 in 4", "80"],
  ["$20,000", "$500", "1 in 4", "160"],
  ["$50,000", "$2,500", "1 in 3", "60"],
];

export const CONSISTENT_LEADS_MATHS_CAPTION =
  "Enquiries = target ÷ average job value ÷ close rate. If you need 80 a month, that is about four a day — every day, not in bursts. Most businesses that feel “quiet” have never done this sum, so they do not know whether they need more leads or a better close rate.";

export const CONSISTENT_LEADS_STEPS: StepItem[] = [
  {
    title: "Pick one source and one number",
    body: "Choose the channel with the shortest path to your buyer — usually local search for trades and clinics, referrals and partnerships for consultants. Pick the number you will judge it on: cost per booked job.",
  },
  {
    title: "Capture everything in one place",
    body: "Every form, call, DM and missed call into one pipeline with the source attached. Until this exists, you cannot measure anything and you will keep losing enquiries you already paid for.",
  },
  {
    title: "Answer in seconds, follow up for weeks",
    body: "An automatic SMS and email the moment an enquiry lands, a text back on every missed call, and a three-touch follow-up that stops when they reply. This is the highest-return work in the whole system.",
  },
  {
    title: "Run it for 90 days before judging it",
    body: "Local search takes weeks to rank, ads take two to three weeks to settle, and your own database responds on the second or third touch. Judging a channel in week two is how people conclude “marketing does not work”.",
  },
  {
    title: "Turn the dial only when the number is good",
    body: "Once cost per booked job is below your margin, spend more. Until then, fix the follow-up — because more leads into a leak just costs more.",
  },
];

export const CONSISTENT_LEADS_OPTIONS: OptionItem[] = [
  {
    eyebrow: "Option 1 · Free",
    name: "The Growth Portal",
    price: "$0",
    body: "Templates, SOPs, training and a place to ask questions. Enough to build the capture layer and the follow-up yourself, with no card and no plan.",
    bullets: [
      "Follow-up sequence templates and SOPs",
      "Training on offers, reviews and reactivation",
      "Ask questions any time — no plan required",
    ],
    cta: "Start free",
    href: GROWTH_PORTAL_LINK,
    external: true,
  },
  {
    eyebrow: "Option 2 · Self-serve",
    name: "Growth Monster App",
    price: "From $167/mo",
    body: "The capture and follow-up engine: CRM, forms, funnels, booking calendar, SMS and email automation, with reporting on what each source produced.",
    bullets: [
      "One pipeline with the source attached",
      "Speed-to-lead SMS, email and missed call text back",
      "Dashboards for response time and booked rate",
    ],
    cta: "See the app plans",
    href: APP_PRICING_LINK,
  },
  {
    eyebrow: "Option 3 · Done for you",
    name: "Managed CRM",
    price: "$2,997/mo",
    body: "We build and run the whole engine — speed to lead, newsletters, reactivation and reporting — and can add managed Meta ads once the follow-up is proven.",
    bullets: [
      "Live inside your first 30 days",
      "No lock-in for the first 90 days",
      "Consistent Lead Flow ads as an add-on",
    ],
    cta: "See the managed proposal",
    href: MANAGED_CRM_LINK,
    highlight: true,
  },
];

export const CONSISTENT_LEADS_FAQS: PageFaq[] = [
  {
    q: "How do I get consistent leads for my business?",
    a: "Build four parts and keep them running: one source you control, one place every enquiry lands with its source attached, one follow-up engine that answers in seconds and chases until they book, and one number you trust — cost per booked job. Consistency comes from the system running every week, not from a big campaign once a quarter.",
  },
  {
    q: "What is a referral lottery?",
    a: "It is a business where new work depends on who happens to mention your name. Revenue arrives in unpredictable bursts, quiet months cannot be planned for, and you cannot tell which marketing decision made any difference. It feels fine while it is working, which is why most businesses wait until a quiet month to fix it.",
  },
  {
    q: "How many leads do I need a month?",
    a: "Divide your revenue target by your average job value, then divide by your close rate. A $20,000 month at a $1,000 average job and a one-in-four close rate needs about 80 enquiries — roughly four a day. Do that sum before you buy any ads: it tells you whether you need more leads or a better follow-up.",
  },
  {
    q: "Is paid advertising the fastest way to consistent leads?",
    a: "It is the fastest to switch on and the fastest to waste money. Ads produce enquiries within days, but if nobody answers in minutes and follows up for weeks, you are paying to send leads into a hole. Fix capture and follow-up first — then ads amplify a system that already converts.",
  },
  {
    q: "What is the cheapest source of consistent leads?",
    a: "Your existing database. Past customers and unclosed quotes already know you, already trust you, and cost nothing to contact. A monthly newsletter plus one reactivation message a quarter is the highest-return marketing most service businesses never do.",
  },
  {
    q: "How long does it take to build a lead generation system?",
    a: "The capture layer and the follow-up engine can be live within a week on a self-serve plan — Expert and Professional include a 1-on-1 setup session where we switch the first automations on with you. A channel you can predict takes 30 to 90 days of consistency. With Managed CRM, everything is built, tested and live inside your first 30 days.",
  },
  {
    q: "Do I need a CRM to have consistent leads?",
    a: "You need one place where every enquiry lands with its source attached, and something that follows up without you remembering. That is what a CRM is for. A spreadsheet can hold the records, but it cannot answer a lead in seconds or chase a quote for three weeks — which is where most of the lost revenue sits.",
  },
];

export const CONSISTENT_LEADS_RELATED: PageLink[] = [
  {
    label: "How to get more clients",
    href: "/guides/how-to-get-more-clients",
    note: "The five sources of new clients, and the order to build them in.",
  },
  {
    label: "Lead generation for service businesses",
    href: "/lead-generation",
    note: "The three channels that work in Australia, and what managed ads cost.",
  },
  {
    label: "The app",
    href: "/app",
    note: "CRM, funnels, bookings, SMS and the AI tools that run it from your phone.",
  },
  {
    label: "Speed to lead",
    href: "/speed-to-lead",
    note: "Missed call text back and instant follow-up, explained step by step.",
  },
];

export const CONSISTENT_LEADS_CLOSING = {
  title: "See what your pipeline is actually doing",
  body: "Book a 60-minute growth audit and we will do the lead maths with your real numbers — enquiries, close rate and cost per booked job — then tell you what to fix first.",
  primary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  secondary: { label: "Take the suitability quiz", href: DIAGNOSTIC_LINK },
};
