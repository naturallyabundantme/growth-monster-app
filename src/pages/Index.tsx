import HomePage from "@/components/saas/HomePage";
import { SEOHead } from "@/components/SEOHead";
import { HOME_FAQS } from "@/components/saas/homeContent";
import { WAVING_MONSTER } from "@/components/saas/data";
import {
  DEFAULT_OG_IMAGE,
  faqSchema,
  organizationSchema,
  webPageSchema,
} from "@/lib/seo";

const HOME_TITLE =
  "Growth Monster | Growth Systems & CRM for Service Businesses";
const HOME_DESCRIPTION =
  "Growth systems, CRM and coaching for Australian service businesses. One team from your first dollar to $1M a month — start free, no lock-in.";

const Index = () => (
  <>
    <SEOHead
      title={HOME_TITLE}
      description={HOME_DESCRIPTION}
      canonical="/"
      ogImage={DEFAULT_OG_IMAGE}
      schemaJson={[
        organizationSchema(),
        webPageSchema({
          name: HOME_TITLE,
          description: HOME_DESCRIPTION,
          path: "/",
          speakable: ["#faq", "#how-we-help", "h1"],
        }),
        {
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "@id": "https://growthmonster.app/#consultancy",
          name: "Growth Monster",
          description:
            "Growth consultancy for ambitious founders and service businesses: self-improving growth systems, managed CRM, managed ads, in-house growth system builds, fractional CRO and monthly growth coaching — one team from your first dollar to $1M a month.",
          url: "https://growthmonster.app",
          image: WAVING_MONSTER,
          priceRange: "$0 – $2,997+/mo",
          areaServed: [
            { "@type": "Country", name: "Australia" },
            { "@type": "Country", name: "New Zealand" },
          ],
          provider: { "@id": "https://growthmonster.app/#organization" },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Ways to work with Growth Monster",
            itemListElement: [
              {
                "@type": "Offer",
                name: "Free Growth Portal",
                price: "0",
                priceCurrency: "AUD",
                description:
                  "Free templates, SOPs, training and guidance for founders building their first growth system.",
              },
              {
                "@type": "Offer",
                name: "Self-serve Growth Monster App with coaching",
                price: "167",
                priceCurrency: "AUD",
                description:
                  "Run the app yourself with a 1-on-1 onboarding session, a custom website build and, on Professional, a live group growth session every month.",
              },
              {
                "@type": "Offer",
                name: "Managed CRM",
                price: "2997",
                priceCurrency: "AUD",
                description:
                  "We build, launch and run the whole lead-to-booked-job engine for you — month-to-month for the first 90 days, then $1,997/mo.",
              },
              {
                "@type": "Offer",
                name: "Consistent Lead Flow — managed ads",
                price: "2997",
                priceCurrency: "AUD",
                description:
                  "Meta lead-generation and retargeting campaigns built, written and managed for you, wired into your CRM. $2,997/mo for the first 90 days, month-to-month, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate. Plus ad spend, recommended $100/day.",
              },
              {
                "@type": "Offer",
                name: "Built for you — system + team",
                priceCurrency: "AUD",
                description:
                  "We architect and engineer the growth system inside your business, train your team, document every process and coach it monthly — the system and the team that runs it.",
              },
              {
                "@type": "Offer",
                name: "Fractional CRO",
                priceCurrency: "AUD",
                url: "https://growthmonster.app/cro",
                description:
                  "A fractional chief revenue officer owning the growth number across marketing, sales and retention, with board-ready reporting and forecasting. Offered at $200,000+/mo revenue only.",
              },
            ],
          },
        },
        faqSchema(HOME_FAQS),
      ]}
    />
    <HomePage />
  </>
);

export default Index;
