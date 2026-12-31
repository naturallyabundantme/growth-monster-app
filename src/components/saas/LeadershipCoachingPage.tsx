import { Users } from "lucide-react";
import {
  CardGrid,
  CheckList,
  ContentPage,
  PlanTable,
  Prose,
  SectionHeading,
} from "./ContentPage";
import {
  LC_COVERS,
  LC_FAQS,
  LC_FIT,
  LC_HERO,
  LC_PRICING_CAPTION,
  LC_PRICING_HEAD,
  LC_PRICING_ROWS,
  LC_RELATED,
  LC_WHY,
  LC_CLOSING,
} from "./leadershipCoachingPage";
import { LEADERSHIP_COACHING } from "./leadershipCoaching";

/**
 * The full proposal for Leadership Performance Coaching — the optional add-on
 * for the owner and leaders who carry the growth number.
 */
export const LeadershipCoachingPage = () => (
  <ContentPage
    breadcrumb="Leadership Performance Coaching"
    eyebrow={LC_HERO.eyebrow}
    icon={Users}
    headline={LC_HERO.headline}
    sub={LC_HERO.sub}
    primary={LC_HERO.primary}
    secondary={LC_HERO.secondary}
    heroNote={LC_HERO.heroNote}
    heroCard={LC_HERO.heroCard}
    faqs={LC_FAQS}
    faqHeading="What people ask before they start coaching"
    related={LC_RELATED}
    closing={LC_CLOSING}
  >
    {/* Why leadership is the constraint */}
    <section className="border-b border-border/40 py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading eyebrow="Why this exists">
          The system works.{" "}
          <span className="italic text-primary">
            The people are the constraint.
          </span>
        </SectionHeading>
        <Prose paragraphs={LC_WHY} />
      </div>
    </section>

    {/* What each session covers */}
    <section className="border-b border-border/40 bg-muted/40 py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="What it covers"
          sub="Four things, worked on in every session — not a curriculum you complete and file away."
        >
          What each session{" "}
          <span className="italic text-primary">actually works on</span>
        </SectionHeading>
        <CardGrid items={LC_COVERS} />
      </div>
    </section>

    {/* Pricing */}
    <section className="border-b border-border/40 py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="What it costs"
          sub="Priced per leader, on the same ladder as the managed service — month-to-month to start."
        >
          The price, <span className="italic text-primary">per leader</span>
        </SectionHeading>
        <PlanTable
          head={LC_PRICING_HEAD}
          rows={LC_PRICING_ROWS}
          caption={LC_PRICING_CAPTION}
        />
      </div>
    </section>

    {/* Fit */}
    <section className="border-b border-border/40 bg-muted/40 py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Who it's for"
          sub="Coaching is the right layer once the engine runs. Before that, it is an expensive way to avoid fixing the leak."
        >
          A good fit, and{" "}
          <span className="italic text-primary">an honest no</span>
        </SectionHeading>
        <CardGrid items={LC_FIT} />
      </div>
    </section>

    {/* What is not included */}
    <section className="border-b border-border/40 py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <SectionHeading eyebrow="Scope">
          What is <span className="italic text-primary">not</span> included
        </SectionHeading>
        <div className="mx-auto max-w-3xl rounded-2xl border border-border/60 bg-card p-7 shadow-sm">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {LEADERSHIP_COACHING.notIncluded}
          </p>
          <CheckList items={LEADERSHIP_COACHING.bullets} className="mt-5" />
          <p className="mt-5 border-t border-border/60 pt-4 text-xs leading-relaxed text-muted-foreground">
            {LEADERSHIP_COACHING.note}
          </p>
        </div>
      </div>
    </section>
  </ContentPage>
);

export default LeadershipCoachingPage;
