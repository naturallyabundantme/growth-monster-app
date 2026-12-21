import { SEOHead } from "@/components/SEOHead";
import CompareOptionsPage from "@/components/saas/CompareOptionsPage";
import { WAVING_MONSTER } from "@/components/saas/data";

const OG_IMAGE =
  "https://vibe.filesafe.space/1797392340012962990/assets/d93a02a8-8d9a-4eaa-b0e7-996f44e95da0.png";

const Compare = () => (
  <>
    <SEOHead
      title="Compare Your Options — Growth Monster"
      description="Four ways to run your growth: self-serve CRM from $7/mo, Managed CRM from $2,997/mo, a build inside your business, or the free Growth Portal. Compared side by side."
      canonical="/compare"
      ogImage={OG_IMAGE}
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
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What is the difference between CRM unmanaged and Managed CRM?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "On the unmanaged self-serve plans you build and run the system yourself, from $7/mo plus Pay As You Go usage. With Managed CRM we build, launch and run the whole lead-to-booked-job engine for you — $2,997/mo for the first 90 days, then $1,997/mo.",
              },
            },
            {
              "@type": "Question",
              name: "What does Built for you include?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "We architect and engineer the growth system inside your own account: audit and blueprint, build and wire, train and document, then a monthly live growth session. Your team runs it and you own it. The build is scoped on your 60-minute growth audit.",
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
