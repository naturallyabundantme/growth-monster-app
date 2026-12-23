import { SEOHead } from "@/components/SEOHead";
import GoogleReviewsAutomationPage from "@/components/saas/GoogleReviewsAutomationPage";
import {
  GOOGLE_REVIEWS_FAQS,
  GOOGLE_REVIEWS_META,
} from "@/components/saas/googleReviewsAutomation";
import { articleSchema, faqSchema, webPageSchema } from "@/lib/seo";

const GoogleReviewsAutomation = () => (
  <>
    <SEOHead
      title={GOOGLE_REVIEWS_META.title}
      description={GOOGLE_REVIEWS_META.description}
      canonical={GOOGLE_REVIEWS_META.path}
      ogType="article"
      breadcrumbs={[
        { name: "Home", path: "/" },
        {
          name: "Google reviews automation",
          path: GOOGLE_REVIEWS_META.path,
        },
      ]}
      schemaJson={[
        webPageSchema({
          name: GOOGLE_REVIEWS_META.title,
          description: GOOGLE_REVIEWS_META.description,
          path: GOOGLE_REVIEWS_META.path,
          speakable: ["h1", "#faq"],
        }),
        articleSchema({
          headline: "Get more Google reviews, automatically",
          description: GOOGLE_REVIEWS_META.description,
          path: GOOGLE_REVIEWS_META.path,
          datePublished: GOOGLE_REVIEWS_META.published,
        }),
        faqSchema(GOOGLE_REVIEWS_FAQS),
      ]}
    />
    <GoogleReviewsAutomationPage />
  </>
);

export default GoogleReviewsAutomation;
