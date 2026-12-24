import { SuitabilitySurvey } from "@/components/saas/SuitabilitySurvey";
import { SEOHead } from "@/components/SEOHead";
import { FlowHeader } from "@/components/saas/FlowHeader";
import { SectionLink } from "@/components/saas/SectionLink";
import { DEFAULT_OG_IMAGE, webPageSchema } from "@/lib/seo";

const TITLE = "Managed vs Self-Serve Check | Growth Monster";
const DESCRIPTION =
  "A 90-second check for Australian service businesses: nine questions on your pain and the future state you want route you to Managed CRM or the four self-serve plans.";

const Survey = () => (
  <div className="min-h-screen bg-background text-foreground">
    <SEOHead
      title={TITLE}
      description={DESCRIPTION}
      canonical="/survey"
      ogImage={DEFAULT_OG_IMAGE}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Managed vs self-serve check", path: "/survey" },
      ]}
      schemaJson={[
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Growth Monster Managed vs Self-Serve Check",
          description:
            "Self-qualification quiz that routes an Australian service business to the done-for-you Managed CRM phases or the four self-serve plans, based on team, enquiry volume, follow-up, budget and readiness.",
          url: "https://growthmonster.app/survey",
          applicationCategory: "BusinessApplication",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "AUD" },
        },
        webPageSchema({
          name: TITLE,
          description: DESCRIPTION,
          path: "/survey",
        }),
      ]}
    />
    <FlowHeader backLabel="Back to the app" />
    <SuitabilitySurvey />
    <div className="border-t border-border/40 py-8 text-center text-xs text-muted-foreground">
      <p>
        Managed CRM &amp; growth systems · All pricing in AUD, ex GST ·{" "}
        <SectionLink
          href="/app#pricing"
          className="font-semibold text-primary hover:underline"
        >
          See the app plans
        </SectionLink>
      </p>
    </div>
  </div>
);

export default Survey;
