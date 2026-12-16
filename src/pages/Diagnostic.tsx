import { DiagnosticQuiz } from "@/components/DiagnosticQuiz";
import { SEOHead } from "@/components/SEOHead";
import { FlowHeader } from "@/components/saas/FlowHeader";
import { SectionLink } from "@/components/saas/SectionLink";

const Diagnostic = () => (
  <div className="min-h-screen bg-background text-foreground">
    <SEOHead
      title="Is the Growth Monster App Right for You? | Suitability Quiz"
      description="Take the free 60-second suitability quiz. Six questions on your role, team, bottleneck and budget, then an honest plan recommendation and suitability score."
      canonical="/diagnostic"
      ogImage="https://vibe.filesafe.space/1797392340012962990/assets/d93a02a8-8d9a-4eaa-b0e7-996f44e95da0.png"
      schemaJson={{
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Growth Monster App Suitability Quiz",
        description:
          "Free six-question quiz that scores how suitable the Growth Monster App is for your role, team size, bottleneck and budget, and recommends a plan.",
        url: "https://growthmonster.org/diagnostic",
        applicationCategory: "BusinessApplication",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      }}
    />
    <FlowHeader backLabel="Back to the app" />
    <DiagnosticQuiz />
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

export default Diagnostic;
