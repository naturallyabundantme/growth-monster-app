import { ArrowRight, CircleCheck, PhoneMissed, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CardGrid,
  CheckList,
  ContentPage,
  OptionGrid,
  SectionHeading,
  StepList,
} from "./ContentPage";
import {
  SPEED_TO_LEAD_CLOSING,
  SPEED_TO_LEAD_FAQS,
  SPEED_TO_LEAD_FEATURES,
  SPEED_TO_LEAD_HERO,
  SPEED_TO_LEAD_LEAKS,
  SPEED_TO_LEAD_OPTIONS,
  SPEED_TO_LEAD_ORDER,
  SPEED_TO_LEAD_RELATED,
  SPEED_TO_LEAD_STEPS,
} from "./speedToLead";
import { APP_PRICING_LINK } from "./appPricingLink";

/**
 * `/speed-to-lead` — the leak page for businesses already generating enquiries
 * and losing them. One primary term, one CTA block, breadcrumbs.
 */
export const SpeedToLeadPage = () => (
  <ContentPage
    breadcrumb="Speed to lead"
    eyebrow={SPEED_TO_LEAD_HERO.eyebrow}
    icon={PhoneMissed}
    headline={SPEED_TO_LEAD_HERO.headline}
    sub={SPEED_TO_LEAD_HERO.sub}
    primary={SPEED_TO_LEAD_HERO.primary}
    secondary={SPEED_TO_LEAD_HERO.secondary}
    heroNote={SPEED_TO_LEAD_HERO.heroNote}
    heroCard={SPEED_TO_LEAD_HERO.heroCard}
    faqs={SPEED_TO_LEAD_FAQS}
    faqHeading="Speed to lead, answered"
    related={SPEED_TO_LEAD_RELATED}
    closing={SPEED_TO_LEAD_CLOSING}
  >
    {/* Where the leads go */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The problem"
          sub="Four places a lead disappears in a service business — and none of them show up in your marketing report."
        >
          Where the leads{" "}
          <span className="italic text-primary">actually go</span>
        </SectionHeading>
        <CardGrid items={SPEED_TO_LEAD_LEAKS} />
      </div>
    </section>

    {/* How it works */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="How it works"
          sub="Five steps, in this order. Each one is a workflow in the app, not a habit you have to remember."
        >
          How speed to lead <span className="italic text-primary">works</span>
        </SectionHeading>
        <StepList steps={SPEED_TO_LEAD_STEPS} />
      </div>
    </section>

    {/* Inside the app */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="What's inside"
          sub="Every plan includes every feature — the difference is who builds and runs it."
        >
          What it looks like{" "}
          <span className="italic text-primary">inside the app</span>
        </SectionHeading>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2">
          {SPEED_TO_LEAD_FEATURES.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-card px-4 py-3 text-sm font-semibold text-foreground shadow-sm"
            >
              <CircleCheck className="h-4 w-4 shrink-0 text-primary" />
              {feature}
            </div>
          ))}
        </div>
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
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Ways to get it running"
          sub="Same workflows, different amount of you. Pick the level of help that fits where the business is right now."
        >
          Three ways to <span className="italic text-primary">fix it</span>
        </SectionHeading>
        <OptionGrid items={SPEED_TO_LEAD_OPTIONS} />
      </div>
    </section>

    {/* The order */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The order to fix it in"
          sub="Most businesses do this backwards: they buy ads before they can answer the leads they already have."
        >
          Fix the leak{" "}
          <span className="italic text-primary">before the tap</span>
        </SectionHeading>
        <div className="mx-auto max-w-3xl rounded-2xl border border-border/60 bg-card p-7 shadow-sm">
          <CheckList items={SPEED_TO_LEAD_ORDER} />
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

export default SpeedToLeadPage;
