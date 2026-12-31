import { SEOHead } from "@/components/SEOHead";
import LeadGenerationPage from "@/components/saas/LeadGenerationPage";
import { WAVING_MONSTER } from "@/components/saas/data";
import { LEAD_GEN_FAQS, LEAD_GEN_META } from "@/components/saas/leadGeneration";
import { LEAD_GEN_OFFER } from "@/components/saas/leadGenOffer";
import { faqSchema, webPageSchema } from "@/lib/seo";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Lead generation for Australian service businesses",
  serviceType:
    "Lead generation: local search and reviews, managed Meta ads (Consistent Lead Flow) and database reactivation",
  provider: {
    "@type": "Organization",
    name: "Growth Monster",
    url: "https://growthmonster.app",
    logo: WAVING_MONSTER,
  },
  areaServed: { "@type": "Country", name: "Australia" },
  description:
    "Lead generation for Australian service businesses: a channel you control, a capture layer so no enquiry is lost, and a follow-up engine that answers in seconds and chases until they book. Managed Meta ads are available as Consistent Lead Flow.",
  offers: [
    {
      "@type": "Offer",
      name: "Consistent Lead Flow — managed Meta ads",
      price: "2997",
      priceCurrency: "AUD",
      availability: "https://schema.org/InStock",
      description:
        "Meta lead generation and retargeting, built and managed for you and wired into your CRM: campaign strategy, ad copy, graphics and captions, lead forms, retargeting, speed-to-lead and monthly cost-per-booked-job reporting. $2,997/mo for the first 90 days, month-to-month, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate. Ad spend is paid directly to Meta, recommended $100/day with a $2,000/mo minimum.",
    },
    {
      "@type": "Offer",
      name: "Growth Monster App — self-serve lead capture and follow-up",
      price: "7",
      priceCurrency: "AUD",
      availability: "https://schema.org/InStock",
      description:
        "CRM, forms, funnels, booking calendar, SMS and email automation with speed-to-lead and missed call text back, from $167/mo in AUD.",
    },
  ],
};

const LeadGeneration = () => (
  <>
    <SEOHead
      title={LEAD_GEN_META.title}
      description={LEAD_GEN_META.description}
      canonical={LEAD_GEN_META.path}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Lead generation", path: LEAD_GEN_META.path },
      ]}
      schemaJson={[
        webPageSchema({
          name: LEAD_GEN_META.title,
          description: LEAD_GEN_META.description,
          path: LEAD_GEN_META.path,
          speakable: ["h1", "#faq"],
        }),
        serviceSchema,
        faqSchema(LEAD_GEN_FAQS),
      ]}
    />
    <LeadGenerationPage />
  </>
);

export default LeadGeneration;
