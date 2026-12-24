import {
  Bot,
  Briefcase,
  CalendarCheck,
  ChartLine,
  Clock,
  Database,
  FileText,
  GraduationCap,
  Hammer,
  Inbox,
  MessageSquare,
  PhoneMissed,
  Star,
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
import {
  DIAGNOSTIC_LINK,
  GROWTH_AUDIT_LINK,
  IN_HOUSE_LINK,
  MANAGED_CRM_LINK,
} from "./data";
import { APP_PRICING_LINK } from "./appPricingLink";

/**
 * `/speed-to-lead` — the highest-intent "leak" page. People searching this
 * already feel the pain: they are losing leads they paid for.
 */

export const SPEED_TO_LEAD_META = {
  title: "Missed Call Text Back — Speed to Lead | Growth Monster",
  description:
    "Missed call text back for Australian service businesses: answer every enquiry in seconds with instant SMS and email follow-up, then chase quotes until they book.",
  path: "/speed-to-lead",
};

export const SPEED_TO_LEAD_HERO = {
  eyebrow: "The leak · Leads you already have",
  headline: {
    lead: "Missed call text back and",
    accent: "speed to lead",
  },
  sub: "The fastest business usually wins the job. If your enquiries sit in an inbox until knock-off, you are paying for marketing and then handing the leads to whoever answers first. Here is how to close the gap between “enquiry” and “booked” — in the app, with us running it, or built into your business.",
  primary: { label: "See the app plans", href: APP_PRICING_LINK },
  secondary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  heroNote:
    "Every plan includes the CRM, SMS and automation features. Expert and Professional add a 1-on-1 setup session so the workflows are live before you leave the call.",
  heroCard: {
    title: "At a glance",
    facts: [
      {
        label: "What it is",
        value:
          "An automatic SMS and email to every enquiry within seconds, plus a text back on every missed call.",
      },
      {
        label: "Who it is for",
        value:
          "Service businesses where the owner is on the tools, in a consult, or driving between jobs.",
      },
      {
        label: "What it costs",
        value:
          "Included in every app plan from $167/mo; SMS and email billed PAYG. Managed from $2,997/mo.",
      },
      {
        label: "Time to live",
        value:
          "Same day on a self-serve plan. Inside 30 days with Managed CRM.",
      },
    ],
  },
};

export const SPEED_TO_LEAD_LEAKS: CardItem[] = [
  {
    icon: PhoneMissed,
    title: "The call you cannot answer",
    body: "You are under a house, mid-consult, or on the highway. The phone rings out. They do not leave a message — they ring the next name on the list, and you never know it happened.",
  },
  {
    icon: Inbox,
    title: "The enquiry that waits until 6pm",
    body: "A form comes in at 9:40am while you are working. You see it after knock-off, reply politely, and hear nothing back. By then they have booked someone else.",
  },
  {
    icon: FileText,
    title: "The quote that goes quiet",
    body: "You sent it Tuesday. They meant to reply. Nobody chased, so it died — and that was a warm lead you had already spent time quoting.",
  },
  {
    icon: Database,
    title: "The database you already paid for",
    body: "Hundreds of past customers and unclosed quotes sitting in a spreadsheet nobody opens. It is the cheapest pipeline you will ever have, and it is going cold.",
  },
];

export const SPEED_TO_LEAD_STEPS: StepItem[] = [
  {
    title: "Every enquiry becomes one record",
    body: "Forms, calls, DMs, webchat and missed calls all land in the same CRM record with the source attached. Nothing lives in an inbox, a notebook or someone's memory.",
  },
  {
    title: "Instant text and email",
    body: "The moment an enquiry lands, an SMS goes out in your voice: “Got your message — are you free at 2pm or 4pm tomorrow?” Email follows with the detail. Response time is measured in seconds, not hours.",
  },
  {
    title: "Missed call text back",
    body: "Every unanswered call triggers a text within seconds, so the caller knows you saw it and can book without ringing again. This is the single cheapest fix in the whole system.",
  },
  {
    title: "Follow-up until they book",
    body: "If they do not reply, the sequence keeps going: a second text, an email, a call task for you. It stops the moment they book or say no — so nobody gets spammed.",
  },
  {
    title: "Report on it honestly",
    body: "Response time, contact rate, booked rate and revenue per source. You can see which channel produced work, not just which one produced clicks.",
  },
];

export const SPEED_TO_LEAD_FEATURES = [
  "Missed call text back on every number",
  "Two-way SMS from your business number",
  "Instant email follow-up with your branding",
  "AI Agents that reply, qualify and book",
  "AI Builder workflows — describe it, it builds it",
  "Booking calendar with reminders and no-show follow-up",
  "Automatic review requests after the job",
  "Dashboards for response time and booked rate",
];

export const SPEED_TO_LEAD_OPTIONS: OptionItem[] = [
  {
    eyebrow: "Option 1 · Self-serve",
    name: "Do it yourself in the app",
    price: "From $167/mo",
    body: "Every CRM, SMS and automation feature, plus the Learning Hub and Process Resource Library to build it step by step. Expert and Professional add a 1-on-1 setup session.",
    bullets: [
      "Missed call text back and speed-to-lead templates",
      "Self-paced onboarding guide on Tester and Starter",
      "1-on-1 setup + custom website on Expert and Professional",
    ],
    cta: "See the app plans",
    href: APP_PRICING_LINK,
  },
  {
    eyebrow: "Option 2 · Done for you",
    name: "Managed CRM",
    price: "$2,997/mo",
    body: "We build, launch and run the whole lead-to-booked-job engine — speed-to-lead SMS, newsletters, reactivation and reporting — on one invoice. Month-to-month for the first 90 days, then $1,997/mo.",
    bullets: [
      "Built and live inside your first 30 days",
      "AU phone number, call minutes and 1,500 SMS/mo included",
      "No lock-in for the first 90 days",
    ],
    cta: "See the managed proposal",
    href: MANAGED_CRM_LINK,
    highlight: true,
  },
  {
    eyebrow: "Option 3 · Done with you",
    name: "Built for you — in-house",
    price: "Scoped on your audit",
    body: "We architect and engineer the system inside your own account, train your team and document every process as an SOP. You own the system, the data and the team that runs it.",
    bullets: [
      "Built in your account, not ours",
      "Team trained, every process documented",
      "Monthly coaching keeps it improving",
    ],
    cta: "See the in-house build",
    href: IN_HOUSE_LINK,
  },
];

export const SPEED_TO_LEAD_ORDER = [
  "Turn on missed call text back this week — it is the fastest win and needs no new marketing.",
  "Route every enquiry into one pipeline, so nothing lives in an inbox or a phone.",
  "Add a three-message follow-up that stops the moment they book or say no.",
  "Reactivate the database: past customers and unclosed quotes, one broadcast at a time.",
  "Only then spend on ads — buying more leads before you can answer the ones you have is how quiet months happen.",
];

export const SPEED_TO_LEAD_FAQS: PageFaq[] = [
  {
    q: "What does “speed to lead” actually mean?",
    a: "It is the time between an enquiry arriving and someone responding to it. Speed to lead is the practice of making that gap seconds rather than hours: an automatic SMS and email the moment a form is submitted, plus a text back on every missed call, so the prospect hears from you before they try the next business on their list.",
  },
  {
    q: "What is missed call text back?",
    a: "When a call goes unanswered, the system automatically sends the caller an SMS — something like “Sorry I missed you, this is Josh from Growth Monster. Are you free at 2pm or 4pm tomorrow?” It turns a lost call into a conversation, and it is the cheapest fix in a service business because the lead already rang you.",
  },
  {
    q: "How fast should a service business respond to a new lead?",
    a: "As close to instantly as you can. The practical target is under five minutes, and under one minute for high-value work like trades, clinics and professional services. You cannot hit that manually while you are on the tools, which is why the first response should be automated and the human follow-up comes after.",
  },
  {
    q: "Will automated texts annoy my customers?",
    a: "Not if they are written like a person and they stop when the conversation starts. The messages are short, in your voice, and they stop the moment someone replies, books, or opts out. What annoys people is being ignored for six hours after they enquired — not a text that says you saw their message.",
  },
  {
    q: "Does this work for tradies who are on the tools all day?",
    a: "That is exactly who it is built for. The phone is in a pocket, the hands are full, and the enquiry arrives at the worst possible moment. Missed call text back and instant SMS answer for you, then the follow-up queues a call task for when you are back in the ute.",
  },
  {
    q: "How much does it cost to set up?",
    a: "On a self-serve plan, the features are included from $167/mo and you build the workflows yourself with the Learning Hub and Process Resource Library — Expert ($167) and Professional ($197) include a 1-on-1 onboarding session where we switch the first automations on with you. If you want it built and run for you, Managed CRM starts at $2,997/mo for the first 90 days, then $1,997/mo.",
  },
  {
    q: "How long until it is live?",
    a: "Missed call text back and a basic speed-to-lead sequence can be live the same day on a self-serve plan. A full system — pipelines, nurture, reactivation and reporting — typically takes one to two weeks. With Managed CRM, everything is built, tested and live inside your first 30 days.",
  },
];

export const SPEED_TO_LEAD_RELATED: PageLink[] = [
  {
    label: "CRM for service businesses",
    href: "/crm-for-service-businesses",
    note: "What to look for before you choose a CRM — and what we built instead.",
  },
  {
    label: "CRM pricing in AUD",
    href: "/crm-pricing-australia",
    note: "Every plan in Australian dollars, ex GST, with setup included.",
  },
  {
    label: "Managed CRM",
    href: MANAGED_CRM_LINK,
    note: "We build and run the whole lead-to-booked-job engine for you.",
  },
  {
    label: "Trade services playbook",
    href: "/industries/trade-services",
    note: "Missed calls, quotes and reviews, mapped for trades.",
  },
];

export const SPEED_TO_LEAD_CLOSING = {
  title: "Find out how many leads you are losing",
  body: "Book a 60-minute growth audit and we will look at your enquiry volume, your response time and your follow-up, then tell you what to fix first — including when the free option is the right one.",
  primary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  secondary: { label: "Take the suitability quiz", href: DIAGNOSTIC_LINK },
};

/** Icons re-exported for the page's section headings. */
export const SPEED_TO_LEAD_ICONS = {
  clock: Clock,
  zap: Zap,
  message: MessageSquare,
  bot: Bot,
  calendar: CalendarCheck,
  star: Star,
  chart: ChartLine,
  users: Users,
  briefcase: Briefcase,
  hammer: Hammer,
  graduation: GraduationCap,
};
