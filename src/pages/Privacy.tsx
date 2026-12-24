import { SEOHead } from "@/components/SEOHead";
import LegalRedirect from "@/components/saas/LegalRedirect";
import { PRIVACY_LINK } from "@/components/saas/data";

const Privacy = () => (
  <>
    <SEOHead
      title="Privacy Policy | Growth Monster"
      description="Our privacy policy is hosted on the Growth Monster app domain — this link takes you straight there."
      canonical="/privacy"
      noIndex
    />
    <LegalRedirect href={PRIVACY_LINK} label="privacy policy" />
  </>
);

export default Privacy;
