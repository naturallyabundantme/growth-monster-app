import { SEOHead } from "@/components/SEOHead";
import HowWeHelpPage from "@/components/saas/HowWeHelpPage";
import { faqSchema, webPageSchema } from "@/lib/seo";

const PATH = "/how-we-help";

const HELP_FAQS = [
  {
    q: "What fits a business under $1,000 a month?",
    a: "Start free in the Growth Portal with our templates, SOPs and training. Once revenue is coming in, the Growth Monster App from $167/mo takes you online, automating and tracking your performance.",
  },
  {
    q: "What fits a business between $1,000 and $10,000 a month?",
    a: "The Professional plan at $197/mo, which includes one live group growth session every month, a 1-on-1 onboarding session and a custom website build. You run the system; we coach the cadence.",
  },
  {
    q: "What fits a business between $10,000 and $50,000 a month?",
    a: "Reduce Marketing Overwhelm — our managed service. $2,997/mo for the first 90 days, month-to-month, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate. We build, launch and run the whole lead-to-booked-job engine for you.",
  },
  {
    q: "What fits a business above $50,000 a month?",
    a: "From $50,000 to $100,000 a month, Consistent Lead Flow adds managed Meta ads at $2,997/mo for the first 90 days, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate, plus ad spend. From $100,000 to $200,000 a month, Built for you puts the system and the team inside your business. Past $200,000 a month, fractional CRO owns the revenue number.",
  },
  {
    q: "Do I have to move up a stage as I grow?",
    a: "No. You move up when the business needs it, not when a contract renews. Plenty of businesses stay on a self-serve plan for years because they have the team to run it.",
  },
];

const HowWeHelp = () => (
  <>
    <SEOHead
      title="What Fits at Each Revenue Stage | Growth Monster"
      description="The level of help that fits each revenue stage, from a free Growth Portal at $0 to a fractional CRO past $200,000 a month. One team, seven stages."
      canonical={PATH}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "What fits at each stage", path: PATH },
      ]}
      schemaJson={[
        webPageSchema({
          name: "What fits at each revenue stage",
          description:
            "The level of help that fits each monthly revenue stage, from a free Growth Portal to a fractional CRO.",
          path: PATH,
        }),
        faqSchema(HELP_FAQS),
      ]}
    />
    <HowWeHelpPage />
  </>
);

export default HowWeHelp;
