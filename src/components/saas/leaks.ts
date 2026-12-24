import {
  CalendarCheck,
  Database,
  FileText,
  MessageSquare,
  PhoneMissed,
  Repeat,
  Timer,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * The four places a service business loses work it has already paid to
 * generate. Used by the homepage "Where growth leaks" section.
 */

export const LEAK_IMAGE =
  "https://vibe.filesafe.space/1797392340012962990/assets/2af9aaa6-22c3-46a0-a2c4-ee57e12d8ebb.png";

export type JourneyStep = {
  icon: LucideIcon;
  title: string;
  detail: string;
  /** What goes wrong at this point. */
  leak: string;
};

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    icon: MessageSquare,
    title: "An enquiry lands",
    detail: "Form, call, DM or Google",
    leak: "nobody sees it for hours",
  },
  {
    icon: Zap,
    title: "First reply",
    detail: "Speed-to-lead SMS and email",
    leak: "it arrives after they called someone else",
  },
  {
    icon: FileText,
    title: "Quote sent",
    detail: "Priced and sent the same day",
    leak: "it is never chased again",
  },
  {
    icon: CalendarCheck,
    title: "Job booked",
    detail: "Calendar link and reminders",
    leak: "no reminder, so they no-show",
  },
  {
    icon: Repeat,
    title: "Repeat work",
    detail: "Newsletter and reactivation",
    leak: "the database goes cold",
  },
];

export type Leak = {
  id: string;
  icon: LucideIcon;
  title: string;
  /** What it costs the business. */
  cost: string;
  /** What we put in its place. */
  fix: string;
};

export const LEAKS: Leak[] = [
  {
    id: "missed-calls",
    icon: PhoneMissed,
    title: "Missed calls",
    cost: "Every missed call is a job your competitor quotes instead. Most people ring the next number rather than leave a message.",
    fix: "Missed-call text-back replies within seconds, every time, even at 7pm on a Friday.",
  },
  {
    id: "slow-follow-up",
    icon: Timer,
    title: "Slow follow-up",
    cost: "Reply in hours and the enquiry has usually already booked someone else. Speed is the whole advantage.",
    fix: "Speed-to-lead SMS and email fire the moment the enquiry lands, with the booking link in the first message.",
  },
  {
    id: "quote-chase",
    icon: FileText,
    title: "Quotes left hanging",
    cost: "A quote that is never chased is a decision you left with the customer. Most of them simply forget.",
    fix: "Automatic quote follow-up until it is a clear yes or no, so nothing sits in limbo.",
  },
  {
    id: "cold-database",
    icon: Database,
    title: "A cold database",
    cost: "Past customers and old quotes are the cheapest work you will ever win, and most businesses never speak to them again.",
    fix: "Monthly reactivation and a newsletter that keeps you in front of everyone who already said yes once.",
  },
];
