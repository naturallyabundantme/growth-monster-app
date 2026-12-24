import { SEOHead } from "@/components/SEOHead";
import CroPage from "@/components/saas/CroPage";
import { CRO_FAQS } from "@/components/saas/croOffer";
import { WAVING_MONSTER } from "@/components/saas/data";
import { DEFAULT_OG_IMAGE, faqSchema, webPageSchema } from "@/lib/seo";

const TITLE = "Fractional CRO for $200,000+/mo Businesses | Growth Monster";
const DESCRIPTION =
  "A fractional chief revenue officer for businesses past $200,000 a month: owns the revenue number across marketing, sales and retention, with board-ready reporting.";

const Cro = () => (
  <>
    <SEOHead
      title={TITLE}
      description={DESCRIPTION}
      canonical="/cro"
      ogImage={DEFAULT_OG_IMAGE}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Fractional CRO", path: "/cro" },
      ]}
      schemaJson={[
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Fractional CRO & Growth Partner",
          serviceType: "Fractional chief revenue officer",
          provider: {
            "@type": "Organization",
            name: "Growth Monster",
            url: "https://growthmonster.app",
            logo: WAVING_MONSTER,
          },
          areaServed: "AU",
          audience: {
            "@type": "BusinessAudience",
            name: "Service businesses at $200,000+/mo revenue (≈$2.4M ARR)",
          },
          description:
            "A fractional chief revenue officer owning the growth number across marketing, sales and retention: a 90-day revenue plan, monthly leadership cadence, board-ready reporting, forecasting and pipeline conversion audits. Scoped by engagement after a growth audit.",
        },
        webPageSchema({
          name: TITLE,
          description: DESCRIPTION,
          path: "/cro",
        }),
        faqSchema(CRO_FAQS),
      ]}
    />
    <CroPage />
  </>
);

export default Cro;
