import { SEOHead } from "@/components/SEOHead";
import CrmComparisonPage from "@/components/saas/CrmComparisonPage";
import { WAVING_MONSTER } from "@/components/saas/data";

const OG_IMAGE =
  "https://vibe.filesafe.space/1797392340012962990/assets/d93a02a8-8d9a-4eaa-b0e7-996f44e95da0.png";

const CompareCrm = () => (
  <>
    <SEOHead
      title="Growth Monster vs HubSpot, Pipedrive & More — CRM Comparison"
      description="Growth Monster compared one by one with HubSpot, Salesforce, Zoho, Pipedrive, monday CRM, Attio, Close, ActiveCampaign and Creatio — plus a stack of small tools."
      canonical="/compare-crm"
      ogImage={OG_IMAGE}
      schemaJson={[
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline:
            "Growth Monster compared with HubSpot, Salesforce, Zoho, Pipedrive and more",
          description:
            "A one-by-one comparison of Growth Monster against nine popular CRMs, plus what a stack of single-purpose tools costs and where it breaks.",
          author: {
            "@type": "Organization",
            name: "Growth Monster",
            url: "https://growthmonster.app",
          },
          publisher: {
            "@type": "Organization",
            name: "Growth Monster",
            logo: { "@type": "ImageObject", url: WAVING_MONSTER },
          },
          mainEntityOfPage: "https://growthmonster.app/compare-crm",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How is Growth Monster different from HubSpot?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "HubSpot charges per hub, per seat and per contact tier, and SMS in Australia needs a third-party integration. Growth Monster is one price with every feature included — CRM, email, SMS, websites, funnels, bookings and AI — with email, SMS and AI billed Pay As You Go at published rates.",
              },
            },
            {
              "@type": "Question",
              name: "Is Growth Monster cheaper than Pipedrive or Zoho?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Growth Monster starts at $7/mo AUD ex GST, which is below the entry price of most per-seat CRMs. Pipedrive starts around $24/user/mo and Zoho around $20/user/mo in USD, and both need separate tools for SMS, funnels and bookings.",
              },
            },
            {
              "@type": "Question",
              name: "Can Growth Monster replace a stack of tools like Calendly, Mailchimp and Zapier?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Booking calendars, email newsletters, SMS, funnels, forms, reporting and workflow automation are all inside the app, so there is no Zapier glue between them. A typical service business stack runs $300–$900 a month in subscriptions before counting the time spent keeping it in sync.",
              },
            },
            {
              "@type": "Question",
              name: "When is another CRM the better choice?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "If you are enterprise-scale with complex multi-team processes, need deep multi-touch attribution, or only need one job done well, a dedicated platform like Salesforce, HubSpot or a single-purpose tool may suit you better. We say so on the comparison page.",
              },
            },
          ],
        },
      ]}
    />
    <CrmComparisonPage />
  </>
);

export default CompareCrm;
