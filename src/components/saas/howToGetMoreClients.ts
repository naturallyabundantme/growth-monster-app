import {
  Database,
  Handshake,
  Inbox,
  Megaphone,
  Search,
  Star,
  TrendingDown,
  Users,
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
 * `/guides/how-to-get-more-clients` — the top-of-funnel guide for the
 * "how to get more clients" intent. It diagnoses rather than sells: the free
 * portal is the primary call to action, the audit is the second.
 */

export const MORE_CLIENTS_META = {
  title: "How to Get More Clients — Consistent Work | Growth Monster",
  description:
    "How to get more clients for a service business without relying on referrals: the five sources that work, the order to build them in, and what to do this week.",
  path: "/guides/how-to-get-more-clients",
  published: "2026-12-23",
};

export const MORE_CLIENTS_HERO = {
  eyebrow: "The problem · Getting clients",
  headline: {
    lead: "How to get more clients",
    accent: "without relying on referrals",
  },
  sub: "Referrals are the best clients you will ever get and the worst way to run a business. They arrive when they arrive, they dry up in your busiest month, and they cannot be forecast. Here is how to build sources you actually control — in the order that works.",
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
    "Free to start: the Growth Portal has the templates, SOPs and training, with no card and no plan.",
  heroCard: {
    title: "At a glance",
    facts: [
      {
        label: "Who this is for",
        value:
          "Service businesses under about $10,000 a month, where new work still depends on who happens to ring.",
      },
      {
        label: "What it costs",
        value:
          "Nothing to start. The app is from $167/mo; managed help starts at $2,997/mo.",
      },
      {
        label: "Time to first result",
        value:
          "Reviews and a booking link: this week. A channel you can predict: 30–90 days.",
      },
      {
        label: "The honest answer",
        value:
          "There is no single trick. There are five sources of new clients, and most businesses are only using one of them.",
      },
    ],
  },
};

export const MORE_CLIENTS_WHY: CardItem[] = [
  {
    icon: TrendingDown,
    title: "Feast or famine",
    body: "A big job lands, so marketing goes quiet for six weeks. The job ends, the calendar empties, and you go looking for work in a panic. The gap was created during the busy month, not the quiet one.",
  },
  {
    icon: Users,
    title: "A referral is not a channel you control",
    body: "You cannot turn referrals up in a slow month. You can only wait and hope that the people who like you happen to know someone who needs you this week.",
  },
  {
    icon: Search,
    title: "Nobody can find you",
    body: "If your business does not show up when someone searches for what you do in your suburb, your only possible clients are the ones somebody remembers to mention you to.",
  },
  {
    icon: Inbox,
    title: "The follow-up gap",
    body: "Most enquiries that never became clients were not rejected. They were forgotten — no chase, no reminder, no second touch — so they went with whoever followed up.",
  },
];

export const MORE_CLIENTS_SOURCES: CardItem[] = [
  {
    icon: Users,
    title: "Referrals, on purpose",
    body: "Ask at the right moment, with the right words, and make it easy to say yes: a link, a one-line intro, a review request. A referral system is a habit with a script, not luck.",
  },
  {
    icon: Search,
    title: "Local search and your Google profile",
    body: "The highest-intent traffic you will ever get: someone in your suburb searching for exactly what you do. A complete profile, service pages and photos do most of the work.",
  },
  {
    icon: Star,
    title: "Reviews",
    body: "Reviews are the deciding factor in a service business. Ask after every job, automatically, and reply to every one. Ten recent reviews beat a fancy website.",
  },
  {
    icon: Megaphone,
    title: "Paid ads",
    body: "Fastest to switch on and fastest to waste money. Worth it only once you can answer a lead in minutes and follow up until it books — otherwise you are paying to prove the leak exists.",
  },
  {
    icon: Handshake,
    title: "Partnerships",
    body: "Someone already serving your client before you: the accountant, the supplier, the complementary trade. One good partnership can outperform a year of posting.",
  },
  {
    icon: Database,
    title: "Your existing database",
    body: "Past customers and unclosed quotes are the cheapest pipeline you own. A monthly newsletter and one reactivation message a quarter will out-earn most ad budgets.",
  },
];

export const MORE_CLIENTS_ORDER: StepItem[] = [
  {
    title: "Get found first",
    body: "Claim and complete your Google profile, add a page for each thing you actually sell, and put your suburb in the title. Free, and it compounds every month.",
  },
  {
    title: "Ask for reviews after every job",
    body: "Automate the request so it happens without you remembering. Ten reviews in a month changes both how you rank and how you are chosen.",
  },
  {
    title: "Make enquiring easy",
    body: "One form, one number, one booking link. Every extra step loses people — and a phone that rings out at 4pm loses all of them.",
  },
  {
    title: "Answer in seconds, follow up for weeks",
    body: "An automated first response, then a follow-up sequence that stops the moment they reply. This is where most of the money is hiding in a business that already has enquiries.",
  },
  {
    title: "Then, and only then, buy attention",
    body: "Ads amplify a system that already works. Run them before you can answer and follow up, and you are paying to send leads into a hole.",
  },
];

export const MORE_CLIENTS_THIS_WEEK = [
  "Open your Google Business Profile and fill in every field — services, hours, service area, photos.",
  "Text your last ten customers one line: “Thanks again — would you mind leaving a quick review? Here's the link.”",
  "Put a booking link in your email signature, your quote template and your social bio.",
  "Write down where your last twenty clients came from. The answer usually surprises people.",
  "Turn on an automatic reply to every missed call, even if it only says “Sorry I missed you — what can I help with?”",
];

export const MORE_CLIENTS_OPTIONS: OptionItem[] = [
  {
    eyebrow: "Option 1 · Free",
    name: "The Growth Portal",
    price: "$0",
    body: "Templates, SOPs, training and a place to ask questions. Enough to build the first three steps yourself, without a card or a plan.",
    bullets: [
      "Client-getting templates and SOPs",
      "Training on reviews, offers and follow-up",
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
    body: "The system underneath: CRM, booking calendar, forms, funnels, review requests, SMS and email automation. You build it with the Learning Hub — Expert and Professional add a 1-on-1 setup session.",
    bullets: [
      "Booking calendar, forms and funnels",
      "Automatic review requests after every job",
      "Speed-to-lead SMS and email follow-up",
    ],
    cta: "See the app plans",
    href: APP_PRICING_LINK,
  },
  {
    eyebrow: "Option 3 · Done for you",
    name: "Managed CRM",
    price: "$2,997/mo",
    body: "We build and run the whole lead-to-booked-job engine for you — speed to lead, newsletters, reactivation and reporting — on one invoice. Month-to-month for the first 90 days, then $1,997/mo.",
    bullets: [
      "Built and live inside your first 30 days",
      "No lock-in for the first 90 days",
      "Then $1,997/mo, month-to-month",
    ],
    cta: "See the managed proposal",
    href: MANAGED_CRM_LINK,
    highlight: true,
  },
];

export const MORE_CLIENTS_FAQS: PageFaq[] = [
  {
    q: "How do I get more clients for my business?",
    a: "Build sources you control instead of waiting for referrals. In order: complete your Google Business Profile so you can be found, ask for a review after every job, make enquiring take one step, answer every enquiry within minutes and follow up until they book, then add paid ads once that system works. Most service businesses skip straight to the last step and wonder why the first four are leaking.",
  },
  {
    q: "How do I get more clients without spending money on ads?",
    a: "Three of the five sources cost nothing but consistency: a complete Google profile with service pages, an automatic review request after every job, and a monthly message to your existing database of past customers and unclosed quotes. Together they usually produce more work than a small ad budget, and they keep producing after you stop paying.",
  },
  {
    q: "How many Google reviews do I need before it starts working?",
    a: "There is no magic number, but the pattern is consistent: once you have ten recent reviews and a complete profile, you start appearing for local searches you were invisible for. Recency matters as much as volume — twenty reviews from three years ago rank worse than eight from this year.",
  },
  {
    q: "What is the fastest way to get clients in a slow month?",
    a: "Your database. Past customers and quotes that went quiet are already warm, already know you, and cost nothing to contact. One honest message — “we have a gap in the calendar this month, is there anything you have been putting off?” — beats a new ad campaign in a slow month almost every time.",
  },
  {
    q: "Do I need a website to get clients?",
    a: "You need somewhere to send people that loads fast, says what you do and lets them book. That can be a single page rather than a whole site. What you cannot skip is a Google profile and a way to enquire — a beautiful website nobody can find does not produce work.",
  },
  {
    q: "How long until a lead generation system works?",
    a: "Reviews and a booking link can produce enquiries within a week. Local search visibility typically takes 30 to 90 days to build. Paid ads produce leads in days but only pay for themselves once follow-up is in place. The system compounds: the business that starts this month is ahead of the one that starts next month.",
  },
  {
    q: "What if I am just starting and have no past customers?",
    a: "Then referrals, partnerships and local search are your first three moves — they do not need a database. Start free in the Growth Portal, get your Google profile complete, and ask the first three clients for a review the day the job finishes. The database builds itself from there.",
  },
];

export const MORE_CLIENTS_RELATED: PageLink[] = [
  {
    label: "Consistent leads, not a referral lottery",
    href: "/guides/consistent-leads-not-referrals",
    note: "The four parts of a lead generation system, and how many leads you actually need.",
  },
  {
    label: "Lead generation for service businesses",
    href: "/lead-generation",
    note: "The three channels that work in Australia, and what managed ads cost.",
  },
  {
    label: "Service business playbook",
    href: "/industries/service-businesses",
    note: "How the same system looks across trades, clinics, coaches and consultants.",
  },
  {
    label: "Take the suitability quiz",
    href: DIAGNOSTIC_LINK,
    note: "Twelve questions on your stage and bottleneck, with an instant recommendation.",
  },
];

export const MORE_CLIENTS_CLOSING = {
  title: "Find out which source to fix first",
  body: "Book a 60-minute growth audit and we will look at where your last twenty clients came from, what is leaking, and what to fix first — including when the free option is the right one.",
  primary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  secondary: { label: "Take the suitability quiz", href: DIAGNOSTIC_LINK },
};
