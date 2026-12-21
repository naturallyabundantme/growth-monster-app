import { SEOHead } from "@/components/SEOHead";
import InHouseBuildPage from "@/components/saas/InHouseBuildPage";
import { WAVING_MONSTER } from "@/components/saas/data";

const OG_IMAGE =
  "https://vibe.filesafe.space/1797392340012962990/assets/d93a02a8-8d9a-4eaa-b0e7-996f44e95da0.png";

const InHouseBuild = () => (
  <>
    <SEOHead
      title="Build It In-House — Growth Systems Build | Growth Monster"
      description="We architect and engineer the self-improving growth machine inside your business — CRM, automations, funnels and SOPs built in your account, your team trained, then coached monthly."
      canonical="/build-in-house"
      ogImage={OG_IMAGE}
      schemaJson={[
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Build It In-House — Growth Systems Build",
          serviceType: "Done-with-you growth system build and coaching",
          provider: {
            "@type": "Organization",
            name: "Growth Monster",
            url: "https://growthmonster.app",
            logo: WAVING_MONSTER,
          },
          areaServed: "AU",
          description:
            "A four-stage build: audit and blueprint, build and wire, train and document, then monthly live growth sessions. The system is built inside the client's own account and run by their team.",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Who owns the system we build?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "You do. Everything is built in your own Growth Monster App account, on your domain, with your data — nothing is rented from us.",
              },
            },
            {
              "@type": "Question",
              name: "Who runs it once it is built?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Your team. Every workflow is documented as an SOP in your Process Resource Library and trained with the people who use it, so it keeps running when roles change.",
              },
            },
            {
              "@type": "Question",
              name: "How does the ongoing coaching work?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The Professional plan ($197/mo) includes one live growth session every month, where we review your real pipelines, funnels and numbers and set the next 30-day plan.",
              },
            },
          ],
        },
      ]}
    />
    <InHouseBuildPage />
  </>
);

export default InHouseBuild;
