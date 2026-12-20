import { SuitabilitySurvey } from "@/components/saas/SuitabilitySurvey";
import { SEOHead } from "@/components/SEOHead";
import { FlowHeader } from "@/components/saas/FlowHeader";
import { SectionLink } from "@/components/saas/SectionLink";

const Survey = () => (
  <div className="min-h-screen bg-background text-foreground">
    <SEOHead
      title="Managed vs Self-Serve Check | Growth Monster"
      description="A 90-second check for Australian service businesses. Eight questions route you to Managed CRM (from $1,997/mo ongoing) or the four self-serve plans, with pricing and a 60-minute growth audit."
      canonical="/survey"
      ogImage="https://vibe.filesafe.space/1797392340012962990/assets/d93a02a8-8d9a-4eaa-b0e7-996f44e95da0.png"
      schemaJson={{
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Growth Monster Managed vs Self-Serve Check",
        description:
          "Self-qualification quiz that routes an Australian service business to the done-for-you Managed CRM phases or the four self-serve plans, based on team, enquiry volume, follow-up, budget and readiness.",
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
