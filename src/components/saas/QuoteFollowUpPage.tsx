import { ArrowRight, FileText, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CardGrid,
  CheckList,
  ContentPage,
  FeatureGrid,
  OptionGrid,
  PlanTable,
  SectionHeading,
  StepList,
} from "./ContentPage";
import {
  QUOTE_FOLLOW_UP_CADENCE_CAPTION,
  QUOTE_FOLLOW_UP_CADENCE_HEAD,
  QUOTE_FOLLOW_UP_CADENCE_ROWS,
  QUOTE_FOLLOW_UP_CLOSING,
  QUOTE_FOLLOW_UP_FAQS,
  QUOTE_FOLLOW_UP_FEATURES,
  QUOTE_FOLLOW_UP_HERO,
  QUOTE_FOLLOW_UP_LEAKS,
  QUOTE_FOLLOW_UP_OPTIONS,
  QUOTE_FOLLOW_UP_ORDER,
  QUOTE_FOLLOW_UP_RELATED,
  QUOTE_FOLLOW_UP_STEPS,
} from "./quoteFollowUp";
import { APP_PRICING_LINK } from "./appPricingLink";

/**
 * `/quote-follow-up` — the leak page for businesses whose money is sitting in
 * quotes nobody chased. One primary term, one CTA block, breadcrumbs.
 */
export const QuoteFollowUpPage = () => (
  <ContentPage
    breadcrumb="Quote follow-up"
    eyebrow={QUOTE_FOLLOW_UP_HERO.eyebrow}
    icon={FileText}
    headline={QUOTE_FOLLOW_UP_HERO.headline}
    sub={QUOTE_FOLLOW_UP_HERO.sub}
    primary={QUOTE_FOLLOW_UP_HERO.primary}
    secondary={QUOTE_FOLLOW_UP_HERO.secondary}
    heroNote={QUOTE_FOLLOW_UP_HERO.heroNote}
    heroCard={QUOTE_FOLLOW_UP_HERO.heroCard}
    faqs={QUOTE_FOLLOW_UP_FAQS}
    faqHeading="Quote follow-up, answered"
    related={QUOTE_FOLLOW_UP_RELATED}
    closing={QUOTE_FOLLOW_UP_CLOSING}
  >
    {/* Where the quotes go */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The problem"
          sub="Four ways a quote stops being a job — and none of them show up in your marketing report."
        >
          Where the quotes{" "}
          <span className="italic text-primary">actually go</span>
        </SectionHeading>
        <CardGrid items={QUOTE_FOLLOW_UP_LEAKS} />
      </div>
    </section>

    {/* The cadence */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The cadence"
          sub="Five touches over three weeks, each one carrying information rather than a nudge. It stops the moment the customer replies."
        >
          What gets sent, <span className="italic text-primary">and when</span>
        </SectionHeading>
        <PlanTable
          head={QUOTE_FOLLOW_UP_CADENCE_HEAD}
          rows={QUOTE_FOLLOW_UP_CADENCE_ROWS}
          caption={QUOTE_FOLLOW_UP_CADENCE_CAPTION}
        />
      </div>
    </section>

    {/* How it works */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="How it works"
          sub="Five steps, in this order. Each one is a workflow in the app, not a habit you have to remember."
        >
          How quote follow-up <span className="italic text-primary">works</span>
        </SectionHeading>
        <StepList steps={QUOTE_FOLLOW_UP_STEPS} />
      </div>
    </section>

    {/* Inside the app */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="What's inside"
          sub="Every plan includes every feature — the difference is who builds and runs it."
        >
          What it looks like{" "}
          <span className="italic text-primary">inside the app</span>
        </SectionHeading>
        <FeatureGrid items={QUOTE_FOLLOW_UP_FEATURES} />
        <div className="mx-auto mt-8 max-w-3xl rounded-2xl border-2 border-primary/25 bg-card p-6 text-center shadow-sm">
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-bold text-foreground">
              Plus the part most software leaves out:
            </span>{" "}
            the Learning Hub, the Process Resource Library, the 24/7 support
            portal and a self-paced onboarding guide on every plan — and a
            1-on-1 setup session plus a custom website build ($1,994 of value)
            on Expert and Professional.
          </p>
        </div>
      </div>
    </section>

    {/* Three ways */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Ways to get it running"
          sub="Same workflows, different amount of you. Pick the level of help that fits where the business is right now."
        >
          Three ways to <span className="italic text-primary">fix it</span>
        </SectionHeading>
        <OptionGrid items={QUOTE_FOLLOW_UP_OPTIONS} />
      </div>
    </section>

    {/* The order */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The order to fix it in"
          sub="Start with the quotes you have already sent. That list is money you have earned and not yet collected."
        >
          Chase the old quotes{" "}
          <span className="italic text-primary">first</span>
        </SectionHeading>
        <div className="mx-auto max-w-3xl rounded-2xl border border-border/60 bg-card p-7 shadow-sm">
          <CheckList items={QUOTE_FOLLOW_UP_ORDER} />
          <div className="mt-6 flex flex-col gap-4 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
              <Zap className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              Step one takes an afternoon. The rest of the list is what we build
              during a setup session or a managed engagement.
            </p>
            <Button
              asChild
              className="shrink-0 rounded-full font-bold shadow-lg shadow-primary/25"
            >
              <a href={APP_PRICING_LINK}>
                See the app plans
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  </ContentPage>
);

export default QuoteFollowUpPage;
