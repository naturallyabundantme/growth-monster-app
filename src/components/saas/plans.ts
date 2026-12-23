import {
  PLAN_167_PAYMENT_LINK,
  PLAN_197_PAYMENT_LINK,
  STARTER_PAYMENT_LINK,
  TESTER_PAYMENT_LINK,
} from "./paymentLinks";

export type Plan = {
  id: string;
  name: string;
  price: string;
  yearly: string;
  bestFor: string;
  badge: string | null;
  highlight: boolean;
  locked: boolean;
  cta: string;
  href: string;
  /** The one thing worth calling out above the feature list. */
  spotlight: string | null;
  features: string[];
};

export const PLANS: Plan[] = [
  {
    id: "tester",
    name: "Tester Intro",
    price: "$7",
    yearly: "$70/year",
    bestFor: "Just testing the waters",
    badge: null,
    highlight: false,
    locked: true,
    cta: "Start with Tester",
    href: TESTER_PAYMENT_LINK,
    spotlight: null,
    features: [
      "All CRM features",
      "1 user · 1,500 contacts",
      "Learning Hub — courses and walkthroughs",
      "Process Resource Library — SOPs and templates",
      "24/7 support portal — ask anything",
      "Self-paced onboarding guide — step-by-step setup",
      "Billed Pay As You Go (PAYG): email, SMS, AI",
    ],
  },
  {
    id: "starter",
    name: "Starter Intro",
    price: "$27",
    yearly: "$270/year",
    bestFor: "Ready to start building",
    badge: "Best for beginners",
    highlight: false,
    locked: true,
    cta: "Start with Starter",
    href: STARTER_PAYMENT_LINK,
    spotlight: null,
    features: [
      "All CRM features",
      "2 users · 3,000 contacts",
      "Learning Hub — courses and walkthroughs",
      "Process Resource Library — SOPs and templates",
      "24/7 support portal — ask anything",
      "Self-paced onboarding guide — step-by-step setup",
      "Billed Pay As You Go (PAYG): email, SMS, AI",
    ],
  },
  {
    id: "expert",
    name: "Expert",
    price: "$167",
    yearly: "$1,670/year",
    bestFor: "Established teams with real volume",
    badge: null,
    highlight: false,
    locked: false,
    cta: "Start 30-day trial",
    href: PLAN_167_PAYMENT_LINK,
    spotlight: null,
    features: [
      "Everything in Starter",
      "10 users · 10,000 contacts",
      "Unlimited automations",
      "1-on-1 onboarding session (value $997) + custom website (value $997)",
      "Standard PAYG rates (email, SMS, AI)",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: "$197",
    yearly: "$1,970/year",
    bestFor: "Scale + a live group growth session every month",
    badge: "Most popular",
    highlight: true,
    locked: false,
    cta: "Start 30-day trial",
    href: PLAN_197_PAYMENT_LINK,
    spotlight:
      "Includes a live group growth session every month — live coaching with a small group of founders, working through your real pipelines, funnels and numbers.",
    features: [
      "Everything in Expert",
      "Unlimited users & contacts",
      "Priority support",
      "Lowest PAYG rates (email, SMS, AI)",
    ],
  },
];
