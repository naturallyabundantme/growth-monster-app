import { ArrowRight, CircleCheck, Users } from "lucide-react";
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
  MORE_CLIENTS_CLOSING,
  MORE_CLIENTS_FAQS,
  MORE_CLIENTS_HERO,
  MORE_CLIENTS_OPTIONS,
  MORE_CLIENTS_ORDER,
  MORE_CLIENTS_RELATED,
  MORE_CLIENTS_SOURCES,
  MORE_CLIENTS_THIS_WEEK,
  MORE_CLIENTS_WHY,
} from "./howToGetMoreClients";
import { GROWTH_PORTAL_LINK } from "./portalLinks";

/**
 * `/guides/how-to-get-more-clients` — the top-of-funnel guide. It diagnoses the
 * problem and hands over free next steps; the paid options come last.
 */
export const HowToGetMoreClientsPage = () => (
  <ContentPage
    breadcrumb="How to get more clients"
    eyebrow={MORE_CLIENTS_HERO.eyebrow}
    icon={Users}
    headline={MORE_CLIENTS_HERO.headline}
    sub={MORE_CLIENTS_HERO.sub}
    primary={MORE_CLIENTS_HERO.primary}
    secondary={MORE_CLIENTS_HERO.secondary}
    heroNote={MORE_CLIENTS_HERO.heroNote}
    heroCard={MORE_CLIENTS_HERO.heroCard}
    faqs={MORE_CLIENTS_FAQS}
    faqHeading="Getting clients, answered"
    related={MORE_CLIENTS_RELATED}
    closing={MORE_CLIENTS_CLOSING}
  >
    {/* Why referrals dry up */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The problem"
          sub="Referrals are not the problem — relying on them is. Four things happen in a business that only has one source of new work."
        >
          Why referrals <span className="italic text-primary">dry up</span>
        </SectionHeading>
        <CardGrid items={MORE_CLIENTS_WHY} />
      </div>
    </section>

    {/* Five sources */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The five sources"
          sub="Almost every new client in a service business comes from one of these. Most businesses are using one, and wondering why the calendar is unpredictable."
        >
          The five sources of{" "}
          <span className="italic text-primary">new clients</span>
        </SectionHeading>
        <CardGrid items={MORE_CLIENTS_SOURCES} columns={3} />
      </div>
    </section>

    {/* The order */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The order to build them in"
          sub="Doing these in the wrong order is why people conclude marketing does not work. Each step makes the next one cheaper."
        >
          Build them in <span className="italic text-primary">this order</span>
        </SectionHeading>
        <StepList steps={MORE_CLIENTS_ORDER} />
      </div>
    </section>

    {/* This week */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Start this week"
          sub="Five things you can do before Monday without spending a dollar. None of them need a new tool."
        >
          What to do <span className="italic text-primary">this week</span>
        </SectionHeading>
        <div className="mx-auto max-w-3xl rounded-2xl border border-border/60 bg-card p-7 shadow-sm">
          <CheckList items={MORE_CLIENTS_THIS_WEEK} />
          <div className="mt-6 flex flex-col gap-4 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
              <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              The templates, scripts and SOPs for all five are free in the
              Growth Portal — no card, no plan.
            </p>
            <Button
              asChild
              className="shrink-0 rounded-full font-bold shadow-lg shadow-primary/25"
            >
              <a
                href={GROWTH_PORTAL_LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                Start free
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>

    {/* Where the app fits */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Where the system fits"
          sub="Three honest options, from free to fully managed. The right one depends on how much of this you want to build yourself."
        >
          Three ways to{" "}
          <span className="italic text-primary">get it running</span>
        </SectionHeading>
        <OptionGrid items={MORE_CLIENTS_OPTIONS} />
      </div>
    </section>
  </ContentPage>
);

export default HowToGetMoreClientsPage;
