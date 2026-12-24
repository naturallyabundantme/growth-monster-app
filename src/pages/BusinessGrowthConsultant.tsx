import { SEOHead } from "@/components/SEOHead";
import BusinessGrowthConsultantPage from "@/components/saas/BusinessGrowthConsultantPage";
import { WAVING_MONSTER } from "@/components/saas/data";
import {
  CONSULTANT_FAQS,
  CONSULTANT_META,
} from "@/components/saas/businessGrowthConsultant";
import { faqSchema, webPageSchema } from "@/lib/seo";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Business growth consulting for founder-led service businesses",
  serviceType:
    "Business growth consulting: growth audit, constraint diagnosis, growth system build, team training and a monthly revenue cadence",
  provider: {
    "@type": "Organization",
    name: "Growth Monster",
    url: "https://growthmonster.org",
    logo: WAVING_MONSTER,
  },
  areaServed: [
    { "@type": "Country", name: "Australia" },
    { "@type": "Country", name: "New Zealand" },
  ],
  description:
    "Business growth consulting for founder-led Australian service businesses: we find the constraint capping revenue, install the growth system — CRM, speed-to-lead follow-up, bookings, reviews and reporting — train the team and hold a monthly cadence. Help scales with revenue stage, from a free Growth Portal to fractional CRO.",
  offers: [
    {
      "@type": "Offer",
      name: "Growth audit",
      price: "0",
      priceCurrency: "AUD",
      availability: "https://schema.org/InStock",
      description:
        "A 60-minute growth audit on enquiry volume, response time, close rate, database and team. One constraint named, and the order to fix things in.",
    },
    {
      "@type": "Offer",
      name: "Managed CRM — done for you",
      price: "2997",
      priceCurrency: "AUD",
      availability: "https://schema.org/InStock",
      description:
        "We build, launch and run the lead-to-booked-job engine: CRM, speed-to-lead SMS and AI, newsletters, reactivation and reporting. $2,997/mo for the first 90 days, month-to-month, then $1,997/mo.",
    },
    {
      "@type": "Offer",
      name: "Built for you — in-house growth system",
      priceCurrency: "AUD",
      availability: "https://schema.org/InStock",
      description:
        "We architect and engineer the growth system inside your own account, train your team and document every process as an SOP. Scoped after the growth audit and agreed in writing.",
    },
    {
      "@type": "Offer",
      name: "Fractional CRO",
      priceCurrency: "AUD",
      availability: "https://schema.org/InStock",
      description:
        "Revenue ownership across marketing, sales and retention for businesses at $200,000+/mo revenue: a 90-day revenue plan, board-ready reporting, forecasting and pipeline conversion audits. Priced by engagement.",
    },
  ],
};

const BusinessGrowthConsultant = () => (
  <>
    <SEOHead
      title={CONSULTANT_META.title}
      description={CONSULTANT_META.description}
      canonical={CONSULTANT_META.path}
      breadcrumbs={[
        { name: "Home", path: "/" },
        {
          name: "Business growth consultant",
          path: CONSULTANT_META.path,
        },
      ]}
      schemaJson={[
        webPageSchema({
          name: CONSULTANT_META.title,
          description: CONSULTANT_META.description,
          path: CONSULTANT_META.path,
          speakable: ["h1", "#faq"],
        }),
        serviceSchema,
        faqSchema(CONSULTANT_FAQS),
      ]}
    />
    <BusinessGrowthConsultantPage />
  </>
);

export default BusinessGrowthConsultant;
