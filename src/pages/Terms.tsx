import { SEOHead } from "@/components/SEOHead";
import LegalRedirect from "@/components/saas/LegalRedirect";
import { TERMS_LINK } from "@/components/saas/data";

const Terms = () => (
  <>
    <SEOHead
      title="Terms of Service | Growth Monster"
      description="Our terms of service are hosted on the Growth Monster app domain — this link takes you straight there."
      canonical="/terms"
      noIndex
    />
    <LegalRedirect href={TERMS_LINK} label="terms of service" />
  </>
);

export default Terms;
