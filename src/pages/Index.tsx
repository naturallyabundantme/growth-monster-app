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
  "Growth Monster — Growth Systems for Founders, $0 to $2M+ a Month";
const HOME_DESCRIPTION =
  "We help ambitious founders and service businesses grow sustainably without burnout — strategy, systems and the team to run them. One ascension model from the first dollar to $2M+ a month.";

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
          speakable: ["#faq", "#ascension", "h1"],
        }),
        {
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "@id": "https://growthmonster.org/#consultancy",
          name: "Growth Monster",
          description:
            "Growth consultancy for ambitious founders and service businesses: self-improving growth systems, managed CRM, managed ads, in-house growth system builds, fractional CRO and monthly growth coaching — one ascension model from the first dollar to $2M+ a month.",
          url: "https://growthmonster.org",
          image: WAVING_MONSTER,
          priceRange: "$0 – $2,997+/mo",
          areaServed: [
            { "@type": "Country", name: "Australia" },
            { "@type": "Country", name: "New Zealand" },
          ],
          provider: { "@id": "https://growthmonster.org/#organization" },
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
                  "Run the app yourself with a 1-on-1 onboarding session, a custom website build and, on Professional, a live growth session every month.",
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
                price: "2000",
                priceCurrency: "AUD",
                description:
                  "Meta lead-generation and retargeting campaigns built, written and managed for you, wired into your CRM. Plus ad spend, recommended $100/day.",
              },
              {
                "@type": "Offer",
                name: "Built for you, in-house",
                priceCurrency: "AUD",
                description:
                  "We architect and engineer the growth system inside your business, train your team, document every process and coach it monthly.",
              },
              {
                "@type": "Offer",
                name: "Fractional CRO",
                priceCurrency: "AUD",
                description:
                  "A fractional chief revenue officer owning the growth number across marketing, sales and retention, with board-ready reporting and forecasting.",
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
