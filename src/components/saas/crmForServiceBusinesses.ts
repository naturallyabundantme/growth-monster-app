import {
  CalendarCheck,
  ChartLine,
  Database,
  FileText,
  GraduationCap,
  Inbox,
  LifeBuoy,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import type { CardItem, PageFaq, PageLink } from "./ContentPage";
import { DIAGNOSTIC_LINK, GROWTH_AUDIT_LINK } from "./data";
import { APP_PRICING_LINK } from "./appPricingLink";

/**
 * `/crm-for-service-businesses` — the money page for the "best CRM for small
 * business Australia" / "CRM for tradies / coaches / clinics" intent.
 */

export const CRM_FOR_SERVICE_META = {
  title: "Best CRM for Small Business Australia | Growth Monster",
  description:
    "CRM software Australia: what a service business actually needs — capture every enquiry, reply in seconds, chase quotes. Priced in AUD, ex GST, setup included.",
  path: "/crm-for-service-businesses",
};

export const CRM_FOR_SERVICE_HERO = {
  eyebrow: "The tool · CRM software Australia",
  headline: {
    lead: "CRM software Australia —",
    accent: "built for service businesses",
  },
  sub: "Most CRMs are built for software sales teams and priced in US dollars per contact. A service business needs something different: every enquiry captured, answered in seconds, chased until it books, and reported honestly. Here is what to look for — and what we built instead.",
  primary: { label: "See the app plans", href: APP_PRICING_LINK },
  secondary: {
    label: "Compare it to other CRMs",
    href: "/compare-crm",
  },
  heroNote:
    "All pricing in AUD, ex GST. Tester and Starter are intro plans — unlock intro pricing to see them.",
  heroCard: {
    title: "At a glance",
    facts: [
      {
        label: "Priced in",
        value:
          "Australian dollars, ex GST. No exchange rate, no per-contact surprise.",
      },
      {
        label: "Plans",
        value:
          "Expert $167 · Professional $197 per month, with lower-cost intro plans after a quick opt-in.",
      },
      {
        label: "Setup included",
        value:
          "1-on-1 onboarding session plus a custom website build on Expert and Professional — $1,994 of value.",
      },
      {
        label: "Built for",
        value:
          "Trades, clinics, coaches, consultants and professional services.",
      },
    ],
  },
};

export const CRM_NEEDS: CardItem[] = [
  {
    icon: Inbox,
    title: "Capture every enquiry",
    body: "Phone, form, DM, webchat, walk-in. If it is not in one record with a source attached, it is not a lead — it is a rumour.",
  },
  {
    icon: Zap,
    title: "Answer in seconds",
    body: "The first business to reply usually wins. Automated SMS and email respond while you are on the tools, then hand you a warm conversation instead of a cold call.",
  },
  {
    icon: FileText,
    title: "Chase the quotes",
    body: "A quote is not a no. A follow-up sequence that stops the moment they reply recovers work you have already priced and nearly won.",
  },
  {
    icon: Database,
    title: "Keep the database warm",
    body: "Newsletters and reactivation broadcasts turn past customers and unclosed quotes into repeat work — the cheapest revenue in any service business.",
  },
  {
    icon: CalendarCheck,
    title: "Book and remind",
    body: "A booking calendar with confirmations and reminders cuts no-shows without a single phone call, and keeps the week full while you are working.",
  },
  {
    icon: ChartLine,
    title: "Report on what produced the work",
    body: "Revenue per source, response time and booked rate. Decisions, not dashboards for their own sake.",
  },
];

export const CRM_FAILURES: CardItem[] = [
  {
    icon: Users,
    title: "Built for a different sales motion",
    body: "Software CRMs assume a sales team working a pipeline of deals. A service business runs on enquiries, quotes and jobs — and needs follow-up that works while the owner is on the tools.",
  },
  {
    icon: ChartLine,
    title: "Priced per contact, in US dollars",
    body: "Costs climb as the database grows, and the invoice moves with the exchange rate. You end up pruning contacts to keep the bill down — the opposite of what a CRM is for.",
  },
  {
    icon: ShieldCheck,
    title: "A login, not a system",
    body: "Most tools hand you an empty account and a help centre. The workflows that actually produce work — speed to lead, quote follow-up, reactivation — are left for you to build alone.",
  },
  {
    icon: LifeBuoy,
    title: "Nobody to ask when it breaks",
    body: "When an automation misfires on a Friday afternoon, a ticket queue is not help. You need a human, a playbook and a support portal that answers at 9pm.",
  },
];

export const CRM_PLAN_ROWS: string[][] = [
  [
    "Tester Intro",
    "Intro pricing after opt-in",
    "1 user · 1,500 contacts",
    "Self-paced onboarding guide",
    "Just testing the waters",
  ],
  [
    "Starter Intro",
    "Intro pricing after opt-in",
    "2 users · 3,000 contacts",
    "Self-paced onboarding guide",
    "Ready to start building",
  ],
  [
    "Expert",
    "$167/mo",
    "10 users · 10,000 contacts",
    "1-on-1 session + custom website ($1,994 value)",
    "Established teams with real volume",
  ],
  [
    "Professional",
    "$197/mo",
    "Unlimited users & contacts",
    "1-on-1 session + custom website + monthly live group growth session",
    "Scale plus coaching while you build",
  ],
];

export const CRM_PLAN_HEAD = [
  "Plan",
  "Monthly (AUD ex GST)",
  "Users & contacts",
  "Onboarding",
  "Best for",
];

export const CRM_PLAN_CAPTION =
  "Tester and Starter are intro plans — unlock intro pricing to see them. The 30-day free trial applies to Expert and Professional. Email, SMS and AI are billed Pay As You Go at published rates, so the plan price is the software only.";

export const CRM_FIT: CardItem[] = [
  {
    icon: Users,
    title: "Under $1,000 a month?",
    body: "Start on Tester or Starter — the two intro plans, whose pricing unlocks after a quick opt-in. Every CRM feature is included, with a self-paced onboarding guide and the Learning Hub to build it step by step. Move up when the volume does.",
  },
  {
    icon: ShieldCheck,
    title: "Established team, real volume?",
    body: "Expert ($167) removes the limits — 10 users, 10,000 contacts, unlimited automations — and includes the 1-on-1 onboarding session plus a custom website build.",
  },
  {
    icon: GraduationCap,
    title: "Want coaching while you build?",
    body: "Professional ($197) adds unlimited users and contacts, priority support, the lowest PAYG rates and one live group growth session every month, working through your real pipelines and numbers.",
  },
];

export const CRM_FOR_SERVICE_FAQS: PageFaq[] = [
  {
    q: "What is the best CRM for a small business in Australia?",
    a: "The best CRM is the one your team will actually use, priced in the currency you earn in. For an Australian service business that usually means one system that captures enquiries, replies in seconds, chases quotes, books jobs and reports on what produced the work — with setup included rather than sold back to you as a project. That is what the Growth Monster App is: every CRM, funnel, email, SMS, booking and automation feature from $167/mo, in AUD, ex GST.",
  },
  {
    q: "Is this built for tradies and clinics, or for sales teams?",
    a: "It is built for service businesses: trades, home services, clinics, coaches, consultants and professional services. The workflows assume the owner is on the tools or in a consult, not sitting at a desk working a deal pipeline — so the first response is automated, the follow-up runs itself, and the human step is a warm conversation.",
  },
  {
    q: "How much does a CRM cost in Australia?",
    a: "Growth Monster plans are $167 (Expert) and $197 (Professional) per month, in AUD, ex GST, with lower-cost Tester and Starter intro plans unlocked after a quick opt-in. Email, SMS and AI usage is billed Pay As You Go at published rates, so you only pay for what you actually send. Expert and Professional include a 1-on-1 onboarding session and a custom website build — $1,994 of setup value — and carry a 30-day free trial.",
  },
  {
    q: "Do I need to be technical to use it?",
    a: "No. Everything is point-and-click, and Ask AI will build pages, funnels and campaigns from a plain-English description. AI Builder assembles automation workflows the same way. If you would rather not build it at all, Expert and Professional include a 1-on-1 setup session, and Managed CRM has us build and run the whole thing.",
  },
  {
    q: "Can it replace the tools I already pay for?",
    a: "For most service businesses, yes: CRM, email, SMS, funnels, website, bookings, forms, surveys, reputation and reporting in one login and one bill. The honest exception is a specialist tool you genuinely use deeply — accounting, for example. We would rather you keep one thing that works than pay for two that half-work.",
  },
  {
    q: "What happens to my data if I leave?",
    a: "It is your data. Contacts, conversations, pipelines and reporting can be exported, and the automations and process documentation are yours. We do not hold your customer list hostage to a contract — that is why there is no lock-in on self-serve plans.",
  },
  {
    q: "Does it work on a phone?",
    a: "Yes. The mobile app covers the whole job: push alerts when a lead comes in, reply to email and SMS, move deals through the pipeline, book appointments and ask AI for today's numbers. It is built for the ute, the clinic room and the site, not just the desk.",
  },
];

export const CRM_FOR_SERVICE_RELATED: PageLink[] = [
  {
    label: "Speed to lead",
    href: "/speed-to-lead",
    note: "Missed call text back and instant follow-up, explained step by step.",
  },
  {
    label: "CRM pricing in AUD",
    href: "/crm-pricing-australia",
    note: "Every plan, every inclusion, and what is billed separately.",
  },
  {
    label: "Compare CRMs",
    href: "/compare-crm",
    note: "Growth Monster against the platforms you are already looking at.",
  },
  {
    label: "The app",
    href: "/app",
    note: "Features, plans and the AI tools that run it from your phone.",
  },
];

export const CRM_FOR_SERVICE_CLOSING = {
  title: "See whether it fits your business",
  body: "Take the suitability quiz for an instant read on your stage and the plan that matches it, or book a 60-minute growth audit and we will tell you honestly whether a CRM is the next thing to fix.",
  primary: { label: "Take the suitability quiz", href: DIAGNOSTIC_LINK },
  secondary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
};
