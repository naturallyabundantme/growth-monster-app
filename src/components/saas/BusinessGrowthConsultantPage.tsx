import { Compass, Info } from "lucide-react";
import {
  CardGrid,
  ContentPage,
  FeatureGrid,
  PlanTable,
  SectionHeading,
  StepList,
} from "./ContentPage";
import { CoachConsultantCroQuiz } from "./CoachConsultantCroQuiz";
import {
  CONSULTANT_CLOSING,
  CONSULTANT_DIFFERENT,
  CONSULTANT_FAQS,
  CONSULTANT_HERO,
  CONSULTANT_INSTALLS,
  CONSULTANT_RELATED,
  CONSULTANT_ROLES,
  CONSULTANT_ROLES_NOTE,
  CONSULTANT_STAGE_CAPTION,
  CONSULTANT_STAGE_HEAD,
  CONSULTANT_STAGE_ROWS,
  CONSULTANT_STEPS,
} from "./businessGrowthConsultant";

/**
 * `/business-growth-consultant` — the "person" bucket. One primary term, one
 * CTA block, and links down to every money page so the reader can self-select
 * the level of help instead of being sold the biggest one.
 */
export const BusinessGrowthConsultantPage = () => (
  <ContentPage
    breadcrumb="Business growth consultant"
    eyebrow={CONSULTANT_HERO.eyebrow}
    icon={Compass}
    headline={CONSULTANT_HERO.headline}
    sub={CONSULTANT_HERO.sub}
    primary={CONSULTANT_HERO.primary}
    secondary={CONSULTANT_HERO.secondary}
    heroNote={CONSULTANT_HERO.heroNote}
    heroCard={CONSULTANT_HERO.heroCard}
    faqs={CONSULTANT_FAQS}
    faqHeading="Business growth consulting, answered"
    related={CONSULTANT_RELATED}
    closing={CONSULTANT_CLOSING}
  >
    {/* Consultant vs coach vs CRO */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Consultant, coach, or neither"
          sub="The three are often sold as the same thing. They are not, and buying the wrong one is why so much consulting feels like money spent on encouragement."
        >
          Which one you actually{" "}
          <span className="italic text-primary">need</span>
        </SectionHeading>
        <CardGrid items={CONSULTANT_ROLES} columns={3} />
        <div className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border-2 border-primary/25 bg-card p-6 shadow-sm">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            {CONSULTANT_ROLES_NOTE}
          </p>
        </div>

        {/* Coach, consultant or CRO? — four questions, one recommendation */}
        <div id="coach-quiz" className="scroll-mt-24">
          <div className="mx-auto mt-14 max-w-2xl text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Four questions
            </p>
            <h3 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Coach, consultant or{" "}
              <span className="italic text-primary">CRO</span>?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Answer four questions and we will name the seat that fits — then
              you can book the growth audit and check it with us.
            </p>
          </div>
          <CoachConsultantCroQuiz />
        </div>
      </div>
    </section>

    {/* How we work */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="How we work"
          sub="Five steps, in this order. The first one is a conversation; the rest is the work."
        >
          From audit to a business that{" "}
          <span className="italic text-primary">improves itself</span>
        </SectionHeading>
        <StepList steps={CONSULTANT_STEPS} />
      </div>
    </section>

    {/* What gets installed */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="What gets installed"
          sub="The same system every time, because the leaks are the same in every service business — only the wording changes."
        >
          What a growth system{" "}
          <span className="italic text-primary">is made of</span>
        </SectionHeading>
        <FeatureGrid items={CONSULTANT_INSTALLS} />
      </div>
    </section>

    {/* What it costs by stage */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="What it costs at your stage"
          sub="A consultant should be the right spend for where the business is, not the biggest invoice it can carry."
        >
          The level of help, by{" "}
          <span className="italic text-primary">monthly revenue</span>
        </SectionHeading>
        <PlanTable
          head={CONSULTANT_STAGE_HEAD}
          rows={CONSULTANT_STAGE_ROWS}
          caption={CONSULTANT_STAGE_CAPTION}
        />
      </div>
    </section>

    {/* How this is different */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="How this is different"
          sub="Four things that separate a growth system build from a consulting retainer."
        >
          What we do <span className="italic text-primary">differently</span>
        </SectionHeading>
        <CardGrid items={CONSULTANT_DIFFERENT} />
      </div>
    </section>
  </ContentPage>
);

export default BusinessGrowthConsultantPage;
