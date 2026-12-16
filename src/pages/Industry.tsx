import { useParams } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { IndustryPage } from "@/components/saas/IndustryPage";
import { industryBySlug } from "@/components/saas/industries";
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
        schemaJson={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: industry.metaTitle,
            description: industry.metaDescription,
            url: `https://growthmonster.org/industries/${industry.slug}`,
            isPartOf: {
              "@type": "WebSite",
              name: "Growth Monster App",
              url: "https://growthmonster.org",
            },
          },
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
