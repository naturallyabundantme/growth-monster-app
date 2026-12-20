import { SuitabilitySurvey } from "@/components/saas/SuitabilitySurvey";
import { SEOHead } from "@/components/SEOHead";
import { FlowHeader } from "@/components/saas/FlowHeader";
import { SectionLink } from "@/components/saas/SectionLink";

const Survey = () => (
  <div className="min-h-screen bg-background text-foreground">
    <SEOHead
      title="Managed CRM Fit Check | Growth Monster"
      description="A 90-second fit check for Australian service businesses. Score your business against the Managed CRM offer, see the phase pricing, and book a 15-minute walkthrough."
      canonical="/survey"
      ogImage="https://vibe.filesafe.space/1797392340012962990/assets/d93a02a8-8d9a-4eaa-b0e7-996f44e95da0.png"
      schemaJson={{
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Growth Monster Managed CRM Fit Check",
        description:
          "Self-qualification quiz that scores an Australian service business against the Managed CRM offer — business type, enquiry volume, follow-up, budget and readiness — and returns a strong fit, good fit or not quite yet outcome.",
        url: "https://growthmonster.org/survey",
        applicationCategory: "BusinessApplication",
        offers: { "@type": "Offer", price: "0", priceCurrency: "AUD" },
      }}
    />
    <FlowHeader backLabel="Back to the app" />
    <SuitabilitySurvey />
    <div className="border-t border-border/40 py-8 text-center text-xs text-muted-foreground">
      <p>
        Managed CRM &amp; growth systems · All pricing in AUD, ex GST ·{" "}
        <SectionLink
          href="/#pricing"
          className="font-semibold text-primary hover:underline"
        >
          See the app plans
        </SectionLink>
      </p>
    </div>
  </div>
);

export default Survey;
