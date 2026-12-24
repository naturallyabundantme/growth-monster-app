import { SEOHead } from "@/components/SEOHead";
import CrmComparisonPage from "@/components/saas/CrmComparisonPage";
import { WAVING_MONSTER } from "@/components/saas/data";
import { CRM_COMPETITORS } from "@/components/saas/crmComparisons";
import { DEFAULT_OG_IMAGE, absoluteUrl, webPageSchema } from "@/lib/seo";

const TITLE = "Growth Monster vs HubSpot, Pipedrive & More — CRM Comparison";
const DESCRIPTION =
  "Growth Monster compared one by one with HubSpot, Salesforce, Zoho, Pipedrive, monday CRM, Attio, Close, ActiveCampaign and Creatio.";

const CompareCrm = () => (
  <>
    <SEOHead
      title={TITLE}
      description={DESCRIPTION}
      canonical="/compare-crm"
      ogImage={DEFAULT_OG_IMAGE}
      ogType="article"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "CRM comparisons", path: "/compare-crm" },
      ]}
      schemaJson={[
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline:
            "Growth Monster compared with HubSpot, Salesforce, Zoho, Pipedrive and more",
          description:
            "A one-by-one comparison of Growth Monster against nine popular CRMs, plus what a stack of single-purpose tools costs and where it breaks.",
          datePublished: "2026-01-01",
          dateModified: "2026-12-21",
          inLanguage: "en-AU",
          author: {
            "@type": "Organization",
            name: "Growth Monster",
            url: "https://growthmonster.org",
          },
          publisher: {
            "@type": "Organization",
            name: "Growth Monster",
            logo: { "@type": "ImageObject", url: WAVING_MONSTER },
          },
          mainEntityOfPage: "https://growthmonster.org/compare-crm",
        },
        webPageSchema({
          name: TITLE,
          description: DESCRIPTION,
          path: "/compare-crm",
        }),
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Growth Monster App compared with other CRMs",
          itemListElement: [
            ...CRM_COMPETITORS.map((competitor, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: `Growth Monster App vs ${competitor.name}`,
              url: `${absoluteUrl("/compare-crm")}#${competitor.id}`,
            })),
            {
              "@type": "ListItem",
              position: CRM_COMPETITORS.length + 1,
              name: "Growth Monster App vs a stack of small tools",
              url: `${absoluteUrl("/compare-crm")}#stack`,
            },
          ],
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
                text: "Growth Monster starts at $167/mo AUD ex GST, which is below the entry price of most per-seat CRMs once you add the tools it replaces. Pipedrive starts around $24/user/mo and Zoho around $20/user/mo in USD, and both need separate tools for SMS, funnels and bookings.",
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
