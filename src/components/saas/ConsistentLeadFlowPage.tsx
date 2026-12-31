import { Megaphone } from "lucide-react";
import {
  CardGrid,
  ContentPage,
  PlanTable,
  Prose,
  SectionHeading,
  StepList,
} from "./ContentPage";
import {
  CLF_ADSPEND_CAPTION,
  CLF_ADSPEND_HEAD,
  CLF_ADSPEND_ROWS,
  CLF_COMPARE_CAPTION,
  CLF_COMPARE_HEAD,
  CLF_COMPARE_ROWS,
  CLF_FAQS,
  CLF_FIT,
  CLF_HERO,
  CLF_INCLUDED,
  CLF_META,
  CLF_PRICING_CAPTION,
  CLF_PRICING_HEAD,
  CLF_PRICING_ROWS,
  CLF_RELATED,
  CLF_WHY,
  CLF_CLOSING,
} from "./consistentLeadFlowPage";
import { LEAD_GEN_OFFER } from "./leadGenOffer";

/**
 * The full proposal for Consistent Lead Flow — the managed Meta ads add-on.
 * Same shell as the other search-intent pages so the breadcrumbs, FAQ, related
 * links and closing CTA stay consistent across the site.
 */
export const ConsistentLeadFlowPage = () => (
  <ContentPage
    breadcrumb="Consistent Lead Flow"
    eyebrow={CLF_HERO.eyebrow}
    icon={Megaphone}
    headline={CLF_HERO.headline}
    sub={CLF_HERO.sub}
    primary={CLF_HERO.primary}
    secondary={CLF_HERO.secondary}
    heroNote={CLF_HERO.heroNote}
    heroCard={CLF_HERO.heroCard}
    faqs={CLF_FAQS}
    faqHeading="What people ask before they spend on ads"
    related={CLF_RELATED}
    closing={CLF_CLOSING}
  >
    {/* Why it runs second */}
    <section className="border-b border-border/40 py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading eyebrow="The order matters">
          Why we sell ads{" "}
          <span className="italic text-primary">second, not first</span>
        </SectionHeading>
        <Prose paragraphs={CLF_WHY} />
      </div>
    </section>

    {/* What is included */}
    <section className="border-b border-border/40 bg-muted/40 py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="What's included"
          sub="Everything below is run for you — the campaigns, the creative and the wiring into your CRM."
        >
          What Consistent Lead Flow{" "}
          <span className="italic text-primary">actually includes</span>
        </SectionHeading>
        <CardGrid items={CLF_INCLUDED} columns={3} />
      </div>
    </section>

    {/* Pricing */}
    <section className="border-b border-border/40 py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="What it costs"
          sub="One management fee, one ladder, and ad spend that never passes through us."
        >
          The management fee,{" "}
          <span className="italic text-primary">phase by phase</span>
        </SectionHeading>
        <PlanTable
          head={CLF_PRICING_HEAD}
          rows={CLF_PRICING_ROWS}
          caption={CLF_PRICING_CAPTION}
        />

        <div className="mt-14">
          <h3 className="mb-6 text-center text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
            Ad spend — what you pay Meta directly
          </h3>
          <PlanTable
            head={CLF_ADSPEND_HEAD}
            rows={CLF_ADSPEND_ROWS}
            caption={CLF_ADSPEND_CAPTION}
          />
        </div>
      </div>
    </section>

    {/* Entry ads vs Consistent Lead Flow */}
    <section className="border-b border-border/40 bg-muted/40 py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Two ways to buy ads"
          sub="Start small with one campaign, or buy the full creative and testing engine."
        >
          $100 a week, or{" "}
          <span className="italic text-primary">the full engine</span>
        </SectionHeading>
        <PlanTable
          head={CLF_COMPARE_HEAD}
          rows={CLF_COMPARE_ROWS}
          caption={CLF_COMPARE_CAPTION}
        />
      </div>
    </section>

    {/* Fit */}
    <section className="border-b border-border/40 py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Who it's for"
          sub="We would rather turn down the fee than take it from a business the ads cannot help yet."
        >
          A good fit, and{" "}
          <span className="italic text-primary">an honest no</span>
        </SectionHeading>
        <CardGrid items={CLF_FIT} />
      </div>
    </section>

    {/* How it runs */}
    <section className="border-b border-border/40 bg-muted/40 py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="How it runs"
          sub="Four steps from demo call to a campaign that is being optimised every week."
        >
          From demo call to{" "}
          <span className="italic text-primary">live campaigns</span>
        </SectionHeading>
        <StepList steps={LEAD_GEN_OFFER.steps} />
      </div>
    </section>
  </ContentPage>
);

export default ConsistentLeadFlowPage;
