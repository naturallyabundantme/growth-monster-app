import { SEOHead } from "@/components/SEOHead";
import SpeedToLeadPage from "@/components/saas/SpeedToLeadPage";
import {
  SPEED_TO_LEAD_FAQS,
  SPEED_TO_LEAD_META,
  SPEED_TO_LEAD_STEPS,
} from "@/components/saas/speedToLead";
import { faqSchema, webPageSchema } from "@/lib/seo";

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How speed to lead works",
  description:
    "Five steps to answer every enquiry in seconds and stop losing leads to slow follow-up: one record per enquiry, instant SMS and email, missed call text back, follow-up until they book, and reporting on response time.",
  totalTime: "P1D",
  step: SPEED_TO_LEAD_STEPS.map((step, index) => ({
    "@type": "HowToStep",
    position: index + 1,
    name: step.title,
    text: step.body,
  })),
};

const SpeedToLead = () => (
  <>
    <SEOHead
      title={SPEED_TO_LEAD_META.title}
      description={SPEED_TO_LEAD_META.description}
      canonical={SPEED_TO_LEAD_META.path}
      ogType="article"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Speed to lead", path: SPEED_TO_LEAD_META.path },
      ]}
      schemaJson={[
        webPageSchema({
          name: SPEED_TO_LEAD_META.title,
          description: SPEED_TO_LEAD_META.description,
          path: SPEED_TO_LEAD_META.path,
          speakable: ["h1", "#faq"],
        }),
        howToSchema,
        faqSchema(SPEED_TO_LEAD_FAQS),
      ]}
    />
    <SpeedToLeadPage />
  </>
);

export default SpeedToLead;
