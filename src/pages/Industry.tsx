import { useParams } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { IndustryPage } from "@/components/saas/IndustryPage";
import { industryBySlug } from "@/components/saas/industries";
import { webPageSchema } from "@/lib/seo";
import NotFound from "./NotFound";

const Industry = () => {
  const { slug } = useParams();
  const industry = industryBySlug(slug);

  if (!industry) return <NotFound />;

  return (
    <>
      <SEOHead
        title={industry.metaTitle}
        description={industry.metaDescription}
        canonical={`/industries/${industry.slug}`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: industry.name, path: `/industries/${industry.slug}` },
        ]}
        schemaJson={[
          webPageSchema({
            name: industry.metaTitle,
            description: industry.metaDescription,
            path: `/industries/${industry.slug}`,
          }),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: industry.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          },
        ]}
      />
      <IndustryPage industry={industry} />
    </>
  );
};

export default Industry;
