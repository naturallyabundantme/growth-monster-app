import { ArrowRight, Star, Zap } from "lucide-react";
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
  GOOGLE_REVIEWS_CLOSING,
  GOOGLE_REVIEWS_FAQS,
  GOOGLE_REVIEWS_FEATURES,
  GOOGLE_REVIEWS_HERO,
  GOOGLE_REVIEWS_OPTIONS,
  GOOGLE_REVIEWS_ORDER,
  GOOGLE_REVIEWS_RELATED,
  GOOGLE_REVIEWS_STEPS,
  GOOGLE_REVIEWS_TIMING_CAPTION,
  GOOGLE_REVIEWS_TIMING_HEAD,
  GOOGLE_REVIEWS_TIMING_ROWS,
  GOOGLE_REVIEWS_WHY,
} from "./googleReviewsAutomation";
import { APP_PRICING_LINK } from "./appPricingLink";

/**
 * `/google-reviews-automation` — the trust page. Reviews are the cheapest
 * marketing a service business has; the ask is the part everyone forgets.
 */
export const GoogleReviewsAutomationPage = () => (
  <ContentPage
    breadcrumb="Google reviews automation"
    eyebrow={GOOGLE_REVIEWS_HERO.eyebrow}
    icon={Star}
    headline={GOOGLE_REVIEWS_HERO.headline}
    sub={GOOGLE_REVIEWS_HERO.sub}
    primary={GOOGLE_REVIEWS_HERO.primary}
    secondary={GOOGLE_REVIEWS_HERO.secondary}
    heroNote={GOOGLE_REVIEWS_HERO.heroNote}
    heroCard={GOOGLE_REVIEWS_HERO.heroCard}
    faqs={GOOGLE_REVIEWS_FAQS}
    faqHeading="Google reviews, answered"
    related={GOOGLE_REVIEWS_RELATED}
    closing={GOOGLE_REVIEWS_CLOSING}
  >
    {/* Why reviews */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Why it matters"
          sub="Reviews are not a vanity metric. They decide whether you appear in the local results, whether you get the click, and whether you get the quote."
        >
          Why reviews{" "}
          <span className="italic text-primary">do the selling</span>
        </SectionHeading>
        <CardGrid items={GOOGLE_REVIEWS_WHY} />
      </div>
    </section>

    {/* The timing */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The timing"
          sub="A request after every completed job, one reminder, and a private path for anyone who is not happy."
        >
          What gets sent, <span className="italic text-primary">and when</span>
        </SectionHeading>
        <PlanTable
          head={GOOGLE_REVIEWS_TIMING_HEAD}
          rows={GOOGLE_REVIEWS_TIMING_ROWS}
          caption={GOOGLE_REVIEWS_TIMING_CAPTION}
        />
      </div>
    </section>

    {/* How it works */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="How it works"
          sub="Five steps, in this order. The private feedback path comes before you scale the ask — protect the rating first."
        >
          How it <span className="italic text-primary">works</span>
        </SectionHeading>
        <StepList steps={GOOGLE_REVIEWS_STEPS} />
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
        <FeatureGrid items={GOOGLE_REVIEWS_FEATURES} />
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
        <OptionGrid items={GOOGLE_REVIEWS_OPTIONS} />
      </div>
    </section>

    {/* The order */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The order to fix it in"
          sub="The profile comes first. A perfect request flow pointing at an unfinished Google Business Profile collects nothing."
        >
          Fix the profile{" "}
          <span className="italic text-primary">before the ask</span>
        </SectionHeading>
        <div className="mx-auto max-w-3xl rounded-2xl border border-border/60 bg-card p-7 shadow-sm">
          <CheckList items={GOOGLE_REVIEWS_ORDER} />
          <div className="mt-6 flex flex-col gap-4 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
              <Zap className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              Steps one and two take an afternoon. The rest is what we build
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

export default GoogleReviewsAutomationPage;
