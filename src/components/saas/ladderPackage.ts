/**
 * The selectable options inside the "From your first dollar to $1M a month"
 * ladder. Each revenue stage offers the pieces that actually fit it; ticking
 * them builds a package with a running monthly estimate.
 *
 * Only priced options are selectable — "built for you" and the fractional CRO
 * are scoped on a call, so they keep their CTA instead of a tick box.
 *
 * All prices are AUD and are the total charged. Ad spend is always separate.
 */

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
  badge?: string;
};

export const LADDER_OPTIONS: LadderOption[] = [
  {
    id: "portal",
    name: "Free Growth Portal",
    price: "$0",
    detail:
      "Templates, SOPs, workflow blueprints, training and a place to ask questions. No card.",
    monthly: 0,
  },
  {
    id: "app",
    name: "Growth Monster App",
    price: "$167/mo",
    detail:
      "Every CRM, funnel, email, SMS, booking and automation feature, with a self-paced onboarding guide.",
    monthly: 167,
    group: "software",
  },
  {
    id: "app-coaching",
    name: "App + group coaching",
    price: "$197/mo",
    detail:
      "Everything in the app, plus one live group growth session every month and a monthly performance audit.",
    monthly: 197,
    group: "software",
    badge: "Most popular",
  },
  {
    id: "lead-gen",
    name: "Lead Generation — one campaign",
    price: "$100/week",
    detail:
      "One Meta lead campaign managed end to end: one offer, one destination, one audience. 14-day free trial.",
    monthly: 433,
    badge: "14-day free trial",
  },
  {
    id: "follow-up",
    name: "Follow-Up & Nurturing",
    price: "$197/week",
    detail:
      "One pipeline kept moving: new enquiry, quote follow-up, nurture and missed-call text-back checked weekly.",
    monthly: 854,
  },
  {
    id: "cro-testing",
    name: "CRO Audit & Testing",
    price: "$197/week",
    detail:
      "One page or funnel audited monthly, one prioritised test a month, results reported in plain numbers.",
    monthly: 854,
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
  },
];

export const LADDER_OPTION_MAP: Record<string, LadderOption> =
  LADDER_OPTIONS.reduce<Record<string, LadderOption>>((map, option) => {
    map[option.id] = option;
    return map;
  }, {});

/** Which options are tickable at each revenue stage. */
export const STAGE_OPTIONS: Record<string, string[]> = {
  "stage-0": ["portal"],
  "stage-1k": ["app", "app-coaching"],
  "stage-10k": ["app-coaching", "follow-up", "lead-gen"],
  "stage-50k": ["managed", "cro-testing", "ads-creative"],
  "stage-100k": ["ads-creative", "coaching"],
  "stage-100k-200k": ["coaching"],
  "stage-200k-plus": [],
};

export const LADDER_BUILDER_COPY = {
  eyebrow: "Build your package",
  title: "Your package",
  hint: "Tick the options that fit your stage — the total updates as you go.",
  prompt:
    "Tick the options that fit your stage — your package and its total build as you tick.",
  empty:
    "Nothing ticked yet. Pick the options that match where your business leaks and the estimate appears here.",
  emptyShort: "Nothing ticked yet — tap to open",
  estimateLabel: "Estimate",
  estimateNote:
    "A rough monthly figure, not a quote. Ad spend is always separate and paid by you directly to the platform. All prices in AUD.",
  quoteCta: "Get this package quoted",
  signupCta: "Sign up for the software",
  clear: "Clear selection",
  stageLabel: "Pick what fits this stage",
};
