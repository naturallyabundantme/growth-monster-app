import {
  Bot,
  MessageSquare,
  Zap,
  ShieldCheck,
  Users,
  ChartLine,
  CalendarCheck,
  Star,
  Sparkles,
  GraduationCap,
  Library,
  LifeBuoy,
  Rocket,
  Briefcase,
  Megaphone,
  Video,
  MessagesSquare,
  Wand2,
  Smartphone,
  Globe,
  CalendarClock,
  HeartHandshake,
  Trees,
} from "lucide-react";
import { buildUtmUrl } from "@/lib/utm";

/* Every plan CTA collects payment on that plan's own payment page. The two
   standard links are named by price, not tier name: Expert is $167 and
   Professional is $197. */
export const TESTER_PAYMENT_LINK =
  "https://link.growthmonster.app/payment-link/6a03ea238c3f15f97515adc4";
export const STARTER_PAYMENT_LINK =
  "https://link.growthmonster.app/payment-link/6a46d564d6425bc946847ad4";
export const PLAN_167_PAYMENT_LINK =
  "https://link.growthmonster.app/payment-link/6a026303c58f48c13d666a40";
export const PLAN_197_PAYMENT_LINK =
  "https://link.growthmonster.app/payment-link/684a5a324ad9c93891a6a89d";

/** Default "start trial" CTA — the $167 Expert payment page. */
export const SIGNUP_LINK = PLAN_167_PAYMENT_LINK;
export const LOGIN_LINK = "https://my.growthmonster.app";
export const PRICING_LINK = SIGNUP_LINK;

/** Payment page for a plan id, so quiz and survey results collect payment. */
export const planCheckoutLink = (id: string) => {
  switch (id) {
    case "tester":
      return TESTER_PAYMENT_LINK;
    case "starter":
      return STARTER_PAYMENT_LINK;
    case "professional":
      return PLAN_197_PAYMENT_LINK;
    default:
      return PLAN_167_PAYMENT_LINK;
  }
};
export const INTRO_PLANS_LINK = "/intro-pricing";
export const INTRO_OPTIN_LINK = "/intro-pricing-optin";
export const DIAGNOSTIC_LINK = "/diagnostic";
export const SURVEY_LINK = "/survey";
/** Both paths live on this site: the managed CRM, and the in-house build. */
export const MANAGED_CRM_LINK = "/managed-crm";
export const IN_HOUSE_LINK = "/build-in-house";
/** Four-way comparison: unmanaged, managed, built for you, free portal. */
export const COMPARE_LINK = "/compare";
export const PAY_PER_USE_LINK = "https://go.mygrowth.monster/payperuse";
/** The 30-day free trial is only available on the two standard plans. */
export const TRIAL_NOTE =
  "30-day free trial on Expert ($167) and Professional ($197) only — Tester and Starter are paid from day one.";

/* ------------------------------------------------------------------ *
 * Giving back: registered charities + PlanetWild rewilding partner
 * ------------------------------------------------------------------ */

/** Our PlanetWild community referral code — plants 12 trees on join. */
export const PLANET_WILD_CODE = "MZ3JXK";
export const PLANET_WILD_LINK = buildUtmUrl("https://planetwild.com", {
  campaign: "planetwild-referral",
  content: "giving-back",
  medium: "referral",
});
export const PLANET_WILD_LOGO =
  "https://vibe.filesafe.space/1778784211345089200/attachments/44edf68a-7f0a-47c3-81d1-476f54485b84.png";

/** The Mini Farm Project — the charity farms our charity programme supports. */
export const MFP_NAME = "The Mini Farm Project";
export const MFP_LINK = buildUtmUrl("https://mfp.org.au", {
  campaign: "mini-farm-project",
  content: "giving-back",
  medium: "referral",
});
export const MFP_LOGO =
  "https://vibe.filesafe.space/1797392340012962990/assets/7bad9edc-ed94-42d5-9cb1-141e910987cf.png";
/** Booking link for charity access applications. */
export const CHARITY_APPLY_LINK =
  "https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu";

export const CHARITY_POINTS = [
  "Full CRM with unlimited contacts",
  "Donor management & pipeline tracking",
  "Volunteer booking & scheduling",
  "Email & SMS campaign automation",
  "Event registration & ticketing",
  "Website builder & landing pages",
];

export const CHARITY_NOTE =
  "If you are a registered charitable organisation (ACNC registered or equivalent), you qualify for complimentary setup, onboarding, training and ongoing support — at no cost.";

export const PLANET_WILD_POINTS = [
  "A share of our profits funds ecological restoration",
  "Join PlanetWild with our code and 12 trees get planted",
  "Six for you, six for the person you refer",
];

export const GIVING_BACK_NOTE =
  "Every Growth Monster plan helps rewild the planet with PlanetWild — and registered charities use the app free.";

export const GIVING_BACK_CARDS = [
  {
    icon: Trees,
    eyebrow: "Growth beyond business",
    name: "PlanetWild",
    tagline: "Rewilding the planet with every plan",
    desc: "A share of our profits funds global initiatives in ecological restoration, mental wellness and education through our partnership with PlanetWild.com. So the subscription you use to grow your business is also putting land, rivers and wildlife back.",
  },
  {
    icon: HeartHandshake,
    eyebrow: "Growth for good",
    name: "Free for registered charities",
    tagline: "The full platform, at no cost",
    desc: "Every registered charity gets our complete CRM and automation platform free — including onboarding, training and ongoing support.",
  },
];

/* ------------------------------------------------------------------ *
 * Managed CRM — done-for-you service, quoted separately from the app
 * ------------------------------------------------------------------ */

/** Booking calendar for growth-audit calls. */
export const GROWTH_AUDIT_LINK =
  "https://link.growthmonster.app/widget/booking/va3q63hRDonoLgp4AChu";

/** The full managed CRM proposal page. */
export const MANAGED_CRM_PROPOSAL_LINK = "/managed-crm";

export const MANAGED_CRM_OFFERS = [
  {
    id: "managed",
    icon: Briefcase,
    name: "Reduce Marketing Overwhelm",
    price: "From $1,997/mo",
    tagline: "We build it and run it",
    desc: "Our team builds, launches and manages your complete lead-to-booked-job engine — CRM, speed-to-lead SMS, newsletters and database reactivation — on one invoice with no surprise rebilling.",
    bullets: [
      "Full CRM management, pipelines and workflow maintenance",
      "Speed-to-lead SMS and email the moment an enquiry lands",
      "Newsletters plus monthly SMS reactivation broadcasts",
      "AU phone number, call minutes, AI usage and 1,500 SMS segments included",
    ],
  },
  {
    id: "leadgen",
    icon: Megaphone,
    name: "Consistent Lead Flow",
    price: "+$2,000/mo + ad spend",
    tagline: "More of the right conversations",
    desc: "An optional add-on to Reduce Marketing Overwhelm: full Meta lead-generation and retargeting campaigns, wired straight into your CRM so every lead lands in the pipeline.",
    bullets: [
      "Facebook and Instagram campaigns built and managed",
      "Ad copy, static graphics and light video editing",
      "Direct CRM integration — leads land in the pipeline",
      "Recommended ad spend $100/day, paid directly to Meta",
    ],
  },
];

export const MANAGED_CRM_NOTE =
  "Reduce Marketing Overwhelm and Consistent Lead Flow are services priced separately from your app subscription, in AUD ex GST. Phase 1 is $2,997/mo month-to-month for 90 days; from month 4 it drops to $1,997/mo on a 12-month term. Nothing is added to your plan without a signed scope.";

export const GROWTH_AUDIT_NOTE =
  "Reduce Marketing Overwhelm is not right for every business, so we never quote it cold. Book a growth audit and we will review your funnel, follow-up and numbers, then tell you honestly whether Reduce Marketing Overwhelm — and Consistent Lead Flow — genuinely makes sense for you, or whether the app on its own is the better answer.";

/** Included on every plan, Tester included — no upsell, no unlock fee. */
export const INCLUDED_EVERY_PLAN = [
  "Learning Hub",
  "Process Resource Library",
  "24/7 support portal",
  "Self-paced onboarding guide",
];

export const INCLUDED_EVERY_PLAN_NOTE =
  "Every plan — Tester included — comes with the Learning Hub, the Process Resource Library, the 24/7 support portal and a self-paced onboarding guide to get you off to a great start. The 1-on-1 onboarding account setup session (value $997) and the custom website build (value $997) — $1,994 of value — come with Expert ($167) and Professional ($197).";
export const WAVING_MONSTER =
  "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/32b0721e-91f9-44c2-90ce-c170959627a0.png";

export const MOBILE_FEATURE = {
  icon: Smartphone,
  title: "Mobile app — run it on the go",
  desc: "The full app in your pocket. Check new leads, reply to conversations, move deals through the pipeline, book appointments and ask AI a question between meetings — no laptop, no catching up later.",
  bullets: [
    "Push alerts the moment a lead comes in",
    "Reply to email and SMS from your phone",
    "Ask AI for today's numbers, anywhere",
  ],
};

export const FEATURES = [
  {
    icon: Bot,
    title: "Email Marketing",
    desc: "Set up advanced email campaigns, send relationship-building nurture emails and lots more.",
  },
  {
    icon: MessageSquare,
    title: "SMS Marketing",
    desc: "The highest open rates in marketing. Instant delivery and far higher response rates.",
  },
  {
    icon: Zap,
    title: "Sales Funnels",
    desc: "Build high-converting landing pages and personalised customer journeys that drive engagement.",
  },
  {
    icon: ShieldCheck,
    title: "Website Builder",
    desc: "Showcase your business online with a branded website, blog and custom portfolio.",
  },
  {
    icon: CalendarCheck,
    title: "Bookings & Appointments",
    desc: "Effortlessly coordinate your calendar and boost team efficiency with built-in booking software.",
  },
  {
    icon: Users,
    title: "CRM & Pipeline",
    desc: "One source of truth for every contact, conversation and deal in your business.",
  },
  {
    icon: ChartLine,
    title: "Tracking & Analytics",
    desc: "Turn data into decisions with real-time dashboards on leads, pipeline and revenue.",
  },
  {
    icon: Star,
    title: "Reputation Management",
    desc: "Collect reviews automatically and manage your online reputation to win more customers.",
  },
  {
    icon: Bot,
    title: "Business Automations",
    desc: "Program repetitive tasks once and let them run. No more manual low-value work.",
  },
  {
    icon: Sparkles,
    title: "AI Content Creation",
    desc: "Write blogs, emails and social posts — or create high-quality images — in minutes.",
  },
  {
    icon: Users,
    title: "Courses & Memberships",
    desc: "Host courses, memberships and communities to build trust and predictable revenue.",
  },
  {
    icon: MessageSquare,
    title: "Surveys & Forms",
    desc: "Capture the insights that matter with dynamic forms, surveys and lead-qualifying questions.",
  },
];

export const AI_CHAT = [
  {
    icon: MessagesSquare,
    name: "Ask AI",
    desc: "Build lead magnets, opt-in pages, websites, funnels and campaigns straight from chat. Describe the pages, sections, copy, offer and follow-up you want and Ask AI builds it — then ask it anything about your leads, pipeline and numbers.",
  },
  {
    icon: Wand2,
    name: "AI Builder",
    desc: "AI Builder builds automation workflows. Describe the workflow you need — trigger, steps, follow-up — in plain English, and it assembles the whole thing, ready to run.",
  },
  {
    icon: Bot,
    name: "AI Agents",
    desc: "Agents work your leads for you: they follow up, answer questions, book appointments and keep every record updated while you are away from the desk.",
  },
];

export const PERSONAS = [
  {
    icon: Rocket,
    title: "Entrepreneurs & founders",
    line: "You are the whole growth team.",
    body: "You wear every hat and need one system that captures leads, follows up automatically and shows you what is actually working — without hiring an ops person first.",
    bullets: [
      "Replace 14+ subscriptions with one bill",
      "Follow-up that runs while you sleep",
      "One dashboard for pipeline and revenue",
    ],
  },
  {
    icon: Briefcase,
    title: "Business development managers",
    line: "You are judged on pipeline, not activity.",
    body: "Every enquiry needs to be logged, nurtured and pushed to a next step automatically — with reporting you can defend in a board meeting.",
    bullets: [
      "Every lead scored, tagged and assigned",
      "Pipelines that move themselves forward",
      "Attribution and forecasts you can trust",
    ],
  },
  {
    icon: Megaphone,
    title: "Marketing managers",
    line: "You need proof your campaigns work.",
    body: "Funnels, email, SMS and reporting in one place, so you can launch fast and show exactly what each campaign returns — not just clicks.",
    bullets: [
      "Funnels, email and SMS in one builder",
      "AI content and image generation",
      "Campaign-to-revenue reporting",
    ],
  },
];

/**
 * The three extras that make the app a no-brainer. Kept separate from the
 * setup/website inclusions so they can be presented as their own value block.
 */
export const NO_BRAINER_EXTRAS = [
  {
    icon: GraduationCap,
    name: "Learning Hub",
    tagline: "The playbook behind the software",
    value: "$5,000+ value",
    desc: "Step-by-step courses on the exact systems we run: lead capture, nurture, pipelines, automation and reporting. Watch it, copy it, implement it — so you are never guessing what to do next.",
    bullets: [
      "On-demand courses and walkthroughs",
      "Beginner to advanced automation tracks",
      "New training added every month",
    ],
  },
  {
    icon: Library,
    name: "Process Resource Library",
    tagline: "SOPs you can run tomorrow morning",
    value: "$997 value",
    desc: "Plug-and-play SOPs, templates, checklists and workflow blueprints for marketing, sales and operations — the same playbook our team uses, ready to drop straight into your business.",
    bullets: [
      "Ready-to-use SOPs and templates",
      "Campaign and funnel blueprints",
      "Team onboarding checklists",
    ],
  },
  {
    icon: LifeBuoy,
    name: "24/7 Support Portal",
    tagline: "Never stuck, never waiting",
    value: "Included",
    desc: "Ask your questions any time, day or night and get answers from real humans plus a searchable knowledge base. No ticket queue, no waiting for business hours, no broken automation left running.",
    bullets: [
      "Ask your questions 24/7",
      "Real humans plus a searchable help centre",
      "Included on every plan, Tester included",
    ],
  },
];

export const NO_BRAINER_HEADLINE = "Three extras no other app bundles in";
export const NO_BRAINER_SUB =
  "Most software sells you a login and leaves you to figure the rest out. These three come with every plan — Tester included — and they are why ambitious, growth-minded businesses stop comparing and just start.";

/** Expert & Professional only — $1,994 of done-with-you setup value. */
export const SETUP_EXTRAS = [
  {
    icon: CalendarClock,
    name: "1-on-1 onboarding session",
    tagline: "Expert & Professional only",
    value: "$997 value",
    desc: "Expert ($167) and Professional ($197) include a 1-on-1 onboarding account setup session with our team — we connect your domain, import your leads, build your pipeline and switch on your first automations with you, so you are not starting from a blank screen.",
    bullets: [
      "Included on Expert and Professional",
      "Live 1-on-1 setup with our team",
      "Your first automations switched on with you",
    ],
  },
  {
    icon: Globe,
    name: "Free custom website build",
    tagline: "Expert & Professional only",
    value: "$997 value",
    desc: "Expert and Professional also include a custom website build — branded, mobile-ready and connected to your funnels, forms and booking calendar. With the onboarding session that is $1,994 of value, included in the plan price.",
    bullets: [
      "Included on Expert and Professional",
      "Built in the app, connected to your funnels",
      "$1,994 of value with the onboarding session",
    ],
  },
];

/** Everything included on every plan, extras first. */
export const WHY_US = [...NO_BRAINER_EXTRAS, ...SETUP_EXTRAS];

export const PLANS = [
  {
    id: "tester",
    name: "Tester Intro",
    price: "$7",
    yearly: "$70/year",
    bestFor: "Just testing the waters",
    badge: null as string | null,
    highlight: false,
    locked: true,
    cta: "Start with Tester",
    href: TESTER_PAYMENT_LINK,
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
    bestFor: "Scale + live group growth sessions",
    badge: "Most popular",
    highlight: true,
    locked: false,
    cta: "Start 30-day trial",
    href: PLAN_197_PAYMENT_LINK,
    features: [
      "Everything in Expert",
      "Unlimited users & contacts",
      "Priority support",
      "Lowest PAYG rates (email, SMS, AI)",
      "1 live group growth session every month",
    ],
  },
];

export const EXPERT_POINTS = [
  "Architect your own self-improving growth system",
  "Review live pipelines, funnels and automations with a coach",
  "Turn your numbers into a 90-day growth plan",
  "Build SOPs your team can actually follow",
  "Fix what is leaking before you spend more on ads",
  "Accountability, so the work actually gets done",
];

export const STEPS: { title: string; body: string; lockedBody?: string }[] = [
  {
    title: "Check your suitability",
    body: "Take the 60-second quiz or the deeper survey. You get an honest recommendation — including when the app is not the right answer for you.",
  },
  {
    title: "Pick your plan",
    body: "Unlock intro pricing to test the waters, move up as you grow, or go Expert for unlimited scale plus live group growth sessions.",
    lockedBody:
      "Start on Professional as your volume grows, or go Expert for unlimited scale plus live group growth sessions.",
  },
  {
    title: "Build your growth system",
    body: "Import your leads, switch on the automations, then follow the Learning Hub and Process Resource Library to run it like an operator.",
  },
];

export type ClientLogo = {
  name: string;
  src: string;
  /** Force the mark to a solid dark tone (for white-on-transparent logos). */
  dark?: boolean;
};

export const CLIENT_LOGOS: ClientLogo[] = [
  {
    name: "First National",
    src: "https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/69ba0c67dac584656fb41454.png",
  },
  {
    name: "Entice Digital Marketing",
    src: "https://assets.cdn.filesafe.space/lUf1CSM3REFIgrILaL01/media/674d11ae3956652676c93581.png",
    dark: true,
  },
  {
    name: "BuyIt4U",
    src: "https://vibe.filesafe.space/1778784211345089200/attachments/134f705e-1497-49a0-94d6-638d3e3bbf9a.png",
  },
  { name: "Launcha", src: "/launcha-logo.svg" },
  {
    name: "Kraft People",
    src: "https://vibe.filesafe.space/1778784211345089200/attachments/d4d5ca77-92d9-4ece-b67b-b37e84f72fb3.png",
  },
  {
    name: "The Off-Grid Shop",
    src: "https://vibe.filesafe.space/1778784211345089200/attachments/1dba6563-c1b3-4ca2-8c01-6c792c697e3c.png",
  },
  {
    name: "Mi Co",
    src: "https://vibe.filesafe.space/1778784211345089200/attachments/ecdced79-6dfa-4cb0-b196-cd041f032ede.png",
  },
  {
    name: "Ray White",
    src: "https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/69ba0c679ab5e26e086ddef0.png",
  },
];

export type Testimonial = {
  name: string;
  role?: string;
  quote?: string;
  poster?: string;
  video?: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Anna Woodley",
    role: "Entice Digital Marketing",
    poster:
      "https://vibe.filesafe.space/1797392340012962990/assets/3aa95071-9f25-44af-8bbb-eb27c83145fc.png",
    video:
      "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447c12f95ed6eaf8d2b.mp4",
  },
  {
    name: "Marnie Ndour",
    role: "SpaDigitals",
    poster:
      "https://vibe.filesafe.space/1797392340012962990/assets/ff1e7229-7120-4ed5-b5e2-3b2acb0ae19c.png",
    video:
      "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/66878447789b902a06ab2882.mp4",
  },
  {
    name: "Milo",
    role: "Mi Co. Design & Drafting",
    poster:
      "https://vibe.filesafe.space/1777526272359360677/attachments/0069cd14-b43c-4407-bd7f-1d07a5e7d5f0.png",
    video:
      "https://assets.cdn.filesafe.space/uDrkCUWr9CIY1iBpi0Qc/media/69f2a590d6968461205293ca.mp4",
  },
  {
    name: "Santosh",
    role: "Entrepreneur",
    poster:
      "https://vibe.filesafe.space/1797392340012962990/assets/578f0bc8-ac92-4e77-ae74-00be3d36b0c8.png",
    video:
      "https://vibe.filesafe.space/1797392340012962990/assets/cfa7082a-2ed5-423f-8b3b-4446e7aadb44.mp4",
  },
  {
    name: "Daniel Fuerst",
    role: "NeuralScoops",
    quote:
      "Josh has already been super helpful - I highly recommend reaching out",
  },
  {
    name: "Lainie",
    role: "Success Session",
    quote: "Very informative and knowledgeable.",
  },
  {
    name: "Cheyne Kilburn",
    role: "Google Review",
    quote:
      "Beautiful little taste of the quality heartfelt work that Kushner does. Even in a short time I was helped gain clarity and perspective and felt so heard. Very grateful for such an experience.",
  },
  {
    name: "Reisha Terene",
    role: "Holistic Growth Client",
    quote:
      "When we first started these sessions I was still very much caught up in the reactiveness... I accept that I am 100% in control of how I allow events, comments, external factors and internal fear-based thinking create my reality. Thanks to you Josh, and your willingness to listen without judgement, and grounding through simple strategies and ways of thinking that have assisted me in getting to the place that I am.",
  },
  {
    name: "Ann-Maree",
    role: "SelectWise Property Group",
    quote:
      "Prachi and the Growth Monster team were exceptional to work with. They immediately stepped in to create a key marketing document I required within an extremely tight timeframe. Despite the 24-hour turnaround request, the final proposal was delivered to a very high professional standard, aligned perfectly with my current branding and marketing direction, and met the brief exactly as requested. I truly appreciated the responsiveness, attention to detail, and efficiency of the entire team.",
  },
];

export const FAQS: { q: string; a: string; lockedA?: string }[] = [
  {
    q: "What exactly is the Growth Monster App?",
    a: "It is one integrated platform that replaces 14+ separate subscriptions — CRM, email, SMS, funnels, website builder, bookings, automations, surveys and AI tools — with a single login, a single bill and a single database.",
  },
  {
    q: "Who is the app built for?",
    a: "Entrepreneurs and founders who are doing everything themselves, business development managers who are measured on pipeline, and marketing managers who need to prove campaign return. If your business generates leads and follows them up, the app is built for you.",
  },
  {
    q: "Which plan should I start on?",
    a: "If you are testing or just starting out, unlock intro pricing and start on Tester or Starter — you still get every CRM feature plus the Learning Hub, Process Resource Library, support portal and a self-paced onboarding guide. Once you have real volume and a team, Expert ($167/mo) removes the limits and adds a 1-on-1 onboarding session plus a custom website build ($1,994 of value). If you want live group growth sessions while you build, go Professional ($197/mo).",
    lockedA:
      "Once you have real volume and a team, Expert ($167/mo) removes the limits and includes every CRM feature plus the Learning Hub, Process Resource Library, support portal, a 1-on-1 onboarding session and a custom website build ($1,994 of value). If you want live group growth sessions while you build, go Professional ($197/mo).",
  },
  {
    q: "Is there a free trial?",
    a: "Yes — the 30-day free trial applies to the Expert ($167/mo) and Professional ($197/mo) plans. The Tester and Starter intro plans are already priced as intro plans, so they are paid from day one and do not include a trial — their pricing unlocks after a quick opt-in. You can cancel any plan at any time.",
    lockedA:
      "Yes — the 30-day free trial applies to the Expert ($167/mo) and Professional ($197/mo) plans. You can cancel any plan at any time.",
  },
  {
    q: "What is included in every subscription?",
    a: "Three extras come with every plan — Tester included: the Learning Hub (courses and walkthroughs), the Process Resource Library (SOPs, templates and workflow blueprints) and the 24/7 Support Portal where you can ask your questions any time. Every plan also includes a self-paced onboarding guide so you can set up step by step. The 1-on-1 onboarding account setup session (value $997) and the custom website build (value $997) — $1,994 of value — are included on Expert ($167) and Professional ($197).",
    lockedA:
      "Three extras come with every plan: the Learning Hub (courses and walkthroughs), the Process Resource Library (SOPs, templates and workflow blueprints) and the 24/7 Support Portal where you can ask your questions any time. Every plan also includes a self-paced onboarding guide. The 1-on-1 onboarding session (value $997) and custom website build (value $997) — $1,994 of value — are included on Expert ($167) and Professional ($197).",
  },
  {
    q: "Do I get a website built for me?",
    a: "Yes, on Expert ($167/mo) and Professional ($197/mo). Both plans include a custom website build (value $997) — branded, mobile-ready and connected to your funnels, forms and booking calendar — plus a 1-on-1 onboarding session (value $997), so $1,994 of setup value is included in the plan price. Tester and Starter come with a self-paced onboarding guide instead.",
  },
  {
    q: "What onboarding do I get?",
    a: "It depends on the plan. Tester ($7) and Starter ($27) include a self-paced onboarding guide — step-by-step setup instructions plus the full Learning Hub and 24/7 support to get you off to a great start. Expert ($167) and Professional ($197) include a 1-on-1 onboarding account setup session (value $997) where we connect your domain, import your leads, build your pipeline and switch on your first automations with you — plus a custom website build (value $997).",
  },
  {
    q: "What are the live group growth sessions?",
    a: "The Professional plan ($197/mo) includes one live group growth session every month, where we coach you and a small group of founders on how to architect and engineer your own self-improving growth system inside your business — using your real pipelines, funnels, automations and numbers, not generic theory.",
  },
  {
    q: "How do I know if the app is suitable for my business?",
    a: "Take the suitability quiz or the survey. They are built to give you an honest answer. The app is a strong match when you want one system for leads, follow-up and reporting and you are willing to change how you work. It is a poor match if you need a fully bespoke enterprise build, or if you want software to fix a process nobody follows.",
  },
  {
    q: "Do I need to be technical to use it?",
    a: "No. Everything is point-and-click, and the Learning Hub walks you through each system step by step. If you would rather not build it yourself, the Expert sessions and our done-for-you add-ons exist for exactly that reason.",
  },
  {
    q: "Can I run my business from my phone?",
    a: "Yes — that is what Ask AI, AI Builder and AI Agents are for. Ask AI: describe the lead magnet, opt-in page, website, funnel or campaign you need and it builds it in chat, and it answers questions about your leads, pipeline and numbers. AI Builder builds automation workflows from a plain-English description. AI Agents follow up, book appointments and keep records updated on their own. Together they let you run your business on the go, by chat, without opening a laptop.",
  },
  {
    q: "What does 'Pay As You Go (PAYG)' mean?",
    a: "Your subscription pays for the software. Anything that costs real money to send or run is billed Pay As You Go at published rates: business phone numbers, SMS and MMS, email sends beyond your allowance, AI usage, call minutes, voicemail and recordings, and premium workflow actions. Professional plans pay standard PAYG rates; Expert plans unlock our lowest rates. Nothing is bundled into a fake 'unlimited' promise, and you are only billed for what you actually use.",
  },
  {
    q: "What is not included in my subscription?",
    a: "Ad spend and consumables. Ad spend goes straight to the ad platforms — we never mark it up. Consumables are the usage-based items above (numbers, SMS, email, AI, calls, premium workflow actions), billed Pay As You Go and itemised on your monthly invoice. Every plan's software features, Learning Hub, Process Resource Library and support portal are included in the subscription price.",
  },
  {
    q: "Can I change or cancel my plan?",
    a: "Yes. Upgrade or downgrade any time from your account settings — changes take effect immediately and you only pay the difference or receive credit for the remainder of your cycle.",
  },
  {
    q: "How long does setup take?",
    a: "Most businesses are capturing leads in the app on day one. A full growth system — pipelines, nurture sequences, bookings and reporting — typically takes one to two weeks, and the Learning Hub gives you the exact order to build it in.",
  },
  {
    q: "Do registered charities get the app free?",
    a: "Yes. Every registered charity gets the complete CRM and automation platform free — including onboarding, training and ongoing support. That covers donor management and pipeline tracking, volunteer booking and scheduling, email and SMS automation, event registration and ticketing, website builder and landing pages, and unlimited contacts. If you are ACNC registered or the equivalent in your country, apply for charity access and we will set you up at no cost.",
  },
  {
    q: "Does using the app help the planet?",
    a: "Yes. A share of our profits funds ecological restoration, mental wellness and education through our partnership with PlanetWild.com. You can also join PlanetWild yourself with our community code MZ3JXK — they plant 12 trees when you join, six for you and six for your referral.",
  },
];
