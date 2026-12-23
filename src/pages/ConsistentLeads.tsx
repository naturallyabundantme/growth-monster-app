import { SEOHead } from "@/components/SEOHead";
import ConsistentLeadsPage from "@/components/saas/ConsistentLeadsPage";
import {
  CONSISTENT_LEADS_FAQS,
  CONSISTENT_LEADS_META,
} from "@/components/saas/consistentLeads";
import { articleSchema, faqSchema, webPageSchema } from "@/lib/seo";

const ConsistentLeads = () => (
  <>
    <SEOHead
      title={CONSISTENT_LEADS_META.title}
      description={CONSISTENT_LEADS_META.description}
      canonical={CONSISTENT_LEADS_META.path}
      ogType="article"
      breadcrumbs={[
        { name: "Home", path: "/" },
        {
          name: "Consistent leads, not a referral lottery",
          path: CONSISTENT_LEADS_META.path,
        },
      ]}
      schemaJson={[
        webPageSchema({
          name: CONSISTENT_LEADS_META.title,
          description: CONSISTENT_LEADS_META.description,
          path: CONSISTENT_LEADS_META.path,
          speakable: ["h1", "#faq"],
        }),
        articleSchema({
          headline: "Predictable client flow, not a referral lottery",
          description: CONSISTENT_LEADS_META.description,
          path: CONSISTENT_LEADS_META.path,
          datePublished: CONSISTENT_LEADS_META.published,
        }),
        faqSchema(CONSISTENT_LEADS_FAQS),
      ]}
    />
    <ConsistentLeadsPage />
  </>
);

export default ConsistentLeads;
