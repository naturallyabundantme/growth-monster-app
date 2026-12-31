import { ArrowRight, Calculator, CircleCheck, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CardGrid,
  CheckList,
  ContentPage,
  PlanTable,
  SectionHeading,
} from "./ContentPage";
import {
  CRM_PRICING_CAPTION,
  CRM_PRICING_CLOSING,
  CRM_PRICING_FAQS,
  CRM_PRICING_HEAD,
  CRM_PRICING_HERO,
  CRM_PRICING_MANAGED,
  CRM_PRICING_PAYG,
  CRM_PRICING_RELATED,
  CRM_PRICING_ROWS,
  CRM_PRICING_SETUP,
  CRM_PRICING_WHY,
} from "./crmPricingAustralia";
import { PaygEstimator } from "./PaygEstimator";
import { PAY_PER_USE_LINK } from "./data";
import { APP_PRICING_LINK } from "./appPricingLink";

/**
 * `/crm-pricing-australia` — the pricing page. It states the number, states
 * what is not in the number, and lets people estimate their own usage.
 */
export const CrmPricingAustraliaPage = () => (
  <ContentPage
    breadcrumb="CRM pricing Australia"
    eyebrow={CRM_PRICING_HERO.eyebrow}
    icon={Receipt}
    headline={CRM_PRICING_HERO.headline}
    sub={CRM_PRICING_HERO.sub}
    primary={CRM_PRICING_HERO.primary}
    secondary={CRM_PRICING_HERO.secondary}
    heroNote={CRM_PRICING_HERO.heroNote}
    heroCard={CRM_PRICING_HERO.heroCard}
    faqs={CRM_PRICING_FAQS}
    faqHeading="Pricing, answered"
    related={CRM_PRICING_RELATED}
    closing={CRM_PRICING_CLOSING}
  >
    {/* The four plans */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The plans"
          sub="Four plans, one product. Every feature is on every plan — the difference is users, contacts, onboarding and the rate you pay for usage."
        >
          The four plans,{" "}
          <span className="italic text-primary">side by side</span>
        </SectionHeading>
        <PlanTable
          head={CRM_PRICING_HEAD}
          rows={CRM_PRICING_ROWS}
          caption={CRM_PRICING_CAPTION}
        />
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            asChild
            className="h-12 rounded-full px-7 text-sm font-bold shadow-lg shadow-primary/25"
          >
            <a href={APP_PRICING_LINK}>
              See the app plans
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-12 rounded-full border-2 border-primary/30 px-7 text-sm font-bold hover:bg-primary/10 hover:text-primary"
          >
            <a
              href={PAY_PER_USE_LINK}
              target="_blank"
              rel="noopener noreferrer"
            >
              Current usage rates
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>

    {/* What is not included */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The honest bit"
          sub="The plan price covers the software. Anything that costs real money to send or run is billed at published rates — so nothing is bundled into a fake “unlimited” promise."
        >
          What is <span className="italic text-primary">not</span> in the plan
          price
        </SectionHeading>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-border/60 bg-card p-7 shadow-sm">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Receipt className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold tracking-tight text-foreground">
              Billed Pay As You Go (PAYG)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Itemised on your monthly invoice, at published rates. Expert pays
              standard rates; Professional unlocks the lowest.
            </p>
            <CheckList items={CRM_PRICING_PAYG} className="mt-4" />
          </div>
          <div className="rounded-2xl border border-primary/25 bg-card p-7 shadow-sm">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <CircleCheck className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold tracking-tight text-foreground">
              Ad spend is never marked up
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              If you run managed Meta campaigns, the ad budget goes straight to
              the platform. We charge for the management, not a percentage of
              your media.
            </p>
            <CheckList
              items={[
                "Consistent Lead Flow: $2,997/mo for the first 90 days, then $1,997/mo",
                "Recommended ad spend $100/day, paid directly to Meta",
                "No percentage-of-spend fee, no rebilling surprises",
                "Ad spend stays in your own Meta account, under your control",
              ]}
              className="mt-4"
            />
            <Button
              asChild
              variant="outline"
              className="mt-5 w-full rounded-full border-2 border-primary/30 font-bold hover:bg-primary/10 hover:text-primary"
            >
              <a href="/#leadgen">
                See the lead generation offer
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>

    {/* Why AUD */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Why it matters"
          sub="Three reasons the currency and the pricing model change the real cost — not just the sticker price."
        >
          Why AUD pricing <span className="italic text-primary">matters</span>
        </SectionHeading>
        <CardGrid items={CRM_PRICING_WHY} columns={3} />
      </div>
    </section>

    {/* Setup value */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Setup included"
          sub="Most platforms charge for onboarding as a separate project. On the two standard plans it is inside the monthly price."
        >
          What the setup is{" "}
          <span className="italic text-primary">actually worth</span>
        </SectionHeading>
        <div className="mx-auto max-w-3xl rounded-3xl border-2 border-primary/25 bg-card p-7 shadow-xl shadow-primary/10 sm:p-9">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                Expert &amp; Professional only
              </p>
              <p className="mt-2 text-4xl font-black tracking-tight text-foreground">
                $1,994
              </p>
              <p className="text-sm font-semibold text-muted-foreground">
                of setup value, included in the plan
              </p>
            </div>
            <div className="rounded-2xl bg-muted/60 px-5 py-4 text-sm font-semibold text-foreground">
              $997 onboarding
              <span className="mx-2 text-muted-foreground">+</span>
              $997 website
            </div>
          </div>
          <CheckList
            items={CRM_PRICING_SETUP}
            className="mt-6 border-t border-border/60 pt-6"
          />
          <Button
            asChild
            className="mt-6 w-full rounded-full font-bold shadow-lg shadow-primary/25"
          >
            <a href={APP_PRICING_LINK}>
              See the app plans
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>

    {/* Managed */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl rounded-3xl border border-border/60 bg-card p-7 shadow-sm sm:p-9">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            {CRM_PRICING_MANAGED.eyebrow}
          </p>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              {CRM_PRICING_MANAGED.title}
            </h2>
            <p className="text-3xl font-black tracking-tight text-foreground">
              {CRM_PRICING_MANAGED.price}
            </p>
          </div>
          <p className="mt-1 text-xs font-semibold text-muted-foreground">
            {CRM_PRICING_MANAGED.priceNote}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {CRM_PRICING_MANAGED.body}
          </p>
          <CheckList items={CRM_PRICING_MANAGED.bullets} className="mt-4" />
          <Button
            asChild
            variant="outline"
            className="mt-6 w-full rounded-full border-2 border-primary/30 font-bold hover:bg-primary/10 hover:text-primary sm:w-auto sm:px-8"
          >
            <a href={CRM_PRICING_MANAGED.href}>
              {CRM_PRICING_MANAGED.cta}
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>

    {/* Estimator */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Your real number"
          sub="Plan price plus usage is the number that matters. Move the sliders to a typical month for your business."
        >
          Work out your{" "}
          <span className="italic text-primary">monthly cost</span>
        </SectionHeading>
        <div className="mx-auto max-w-4xl">
          <div className="mb-4 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
            <Calculator className="h-4 w-4 text-primary" />
            Pay As You Go estimator
          </div>
          <PaygEstimator />
        </div>
      </div>
    </section>
  </ContentPage>
);

export default CrmPricingAustraliaPage;
