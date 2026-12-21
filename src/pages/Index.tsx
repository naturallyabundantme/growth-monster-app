import SaasPage from "@/components/saas/SaasPage";
import { SEOHead } from "@/components/SEOHead";
import { WAVING_MONSTER } from "@/components/saas/data";

const OG_IMAGE =
  "https://vibe.filesafe.space/1797392340012962990/assets/d93a02a8-8d9a-4eaa-b0e7-996f44e95da0.png";

const Index = () => (
  <>
    <SEOHead
      title="Growth Monster App — One App to Run & Grow Your Business"
      description="The all-in-one growth app: CRM, funnels, email, SMS, bookings, automations and AI. Run it from chat with Ask AI, AI Builder and AI Agents. Intro pricing unlocks after a quick opt-in, live growth sessions on Expert."
      canonical="/"
      ogImage={OG_IMAGE}
      schemaJson={[
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Growth Monster App",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description:
            "All-in-one growth platform combining CRM, funnels, email, SMS, bookings, automations and AI — runnable by chat with Ask AI, AI Builder and AI Agents — plus a Learning Hub, Process Resource Library and live growth sessions.",
          image: WAVING_MONSTER,
          offers: [
            {
              "@type": "Offer",
              name: "Expert",
              price: "167",
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            },
            {
              "@type": "Offer",
              name: "Professional",
              price: "197",
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            },
          ],
          publisher: {
            "@type": "Organization",
            name: "Growth Monster",
            url: "https://growthmonster.org",
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Growth Monster",
          url: "https://growthmonster.org",
          logo: WAVING_MONSTER,
          description:
            "Growth Monster builds self-improving growth systems for service businesses, powered by the all-in-one Growth Monster App.",
          sameAs: [
            "https://www.facebook.com/growthmonsterorg",
            "https://www.instagram.com/growthmonsterorg",
            "https://www.linkedin.com/company/growthmonsterorg",
          ],
        },
      ]}
    />
    <SaasPage />
  </>
);

export default Index;
