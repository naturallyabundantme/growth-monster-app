import { DiagnosticQuiz } from "@/components/DiagnosticQuiz";
import { SEOHead } from "@/components/SEOHead";
import { FlowHeader } from "@/components/saas/FlowHeader";
import { SectionLink } from "@/components/saas/SectionLink";
import { DEFAULT_OG_IMAGE, webPageSchema } from "@/lib/seo";

const TITLE = "Is the Growth Monster App Right for You? | Suitability Quiz";
const DESCRIPTION =
  "Free suitability quiz: twelve questions on your growth stage, speed to lead, database and biggest bottleneck, then an honest solution recommendation.";

const Diagnostic = () => (
  <div className="min-h-screen bg-background text-foreground">
    <SEOHead
      title={TITLE}
      description={DESCRIPTION}
      canonical="/diagnostic"
      ogImage={DEFAULT_OG_IMAGE}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Suitability quiz", path: "/diagnostic" },
      ]}
      schemaJson={[
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Growth Monster App Suitability Quiz",
          description:
            "Free twelve-question quiz that scores how suitable the Growth Monster App is for your growth stage, role, team size, speed to lead, existing database, biggest bottleneck, budget and desired future state, then recommends the right solution — self-serve plan, managed CRM, lead generation, strategy upgrade, in-house build or the free Growth Portal.",
          url: "https://growthmonster.app/diagnostic",
          applicationCategory: "BusinessApplication",
          isAccessibleForFree: true,
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "AUD",
          },
        },
        webPageSchema({
          name: TITLE,
          description: DESCRIPTION,
          path: "/diagnostic",
        }),
      ]}
    />
    <FlowHeader backLabel="Back to the app" />
    <DiagnosticQuiz />
    <div className="border-t border-border/40 py-8 text-center text-xs text-muted-foreground">
      <p>
        Growth Monster App · Intro pricing available ·{" "}
        <SectionLink
          href="/app#pricing"
          className="font-semibold text-primary hover:underline"
        >
          See all plans
        </SectionLink>
      </p>
    </div>
  </div>
);

export default Diagnostic;
