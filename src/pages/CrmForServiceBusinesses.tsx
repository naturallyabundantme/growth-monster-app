import { SEOHead } from "@/components/SEOHead";
import CrmForServiceBusinessesPage from "@/components/saas/CrmForServiceBusinessesPage";
import {
  CRM_FOR_SERVICE_FAQS,
  CRM_FOR_SERVICE_META,
} from "@/components/saas/crmForServiceBusinesses";
import { faqSchema, softwareApplicationSchema, webPageSchema } from "@/lib/seo";

const CrmForServiceBusinesses = () => (
  <>
    <SEOHead
      title={CRM_FOR_SERVICE_META.title}
      description={CRM_FOR_SERVICE_META.description}
      canonical={CRM_FOR_SERVICE_META.path}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "CRM for service businesses", path: CRM_FOR_SERVICE_META.path },
      ]}
      schemaJson={[
        webPageSchema({
          name: CRM_FOR_SERVICE_META.title,
          description: CRM_FOR_SERVICE_META.description,
          path: CRM_FOR_SERVICE_META.path,
          speakable: ["h1", "#faq"],
        }),
        softwareApplicationSchema(),
        faqSchema(CRM_FOR_SERVICE_FAQS),
      ]}
    />
    <CrmForServiceBusinessesPage />
  </>
);

export default CrmForServiceBusinesses;
