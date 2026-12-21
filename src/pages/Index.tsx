import SaasPage from "@/components/saas/SaasPage";
import { SEOHead } from "@/components/SEOHead";
import { FAQS } from "@/components/saas/data";
import {
  DEFAULT_OG_IMAGE,
  faqSchema,
  softwareApplicationSchema,
  webPageSchema,
} from "@/lib/seo";

const HOME_TITLE = "Growth Monster App — One App to Run & Grow Your Business";
const HOME_DESCRIPTION =
  "One app to run and grow your business: CRM, funnels, email, SMS, bookings, automations and AI — run by chat. Plans from $7/mo.";

const Index = () => (
  <>
    <SEOHead
      title={HOME_TITLE}
      description={HOME_DESCRIPTION}
      canonical="/"
      ogImage={DEFAULT_OG_IMAGE}
      schemaJson={[
        softwareApplicationSchema(),
        webPageSchema({
          name: HOME_TITLE,
          description: HOME_DESCRIPTION,
          path: "/",
          speakable: ["#faq", "h1"],
        }),
        faqSchema(FAQS.map(({ q, a }) => ({ q, a }))),
      ]}
    />
    <SaasPage />
  </>
);

export default Index;
