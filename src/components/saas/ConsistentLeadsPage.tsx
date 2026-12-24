import { Repeat } from "lucide-react";
import {
  CardGrid,
  ContentPage,
  OptionGrid,
  PlanTable,
  SectionHeading,
  StepList,
} from "./ContentPage";
import {
  CONSISTENT_LEADS_CLOSING,
  CONSISTENT_LEADS_COSTS,
  CONSISTENT_LEADS_FAQS,
  CONSISTENT_LEADS_HERO,
  CONSISTENT_LEADS_MATHS_CAPTION,
  CONSISTENT_LEADS_MATHS_HEAD,
  CONSISTENT_LEADS_MATHS_ROWS,
  CONSISTENT_LEADS_OPTIONS,
  CONSISTENT_LEADS_PARTS,
  CONSISTENT_LEADS_RELATED,
  CONSISTENT_LEADS_STEPS,
} from "./consistentLeads";

/**
 * `/guides/consistent-leads-not-referrals` — the second top-of-funnel guide.
 * Includes the lead maths table, which is the part most guides leave out.
 */
export const ConsistentLeadsPage = () => (
  <ContentPage
    breadcrumb="How to get more customers"
    eyebrow={CONSISTENT_LEADS_HERO.eyebrow}
    icon={Repeat}
    headline={CONSISTENT_LEADS_HERO.headline}
    sub={CONSISTENT_LEADS_HERO.sub}
    primary={CONSISTENT_LEADS_HERO.primary}
    secondary={CONSISTENT_LEADS_HERO.secondary}
    heroNote={CONSISTENT_LEADS_HERO.heroNote}
    heroCard={CONSISTENT_LEADS_HERO.heroCard}
    faqs={CONSISTENT_LEADS_FAQS}
    faqHeading="Consistent leads, answered"
    related={CONSISTENT_LEADS_RELATED}
    closing={CONSISTENT_LEADS_CLOSING}
  >
    {/* What the lottery costs */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The problem"
          sub="A referral lottery does not look like a problem while it is working. It looks like a problem the month it stops."
        >
          What the lottery{" "}
          <span className="italic text-primary">actually costs</span>
        </SectionHeading>
        <CardGrid items={CONSISTENT_LEADS_COSTS} />
      </div>
    </section>

    {/* Four parts */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The system"
          sub="Four parts, in this order. Miss any one of them and the others stop producing work — which is why buying ads alone rarely fixes a quiet calendar."
        >
          The four parts of a{" "}
          <span className="italic text-primary">lead generation system</span>
        </SectionHeading>
        <CardGrid items={CONSISTENT_LEADS_PARTS} />
      </div>
    </section>

    {/* The maths */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The maths"
          sub="Before you buy a single lead, work out how many you actually need. It takes two minutes and it changes what you do next."
        >
          How many leads you{" "}
          <span className="italic text-primary">actually need</span>
        </SectionHeading>
        <PlanTable
          head={CONSISTENT_LEADS_MATHS_HEAD}
          rows={CONSISTENT_LEADS_MATHS_ROWS}
          caption={CONSISTENT_LEADS_MATHS_CAPTION}
        />
      </div>
    </section>

    {/* The order */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="How to build it"
          sub="Five steps, and the last one is deliberately last. Most businesses start there and then blame the channel."
        >
          Build it in <span className="italic text-primary">five steps</span>
        </SectionHeading>
        <StepList steps={CONSISTENT_LEADS_STEPS} />
      </div>
    </section>

    {/* Where the system fits */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Where the system fits"
          sub="Free, self-serve or fully managed. Same engine underneath — the difference is how much of it you build and run."
        >
          Three ways to{" "}
          <span className="italic text-primary">get it running</span>
        </SectionHeading>
        <OptionGrid items={CONSISTENT_LEADS_OPTIONS} />
      </div>
    </section>
  </ContentPage>
);

export default ConsistentLeadsPage;
