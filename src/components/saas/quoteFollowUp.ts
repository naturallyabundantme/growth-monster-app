import {
  BellRing,
  CalendarCheck,
  ChartLine,
  ClipboardList,
  Clock,
  FileText,
  Inbox,
  MailCheck,
  MessageSquare,
  Receipt,
  Send,
  Target,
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
 * `/quote-follow-up` — the second "leak" page. The visitor has already quoted
 * the work; the money is sitting in quotes nobody chased.
 */

export const QUOTE_FOLLOW_UP_META = {
  title: "Quote Follow-Up Automation Australia | Growth Monster",
  description:
    "Quote follow up that stops quotes going quiet. Automatic reminders for Australian service businesses: day 2, 5 and 10, expiry dates and a quote-to-win report.",
  path: "/quote-follow-up",
  published: "2026-12-23",
};

export const QUOTE_FOLLOW_UP_HERO = {
  eyebrow: "The leak · Quote follow up",
  headline: {
    lead: "Quote follow-up automation that stops",
    accent: "quotes going quiet",
  },
  sub: "You did the site visit, priced the job and sent the quote. Then nothing. Most service businesses lose more work to silence than to price — because nobody chased. Here is the follow-up that runs without you remembering, in the app or with us running it.",
  primary: { label: "See the app plans", href: APP_PRICING_LINK },
  secondary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  heroNote:
    "Quote follow-up is built from workflows and SMS already included on every plan. Expert and Professional add a 1-on-1 setup session to switch it on with you.",
  heroCard: {
    title: "At a glance",
    facts: [
      {
        label: "What it is",
        value:
          "A quote sent from the CRM, then automatic reminders on day 2, 5 and 10 until the customer books, accepts or says no.",
      },
      {
        label: "Who it is for",
        value:
          "Trades, clinics, professional services and anyone quoting jobs over a few hundred dollars.",
      },
      {
        label: "What it costs",
        value:
          "Included in every app plan from $167/mo; SMS and email billed PAYG. Managed from $2,997/mo.",
      },
      {
        label: "Typical win",
        value:
          "A handful of recovered quotes a month usually covers the subscription several times over.",
      },
    ],
  },
};

export const QUOTE_FOLLOW_UP_LEAKS: CardItem[] = [
  {
    icon: FileText,
    title: "The quote that dies in silence",
    body: "It was sent, it was read, and it was never answered. Not a no — just silence. Without a chase, silence becomes a lost job and you never learn why.",
  },
  {
    icon: Clock,
    title: "The follow-up you meant to send",
    body: "You were going to ring them Thursday. Thursday became next week, then the job went to whoever rang first. Good intentions are not a follow-up system.",
  },
  {
    icon: Receipt,
    title: "The quote with no expiry",
    body: "No deadline means no reason to decide today. A quote that can wait forever usually does — and then the customer's circumstances change and the job disappears.",
  },
  {
    icon: Inbox,
    title: "The pipeline you cannot see",
    body: "Quotes live in an email folder, a PDF and someone's memory. There is no list of what is out, what is warm and what is worth chasing this week.",
  },
];

export const QUOTE_FOLLOW_UP_STEPS: StepItem[] = [
  {
    title: "Quote from the CRM, not from a PDF",
    body: "The quote is built and sent from the contact record, so the job, the amount, the date sent and the source all live in one place. The pipeline updates itself.",
  },
  {
    title: "Set the follow-up the moment it sends",
    body: "Sending the quote schedules the chase: a text on day 2, an email on day 5, a call task for you on day 10. Nothing depends on someone remembering.",
  },
  {
    title: "Give it a reason to be decided",
    body: "An expiry date, a booking window or a start date on the quote. A deadline turns “we'll think about it” into a decision you can plan around.",
  },
  {
    title: "Stop the sequence the second they reply",
    body: "The moment the customer replies, accepts or books, the reminders stop. Nobody gets chased for a job they already approved.",
  },
  {
    title: "Report on quote-to-win, not just quotes sent",
    body: "Value quoted, value won, value lost and the reason. That is the number that tells you whether the problem is price, speed or follow-up.",
  },
];

export const QUOTE_FOLLOW_UP_CADENCE_HEAD = [
  "When",
  "What goes out",
  "Why that day",
];

export const QUOTE_FOLLOW_UP_CADENCE_ROWS: string[][] = [
  [
    "Day 0",
    "The quote, by email and SMS",
    "Sent while the site visit is still fresh and you are the obvious choice.",
  ],
  [
    "Day 2",
    "Short SMS: “Any questions on the quote?”",
    "Catches the people who meant to reply and forgot — the biggest single group.",
  ],
  [
    "Day 5",
    "Email with the detail and the start date",
    "Gives them something to forward to a partner or decision maker.",
  ],
  [
    "Day 10",
    "Call task for you, plus a text",
    "The personal touch at the point most competitors have gone quiet.",
  ],
  [
    "Day 21",
    "Final note: “Closing this off — still keen?”",
    "Forces a clean yes or no, so the pipeline stops carrying dead quotes.",
  ],
];

export const QUOTE_FOLLOW_UP_CADENCE_CAPTION =
  "A five-touch cadence that stops the moment the customer replies, books or declines. Every message is editable and written in your voice.";

export const QUOTE_FOLLOW_UP_FEATURES = [
  "Quotes built and sent from the contact record",
  "Automatic day 2, 5, 10 and 21 follow-up",
  "Two-way SMS so replies land in the CRM",
  "Expiry dates and booking windows on quotes",
  "Call tasks queued for the jobs worth chasing",
  "Accept and decline links that update the pipeline",
  "Quote-to-win reporting by source and by rep",
  "AI Agents that answer quote questions and book the job",
];

export const QUOTE_FOLLOW_UP_OPTIONS: OptionItem[] = [
  {
    eyebrow: "Option 1 · Self-serve",
    name: "Do it yourself in the app",
    price: "From $167/mo",
    body: "Every CRM, SMS and automation feature, plus the Learning Hub and Process Resource Library with a quote follow-up template you can copy. Expert and Professional add a 1-on-1 setup session.",
    bullets: [
      "Quote follow-up template included",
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
    body: "We build the quoting and follow-up engine, migrate your open quotes into it and run the chase for you — alongside speed-to-lead, newsletters and database reactivation. Month-to-month for the first 90 days, then $1,997/mo.",
    bullets: [
      "Open quotes migrated and chased from day one",
      "Built and live inside your first 30 days",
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
    body: "We architect the quoting and follow-up system inside your own account, train your estimators and document it as an SOP. You own the system and your team runs it.",
    bullets: [
      "Built in your account, not ours",
      "Estimators trained, process documented",
      "Monthly coaching keeps it improving",
    ],
    cta: "See the in-house build",
    href: IN_HOUSE_LINK,
  },
];

export const QUOTE_FOLLOW_UP_ORDER = [
  "List every quote you have sent in the last 90 days that has not been answered — that list is money you have already earned.",
  "Send one honest message to all of them this week: “Checking in on the quote — still keen?”",
  "Put an expiry date on every new quote from today, even a soft one.",
  "Turn on the day 2, 5 and 10 follow-up so the chase happens without you.",
  "Only then look at new marketing — chasing what you already quoted is cheaper than buying more leads.",
];

export const QUOTE_FOLLOW_UP_FAQS: PageFaq[] = [
  {
    q: "What is quote follow-up automation?",
    a: "It is a scheduled sequence that chases a quote for you. When a quote is sent from the CRM, the system queues an SMS on day 2, an email on day 5, a call task on day 10 and a final note on day 21. It stops automatically the moment the customer replies, accepts or declines, so nobody is chased twice for the same job.",
  },
  {
    q: "How many times should you follow up on a quote?",
    a: "Four to five touches over three weeks is the sweet spot for most Australian service businesses. Fewer than three and you lose the people who meant to reply; more than five and it starts to feel like pressure. The last touch should always force a clean yes or no so the pipeline stays honest.",
  },
  {
    q: "Will following up annoy customers?",
    a: "No — being ignored is what annoys people. A short, useful message (“Any questions on the quote? We can start the week of the 14th”) is welcome, especially when it carries information rather than just a nudge. The sequence also stops the moment they reply, which is what separates follow-up from pestering.",
  },
  {
    q: "Does it work if I quote by email or by hand?",
    a: "Yes. You can send quotes from the CRM, or log a quote you sent elsewhere and start the same follow-up sequence against it. The important part is that the quote, the customer and the chase all live on one record rather than in an inbox.",
  },
  {
    q: "Can the customer accept the quote online?",
    a: "Yes. Quotes can carry an accept link that updates the pipeline, notifies you and starts the booking or job-scheduling workflow. That removes the phone tag between “yes” and “booked in”, which is where a surprising number of accepted jobs still go cold.",
  },
  {
    q: "What does it cost?",
    a: "The workflows are included on every app plan from $167/mo, with SMS and email billed Pay As You Go at published rates. Expert ($167) and Professional ($197) include a 1-on-1 onboarding session where we set the first sequences up with you. If you want it built and run for you, Managed CRM is $2,997/mo for the first 90 days, then $1,997/mo.",
  },
  {
    q: "How quickly can I see a result?",
    a: "Usually inside the first week, because the quickest win is not the new automation — it is the list of quotes you already sent and never chased. Most businesses recover a handful of jobs from that list alone, which typically covers the subscription several times over.",
  },
];

export const QUOTE_FOLLOW_UP_RELATED: PageLink[] = [
  {
    label: "Missed call text back & speed to lead",
    href: "/speed-to-lead",
    note: "The other half of the leak: answer the enquiry before it becomes a quote.",
  },
  {
    label: "CRM for service businesses",
    href: "/crm-for-service-businesses",
    note: "What a service business needs from a CRM, and why most fail.",
  },
  {
    label: "Managed CRM",
    href: MANAGED_CRM_LINK,
    note: "We build the quoting engine and run the chase for you.",
  },
  {
    label: "Trade services playbook",
    href: "/industries/trade-services",
    note: "Quotes, missed calls and reviews, mapped for trades.",
  },
];

export const QUOTE_FOLLOW_UP_CLOSING = {
  title: "Find out what your open quotes are worth",
  body: "Book a 60-minute growth audit and we will count the quotes sitting unanswered in your business, then tell you what to chase first — including when the free option is the right one.",
  primary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  secondary: { label: "Take the suitability quiz", href: DIAGNOSTIC_LINK },
};

/** Icons re-exported for the page's section headings. */
export const QUOTE_FOLLOW_UP_ICONS = {
  bell: BellRing,
  send: Send,
  mail: MailCheck,
  message: MessageSquare,
  calendar: CalendarCheck,
  chart: ChartLine,
  clipboard: ClipboardList,
  target: Target,
  users: Users,
  zap: Zap,
};
