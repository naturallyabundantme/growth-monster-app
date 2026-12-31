import { SEOHead } from "@/components/SEOHead";
import ConsistentLeadFlowPage from "@/components/saas/ConsistentLeadFlowPage";
import { WAVING_MONSTER } from "@/components/saas/data";
import { CLF_FAQS, CLF_META } from "@/components/saas/consistentLeadFlowPage";
import { faqSchema, webPageSchema } from "@/lib/seo";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Consistent Lead Flow — managed Meta ads",
  serviceType:
    "Meta (Facebook and Instagram) ads management for Australian service businesses",
  provider: {
    "@type": "Organization",
    name: "Growth Monster",
    url: "https://growthmonster.app",
    logo: WAVING_MONSTER,
  },
  areaServed: { "@type": "Country", name: "Australia" },
  description:
    "Managed Meta ads for Australian service businesses: campaign strategy, ad copy, static graphics and video captions, lead forms wired into the CRM, retargeting, speed-to-lead and monthly cost-per-booked-job reporting.",
  offers: [
    {
      "@type": "Offer",
      name: "Phase 1 — Launch & proof",
      price: "2997",
      priceCurrency: "AUD",
      availability: "https://schema.org/InStock",
      description:
        "Months 1–3, month-to-month, no lock-in. Campaigns built, creative made, lead forms wired into the CRM and retargeting live. Ad spend paid separately and directly to Meta.",
    },
    {
      "@type": "Offer",
      name: "Phase 2 — 12-month term (optional)",
      price: "1997",
      priceCurrency: "AUD",
      description:
        "Months 4–15. Full ongoing management at a $12,000/year saving against the Phase 1 rate. Month-to-month is also available.",
    },
    {
      "@type": "Offer",
      name: "Phase 3 — Ongoing",
      price: "1997",
      priceCurrency: "AUD",
      description: "Month 16+, rolling month-to-month with 30 days' notice.",
    },
  ],
};

const ConsistentLeadFlow = () => (
  <>
    <SEOHead
      title={CLF_META.title}
      description={CLF_META.description}
      canonical={CLF_META.path}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Consistent Lead Flow", path: CLF_META.path },
      ]}
      schemaJson={[
        webPageSchema({
          name: CLF_META.title,
          description: CLF_META.description,
          path: CLF_META.path,
          speakable: ["h1", "#faq"],
        }),
        serviceSchema,
        faqSchema(CLF_FAQS),
      ]}
    />
    <ConsistentLeadFlowPage />
  </>
);

export default ConsistentLeadFlow;
