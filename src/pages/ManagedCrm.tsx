import { SEOHead } from "@/components/SEOHead";
import ManagedCrmProposalPage from "@/components/saas/ManagedCrmProposalPage";
import { WAVING_MONSTER } from "@/components/saas/data";
import { DEFAULT_OG_IMAGE, webPageSchema } from "@/lib/seo";

const TITLE = "Managed CRM Australia | Reduce Marketing Overwhelm";
const DESCRIPTION =
  "Managed CRM and marketing automation in Australia: we build, launch and run your lead-to-booked-job engine. $2,997/mo for 90 days, then $1,997/mo.";

const ManagedCrm = () => (
  <>
    <SEOHead
      title={TITLE}
      description={DESCRIPTION}
      canonical="/managed-crm"
      ogImage={DEFAULT_OG_IMAGE}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Managed CRM & growth systems", path: "/managed-crm" },
      ]}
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
                "Months 4+ month-to-month, or a 12-month lock-in, a $12,000/year saving once the system is proven.",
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
        webPageSchema({
          name: TITLE,
          description: DESCRIPTION,
          path: "/managed-crm",
        }),
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Do I have to sign a 12-month contract?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No. Phase 1 is a flexible 90-day month-to-month launch — cancel at the end of any month. Once the system is booking jobs, you can lock in the $1,000/month discount with a 12-month term — or stay month-to-month.",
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
                text: "Meta Ads Management is $2,997/mo for the first 90 days, month-to-month, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate — plus ad spend, paid directly to Meta. Leadership Performance Coaching is $2,997/mo per leader for the first 90 days, then $1,997/mo on a 12-month term, then $1,997/mo month-to-month. All pricing is in AUD.",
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
