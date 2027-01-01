/**
 * The "build your own package" picker in the "Same engine — you choose the
 * help" section. Three groups, in the order the ladder actually works:
 *
 * 1. Software — with or without coaching (pick one)
 * 2. Done for you (starter) — the weekly rungs, add any
 * 3. Full managed growth system — the $2,997 → $1,997 rungs, add any
 *
 * The visitor ticks what they need, sees a rough monthly figure, then asks for
 * an exact quote and can sign up for the software straight away. All prices are
 * AUD and are the total charged; ad spend is always separate.
 */

export type PackageItem = {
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
  badge?: string;
};

export type PackageGroup = {
  id: "software" | "starter" | "managed";
  eyebrow: string;
  title: string;
  note: string;
  /** Software is pick-one; the other groups combine. */
  single: boolean;
  items: PackageItem[];
};

export const PACKAGE_GROUPS: PackageGroup[] = [
  {
    id: "software",
    eyebrow: "First option",
    title: "Software — with or without coaching",
    note: "The engine on its own. You build and run it, with the Learning Hub, Process Resource Library and 24/7 support portal.",
    single: true,
    items: [
      {
        id: "app",
        name: "Growth Monster App",
        price: "$167/mo",
        detail:
          "Every CRM, funnel, email, SMS, booking and automation feature. Self-paced onboarding guide.",
        monthly: 167,
      },
      {
        id: "app-coaching",
        name: "App + group coaching",
        price: "$197/mo",
        detail:
          "Everything in the app, plus one live group growth session every month and a monthly performance audit.",
        monthly: 197,
        badge: "Most popular",
      },
    ],
  },
  {
    id: "starter",
    eyebrow: "Done for you (starter)",
    title: "Fix one leak, with us running it",
    note: "Priced by the week so you can start where the pain is. Add as many as you need — each one is capped in scope.",
    single: false,
    items: [
      {
        id: "lead-gen",
        name: "Managed lead generation — ads",
        price: "$100/week",
        priceAfter: "$100/week",
        detail:
          "One Meta lead campaign managed end to end: one offer, one destination, one audience. 14-day free trial.",
        monthly: 433,
        monthlyAfter: 433,
        badge: "14-day free trial",
      },
      {
        id: "automations",
        name: "Managed automations",
        price: "from $197/week",
        detail:
          "One pipeline kept moving: new enquiry, quote follow-up, nurture and missed-call text-back checked weekly.",
        monthly: 854,
      },
      {
        id: "cro",
        name: "Managed CRO",
        price: "from $197/week",
        detail:
          "One page or funnel audited monthly, one prioritised test a month, results reported in plain numbers.",
        monthly: 854,
      },
    ],
  },
  {
    id: "managed",
    eyebrow: "Full managed growth system",
    title: "The whole engine, run by us",
    note: "$2,997/mo for months 1–3, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate. Each unit runs its own clock.",
    single: false,
    items: [
      {
        id: "managed-core",
        name: "Managed growth system",
        price: "$2,997/mo",
        priceAfter: "$1,997/mo",
        detail:
          "Automations built, launched and maintained by our team, plus training your people on how to use them profitably.",
        monthly: 2997,
        monthlyAfter: 1997,
        badge: "The whole engine",
      },
      {
        id: "ads-platform",
        name: "Ads per platform",
        price: "$2,997/mo",
        priceAfter: "$1,997/mo",
        detail:
          "Full creative testing and multiple campaigns per platform — offer, retargeting and awareness. Meta and Google are separate units.",
        monthly: 2997,
        monthlyAfter: 1997,
      },
      {
        id: "coaching",
        name: "Sales & leadership performance coaching",
        price: "$2,997/mo",
        priceAfter: "$1,997/mo",
        detail:
          "Per team member or founder. Client communication, present execution, team skills and follow-through held to.",
        monthly: 2997,
        monthlyAfter: 1997,
      },
    ],
  },
];

/** Every item, flattened, so the estimate can look one up by id. */
export const PACKAGE_ITEMS: PackageItem[] = PACKAGE_GROUPS.flatMap(
  (group) => group.items,
);

/**
 * A bigger rung already covers the smaller ones, so picking it takes them out
 * of the package rather than charging for the same work twice: the managed
 * growth system includes the automation and CRO rungs, and the per-platform
 * ads rung includes the single managed lead campaign.
 */
export const PACKAGE_INCLUDES: Record<string, string[]> = {
  "managed-core": ["automations", "cro"],
  "ads-platform": ["lead-gen"],
};

/** The name of the selected item that already covers this one, if any. */
export const packageIncludedBy = (
  id: string,
  selected: Record<string, boolean>,
): string | undefined => {
  const parentId = Object.keys(PACKAGE_INCLUDES).find(
    (candidate) =>
      selected[candidate] && PACKAGE_INCLUDES[candidate].includes(id),
  );
  return parentId
    ? PACKAGE_ITEMS.find((item) => item.id === parentId)?.name
    : undefined;
};

export const PACKAGE_COPY = {
  eyebrow: "Build your own package",
  lead: "Pick what you need.",
  accent: "We quote it exactly.",
  sub: "Nothing here is a bundle you have to take whole. Tick the pieces that match where your business actually leaks, see roughly what it lands at, then we quote it precisely and you can sign up.",
  estimateLabel: "Your estimate",
  estimateNote:
    "A rough monthly figure, not a quote. Ad spend is always separate and paid by you directly to the platform. All prices in AUD.",
  quoteCta: "Get this package quoted",
  signupCta: "Sign up for the software",
  emptyNote: "Tick anything above to see an estimate.",
  includedIn: "Included in",
};

export const PACKAGE_NOTE =
  "Every price is the total charged, in AUD. Extra work is quoted before it starts, and nothing goes live in your name without your written approval.";
