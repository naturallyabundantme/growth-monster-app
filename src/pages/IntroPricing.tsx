import { Navigate } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import IntroPricingPage from "@/components/saas/IntroPricingPage";
import { INTRO_OPTIN_LINK } from "@/components/saas/data";
import { hasIntroAccess } from "@/lib/introAccess";

// Tester and Starter plans are gated: no opt-in, no intro pricing page.
const IntroPricing = () => {
  if (!hasIntroAccess()) {
    return <Navigate to={INTRO_OPTIN_LINK} replace />;
  }

  return (
    <>
      <SEOHead
        title="Intro Plans | Growth Monster App"
        description="Intro CRM plans from just $7/month. Perfect for testing or starting out — all CRM features, support portal, learning hub and resource library included."
        canonical="/intro-pricing"
        noIndex
        ogImage="https://vibe.filesafe.space/1797392340012962990/assets/3f5b17ba-8f80-4308-b9bc-fd05089f6b11.png"
        schemaJson={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Growth Monster App — Intro Plans",
          description:
            "All-in-one CRM intro plans from $7/month for businesses just testing or starting out.",
          brand: { "@type": "Brand", name: "Growth Monster" },
        }}
      />
      <IntroPricingPage />
    </>
  );
};

export default IntroPricing;
