import { SEOHead } from "@/components/SEOHead";
import CrmPricingAustraliaPage from "@/components/saas/CrmPricingAustraliaPage";
import {
  CRM_PRICING_FAQS,
  CRM_PRICING_META,
} from "@/components/saas/crmPricingAustralia";
import { faqSchema, softwareApplicationSchema, webPageSchema } from "@/lib/seo";

const CrmPricingAustralia = () => (
  <>
    <SEOHead
      title={CRM_PRICING_META.title}
      description={CRM_PRICING_META.description}
      canonical={CRM_PRICING_META.path}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "CRM pricing Australia", path: CRM_PRICING_META.path },
      ]}
      schemaJson={[
        webPageSchema({
          name: CRM_PRICING_META.title,
          description: CRM_PRICING_META.description,
          path: CRM_PRICING_META.path,
          speakable: ["h1", "#faq"],
        }),
        softwareApplicationSchema(),
        faqSchema(CRM_PRICING_FAQS),
      ]}
    />
    <CrmPricingAustraliaPage />
  </>
);

export default CrmPricingAustralia;
