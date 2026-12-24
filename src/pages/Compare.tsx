import { SEOHead } from "@/components/SEOHead";
import CompareOptionsPage from "@/components/saas/CompareOptionsPage";
import { WAVING_MONSTER } from "@/components/saas/data";
import { DEFAULT_OG_IMAGE, webPageSchema } from "@/lib/seo";

const TITLE = "Compare Your Options — Growth Monster";
const DESCRIPTION =
  "Four ways to run your growth: self-serve CRM from $167/mo, Managed CRM from $2,997/mo, a build inside your business, or the free portal.";

const Compare = () => (
  <>
    <SEOHead
      title={TITLE}
      description={DESCRIPTION}
      canonical="/compare"
      ogImage={DEFAULT_OG_IMAGE}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Compare your options", path: "/compare" },
      ]}
      schemaJson={[
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Growth Monster — growth system options",
          serviceType:
            "Self-serve CRM, managed CRM, in-house growth system build and free growth resources",
          provider: {
            "@type": "Organization",
            name: "Growth Monster",
            url: "https://growthmonster.app",
            logo: WAVING_MONSTER,
          },
          areaServed: "AU",
          description:
            "One platform, four ways to run it: unmanaged self-serve plans, a fully managed CRM service, a done-with-you build inside your business, and a free Growth Portal with templates, SOPs and training.",
        },
        webPageSchema({
          name: TITLE,
          description: DESCRIPTION,
          path: "/compare",
        }),
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What is the difference between CRM unmanaged and Managed CRM?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "On the unmanaged self-serve plans you build and run the system yourself, from $167/mo plus Pay As You Go usage. With Managed CRM we build, launch and run the whole lead-to-booked-job engine for you — $2,997/mo for the first 90 days, then $1,997/mo.",
              },
            },
            {
              "@type": "Question",
              name: "What does Built for you include?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "We architect and engineer the growth system inside your own account: audit and blueprint, build and wire, train and document, then a monthly live group growth session. Your team runs it and you own it. The build is scoped on your 60-minute growth audit.",
              },
            },
            {
              "@type": "Question",
              name: "Is the Growth Portal really free?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. The Growth Portal gives you free templates, SOPs, training and guidance, plus a place to ask questions, with no card and no plan. You can move up to a paid plan whenever you are ready.",
              },
            },
          ],
        },
      ]}
    />
    <CompareOptionsPage />
  </>
);

export default Compare;
