import { ArrowRight, CircleCheck, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CardGrid,
  ContentPage,
  PlanTable,
  SectionHeading,
} from "./ContentPage";
import {
  CRM_FAILURES,
  CRM_FIT,
  CRM_FOR_SERVICE_CLOSING,
  CRM_FOR_SERVICE_FAQS,
  CRM_FOR_SERVICE_HERO,
  CRM_FOR_SERVICE_RELATED,
  CRM_NEEDS,
  CRM_PLAN_CAPTION,
  CRM_PLAN_HEAD,
  CRM_PLAN_ROWS,
} from "./crmForServiceBusinesses";
import { FEATURES } from "./data";
import { APP_PRICING_LINK } from "./appPricingLink";

/**
 * `/crm-for-service-businesses` — the commercial "which CRM" page. It answers
 * the buying question first and links out to the comparison and pricing pages.
 */
export const CrmForServiceBusinessesPage = () => (
  <ContentPage
    breadcrumb="CRM for service businesses"
    eyebrow={CRM_FOR_SERVICE_HERO.eyebrow}
    icon={LayoutGrid}
    headline={CRM_FOR_SERVICE_HERO.headline}
    sub={CRM_FOR_SERVICE_HERO.sub}
    primary={CRM_FOR_SERVICE_HERO.primary}
    secondary={CRM_FOR_SERVICE_HERO.secondary}
    heroNote={CRM_FOR_SERVICE_HERO.heroNote}
    heroCard={CRM_FOR_SERVICE_HERO.heroCard}
    faqs={CRM_FOR_SERVICE_FAQS}
    faqHeading="Choosing a CRM, answered"
    related={CRM_FOR_SERVICE_RELATED}
    closing={CRM_FOR_SERVICE_CLOSING}
  >
    {/* What a service business needs */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The requirements"
          sub="Six things a CRM has to do in a business that sells time, jobs and expertise — not software seats."
        >
          What a service business{" "}
          <span className="italic text-primary">actually needs</span>
        </SectionHeading>
        <CardGrid items={CRM_NEEDS} columns={3} />
      </div>
    </section>

    {/* Why most fail */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The problem"
          sub="None of these are bad software. They are just built for a different business — and you pay for the mismatch every month."
        >
          Why most CRMs fail{" "}
          <span className="italic text-primary">a service business</span>
        </SectionHeading>
        <CardGrid items={CRM_FAILURES} />
      </div>
    </section>

    {/* What's inside */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="What's inside"
          sub="One login, one database, one bill. Every plan includes every feature — no feature paywalls, no “contact us” tier."
        >
          What's inside <span className="italic text-primary">the app</span>
        </SectionHeading>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="flex items-start gap-2.5 rounded-xl border border-border/60 bg-card px-4 py-3 shadow-sm"
            >
              <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-bold text-foreground">
                  {feature.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Pricing */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Pricing"
          sub="Four plans, in Australian dollars, ex GST. The setup work is included on the two standard plans rather than sold back to you as a project."
        >
          Priced in AUD,{" "}
          <span className="italic text-primary">setup included</span>
        </SectionHeading>
        <PlanTable
          head={CRM_PLAN_HEAD}
          rows={CRM_PLAN_ROWS}
          caption={CRM_PLAN_CAPTION}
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
            <a href="/crm-pricing-australia">
              CRM pricing in detail
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>

    {/* How it compares */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Comparison"
          sub="If you are already shortlisting, compare on the things that decide it: what is included, what is billed separately, and who does the building."
        >
          How it compares to{" "}
          <span className="italic text-primary">what you're looking at</span>
        </SectionHeading>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-border/60 bg-card p-7 shadow-sm">
            <h3 className="text-lg font-bold tracking-tight text-foreground">
              Against other CRMs, one by one
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
              Side-by-side detail on pricing, what is included, what is billed
              separately and who does the setup — plus what a stack of
              single-purpose tools actually costs you in subscriptions and
              admin.
            </p>
            <Button
              asChild
              variant="outline"
              className="mt-5 w-full rounded-full border-2 border-primary/30 font-bold hover:bg-primary/10 hover:text-primary"
            >
              <a href="/compare-crm">
                Compare CRMs
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
          <div className="flex flex-col rounded-2xl border border-border/60 bg-card p-7 shadow-sm">
            <h3 className="text-lg font-bold tracking-tight text-foreground">
              Or compare the four ways to work with us
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
              Self-serve, fully managed, built inside your business, or free in
              the Growth Portal. Same engine underneath — the difference is how
              much of the building and running you hand over.
            </p>
            <Button
              asChild
              variant="outline"
              className="mt-5 w-full rounded-full border-2 border-primary/30 font-bold hover:bg-primary/10 hover:text-primary"
            >
              <a href="/compare">
                Compare all four options
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>

    {/* Which plan */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Where to start"
          sub="Three honest recommendations, based on the size of the business rather than the size of the sale."
        >
          Which plan fits{" "}
          <span className="italic text-primary">which business</span>
        </SectionHeading>
        <CardGrid items={CRM_FIT} columns={3} />
      </div>
    </section>
  </ContentPage>
);

export default CrmForServiceBusinessesPage;
