import { ChartLine, Receipt, ShieldCheck, Sparkles } from "lucide-react";
import type { CardItem, PageFaq, PageLink } from "./ContentPage";
import { DIAGNOSTIC_LINK, GROWTH_AUDIT_LINK, MANAGED_CRM_LINK } from "./data";
import { APP_PRICING_LINK } from "./appPricingLink";

/**
 * `/crm-pricing-australia` — the pricing-intent money page. It wins on the two
 * things US-priced tools cannot say: the number is in AUD, and setup is inside
 * the plan.
 */

export const CRM_PRICING_META = {
  title: "CRM Pricing Australia — AUD, Setup Included | Growth Monster",
  description:
    "CRM pricing in Australia, in AUD ex GST: $167 and $197 a month on the two standard plans, with setup included, plus lower-cost intro plans unlocked after a quick opt-in. No USD, no per-contact surprises.",
  path: "/crm-pricing-australia",
};

export const CRM_PRICING_HERO = {
  eyebrow: "The tool · CRM pricing Australia",
  headline: {
    lead: "CRM pricing in Australia,",
    accent: "in AUD, setup included",
  },
  sub: "All-in-one CRM pricing in Australia — every price on this page is in Australian dollars, ex GST, with the setup work included rather than sold back to you as a project. Here is exactly what each plan costs, what is inside it, and what is billed separately.",
  primary: { label: "See the app plans", href: APP_PRICING_LINK },
  secondary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  heroNote:
    "Tester and Starter are intro plans — unlock intro pricing to see them. All pricing in AUD, ex GST.",
  heroCard: {
    title: "The short version",
    facts: [
      {
        label: "Plans",
        value:
          "$167 · $197 per month, AUD ex GST, plus intro plans after opt-in.",
      },
      {
        label: "Trial",
        value:
          "30 days free on Expert and Professional. Tester and Starter are paid from day one.",
      },
      {
        label: "Setup",
        value:
          "1-on-1 onboarding session plus a custom website build on Expert and Professional — $1,994 of value.",
      },
      {
        label: "Usage",
        value:
          "Email, SMS and AI billed Pay As You Go at published rates. Ad spend is never marked up.",
      },
    ],
  },
};

export const CRM_PRICING_HEAD = [
  "Plan",
  "Monthly (AUD ex GST)",
  "What's included",
  "Onboarding",
  "Best for",
];

export const CRM_PRICING_ROWS: string[][] = [
  [
    "Tester Intro",
    "Intro pricing after opt-in",
    "All CRM features · 1 user · 1,500 contacts",
    "Self-paced onboarding guide",
    "Testing the waters",
  ],
  [
    "Starter Intro",
    "Intro pricing after opt-in",
    "All CRM features · 2 users · 3,000 contacts",
    "Self-paced onboarding guide",
    "Ready to start building",
  ],
  [
    "Expert",
    "$167/mo",
    "10 users · 10,000 contacts · unlimited automations · standard PAYG rates",
    "1-on-1 session + custom website ($1,994 value)",
    "Established teams with real volume",
  ],
  [
    "Professional",
    "$197/mo",
    "Unlimited users & contacts · priority support · lowest PAYG rates",
    "1-on-1 session + custom website + monthly live group growth session",
    "Scale plus coaching while you build",
  ],
];

export const CRM_PRICING_CAPTION =
  "Every plan includes the Learning Hub, the Process Resource Library, the 24/7 support portal and a self-paced onboarding guide. Registered charities use the app free.";

export const CRM_PRICING_PAYG = [
  "Business phone numbers and call minutes",
  "SMS and MMS segments, including long and media messages",
  "Email sends beyond your plan allowance",
  "AI usage — content, image generation and AI workflow steps",
  "Voicemail, call recordings and transcriptions",
  "Premium workflow actions and third-party integrations",
];

export const CRM_PRICING_WHY: CardItem[] = [
  {
    icon: ChartLine,
    title: "The exchange rate is not a pricing strategy",
    body: "Most all-in-one platforms quote in US dollars. Your revenue is in AUD, so every invoice moves with a rate you do not control — and the annual price you signed is not the price you pay.",
  },
  {
    icon: Receipt,
    title: "Per-contact pricing punishes growth",
    body: "When the bill climbs with your database, the rational move is to delete contacts. A CRM should reward a bigger, warmer list, not tax it.",
  },
  {
    icon: ShieldCheck,
    title: "Setup sold separately is a hidden cost",
    body: "A $1,500 onboarding project on top of a monthly plan is the real entry price. On Expert and Professional, the 1-on-1 session and the website build are inside the plan.",
  },
];

export const CRM_PRICING_SETUP = [
  "1-on-1 onboarding account setup session — value $997",
  "Custom website build, connected to your funnels and bookings — value $997",
  "Included on Expert ($167) and Professional ($197), not sold as an extra",
  "Tester and Starter get a self-paced onboarding guide instead",
];

export const CRM_PRICING_MANAGED = {
  eyebrow: "If you would rather not run it",
  title: "Managed CRM — done for you",
  price: "$2,997/mo",
  priceNote:
    "Phase 1 for the first 90 days, month-to-month. Then $1,997/mo on a 12-month term — a $12,000/year saving.",
  body: "We build, launch and run the whole lead-to-booked-job engine: CRM, speed-to-lead SMS and AI, newsletters, reactivation and reporting, on one invoice. Optional Consistent Lead Flow adds managed Meta campaigns from +$2,000/mo plus ad spend.",
  bullets: [
    "Built and live inside your first 30 days",
    "AU phone number, call minutes, AI usage and 1,500 SMS/mo included",
    "No lock-in for the first 90 days — cancel at the end of any month",
  ],
  cta: "See the managed proposal",
  href: MANAGED_CRM_LINK,
};

export const CRM_PRICING_FAQS: PageFaq[] = [
  {
    q: "How much does the Growth Monster App cost in Australia?",
    a: "Expert is $167/mo and Professional is $197/mo — all in Australian dollars, ex GST. Tester and Starter are lower-cost intro plans with self-paced onboarding, and their pricing unlocks after a quick opt-in. Expert and Professional include a 1-on-1 onboarding session and a custom website build ($1,994 of value) plus a 30-day free trial.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes — 30 days free on Expert ($167) and Professional ($197). Tester and Starter are already priced as intro plans, so they are paid from day one and do not include a trial. You can cancel any plan at any time.",
  },
  {
    q: "What is billed separately from the plan?",
    a: "Usage and ad spend. Business phone numbers, SMS and MMS, email beyond your allowance, AI usage, call minutes, voicemail and recordings, and premium workflow actions are billed Pay As You Go at published rates and itemised on your monthly invoice. Ad spend goes straight to the ad platform — we never mark it up.",
  },
  {
    q: "Why is there no per-contact pricing?",
    a: "Because it punishes the behaviour a CRM is supposed to encourage. If the bill climbs with every contact you add, the rational move is to delete people — which is exactly backwards. Growth Monster plans are priced by users and included contacts, so a bigger, warmer database does not quietly cost you more each month.",
  },
  {
    q: "Do I have to pay in US dollars?",
    a: "No. Every Growth Monster plan is quoted and billed in Australian dollars, ex GST. There is no exchange rate on your invoice and no annual price that changes when the dollar moves.",
  },
  {
    q: "Is setup really included?",
    a: "On Expert and Professional, yes: a 1-on-1 onboarding account setup session (value $997) and a custom website build (value $997) are inside the plan price — $1,994 of value. On Tester and Starter you get a self-paced onboarding guide, the Learning Hub and 24/7 support instead, which is why they are priced as intro plans.",
  },
  {
    q: "Can I change or cancel my plan?",
    a: "Yes. Upgrade or downgrade any time from your account settings — changes take effect immediately and you only pay the difference or receive credit for the remainder of the cycle. Self-serve plans are month-to-month with no lock-in.",
  },
];

export const CRM_PRICING_RELATED: PageLink[] = [
  {
    label: "CRM for service businesses",
    href: "/crm-for-service-businesses",
    note: "What a service business actually needs from a CRM, and why most fail.",
  },
  {
    label: "Compare CRMs",
    href: "/compare-crm",
    note: "Growth Monster against the platforms you are already shortlisting.",
  },
  {
    label: "Managed CRM",
    href: MANAGED_CRM_LINK,
    note: "The done-for-you option, with the 90-day launch and the lock-in discount.",
  },
  {
    label: "Speed to lead",
    href: "/speed-to-lead",
    note: "The cheapest fix in the business: answer every enquiry in seconds.",
  },
];

export const CRM_PRICING_CLOSING = {
  title: "Get the exact number for your business",
  body: "Book a 60-minute growth audit and we will map your enquiry volume, usage and team size to the plan that fits — or tell you honestly that the free Growth Portal is the right next step.",
  primary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  secondary: { label: "Take the suitability quiz", href: DIAGNOSTIC_LINK },
};

export const CRM_PRICING_ICON = Sparkles;
