import {
  AlarmClock,
  CalendarCheck,
  CalendarDays,
  ChartLine,
  Clock,
  Globe,
  Link2,
  MessageSquare,
  PhoneMissed,
  Receipt,
  ShieldCheck,
  Smartphone,
  UserCheck,
  Users,
  Zap,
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
 * `/booking-system` — the third "leak" page. The lead is warm and willing; the
 * only thing standing between them and the calendar is the booking process.
 */

export const BOOKING_SYSTEM_META = {
  title: "Online Booking for Tradies & Clinics | Growth Monster",
  description:
    "Online booking that fills the calendar: self-serve appointments, reminders, no-show follow-up and deposits — built for Australian trades, clinics and firms.",
  path: "/booking-system",
  published: "2026-12-23",
};

export const BOOKING_SYSTEM_HERO = {
  eyebrow: "The leak · Between enquiry and booked",
  headline: {
    lead: "Online booking that",
    accent: "fills the calendar",
  },
  sub: "A warm lead who has to ring you during business hours is a lead you are asking to do admin. Self-serve booking, reminders and no-show follow-up turn interest into appointments — including at 9pm on a Sunday when your competitors are closed.",
  primary: { label: "See the app plans", href: APP_PRICING_LINK },
  secondary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  heroNote:
    "Calendars, reminders and booking pages are included on every plan. Expert and Professional add a 1-on-1 setup session so the calendar rules match how you actually work.",
  heroCard: {
    title: "At a glance",
    facts: [
      {
        label: "What it is",
        value:
          "A booking page per service or staff member, with availability rules, reminders and no-show follow-up.",
      },
      {
        label: "Who it is for",
        value:
          "Trades booking site visits and quotes, clinics booking appointments, and firms booking consults.",
      },
      {
        label: "What it costs",
        value:
          "Included in every app plan from $7/mo; SMS reminders billed PAYG. Managed from $2,997/mo.",
      },
      {
        label: "Typical win",
        value:
          "Fewer double bookings, fewer no-shows, and enquiries that book themselves after hours.",
      },
    ],
  },
};

export const BOOKING_SYSTEM_PROBLEMS: CardItem[] = [
  {
    icon: PhoneMissed,
    title: "Phone tag between yes and booked",
    body: "They said yes on Tuesday. You rang back Wednesday, they were at work, you tried Thursday. By Friday the urgency had gone and the job drifted.",
  },
  {
    icon: AlarmClock,
    title: "The no-show you paid for",
    body: "The appointment was booked, the slot was blocked, the drive was made — and nobody turned up. Without a reminder, a percentage of every week disappears.",
  },
  {
    icon: CalendarDays,
    title: "Double bookings and gaps",
    body: "Two jobs at 10am, nothing at 2pm. Availability that lives in a paper diary or one person's head cannot be booked against safely.",
  },
  {
    icon: Globe,
    title: "The enquiry that arrives at 9pm",
    body: "Most people look for a service after hours. If the only way to book is to ring tomorrow, a good share of them book someone who lets them do it now.",
  },
];

export const BOOKING_SYSTEM_CHANNELS_HEAD = [
  "How they book",
  "What it costs you",
  "What to do instead",
];

export const BOOKING_SYSTEM_CHANNELS_ROWS: string[][] = [
  [
    "Phone only",
    "Every booking costs a phone call, and after-hours enquiries are lost",
    "Add a self-serve booking page and keep the phone for the people who prefer it",
  ],
  [
    "Email or DM",
    "Two or three messages to agree a time, and no record of it anywhere",
    "Send a booking link in the first reply so they pick a slot themselves",
  ],
  [
    "Paper diary",
    "Double bookings, no visibility for the team, no reminders",
    "One shared calendar with availability rules per service and per person",
  ],
  [
    "Booking page, no reminders",
    "Booked, then forgotten — no-shows eat the week",
    "Automatic SMS reminder 24 hours out and a confirmation on the day",
  ],
  [
    "Booking page + reminders + deposits",
    "Almost nothing — the slot is held and the customer turns up",
    "The full setup: rules, reminders, no-show follow-up and a deposit on high-value work",
  ],
];

export const BOOKING_SYSTEM_CHANNELS_CAPTION =
  "The same enquiry, five different booking processes. Only the last one protects the calendar.";

export const BOOKING_SYSTEM_STEPS: StepItem[] = [
  {
    title: "One calendar, real availability",
    body: "Set the hours, the travel buffers and the services each person can take. The booking page only offers slots you can actually do, so a booking is never a surprise.",
  },
  {
    title: "A booking link everywhere",
    body: "Website, Google Business Profile, quote emails, SMS replies and your social bios. The link goes where the enquiry happens, not just on a contact page nobody visits.",
  },
  {
    title: "Ask the qualifying questions up front",
    body: "Job type, suburb, urgency and budget range on the booking form. The appointment arrives with context, and the tyre-kickers self-select out before they take a slot.",
  },
  {
    title: "Remind, confirm, then follow up",
    body: "An SMS 24 hours out, a confirmation on the day, and an automatic follow-up if they no-show. Most no-shows are a forgotten appointment, not a lost customer.",
  },
  {
    title: "Take a deposit on the work that hurts",
    body: "For high-value quotes and long appointments, a deposit holds the slot and filters the serious from the curious. It is the cheapest no-show insurance there is.",
  },
];

export const BOOKING_SYSTEM_FEATURES = [
  "Booking pages per service, staff member or location",
  "Availability rules with travel buffers and lead time",
  "Qualifying questions on the booking form",
  "SMS and email confirmations and reminders",
  "Automatic no-show follow-up and rebooking link",
  "Deposits and payments at the point of booking",
  "Two-way SMS so changes land in the CRM",
  "Calendar sync and reporting on booked rate",
];

export const BOOKING_SYSTEM_OPTIONS: OptionItem[] = [
  {
    eyebrow: "Option 1 · Self-serve",
    name: "Do it yourself in the app",
    price: "From $7/mo",
    body: "Every calendar, form and automation feature, plus the Learning Hub and Process Resource Library with a booking setup checklist. Expert and Professional add a 1-on-1 setup session.",
    bullets: [
      "Booking page and reminder templates included",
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
    body: "We build the booking flow, wire it to your enquiry sources and run the reminders and no-show follow-up — alongside speed-to-lead, quoting, newsletters and reactivation. Month-to-month for the first 90 days, then $1,997/mo.",
    bullets: [
      "Booking live inside your first 30 days",
      "Reminders and no-show follow-up handled for you",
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
    body: "We architect the booking and scheduling system inside your own account, train your team and document it as an SOP. You own the system and your team runs it.",
    bullets: [
      "Built in your account, not ours",
      "Team trained, process documented",
      "Monthly coaching keeps it improving",
    ],
    cta: "See the in-house build",
    href: IN_HOUSE_LINK,
  },
];

export const BOOKING_SYSTEM_ORDER = [
  "Write down how you actually want the week to run — services, travel time, and the slots you refuse to fill.",
  "Build one booking page for your highest-value service and test it on your own phone.",
  "Put the link in your Google Business Profile, your website header and your quote emails.",
  "Turn on the 24-hour reminder and the no-show follow-up before you promote the link.",
  "Add a deposit to the long appointments and the big quotes, then review the booked rate monthly.",
];

export const BOOKING_SYSTEM_FAQS: PageFaq[] = [
  {
    q: "What is an online booking system?",
    a: "It is a page that lets a customer choose a real available slot themselves, instead of ringing during business hours. A useful one also asks qualifying questions, sends confirmations and reminders, takes a deposit where it makes sense, and writes the appointment into the same CRM record as the enquiry.",
  },
  {
    q: "Do tradies actually get bookings from a booking page?",
    a: "Yes — but the page has to offer the right thing. Trades usually book a site visit or a quote appointment rather than the job itself, with a suburb and job-type question up front. That removes the phone tag before the visit, which is where most trades lose the job.",
  },
  {
    q: "How do I stop no-shows?",
    a: "Three things, in order of impact: an SMS reminder 24 hours before, a confirmation on the day, and an automatic follow-up with a rebooking link if they do not turn up. For long or high-value appointments, a deposit is the fourth lever and the most effective one.",
  },
  {
    q: "Should I still take phone bookings?",
    a: "Yes. Plenty of customers — especially older ones and urgent jobs — will always ring. The phone and the booking page should feed the same calendar, so a slot booked by phone disappears from the page immediately and nothing gets double booked.",
  },
  {
    q: "Can it sync with my existing calendar?",
    a: "Yes. The booking calendar syncs both ways with Google and Outlook calendars, so appointments appear where you already look. Availability rules account for travel buffers, so a job across town does not get booked ten minutes after one nearby.",
  },
  {
    q: "Does it work for clinics and professional services?",
    a: "It is the same mechanics with different rules: appointment types instead of job types, practitioner availability, and a stricter deposit and cancellation policy. Clinics also tend to need the reminder cadence tighter — 48 hours and 2 hours out works better than a single 24-hour reminder.",
  },
  {
    q: "What does it cost?",
    a: "Calendars, booking pages and reminders are included on every app plan from $7/mo, with SMS billed Pay As You Go at published rates. Expert ($167) and Professional ($197) include a 1-on-1 onboarding session where we configure the calendar with you. Managed CRM, where we build and run it, is $2,997/mo for the first 90 days, then $1,997/mo.",
  },
];

export const BOOKING_SYSTEM_RELATED: PageLink[] = [
  {
    label: "Get more Google reviews, automatically",
    href: "/google-reviews-automation",
    note: "The trust that makes someone choose your booking link over the next one.",
  },
  {
    label: "Missed call text back & speed to lead",
    href: "/speed-to-lead",
    note: "Answer the enquiry, then hand them a link that books itself.",
  },
  {
    label: "Trade services playbook",
    href: "/industries/trade-services",
    note: "Site visits, quotes and reviews, mapped for trades.",
  },
  {
    label: "CRM pricing in AUD",
    href: "/crm-pricing-australia",
    note: "Every plan in Australian dollars, ex GST, with setup included.",
  },
];

export const BOOKING_SYSTEM_CLOSING = {
  title: "Find out where your bookings leak",
  body: "Book a 60-minute growth audit and we will walk your enquiry-to-appointment flow, count the no-shows and the after-hours losses, then tell you what to fix first — including when the free option is the right one.",
  primary: {
    label: "Book a 60-minute growth audit",
    href: GROWTH_AUDIT_LINK,
    external: true,
  },
  secondary: { label: "Take the suitability quiz", href: DIAGNOSTIC_LINK },
};

/** Icons re-exported for the page's section headings. */
export const BOOKING_SYSTEM_ICONS = {
  calendar: CalendarCheck,
  days: CalendarDays,
  clock: Clock,
  alarm: AlarmClock,
  link: Link2,
  globe: Globe,
  phone: Smartphone,
  message: MessageSquare,
  receipt: Receipt,
  shield: ShieldCheck,
  chart: ChartLine,
  users: Users,
  user: UserCheck,
  zap: Zap,
};
