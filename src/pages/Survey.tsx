import { SuitabilitySurvey } from "@/components/saas/SuitabilitySurvey";
import { SEOHead } from "@/components/SEOHead";
import { FlowHeader } from "@/components/saas/FlowHeader";
import { SectionLink } from "@/components/saas/SectionLink";

const Survey = () => (
  <div className="min-h-screen bg-background text-foreground">
    <SEOHead
      title="Growth Monster App Suitability Survey | Plan Recommendation"
      description="A 2-minute suitability survey on your role, team, industry, goals and timeline. Get a written plan recommendation and an honest suitability score."
      canonical="/survey"
      ogImage="https://vibe.filesafe.space/1797392340012962990/assets/d93a02a8-8d9a-4eaa-b0e7-996f44e95da0.png"
      schemaJson={{
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Growth Monster App Suitability Survey",
        description:
          "Two-minute suitability survey that recommends a Growth Monster App plan based on role, team size, industry, goals and timeline.",
        url: "https://growthmonster.org/survey",
        applicationCategory: "BusinessApplication",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      }}
    />
    <FlowHeader backLabel="Back to the app" />
    <SuitabilitySurvey />
    <div className="border-t border-border/40 py-8 text-center text-xs text-muted-foreground">
      <p>
        Growth Monster App · Intro pricing available ·{" "}
        <SectionLink
          href="/#pricing"
          className="font-semibold text-primary hover:underline"
        >
          See all plans
        </SectionLink>
      </p>
    </div>
  </div>
);

export default Survey;
