import { SEOHead } from "@/components/SEOHead";
import ManagedCrmProposalPage from "@/components/saas/ManagedCrmProposalPage";
import { WAVING_MONSTER } from "@/components/saas/data";

const OG_IMAGE =
  "https://vibe.filesafe.space/1797392340012962990/assets/d93a02a8-8d9a-4eaa-b0e7-996f44e95da0.png";

const ManagedCrm = () => (
  <>
    <SEOHead
      title="Managed CRM & Growth Systems — Growth Monster"
      description="We build, launch and manage your lead-to-booked-job engine: CRM, speed-to-lead SMS, newsletters and database reactivation. $1,997/mo ongoing AUD ex GST — Phase 1 is $2,997/mo month-to-month for the first 90 days."
      canonical="/managed-crm"
      ogImage={OG_IMAGE}
      schemaJson={[
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Managed CRM & Growth Systems",
          serviceType: "Managed CRM and marketing automation",
          provider: {
            "@type": "Organization",
            name: "Growth Monster",
            url: "https://growthmonster.app",
            logo: WAVING_MONSTER,
          },
          areaServed: "AU",
          description:
            "Done-for-you CRM management, speed-to-lead SMS and email automation, newsletters and database reactivation for Australian service-based businesses.",
          offers: [
            {
              "@type": "Offer",
              name: "Phase 1 — Launch & Proof",
              price: "2997",
              priceCurrency: "AUD",
              description:
                "Months 1–3, month-to-month. CRM build, AU phone number, speed-to-lead SMS and AI, first newsletter cycle and database reactivation blast.",
            },
            {
              "@type": "Offer",
              name: "Phase 2 — 12-Month Lock-In",
              price: "1997",
              priceCurrency: "AUD",
              description:
                "Months 4–15 on a 12-month term, a $12,000/year saving once the system is proven.",
            },
            {
              "@type": "Offer",
              name: "Phase 3 — Ongoing Partnership",
              price: "1997",
              priceCurrency: "AUD",
              description:
                "Month 16+, rolling month-to-month with 30 days' notice.",
            },
          ],
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Do I have to sign a 12-month contract?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No. Phase 1 is a flexible 90-day month-to-month launch — cancel at the end of any month. Once the system is booking jobs, you can lock in a $1,000/month discount on a 12-month term.",
              },
            },
            {
              "@type": "Question",
              name: "What is included in the Managed CRM core?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Full CRM management, speed-to-lead SMS and email automations, email newsletters, SMS follow-ups and monthly database reactivation, plus one dedicated Australian phone number, standard call minutes, routine AI usage and up to 1,500 SMS segments a month.",
              },
            },
            {
              "@type": "Question",
              name: "What do the optional add-ons cost?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The Growth + Strategy Upgrade is +$1,000/mo and Meta Ads Management is +$2,000/mo plus ad spend, paid directly to Meta. All pricing is in AUD, ex GST.",
              },
            },
          ],
        },
      ]}
    />
    <ManagedCrmProposalPage />
  </>
);

export default ManagedCrm;
