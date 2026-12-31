import {
  CalendarCheck,
  Compass,
  HeartHandshake,
  MessageSquare,
  ShieldCheck,
  Target,
  Users,
  Wallet,
} from "lucide-react";
import type { CardItem, PageFaq, PageLink } from "./ContentPage";
import { DIAGNOSTIC_LINK, GROWTH_AUDIT_LINK } from "./data";
import { LEADERSHIP_COACHING } from "./leadershipCoaching";

/**
 * `/leadership-performance-coaching` — the full proposal for the Leadership
 * Performance Coaching add-on. Keyword target from Ubersuggest AU
 * (31 Dec 2026): primary `leadership coaching` (590/mo, SD 13); secondary
 * `leadership coaching australia` (50/mo, SD 13), `leadership coaching for
 * executives` (140/mo, SD 17) and `business coaching australia` (140/mo, SD 30).
 */

export const LC_META = {
  title: "Leadership Coaching Australia | Growth Monster",
  description:
    "Leadership coaching for the owner and leaders who carry the growth number: what each session covers, what it costs per leader in AUD, and who it is not for.",
  path: "/leadership-performance-coaching",
  published: "2026-12-31",
};

export const LC_HERO = {
  eyebrow: "The offer · Leadership coaching Australia",
  headline: {
    lead: "Leadership coaching for the people",
    accent: "who carry the growth number",
  },
  sub: "Leadership Performance Coaching is our optional add-on for the owner and managers who carry the growth number: client communication, present execution, team skills and follow-through — held to every session. One leader per unit.",
  primary: {
    label: "Book a demo",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  secondary: {
    label: "Take the suitability quiz",
    href: DIAGNOSTIC_LINK,
  },
  heroNote:
    "All pricing in AUD, per leader, priced separately from your app subscription and from Reduce Marketing Overwhelm.",
  heroCard: {
    title: "Leadership Performance Coaching at a glance",
    facts: [
      {
        label: "Price",
        value: "$2,997/mo per leader for the first 90 days, month-to-month.",
      },
      {
        label: "Then",
        value:
          "$1,997/mo per leader on a 12-month term, then $1,997/mo month-to-month with 30 days' notice.",
      },
      {
        label: "Per leader",
        value:
          "One leader per unit. The owner and a manager are two units, each on its own clock from its start date.",
      },
      {
        label: "Not included",
        value:
          "Strategy (already inside Reduce Marketing Overwhelm), therapy or clinical services, and doing the leader's job for them.",
      },
    ],
  },
};

export const LC_WHY = [
  "Most growth problems stop being marketing problems somewhere around the point where the system works and the people running it do not have the bandwidth, the words or the follow-through.",
  "You can buy a better CRM. You cannot buy a manager who gives clear feedback, runs a calm conversation with an upset client, and does what they said they would do by Friday. That is a skill, and skills are built by practice with someone holding you to it.",
  "Leadership Performance Coaching is that practice. It is deliberately not strategy — strategy is already inside Reduce Marketing Overwhelm — and it is not therapy. It is the leadership layer that decides whether the system you paid for actually gets run.",
];

export const LC_COVERS: CardItem[] = [
  {
    icon: MessageSquare,
    title: "Client communication",
    body: "The conversations that decide whether a job is profitable: quoting, scope changes, delays, price pushback and the difficult client you have been avoiding.",
  },
  {
    icon: Compass,
    title: "Present, mindful execution",
    body: "Running the day without running on adrenaline — deciding what matters this week, and finishing it before the next thing arrives.",
  },
  {
    icon: Users,
    title: "Team skills",
    body: "Delegation that sticks, feedback that lands, and the standards conversation most owners postpone until it becomes a resignation.",
  },
  {
    icon: Target,
    title: "Follow-through, held to",
    body: "Commitments are reviewed every session. Not discussed, not reframed — reviewed. That is the part that changes behaviour.",
  },
];

export const LC_PRICING_HEAD = ["Phase", "Term", "Per leader", "What happens"];

export const LC_PRICING_ROWS: string[][] = [
  [
    "Phase 1 — Start",
    "Months 1–3",
    "$2,997/mo",
    "Month-to-month, no lock-in. We agree the cadence, the format and what each leader is working on.",
  ],
  [
    "Phase 2 — 12-month term",
    "Months 4–15",
    "$1,997/mo",
    "The rate drops by $1,000 a month per leader on a 12-month term.",
  ],
  [
    "Phase 3 — Ongoing",
    "Month 16+",
    "$1,997/mo",
    "Rolls month-to-month with 30 days' notice.",
  ],
];

export const LC_PRICING_CAPTION =
  "Priced per leader, in AUD, separately from your app subscription and from Reduce Marketing Overwhelm. Each unit carries its own clock from its start date, so adding a second leader later does not restart the first. The 12-month term is a choice, never a condition.";

export const LC_FIT: CardItem[] = [
  {
    icon: Users,
    title: "A good fit when…",
    body: "The system is working and the people are the constraint.",
    bullets: [
      "The owner is still the person every decision waits on",
      "A manager has been promoted into a role nobody trained them for",
      "The same conversation keeps happening with the same client",
      "Commitments get made in meetings and quietly dropped afterwards",
    ],
  },
  {
    icon: Wallet,
    title: "Not the right first move when…",
    body: "Coaching a team that has no system to run is expensive and unfair.",
    bullets: [
      "Follow-up still leaks — fix the engine first",
      "Nobody has time to attend, so sessions become another overdue task",
      "You want strategy or a growth plan — that is Reduce Marketing Overwhelm",
      "You are looking for therapy or clinical support",
    ],
  },
];

export const LC_FAQS: PageFaq[] = [
  {
    q: "What is leadership coaching?",
    a: "Leadership coaching is structured practice in the skills a leader needs to run a business well: client communication, clear delegation, feedback, decision-making under pressure and follow-through. It is not advice about what to do — it is being held to doing it, session after session, until it becomes how the leader operates.",
  },
  {
    q: "How is leadership coaching different from business coaching?",
    a: "Business coaching usually works on the business: strategy, numbers, positioning and accountability for the owner. Leadership coaching works on the person doing the leading — how they communicate, delegate and follow through. Most founder-led service businesses need the system fixed first, then the leadership layer, which is why our coaching sits on top of Reduce Marketing Overwhelm rather than replacing it.",
  },
  {
    q: "How much does leadership coaching cost in Australia?",
    a: "Leadership Performance Coaching is $2,997/mo per leader for the first 90 days, month-to-month, then $1,997/mo per leader on a 12-month term, then $1,997/mo month-to-month with 30 days' notice — in AUD. The owner and a manager are two units, so two leaders is $5,994/mo for the first 90 days and $3,994/mo after that.",
  },
  {
    q: "Is it for the owner, the managers, or both?",
    a: "Either, and both is common. It is priced per leader, so you can start with the owner and add a manager when the first unit is working. Each leader carries their own clock from their start date, so adding someone later does not restart the earlier unit.",
  },
  {
    q: "How many sessions do I get, and how long are they?",
    a: "The cadence, session length and format — joint or separate sessions for an owner and manager — are agreed in your scope after the demo call, before anything starts. We would rather set that with you than publish a number that does not fit your team.",
  },
  {
    q: "Is this therapy or counselling?",
    a: "No. Leadership Performance Coaching is not therapy, not clinical services and not mental health treatment. It is performance coaching for the working week: communication, execution, team skills and follow-through. If what you need is clinical support, we will say so and point you elsewhere.",
  },
  {
    q: "Can I add coaching to any plan?",
    a: "Yes. It sits on top of any app plan and pairs naturally with Reduce Marketing Overwhelm — the system runs, and the people running it get better at it. It is priced separately and nothing is added to your account without a signed scope after a demo call.",
  },
];

export const LC_RELATED: PageLink[] = [
  {
    label: "Reduce Marketing Overwhelm",
    href: "/managed-crm",
    note: "The managed engine the leaders are running — strategy included.",
  },
  {
    label: "Business growth consultant",
    href: "/business-growth-consultant",
    note: "Coach, consultant or CRO — which one your stage actually needs.",
  },
  {
    label: "What fits at each stage",
    href: "/how-we-help",
    note: "The seven revenue bands from $0 to $1M a month and the help that fits each.",
  },
  {
    label: "Fractional CRO",
    href: "/cro",
    note: "For $200,000+/mo businesses that need revenue ownership, not coaching.",
  },
];

export const LC_CLOSING = {
  title: "Find out whether coaching is the missing layer",
  body: "Book a demo and we will look at your system and your team before recommending a session. If the engine is still leaking, we will fix that first — coaching a team with no system to run is expensive and unfair.",
  primary: {
    label: "Book a demo",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  secondary: {
    label: "Take the suitability quiz",
    href: DIAGNOSTIC_LINK,
  },
};

/** Small icon exports used by the page body. */
export const LC_ICONS = {
  calendar: CalendarCheck,
  shield: ShieldCheck,
  handshake: HeartHandshake,
};

/** Re-exported so the page and the card can never drift apart. */
export { LEADERSHIP_COACHING };
