import { GROWTH_AUDIT_LINK, MANAGED_CRM_PROPOSAL_LINK } from "./data";
import { GROWTH_ADDON } from "./growthAddon";
import { LEADERSHIP_COACHING } from "./leadershipCoaching";
import { LEAD_GEN_OFFER } from "./leadGenOffer";

/**
 * The four paid add-ons, side by side: price, what is included and who each
 * one is actually for. Composed from the single-source offer data so the table
 * can never drift from the cards above it.
 */
export type AddOnComparisonColumn = {
  id: string;
  name: string;
  price: string;
  billing: string;
  badge: string;
  highlight?: boolean;
  included: string[];
  bestFor: string;
  worksWith: string;
  cta: { label: string; href: string; external?: boolean };
};

export const ADDON_COMPARISON_COLUMNS: AddOnComparisonColumn[] = [
  {
    id: "growth-strategy",
    name: GROWTH_ADDON.name,
    price: GROWTH_ADDON.price,
    billing: "Monthly, on top of any app plan",
    badge: "Strategy layer",
    included: GROWTH_ADDON.bullets,
    bestFor:
      "You have the system — or the team — and want the thinking: what to fix next, what to double down on, and the reporting to prove it.",
    worksWith:
      "Any Growth Monster App plan, on its own or alongside Reduce Marketing Overwhelm",
    cta: {
      label: "Book a demo",
      href: GROWTH_AUDIT_LINK,
      external: true,
    },
  },
  {
    id: "managed",
    name: "Reduce Marketing Overwhelm",
    price: "$2,997/mo",
    billing:
      "First 90 days, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate",
    badge: "Done for you",
    highlight: true,
    included: [
      "Full CRM management, pipelines and workflow maintenance",
      "Speed-to-lead SMS and email the moment an enquiry lands",
      "Newsletters plus monthly SMS reactivation broadcasts",
      "AU phone number, call minutes, AI usage and 1,500 SMS segments included",
    ],
    bestFor:
      "You want the whole lead-to-booked-job engine built, launched and run for you — no internal ops team, no software to babysit.",
    worksWith:
      "Stands alone as a managed service; Consistent Lead Flow and Growth + Strategy sit on top of it",
    cta: {
      label: "See the full proposal",
      href: MANAGED_CRM_PROPOSAL_LINK,
    },
  },
  {
    id: "leadgen",
    name: LEAD_GEN_OFFER.name,
    price: LEAD_GEN_OFFER.price,
    billing:
      "First 90 days, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate, then month-to-month — plus ad spend paid directly to Meta",
    badge: "Managed ads",
    included: [
      "Campaign strategy, account setup and audience research",
      "Ad copy, static graphics and light video editing",
      "Lead forms wired straight into your CRM pipeline",
      "Retargeting plus monthly cost-per-lead reporting",
    ],
    bestFor:
      "Your follow-up engine already works and the calendar needs more of the right enquiries coming in.",
    worksWith:
      "Runs alongside Reduce Marketing Overwhelm — paid leads without a follow-up engine just get wasted",
    cta: {
      label: "Book a demo",
      href: GROWTH_AUDIT_LINK,
      external: true,
    },
  },
  {
    id: "leadership-coaching",
    name: LEADERSHIP_COACHING.name,
    price: LEADERSHIP_COACHING.price,
    billing:
      "Per leader · first 90 days, then $1,997/mo on a 12-month term, then $1,997/mo month-to-month",
    badge: "Coaching",
    included: LEADERSHIP_COACHING.bullets,
    bestFor:
      "The owner and managers carry the growth number and want someone in their corner holding them to it.",
    worksWith:
      "Any app plan, and it pairs naturally with Reduce Marketing Overwhelm — the system runs, the people run it better",
    cta: {
      label: "Book a demo",
      href: GROWTH_AUDIT_LINK,
      external: true,
    },
  },
];

export const ADDON_COMPARISON_NOTE =
  "All four are priced in AUD, separately from your app subscription. Nothing is added to your account without a signed scope after a demo call.";
