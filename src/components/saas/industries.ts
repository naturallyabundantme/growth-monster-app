import type { LucideIcon } from "lucide-react";
import {
  GraduationCap,
  Briefcase,
  Wrench,
  Package,
  CalendarClock,
} from "lucide-react";

export type IndustrySystem = {
  title: string;
  body: string;
  steps: string[];
};

export type Industry = {
  slug: string;
  name: string;
  navLabel: string;
  icon: LucideIcon;
  eyebrow: string;
  headlineLead: string;
  headlineAccent: string;
  headlineTail: string;
  sub: string;
  metaTitle: string;
  metaDescription: string;
  quickFacts: { label: string; value: string }[];
  pains: { title: string; body: string }[];
  systems: IndustrySystem[];
  features: string[];
  planId: "tester" | "starter" | "professional" | "expert";
  planReason: string;
  first30Days: string[];
  proof?: { name: string; role: string; quote: string };
  faqs: { q: string; a: string }[];
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "coaches-consultants",
    name: "Coaches & Consultants",
    navLabel: "Coaches & consultants",
    icon: GraduationCap,
    eyebrow: "Coaches & consultants",
    headlineLead: "Turn one-off calls into a",
    headlineAccent: "compounding",
    headlineTail: "client pipeline.",
    sub: "You sell transformation, not software. The app handles the part you keep putting off — capturing enquiries, getting people to show up, onboarding clients and keeping every conversation in one record — so your week goes on coaching, not chasing.",
    metaTitle: "Growth Monster App for Coaches & Consultants",
    metaDescription:
      "How coaches and consultants run growth on the Growth Monster App: discovery-call reminders, nurture sequences, onboarding and one pipeline.",
    quickFacts: [
      {
        label: "Best for",
        value: "Solo coaches, consultants and small practices",
      },
      {
        label: "Replaces",
        value: "Calendly, Mailchimp, a notes app and a spreadsheet",
      },
      {
        label: "First win",
        value: "Discovery calls that show up and get followed up",
      },
    ],
    pains: [
      {
        title: "Enquiries arrive in six places",
        body: "A DM, an email, a LinkedIn message, a website form. Half get answered late and the rest never get answered at all.",
      },
      {
        title: "No-shows cost you twice",
        body: "A discovery call that no-shows is an hour you cannot bill and a lead you already paid to attract.",
      },
      {
        title: "Your proof is scattered",
        body: "Testimonials, results and case notes live in screenshots and old threads, so every proposal starts from a blank page.",
      },
      {
        title: "Delivery depends on your memory",
        body: "Onboarding, session notes and next steps happen because you remember them — which is why they slip the moment you get busy.",
      },
    ],
    systems: [
      {
        title: "Discovery call engine",
        body: "Every enquiry becomes a booked call, with reminders and a follow-up if they do not show.",
        steps: [
          "Lead magnet or quiz captures the enquiry",
          "Booking calendar sends email and SMS reminders",
          "No-show gets an automatic rebook link",
          "Call notes and next step saved on the contact",
        ],
      },
      {
        title: "Nurture between calls",
        body: "Stay in front of the people who are not ready yet, without writing a newsletter every week.",
        steps: [
          "Welcome sequence for every new lead",
          "Value emails built from content you already made",
          "Segmented by offer, stage and readiness",
          "Ask AI drafts the copy, you approve it",
        ],
      },
      {
        title: "Client delivery pipeline",
        body: "Onboarding, sessions and renewals run on rails instead of on your memory.",
        steps: [
          "Onboarding checklist triggered on payment",
          "Session notes and homework in one record",
          "Renewal reminder before the programme ends",
          "Review request after a win",
        ],
      },
    ],
    features: [
      "Bookings & appointments",
      "Email marketing",
      "SMS marketing",
      "Sales funnels",
      "CRM & pipeline",
      "Surveys & forms",
      "AI content creation",
      "Courses & memberships",
    ],
    planId: "expert",
    planReason:
      "Most coaches start on Expert — ten users, 10,000 contacts and every CRM feature, including bookings and automations. Go Professional if you want a live group growth session every month to architect the system with you.",
    first30Days: [
      "Every enquiry answered in minutes, not days",
      "Reminders switched on for every booked call",
      "A welcome sequence running for new leads",
      "One pipeline showing who is warm, booked and paid",
    ],
    proof: {
      name: "Reisha Terene",
      role: "Holistic Growth Client",
      quote:
        "When we first started these sessions I was still very much caught up in the reactiveness... I accept that I am 100% in control of how I allow events, comments, external factors and internal fear-based thinking create my reality. Thanks to you Josh, and your willingness to listen without judgement, and grounding through simple strategies and ways of thinking that have assisted me in getting to the place that I am.",
    },
    faqs: [
      {
        q: "I already use Calendly and Mailchimp. Why change?",
        a: "Because the gap between them is where leads die. In the app the booking, the reminder, the follow-up and the contact record are the same system — no exporting lists, no re-importing, and no lead sitting in a calendar your email tool cannot see.",
      },
      {
        q: "Do I need a big list for this to be worth it?",
        a: "No. The first win is operational: enquiries answered, calls attended, follow-up sent. That pays for the subscription long before you have a list worth emailing.",
      },
      {
        q: "Can I sell a course or membership?",
        a: "Yes. Courses, memberships and communities are built in, so a group programme or evergreen course can sit next to your one-to-one work.",
      },
      {
        q: "How quickly can I be live?",
        a: "Most coaches are capturing leads on day one. The Learning Hub gives you the build order, and Pro and Pro+ include a 1-on-1 onboarding session that gets your domain, calendar and first automation switched on with you.",
      },
    ],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    navLabel: "Professional services",
    icon: Briefcase,
    eyebrow: "Professional services",
    headlineLead: "Referrals got you here.",
    headlineAccent: "Systems",
    headlineTail: "take you further.",
    sub: "Accounting, legal, advisory, agency and consulting firms run on trust and deadlines. The app keeps every enquiry, proposal and client obligation visible — so nothing depends on somebody remembering to chase it.",
    metaTitle: "Growth Monster App for Professional Services Firms",
    metaDescription:
      "For accounting, legal, advisory, agency and consulting firms: enquiry intake, proposal follow-up, client onboarding and one pipeline for every engagement.",
    quickFacts: [
      {
        label: "Best for",
        value: "Accounting, legal, advisory, agency and consulting firms",
      },
      {
        label: "Replaces",
        value: "Email threads, spreadsheets, a proposal tool and a task app",
      },
      {
        label: "First win",
        value: "Proposals followed up without anyone chasing",
      },
    ],
    pains: [
      {
        title: "The referral rollercoaster",
        body: "A strong month hides the fact that nothing is being generated for the next one.",
      },
      {
        title: "Proposals go quiet",
        body: "Sent, then silence. You find out you lost the work when the client turns up somewhere else.",
      },
      {
        title: "Client obligations are invisible",
        body: "Who owes what, which deadline is next, which document is outstanding — it lives in one person's head.",
      },
      {
        title: "Onboarding is manual",
        body: "Every new client means the same twenty emails, written from scratch, at the worst possible time.",
      },
    ],
    systems: [
      {
        title: "Enquiry intake & qualification",
        body: "Every enquiry is captured, acknowledged and scored before it reaches a partner's inbox.",
        steps: [
          "Form captures service, urgency and budget",
          "Instant acknowledgement to the enquirer",
          "Scored and assigned to the right person",
          "No enquiry left sitting in a shared inbox",
        ],
      },
      {
        title: "Proposal follow-up",
        body: "The follow-up happens whether or not you remember to send it.",
        steps: [
          "Proposal logged against the contact and value",
          "Three-touch follow-up over two weeks",
          "Booking link when they are ready to talk",
          "Won or lost reason recorded for reporting",
        ],
      },
      {
        title: "Client onboarding & obligations",
        body: "New clients start the same way every time, and recurring obligations stop being missed.",
        steps: [
          "Onboarding checklist triggered on signature",
          "Recurring review and deadline reminders",
          "Document requests chased automatically",
          "Every interaction on one client record",
        ],
      },
    ],
    features: [
      "CRM & pipeline",
      "Surveys & forms",
      "Email marketing",
      "Bookings & appointments",
      "Business automations",
      "Tracking & analytics",
      "Website builder",
      "Reputation management",
    ],
    planId: "professional",
    planReason:
      "Firms usually need more than one seat, so Expert is the natural fit: 10 users, 10,000 contacts, unlimited automations and standard usage rates. Professional adds unlimited users, priority support and a live group growth session every month.",
    first30Days: [
      "One pipeline for every enquiry and proposal",
      "Follow-up running on every proposal sent",
      "Onboarding checklists for new clients",
      "Reporting a partner can read in ten seconds",
    ],
    proof: {
      name: "Ann-Maree",
      role: "SelectWise Property Group",
      quote:
        "Prachi and the Growth Monster team were exceptional to work with. They immediately stepped in to create a key marketing document I required within an extremely tight timeframe. Despite the 24-hour turnaround request, the final proposal was delivered to a very high professional standard, aligned perfectly with my current branding and marketing direction, and met the brief exactly as requested. I truly appreciated the responsiveness, attention to detail, and efficiency of the entire team.",
    },
    faqs: [
      {
        q: "Can we keep each advisor's clients separate?",
        a: "Yes. Pipelines, tags, custom fields and user assignment let you keep books separate while the firm still sees one view of the pipeline.",
      },
      {
        q: "We have several service lines. Does that work?",
        a: "Yes. Each service line can have its own pipeline, forms and follow-up sequence, all reporting into one dashboard.",
      },
      {
        q: "Can we import our existing client list?",
        a: "Yes — import by CSV, then tag and segment as you go. Pro and Pro+ include a 1-on-1 onboarding session that covers the import with you.",
      },
      {
        q: "Is there a trial?",
        a: "Expert and Professional both start with a 30-day free trial. The intro plans are paid from day one.",
      },
    ],
  },
  {
    slug: "trade-services",
    name: "Trade Services",
    navLabel: "Trade services",
    icon: Wrench,
    eyebrow: "Digital marketing for tradies",
    headlineLead: "Digital marketing for tradies —",
    headlineAccent: "you are on the tools,",
    headlineTail: "the app answers the phone.",
    sub: "Plumbers, electricians, builders, landscapers and mobile trades lose work in the gap between a missed call and a written quote. The app closes that gap — text-back in seconds, quote follow-up, job reminders and review requests.",
    metaTitle: "Digital Marketing for Tradies | Growth Monster",
    metaDescription:
      "Marketing for tradies that books jobs: missed-call text-back, quote follow-up, job reminders and review requests in one app. Digital marketing priced in AUD.",
    quickFacts: [
      {
        label: "Best for",
        value:
          "Plumbers, electricians, builders, landscapers and mobile trades",
      },
      {
        label: "Replaces",
        value: "A voicemail, a quote book, a calendar and a review nag",
      },
      {
        label: "First win",
        value: "Missed calls that text back within seconds",
      },
    ],
    pains: [
      {
        title: "Missed calls are lost jobs",
        body: "You cannot answer with your hands in a switchboard. The caller rings the next number on the list and you never know.",
      },
      {
        title: "Quotes go cold",
        body: "You send a price, hear nothing, and find out months later they went with someone cheaper.",
      },
      {
        title: "No-shows and wasted trips",
        body: "A booked job with nobody home is a wasted trip and an afternoon you cannot bill.",
      },
      {
        title: "Reviews arrive by luck",
        body: "Happy customers never leave a review unless you ask at exactly the right moment.",
      },
    ],
    systems: [
      {
        title: "Missed-call text-back",
        body: "Every missed call becomes a conversation instead of a lost job.",
        steps: [
          "Missed call triggers an instant SMS",
          "Reply captures the job and the suburb",
          "Lead lands in the pipeline with the details",
          "Push alert on your phone so you can call back",
        ],
      },
      {
        title: "Quote follow-up",
        body: "The quote gets chased so you do not have to think about it.",
        steps: [
          "Quote logged against the contact and value",
          "Automatic follow-ups on day 2, 5 and 10",
          "Booking link when they are ready",
          "Won or lost reason recorded",
        ],
      },
      {
        title: "Job reminders & reviews",
        body: "Fewer wasted trips, more reviews, more repeat work.",
        steps: [
          "SMS reminder the day before the job",
          "On-my-way message on the morning",
          "Review request after the invoice",
          "Maintenance nudge for repeat work",
        ],
      },
    ],
    features: [
      "SMS marketing",
      "CRM & pipeline",
      "Bookings & appointments",
      "Business automations",
      "Reputation management",
      "Mobile app",
      "Sales funnels",
      "Tracking & analytics",
    ],
    planId: "expert",
    planReason:
      "Trades usually start on Expert — ten users, 10,000 contacts and every CRM feature, including missed-call text-back and review requests. Go Professional when you want a live group growth session every month alongside it.",
    first30Days: [
      "Missed calls texting back automatically",
      "Every quote followed up three times",
      "Reminders going out before every job",
      "Review requests after every invoice",
    ],
    faqs: [
      {
        q: "Will a text-back annoy customers?",
        a: "It is one short message offering a quick reply. In practice it is the difference between a caller who books and a caller who rings your competitor.",
      },
      {
        q: "Do I need a new phone number?",
        a: "You can use your existing number or add a business number in the app. Numbers and SMS are billed Pay As You Go (PAYG) at published rates, separate from your subscription.",
      },
      {
        q: "Can my office staff use it too?",
        a: "Yes. Expert covers ten users, with pipelines and assignment per crew.",
      },
      {
        q: "Does it work on my phone?",
        a: "Yes — the mobile app gives you leads, conversations, quotes and the calendar, with push alerts when a new enquiry lands.",
      },
    ],
  },
  {
    slug: "product-businesses",
    name: "Product Based Businesses",
    navLabel: "Product businesses",
    icon: Package,
    eyebrow: "Product businesses",
    headlineLead: "Sell the product once.",
    headlineAccent: "Keep the customer",
    headlineTail: "for life.",
    sub: "If you sell physical or digital products, the margin is in what happens after checkout — replenishment, bundles, VIPs and win-back. The app turns one-time buyers into repeat revenue and shows which channel actually paid.",
    metaTitle: "Growth Monster App for Product Businesses",
    metaDescription:
      "For DTC brands, makers and digital product sellers: abandoned checkout recovery, post-purchase flows, VIP segments and win-back automation in one app.",
    quickFacts: [
      {
        label: "Best for",
        value: "DTC brands, makers, wholesalers and digital product sellers",
      },
      {
        label: "Replaces",
        value: "A plugin stack, a separate email tool and a SKU spreadsheet",
      },
      {
        label: "First win",
        value: "Abandoned checkouts recovered automatically",
      },
    ],
    pains: [
      {
        title: "Buyers buy once",
        body: "Nothing happens after delivery, so the second sale never gets asked for.",
      },
      {
        title: "Carts abandoned silently",
        body: "Most checkouts never finish, and nobody follows up because it is not on anyone's list.",
      },
      {
        title: "Everyone gets the same email",
        body: "A first-time buyer and a repeat VIP get identical blasts, so neither feels seen.",
      },
      {
        title: "Ad spend with no attribution",
        body: "You cannot tell which campaign produced which reorder, so budget goes to the loudest channel.",
      },
    ],
    systems: [
      {
        title: "Welcome & first-purchase flow",
        body: "The first thirty days decide whether they ever buy again.",
        steps: [
          "Buyers tagged by product and category",
          "Welcome sequence with usage and care tips",
          "Cross-sell matched to what they bought",
          "Review request after delivery",
        ],
      },
      {
        title: "Cart & browse recovery",
        body: "Recover the revenue you already paid to generate.",
        steps: [
          "Abandoned checkout email and SMS",
          "Browse-abandon follow-up",
          "Discount guardrails so margin holds",
          "Recovered revenue reported per campaign",
        ],
      },
      {
        title: "Retention & win-back",
        body: "Turn your list into a repeat-revenue asset.",
        steps: [
          "Replenishment reminders timed to the product",
          "VIP segment for your top buyers",
          "Win-back sequence for lapsed customers",
          "Referral offer after a repeat purchase",
        ],
      },
    ],
    features: [
      "Email marketing",
      "SMS marketing",
      "Sales funnels",
      "CRM & pipeline",
      "Business automations",
      "AI content creation",
      "Tracking & analytics",
      "Surveys & forms",
    ],
    planId: "professional",
    planReason:
      "Product businesses carry bigger lists and need unlimited automations, so Expert fits: 10 users, 10,000 contacts and standard usage rates. Professional unlocks unlimited contacts and our lowest usage rates if you are sending at volume.",
    first30Days: [
      "Abandoned checkout recovery switched on",
      "A post-purchase flow for every product",
      "VIP and lapsed segments built",
      "Revenue per campaign visible in one dashboard",
    ],
    proof: {
      name: "Daniel Fuerst",
      role: "NeuralScoops",
      quote:
        "Josh has already been super helpful - I highly recommend reaching out",
    },
    faqs: [
      {
        q: "How does it fit with my store?",
        a: "Product businesses run their store, funnels and follow-up in the app, with forms and checkout links feeding the same contact record. Pro and Pro+ include a 1-on-1 onboarding session that covers the exact wiring for your catalogue.",
      },
      {
        q: "Can I segment by what someone bought?",
        a: "Yes. Tags and custom fields track product, category and order count, so flows can branch on what a customer actually owns.",
      },
      {
        q: "What about SMS consent?",
        a: "SMS is opt-in and billed per send at published rates. Consent is recorded on the contact, so you can see who agreed and when.",
      },
      {
        q: "Is there a trial?",
        a: "Expert and Professional both start with a 30-day free trial. The intro plans are paid from day one.",
      },
    ],
  },
  {
    slug: "service-businesses",
    name: "Service Based Businesses",
    navLabel: "Service businesses",
    icon: CalendarClock,
    eyebrow: "Service businesses",
    headlineLead: "Booked once.",
    headlineAccent: "Re-booked",
    headlineTail: "for good.",
    sub: "Salons, clinics, studios, gyms and appointment-based services live on rebooking and retention. The app fills the calendar, cuts no-shows and keeps every client's history in one record the whole team can see.",
    metaTitle: "Growth Monster App for Service Businesses",
    metaDescription:
      "For salons, clinics, studios and appointment-based services: online booking, SMS reminders, rebooking prompts, review requests and one client record.",
    quickFacts: [
      {
        label: "Best for",
        value: "Salons, clinics, studios, gyms and appointment-based services",
      },
      {
        label: "Replaces",
        value:
          "A booking app, a reminder tool, a review app and a client notebook",
      },
      {
        label: "First win",
        value: "Reminders that cut no-shows in the first week",
      },
    ],
    pains: [
      {
        title: "Empty slots from no-shows",
        body: "A gap in the day is revenue you cannot get back, and it usually happens because nobody reminded them.",
      },
      {
        title: "Clients book once and vanish",
        body: "No rebooking prompt, no reason to return, no follow-up when they drift away.",
      },
      {
        title: "Nobody knows the client's history",
        body: "Who served them, what they had, what they prefer — it lives with one staff member, not the business.",
      },
      {
        title: "Reviews only when asked",
        body: "The happiest clients are the least likely to leave a review unless the ask arrives at the right moment.",
      },
    ],
    systems: [
      {
        title: "Fill the calendar",
        body: "Bookings, reminders and waitlists working together.",
        steps: [
          "Booking link on your site and socials",
          "Reminders at 48 hours and 2 hours",
          "Waitlist offered when a slot frees up",
          "Policy reminder before the appointment",
        ],
      },
      {
        title: "Rebook before they leave",
        body: "The next appointment gets booked while they are still in the chair.",
        steps: [
          "Rebooking prompt at checkout",
          "Recurring reminder timed to the service",
          "Package or membership offer for regulars",
          "Win-back for clients who drift",
        ],
      },
      {
        title: "Reputation & referrals",
        body: "Turn good visits into public proof and new clients.",
        steps: [
          "Review request after a good visit",
          "Referral offer for existing clients",
          "Owner alerted to every new review",
          "Reviews shown on your site automatically",
        ],
      },
    ],
    features: [
      "Bookings & appointments",
      "SMS marketing",
      "CRM & pipeline",
      "Business automations",
      "Reputation management",
      "Mobile app",
      "Surveys & forms",
      "Tracking & analytics",
    ],
    planId: "expert",
    planReason:
      "Most single-location service businesses start on Expert: ten users, 10,000 contacts and every CRM feature. Multi-site or multi-team operations stay on Expert and add Professional for the monthly live group growth session.",
    first30Days: [
      "Online booking live with SMS reminders",
      "Rebooking prompts at every checkout",
      "Review requests going out automatically",
      "One client record the whole team can see",
    ],
    faqs: [
      {
        q: "Can each staff member have their own calendar?",
        a: "Yes. Bookings can be assigned per team member, with their own availability and their own reminders.",
      },
      {
        q: "Will reminders actually cut no-shows?",
        a: "Two reminders before the appointment is the highest-return automation in most service businesses. It is included on every plan.",
      },
      {
        q: "Can we sell packages or memberships?",
        a: "Yes — packages, memberships and courses are built in, so regulars can prepay and rebook themselves.",
      },
      {
        q: "Do we need multiple locations?",
        a: "Expert covers ten users and 10,000 contacts, which is where most multi-site operators land. Professional adds a live group growth session every month.",
      },
    ],
  },
];

export const industryBySlug = (slug?: string) =>
  INDUSTRIES.find((industry) => industry.slug === slug);
