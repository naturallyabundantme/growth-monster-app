import { SEOHead } from "@/components/SEOHead";
import QuoteFollowUpPage from "@/components/saas/QuoteFollowUpPage";
import {
  QUOTE_FOLLOW_UP_FAQS,
  QUOTE_FOLLOW_UP_META,
  QUOTE_FOLLOW_UP_STEPS,
} from "@/components/saas/quoteFollowUp";
import { faqSchema, webPageSchema } from "@/lib/seo";

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How quote follow-up automation works",
  description:
    "Five steps to stop quotes going quiet: quote from the CRM, schedule the follow-up on send, give the quote a reason to be decided, stop the sequence when they reply, and report on quote-to-win.",
  totalTime: "P1D",
  step: QUOTE_FOLLOW_UP_STEPS.map((step, index) => ({
    "@type": "HowToStep",
    position: index + 1,
    name: step.title,
    text: step.body,
  })),
};

const QuoteFollowUp = () => (
  <>
    <SEOHead
      title={QUOTE_FOLLOW_UP_META.title}
      description={QUOTE_FOLLOW_UP_META.description}
      canonical={QUOTE_FOLLOW_UP_META.path}
      ogType="article"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Quote follow-up", path: QUOTE_FOLLOW_UP_META.path },
      ]}
      schemaJson={[
        webPageSchema({
          name: QUOTE_FOLLOW_UP_META.title,
          description: QUOTE_FOLLOW_UP_META.description,
          path: QUOTE_FOLLOW_UP_META.path,
          speakable: ["h1", "#faq"],
        }),
        howToSchema,
        faqSchema(QUOTE_FOLLOW_UP_FAQS),
      ]}
    />
    <QuoteFollowUpPage />
  </>
);

export default QuoteFollowUp;
