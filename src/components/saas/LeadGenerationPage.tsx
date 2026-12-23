import { ArrowRight, CircleCheck, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CardGrid,
  CheckList,
  ContentPage,
  PlanTable,
  SectionHeading,
} from "./ContentPage";
import {
  LEAD_GEN_CHANNELS,
  LEAD_GEN_CLOSING,
  LEAD_GEN_COST_CAPTION,
  LEAD_GEN_COST_HEAD,
  LEAD_GEN_COST_ROWS,
  LEAD_GEN_FAQS,
  LEAD_GEN_FIT,
  LEAD_GEN_HERO,
  LEAD_GEN_RELATED,
  LEAD_GEN_TRUTHS,
} from "./leadGeneration";
import { LEAD_GEN_OFFER } from "./leadGenOffer";

/**
 * `/lead-generation` — the commercial page for the lead generation intent.
 * Carries the Consistent Lead Flow offer; the full breakdown stays on
 * /managed-crm#leadgen so there is one source of truth.
 */
export const LeadGenerationPage = () => (
  <ContentPage
    breadcrumb="Lead generation"
    eyebrow={LEAD_GEN_HERO.eyebrow}
    icon={Megaphone}
    headline={LEAD_GEN_HERO.headline}
    sub={LEAD_GEN_HERO.sub}
    primary={LEAD_GEN_HERO.primary}
    secondary={LEAD_GEN_HERO.secondary}
    heroNote={LEAD_GEN_HERO.heroNote}
    heroCard={LEAD_GEN_HERO.heroCard}
    faqs={LEAD_GEN_FAQS}
    faqHeading="Lead generation, answered"
    related={LEAD_GEN_RELATED}
    closing={LEAD_GEN_CLOSING}
  >
    {/* The three channels */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The channels"
          sub="Three channels produce almost all the work in a service business. They differ in cost, speed and the kind of lead they bring — so they are not interchangeable."
        >
          The three channels that{" "}
          <span className="italic text-primary">actually work</span>
        </SectionHeading>
        <CardGrid items={LEAD_GEN_CHANNELS} columns={3} />
      </div>
    </section>

    {/* Four truths */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="What decides it"
          sub="Four things matter more than which platform you pick. Get these right and almost any channel works; get them wrong and none of them do."
        >
          What actually decides{" "}
          <span className="italic text-primary">the result</span>
        </SectionHeading>
        <CardGrid items={LEAD_GEN_TRUTHS} />
      </div>
    </section>

    {/* Consistent Lead Flow */}
    <section
      id="consistent-lead-flow"
      className="scroll-mt-24 border-b border-border/40 bg-muted/40 py-20 lg:py-24"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Done for you"
          sub="Meta lead generation and retargeting, built and managed for you, wired straight into your CRM."
        >
          Consistent Lead Flow —{" "}
          <span className="italic text-primary">managed ads</span>
        </SectionHeading>
        <div className="mx-auto max-w-4xl rounded-3xl border-2 border-primary/30 bg-card p-7 shadow-xl sm:p-9">
          <div className="flex flex-col gap-4 border-b border-border/60 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                Add-on to Reduce Marketing Overwhelm
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">
                {LEAD_GEN_OFFER.name}
              </h3>
            </div>
            <p className="text-2xl font-black tracking-tight text-foreground">
              {LEAD_GEN_OFFER.price}
            </p>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            {LEAD_GEN_OFFER.intro}
          </p>
          <CheckList items={LEAD_GEN_OFFER.included} className="mt-6" />
          <div className="mt-6 rounded-2xl border border-border/60 bg-muted/60 p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Ad spend, paid to Meta
            </p>
            <p className="mt-2 text-sm font-semibold text-foreground">
              Recommended {LEAD_GEN_OFFER.adSpend.recommended} · minimum{" "}
              {LEAD_GEN_OFFER.adSpend.minimum}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {LEAD_GEN_OFFER.adSpend.note}
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              className="h-12 rounded-full px-7 text-sm font-bold shadow-lg shadow-primary/25"
            >
              <a href="/managed-crm#leadgen">
                See the full breakdown
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
              <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              Nothing starts without a signed scope after your growth audit.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* What a month costs */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="What a month costs"
          sub="Three ways to run it, with the management fee and the ad budget shown separately — because they are two different bills."
        >
          What a month{" "}
          <span className="italic text-primary">actually costs</span>
        </SectionHeading>
        <PlanTable
          head={LEAD_GEN_COST_HEAD}
          rows={LEAD_GEN_COST_ROWS}
          caption={LEAD_GEN_COST_CAPTION}
        />
      </div>
    </section>

    {/* Fit */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Is it right for you"
          sub="Two honest lists. If you are in the second one, the audit will tell you so before you spend anything."
        >
          When managed ads{" "}
          <span className="italic text-primary">make sense</span>
        </SectionHeading>
        <CardGrid items={LEAD_GEN_FIT} />
      </div>
    </section>
  </ContentPage>
);

export default LeadGenerationPage;
