import { SEOHead } from "@/components/SEOHead";
import LeadershipCoachingPage from "@/components/saas/LeadershipCoachingPage";
import { WAVING_MONSTER } from "@/components/saas/data";
import { LC_FAQS, LC_META } from "@/components/saas/leadershipCoachingPage";
import { faqSchema, webPageSchema } from "@/lib/seo";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Leadership Performance Coaching",
  serviceType:
    "Leadership coaching for owners and managers of Australian service businesses",
  provider: {
    "@type": "Organization",
    name: "Growth Monster",
    url: "https://growthmonster.app",
    logo: WAVING_MONSTER,
  },
  areaServed: { "@type": "Country", name: "Australia" },
  description:
    "Leadership coaching and accountability for the owner and leaders who carry the growth number: client communication, present execution, team skills and follow-through, reviewed every session. Priced per leader.",
  offers: [
    {
      "@type": "Offer",
      name: "Phase 1 — Start",
      price: "2997",
      priceCurrency: "AUD",
      availability: "https://schema.org/InStock",
      description:
        "Months 1–3, month-to-month, no lock-in, per leader. Cadence, format and focus agreed in scope before the first session.",
    },
    {
      "@type": "Offer",
      name: "Phase 2 — 12-month term",
      price: "1997",
      priceCurrency: "AUD",
      description:
        "Months 4–15, per leader, on a 12-month term — $1,000/mo lower than the Phase 1 rate.",
    },
    {
      "@type": "Offer",
      name: "Phase 3 — Ongoing",
      price: "1997",
      priceCurrency: "AUD",
      description:
        "Month 16+, per leader, rolling month-to-month with 30 days' notice.",
    },
  ],
};

const LeadershipCoaching = () => (
  <>
    <SEOHead
      title={LC_META.title}
      description={LC_META.description}
      canonical={LC_META.path}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Leadership Performance Coaching", path: LC_META.path },
      ]}
      schemaJson={[
        webPageSchema({
          name: LC_META.title,
          description: LC_META.description,
          path: LC_META.path,
          speakable: ["h1", "#faq"],
        }),
        serviceSchema,
        faqSchema(LC_FAQS),
      ]}
    />
    <LeadershipCoachingPage />
  </>
);

export default LeadershipCoaching;
