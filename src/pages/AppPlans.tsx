import { SEOHead } from "@/components/SEOHead";
import AppPage from "@/components/saas/AppPage";
import { FAQS, WAVING_MONSTER } from "@/components/saas/data";
import {
  DEFAULT_OG_IMAGE,
  faqSchema,
  softwareApplicationSchema,
  webPageSchema,
} from "@/lib/seo";

const TITLE = "The Growth Monster App — CRM, Funnels, AI & Automation";
const DESCRIPTION =
  "One app for CRM, funnels, email, SMS, bookings, automations and AI — run by chat. Plans from $167/mo, 30-day trial on Expert and Professional.";

const AppPlans = () => (
  <>
    <SEOHead
      title={TITLE}
      description={DESCRIPTION}
      canonical="/app"
      ogImage={DEFAULT_OG_IMAGE}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "The app", path: "/app" },
      ]}
      schemaJson={[
        softwareApplicationSchema(),
        webPageSchema({
          name: TITLE,
          description: DESCRIPTION,
          path: "/app",
          speakable: ["#faq", "h1"],
        }),
        faqSchema(FAQS.map(({ q, a, lockedA }) => ({ q, a: lockedA ?? a }))),
        {
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Growth Monster App",
          description:
            "All-in-one growth platform: CRM, funnels, websites, email, SMS, bookings, surveys, automations and AI, with a Learning Hub, Process Resource Library and 24/7 support portal on every plan.",
          image: WAVING_MONSTER,
          brand: { "@type": "Brand", name: "Growth Monster" },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "AUD",
            lowPrice: "167",
            highPrice: "197",
            offerCount: "2",
            availability: "https://schema.org/InStock",
          },
        },
      ]}
    />
    <AppPage />
  </>
);

export default AppPlans;
