import { SEOHead } from "@/components/SEOHead";
import LegalPage from "@/components/saas/LegalPage";
import { PRIVACY_POLICY } from "@/components/saas/legalContent";
import { webPageSchema } from "@/lib/seo";

const Privacy = () => (
  <>
    <SEOHead
      title={PRIVACY_POLICY.metaTitle}
      description={PRIVACY_POLICY.description}
      canonical={PRIVACY_POLICY.slug}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Privacy policy", path: PRIVACY_POLICY.slug },
      ]}
      schemaJson={webPageSchema({
        name: PRIVACY_POLICY.metaTitle,
        description: PRIVACY_POLICY.description,
        path: PRIVACY_POLICY.slug,
      })}
    />
    <LegalPage doc={PRIVACY_POLICY} />
  </>
);

export default Privacy;
