import {
  BadgeCheck,
  BellRing,
  CalendarCheck,
  ChartLine,
  Globe,
  Link2,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Smartphone,
  Star,
  ThumbsUp,
  UserCheck,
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
 * `/google-reviews-automation` — the trust page. Reviews are the cheapest
 * marketing a service business has, and the ask is the part everyone forgets.
 */

export const GOOGLE_REVIEWS_META = {
  title: "Get More Google Reviews Automatically | Growth Monster",
  description:
    "How Australian service businesses get more Google reviews automatically: ask at the right moment, one-tap links by SMS, and a steady drip instead of a burst.",
  path: "/google-reviews-automation",
  published: "2026-12-23",
};

export const GOOGLE_REVIEWS_HERO = {
  eyebrow: "The leak · Trust you already earned",
  headline: {
    lead: "Get more Google reviews,",
    accent: "automatically",
  },
  sub: "You do good work and nobody hears about it. Reviews are the cheapest marketing a service business has — they win the map pack, they win the click, and they win the quote. Here is how to collect them without asking awkwardly at the end of a job.",
  primary: { label: "See the app plans", href: APP_PRICING_LINK },
  secondary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  heroNote:
    "Review requests are built from SMS, email and automation already included on every plan. Expert and Professional add a 1-on-1 setup session to switch them on.",
  heroCard: {
    title: "At a glance",
    facts: [
      {
        label: "What it is",
        value:
          "An automatic review request by SMS and email after the job, with one-tap links and a private feedback path for unhappy customers.",
      },
      {
        label: "Who it is for",
        value:
          "Trades, clinics, professional services and any business chosen on reputation rather than price.",
      },
      {
        label: "What it costs",
        value:
          "Included in every app plan from $7/mo; SMS billed PAYG. Managed from $2,997/mo.",
      },
      {
        label: "What good looks like",
        value:
          "A steady 4–8 new reviews a month beats 40 reviews collected once and never again.",
      },
    ],
  },
};

export const GOOGLE_REVIEWS_WHY: CardItem[] = [
  {
    icon: MapPin,
    title: "Reviews decide the map pack",
    body: "When someone searches “plumber near me”, the local results are ordered on relevance, distance and prominence. Review count, rating and freshness are the biggest lever you control.",
  },
  {
    icon: Star,
    title: "The rating is read before the website",
    body: "Most people check the stars and the last few reviews before they ever open your site. A 4.8 with recent reviews reads as safe; a 4.2 with nothing since March reads as a risk.",
  },
  {
    icon: Search,
    title: "Fresh reviews beat old ones",
    body: "A review from last month carries more weight than fifty from 2021 — for the ranking and for the reader. Consistency is the whole game, which is why a drip beats a burst.",
  },
  {
    icon: MessageCircle,
    title: "The ask never happens",
    body: "Happy customers will happily leave a review. They just will not think of it. The job ends, everyone moves on, and the moment passes — every single time.",
  },
];

export const GOOGLE_REVIEWS_STEPS: StepItem[] = [
  {
    title: "Ask at the moment the work is done",
    body: "Not on the invoice, not a week later. The request goes out when the job is marked complete in the CRM, while the relief and the goodwill are still fresh.",
  },
  {
    title: "One tap, no login, no thinking",
    body: "A short SMS with a direct link to your Google review form. Every extra step — logging in, finding the page, remembering the technician's name — halves the response rate.",
  },
  {
    title: "Route the unhappy ones privately",
    body: "A quick “how did we go?” first, with a private feedback path for anyone who is not happy. You hear about the problem before it becomes a public one-star review.",
  },
  {
    title: "Reply to every review, good and bad",
    body: "Replies are read by prospects more than by the reviewer. A calm, specific reply to a bad review often does more for trust than another five-star.",
  },
  {
    title: "Keep the drip going",
    body: "A request after every completed job, capped so nobody is asked twice. That is how you end up with a steady flow of recent reviews instead of a spike followed by silence.",
  },
];

export const GOOGLE_REVIEWS_TIMING_HEAD = [
  "When",
  "What happens",
  "Why it works",
];

export const GOOGLE_REVIEWS_TIMING_ROWS: string[][] = [
  [
    "Job marked complete",
    "SMS: “How did we go? One tap to leave a review”",
    "The goodwill is at its peak in the first hour after the work is finished.",
  ],
  [
    "No review after 3 days",
    "One polite reminder by SMS or email",
    "Most reviews come from the second ask — the first is easy to miss.",
  ],
  [
    "Negative first response",
    "Private feedback form to you, not Google",
    "You get the chance to fix it before it becomes public.",
  ],
  [
    "Review left",
    "Thank-you message and a reply from the business",
    "Replies are read by prospects, and they lift the review's weight.",
  ],
  [
    "Every month",
    "Report on requests sent, reviews received and average rating",
    "Shows whether the drip is working or whether the ask has gone quiet.",
  ],
];

export const GOOGLE_REVIEWS_TIMING_CAPTION =
  "A request after every completed job, one reminder, and a private path for anyone who is not happy. All of it runs from the CRM record.";

export const GOOGLE_REVIEWS_FEATURES = [
  "Automatic review request when a job is marked complete",
  "Direct Google review link by SMS and email",
  "Private feedback form for unhappy customers",
  "Reminder if no review after three days",
  "Reply templates and review monitoring",
  "Review requests capped per customer",
  "Reporting on requests, reviews and average rating",
  "AI Agents that ask, follow up and thank",
];

export const GOOGLE_REVIEWS_OPTIONS: OptionItem[] = [
  {
    eyebrow: "Option 1 · Self-serve",
    name: "Do it yourself in the app",
    price: "From $7/mo",
    body: "Every SMS, email and automation feature, plus the Learning Hub and Process Resource Library with a review request template. Expert and Professional add a 1-on-1 setup session.",
    bullets: [
      "Review request template included",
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
    body: "We build the review engine, wire it to your job completion and run the monthly reactivation that brings past customers back — alongside speed-to-lead, newsletters and quoting. Month-to-month for the first 90 days, then $1,997/mo.",
    bullets: [
      "Review requests live inside your first 30 days",
      "Replies and monitoring handled for you",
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
    body: "We build the review and reputation workflows inside your own account, train the team and document the process as an SOP. You own the system and your team runs it.",
    bullets: [
      "Built in your account, not ours",
      "Team trained, process documented",
      "Monthly coaching keeps it improving",
    ],
    cta: "See the in-house build",
    href: IN_HOUSE_LINK,
  },
];

export const GOOGLE_REVIEWS_ORDER = [
  "Claim and complete your Google Business Profile — categories, service area, hours and photos. Nothing else works until this is right.",
  "Put the review link in one place and test it on your own phone before you send it to a customer.",
  "Turn on the request for completed jobs only, so the ask always follows real work.",
  "Add the private feedback path before you scale the ask — protect the rating first.",
  "Reply to every review for the next month, then keep it in the weekly routine.",
];

export const GOOGLE_REVIEWS_FAQS: PageFaq[] = [
  {
    q: "How do I get more Google reviews automatically?",
    a: "Connect your review request to the moment a job is marked complete in your CRM, then send a short SMS with a direct link to your Google review form. Add one reminder three days later and a private feedback path for anyone who is unhappy. That combination collects reviews steadily without anyone having to remember to ask.",
  },
  {
    q: "Is it against Google's rules to ask for reviews?",
    a: "No. Google explicitly allows asking customers for reviews — what it prohibits is incentivising them, asking only for positive reviews, or gating the request so only happy customers are asked. The safe pattern is to ask everyone, offer no reward, and give unhappy customers a private route to you as well as the public one.",
  },
  {
    q: "How many reviews do I need to rank in the map pack?",
    a: "There is no threshold, but the pattern is clear: recent reviews, a rating above 4.5 and a steady flow matter more than a big historical total. A business with 30 reviews collected over the last year usually outranks one with 200 collected in 2019.",
  },
  {
    q: "What should the review request message say?",
    a: "Keep it short, name the person who did the work, and make the link the only thing to tap. Something like: “Hi Sam, thanks for having us out today — if we did a good job, a quick review helps other locals find us: [link].” No incentives, no conditions, no long explanation.",
  },
  {
    q: "Should I reply to negative reviews?",
    a: "Yes, and calmly. Acknowledge the specific problem, say what you have changed, and offer to take it offline. Prospects read the reply as much as the review — a measured response often builds more trust than another five-star.",
  },
  {
    q: "Does this work for clinics and professional services?",
    a: "It does, with one adjustment: the ask goes out after the appointment is complete and the patient or client has left, never during the consult. Clinics also usually need the private feedback path on by default, because a public review about a health experience is harder to undo.",
  },
  {
    q: "What does it cost?",
    a: "Review requests are included on every app plan from $7/mo, with SMS billed Pay As You Go at published rates. Expert ($167) and Professional ($197) include a 1-on-1 onboarding session where we set the workflow up with you. Managed CRM, where we build and run it, is $2,997/mo for the first 90 days, then $1,997/mo.",
  },
];

export const GOOGLE_REVIEWS_RELATED: PageLink[] = [
  {
    label: "Online booking that fills the calendar",
    href: "/booking-system",
    note: "Turn the trust into a booked appointment without phone tag.",
  },
  {
    label: "Missed call text back & speed to lead",
    href: "/speed-to-lead",
    note: "Answer the enquiry before they check the next name on the list.",
  },
  {
    label: "Professional services playbook",
    href: "/industries/professional-services",
    note: "Reviews, booking and follow-up, mapped for clinics and firms.",
  },
  {
    label: "CRM pricing in AUD",
    href: "/crm-pricing-australia",
    note: "Every plan in Australian dollars, ex GST, with setup included.",
  },
];

export const GOOGLE_REVIEWS_CLOSING = {
  title: "Find out what your reputation is costing you",
  body: "Book a 60-minute growth audit and we will look at your review flow, your rating and your map visibility, then tell you what to fix first — including when the free option is the right one.",
  primary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  secondary: { label: "Take the suitability quiz", href: DIAGNOSTIC_LINK },
};

/** Icons re-exported for the page's section headings. */
export const GOOGLE_REVIEWS_ICONS = {
  star: Star,
  badge: BadgeCheck,
  search: Search,
  map: MapPin,
  globe: Globe,
  link: Link2,
  phone: Smartphone,
  bell: BellRing,
  calendar: CalendarCheck,
  chart: ChartLine,
  shield: ShieldCheck,
  thumbs: ThumbsUp,
  user: UserCheck,
};
