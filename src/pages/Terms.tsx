import { SEOHead } from "@/components/SEOHead";
import LegalPage from "@/components/saas/LegalPage";
import { TERMS_OF_SERVICE } from "@/components/saas/legalContent";
import { webPageSchema } from "@/lib/seo";

const Terms = () => (
  <>
    <SEOHead
      title={TERMS_OF_SERVICE.metaTitle}
      description={TERMS_OF_SERVICE.description}
      canonical={TERMS_OF_SERVICE.slug}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Terms of service", path: TERMS_OF_SERVICE.slug },
      ]}
      schemaJson={webPageSchema({
        name: TERMS_OF_SERVICE.metaTitle,
        description: TERMS_OF_SERVICE.description,
        path: TERMS_OF_SERVICE.slug,
      })}
    />
    <LegalPage doc={TERMS_OF_SERVICE} />
  </>
);

export default Terms;
