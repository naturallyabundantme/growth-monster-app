/**
 * The selectable options inside the "From your first dollar to $1M a month"
 * ladder. Every stage lists the pieces that actually fit it:
 *
 * - two app plans (with or without coaching), starter pricing behind the opt-in
 * - three done-for-you starter rungs, priced by the week
 * - three full managed rungs at $2,997 → $1,997
 *
 * The free Growth Portal is in every package by default: it is shown, never
 * ticked, and cannot be removed.
 *
 * All prices are AUD and are the total charged. Ad spend is always separate.
 */

export type LadderTier = "free" | "software" | "starter" | "managed";

export type LadderOption = {
  id: string;
  name: string;
  /** What is shown on the row. */
  price: string;
  /** Price from month 4, when the rung steps down. */
  priceAfter?: string;
  detail: string;
  /** Monthly equivalent used for the estimate, months 1–3. */
  monthly: number;
  /** Monthly equivalent from month 4. */
  monthlyAfter?: number;
  /** Options sharing a group are mutually exclusive (one app plan at a time). */
  group?: "software";
  /** Which block the option is listed under inside a stage. */
  tier: LadderTier;
  badge?: string;
  /** Always in the package — shown, never tickable or removable. */
  locked?: boolean;
};

export const LADDER_OPTIONS: LadderOption[] = [
  {
    id: "portal",
    name: "Free Growth Portal",
    price: "$0",
    detail:
      "Templates, SOPs, workflow blueprints, training and a place to ask questions. In every package, no card.",
    monthly: 0,
    tier: "free",
    locked: true,
  },
  {
    id: "app",
    name: "Growth Monster App",
    price: "$167/mo",
    detail:
      "Every CRM, funnel, email, SMS, booking and automation feature, with a self-paced onboarding guide.",
    monthly: 167,
    group: "software",
    tier: "software",
  },
  {
    id: "app-coaching",
    name: "App + group coaching",
    price: "$197/mo",
    detail:
      "Everything in the app, plus one live group growth session every month and a monthly performance audit.",
    monthly: 197,
    group: "software",
    tier: "software",
    badge: "Most popular",
  },
  {
    id: "lead-gen",
    name: "Lead Generation — one campaign",
    price: "$100/week",
    detail:
      "One Meta lead campaign managed end to end: one offer, one destination, one audience. 14-day free trial.",
    monthly: 433,
    tier: "starter",
    badge: "14-day free trial",
  },
  {
    id: "follow-up",
    name: "Follow-Up & Nurturing",
    price: "$197/week",
    detail:
      "One pipeline kept moving: new enquiry, quote follow-up, nurture and missed-call text-back checked weekly.",
    monthly: 854,
    tier: "starter",
  },
  {
    id: "cro-testing",
    name: "CRO Audit & Testing",
    price: "$197/week",
    detail:
      "One page or funnel audited monthly, one prioritised test a month, results reported in plain numbers.",
    monthly: 854,
    tier: "starter",
  },
  {
    id: "managed",
    name: "Reduce Marketing Overwhelm",
    price: "$2,997/mo",
    priceAfter: "$1,997/mo",
    detail:
      "We build, launch and run the whole lead-to-booked-job engine — CRM, speed-to-lead, newsletters, reactivation and reporting.",
    monthly: 2997,
    monthlyAfter: 1997,
    tier: "managed",
    badge: "The whole engine",
  },
  {
    id: "ads-creative",
    name: "Ads Growth — creative director",
    price: "$2,997/mo",
    priceAfter: "$1,997/mo",
    detail:
      "Three campaigns per platform with tested creative. Meta and Google are separate units.",
    monthly: 2997,
    monthlyAfter: 1997,
    tier: "managed",
  },
  {
    id: "coaching",
    name: "Leadership Performance Coaching",
    price: "$2,997/mo",
    priceAfter: "$1,997/mo",
    detail:
      "Per leader. Client communication, present execution, team skills and follow-through held to.",
    monthly: 2997,
    monthlyAfter: 1997,
    tier: "managed",
  },
];

export const LADDER_OPTION_MAP: Record<string, LadderOption> =
  LADDER_OPTIONS.reduce<Record<string, LadderOption>>((map, option) => {
    map[option.id] = option;
    return map;
  }, {});

/**
 * Bigger rungs already cover smaller ones, so picking the bigger one takes the
 * smaller one out of the package instead of charging for it twice:
 * the managed growth system includes the follow-up and CRO rungs, and the
 * creative-director ads rung includes the single managed lead campaign.
 */
export const LADDER_INCLUDES: Record<string, string[]> = {
  managed: ["follow-up", "cro-testing"],
  "ads-creative": ["lead-gen"],
};

/** The name of the selected option that already covers this one, if any. */
export const includedBy = (
  id: string,
  selected: Record<string, boolean>,
): string | undefined => {
  const parentId = Object.keys(LADDER_INCLUDES).find(
    (candidate) =>
      selected[candidate] && LADDER_INCLUDES[candidate].includes(id),
  );
  return parentId ? LADDER_OPTION_MAP[parentId]?.name : undefined;
};

/** The order the blocks appear in inside a stage card. */
export const TIER_ORDER: LadderTier[] = [
  "free",
  "software",
  "starter",
  "managed",
];

export const TIER_LABELS: Record<LadderTier, string> = {
  free: "Always included",
  software: "Software — with or without coaching",
  starter: "Done for you (starter)",
  managed: "Full managed growth system",
};

export type StagePackage = {
  /** Option ids listed in this stage, in tier order. */
  options: string[];
  /** Show the "starter pricing needs the opt-in" line under the app plans. */
  starterNote?: boolean;
};

/** Which options each revenue stage offers. */
export const STAGE_PACKAGES: Record<string, StagePackage> = {
  "stage-0": { options: ["portal"] },
  "stage-1k": { options: ["app", "app-coaching"], starterNote: true },
  "stage-10k": {
    options: ["app", "app-coaching", "lead-gen", "follow-up", "cro-testing"],
    starterNote: true,
  },
  "stage-50k": {
    options: [
      "lead-gen",
      "follow-up",
      "cro-testing",
      "managed",
      "ads-creative",
      "coaching",
    ],
  },
  "stage-100k": { options: ["managed", "ads-creative", "coaching"] },
  "stage-100k-200k": { options: ["managed", "ads-creative", "coaching"] },
  "stage-200k-plus": { options: ["coaching"] },
};

export const LADDER_BUILDER_COPY = {
  eyebrow: "Build your package",
  title: "Your package",
  hint: "Tick the options that fit your stage — the total updates as you go.",
  prompt:
    "Tick the options that fit your stage — your package and its total build as you tick.",
  empty:
    "The free Growth Portal is already in your package. Tick a paid option above and the estimate appears here.",
  emptyShort: "Free portal included — tick options",
  estimateLabel: "Estimate",
  estimateNote:
    "A rough monthly figure, not a quote. Ad spend is always separate and paid by you directly to the platform. All prices in AUD.",
  quoteCta: "Get this package quoted",
  signupCta: "Sign up for the software",
  clear: "Clear selection",
  stageLabel: "Pick what fits this stage",
  includedLabel: "Included",
  includedIn: "Included in",
  starterNote: "Lower-cost starter plans unlock after the intro opt-in.",
  starterNoteCta: "Unlock starter pricing",
  starterNoteHref: "/intro-pricing-optin",
};
