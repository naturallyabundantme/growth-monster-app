import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CircleCheck,
  ClipboardCheck,
  RotateCcw,
  Sparkles,
  Target,
} from "lucide-react";
import {
  DIAGNOSTIC_LINK,
  GROWTH_AUDIT_LINK,
  MANAGED_CRM_PROPOSAL_LINK,
} from "./data";
import {
  PROPOSAL_ADDONS,
  PROPOSAL_AUD_NOTE,
  PROPOSAL_PHASES,
} from "./managedCrmProposal";
import { SectionLink } from "./SectionLink";
import {
  STEPS,
  TIER_COPY,
  scoreQuiz,
  type AddOnSignal,
  type FitTier,
} from "./surveyLogic";

const TIER_ICON: Record<FitTier, typeof Target> = {
  strong: Sparkles,
  good: CalendarCheck,
  notyet: AlertCircle,
};

/**
 * Managed CRM fit check — eight questions that qualify an Australian service
 * business for the done-for-you offer before anyone gets on a call.
 */
export const SuitabilitySurvey = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const totalSteps = STEPS.length;
  const isWelcome = step === 0;
  const isResults = step > totalSteps;
  const current = !isWelcome && !isResults ? STEPS[step - 1] : null;
  const progress = Math.min(100, Math.round((step / totalSteps) * 100));

  const pickChoice = (index: number) => {
    if (!current) return;
    setAnswers((prev) => ({ ...prev, [current.id]: index }));
    setStep((s) => s + 1);
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
  };

  /* Welcome */
  if (isWelcome) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-16">
        <div className="text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
            <Target className="h-3.5 w-3.5" />
            Managed CRM fit check
          </div>
          <h1 className="mb-5 text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
            Is Managed CRM{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              right for your business
            </span>
            ?
          </h1>
          <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Eight questions on your business, enquiry volume, follow-up and
            budget. You get a straight fit score, the phase pricing, and an
            honest answer — including when this is not the right spend for you.
          </p>
          <Button
            size="lg"
            onClick={() => setStep(1)}
            className="rounded-full px-8 py-6 text-base font-bold shadow-[0_0_30px_-5px_hsl(var(--primary))]"
          >
            Start the fit check
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CircleCheck className="h-4 w-4 text-primary" /> 8 questions
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-primary/50" />
            <span className="flex items-center gap-1.5">
              <CircleCheck className="h-4 w-4 text-primary" /> 90 seconds
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-primary/50" />
            <span className="flex items-center gap-1.5">
              <CircleCheck className="h-4 w-4 text-primary" />{" "}
              {PROPOSAL_AUD_NOTE}
            </span>
          </div>
          <p className="mx-auto mt-8 max-w-lg text-xs leading-relaxed text-muted-foreground">
            Built for Australian service-based businesses — trades, home
            services, professional services, health and wellness. Managed CRM is
            a service priced separately from your Growth Monster App
            subscription.
          </p>
        </div>
      </div>
    );
  }

  /* Results */
  if (isResults) {
    const result = scoreQuiz(answers);
    const copy = TIER_COPY[result.tier];
    const Icon = TIER_ICON[result.tier];
    const showPricing = result.tier !== "notyet";
    const addOnCards = PROPOSAL_ADDONS.filter((_, i) =>
      result.addOns.includes((i === 0 ? "strategy" : "meta") as AddOnSignal),
    );

    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-16">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 shadow-[0_0_30px_-8px_hsl(var(--primary))]">
            <Icon className="h-8 w-8 text-primary" />
          </div>
          <div className="mb-3">
            <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              {copy.label}
            </span>
          </div>
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            {copy.headline}
          </h1>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-muted-foreground">
            {copy.body}
          </p>
        </div>

        {/* Fit score */}
        <div className="mb-6 rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Fit score
            </span>
            <span className="text-sm font-bold text-primary">
              {result.scorePct}% · {copy.label}
            </span>
          </div>
          <Progress value={result.scorePct} className="h-2" />
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            {result.points} of {result.maxPoints} fit points across business
            type, location, team, enquiry volume, follow-up, challenge, budget
            and readiness.
          </p>
        </div>

        {/* Why */}
        {result.blockers.length > 0 ? (
          <div className="mb-6 rounded-2xl border border-border/60 bg-muted/40 p-6">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-muted-foreground">
              What is missing
            </h2>
            <ul className="space-y-2.5">
              {result.blockers.map((blocker) => (
                <li key={blocker} className="flex items-start gap-2 text-sm">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <span className="text-muted-foreground">{blocker}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="mb-6 rounded-2xl border border-border/60 bg-muted/40 p-6">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-muted-foreground">
              What already lines up
            </h2>
            <ul className="space-y-2.5">
              {result.strengths.map((strength) => (
                <li key={strength} className="flex items-start gap-2 text-sm">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-muted-foreground">{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {showPricing ? (
          <>
            {/* Phase pricing */}
            <div className="mb-6">
              <h2 className="mb-2 text-center text-sm font-bold uppercase tracking-wider text-muted-foreground">
                What it costs
              </h2>
              <p className="mx-auto mb-5 max-w-lg text-center text-sm text-muted-foreground">
                Start month-to-month for 90 days. Once the system is booking
                jobs, the rate drops by $1,000 a month for the year ahead.
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {PROPOSAL_PHASES.map((phase) => (
                  <div
                    key={phase.id}
                    className={`flex flex-col rounded-2xl border bg-card p-5 ${
                      phase.badge === "Start here"
                        ? "border-primary/40 ring-1 ring-primary/20"
                        : "border-border/60"
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                      {phase.phase}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-foreground">
                      {phase.name}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {phase.term}
                    </p>
                    <div className="mt-3 flex items-baseline gap-1">
                      <span className="text-2xl font-black text-foreground">
                        {phase.price}
                      </span>
                      <span className="text-xs font-bold text-muted-foreground">
                        {phase.unit}
                      </span>
                    </div>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                      {phase.desc}
                    </p>
                    <p className="mt-3 border-t border-border/60 pt-2 text-[11px] leading-relaxed text-muted-foreground">
                      {phase.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Add-ons */}
            <div className="mb-6 rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
              <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                {addOnCards.length > 0
                  ? "Add-ons worth quoting on your call"
                  : "Optional add-ons"}
              </h2>
              <div className="mt-4 space-y-3">
                {PROPOSAL_ADDONS.map((addOn, i) => {
                  const signal = (i === 0 ? "strategy" : "meta") as AddOnSignal;
                  const featured = result.addOns.includes(signal);
                  return (
                    <div
                      key={addOn.name}
                      className={`rounded-xl border p-4 ${
                        featured
                          ? "border-primary/40 bg-primary/5"
                          : "border-border/60 bg-background"
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm font-bold text-foreground">
                          {addOn.name}
                        </h3>
                        <span className="text-sm font-bold text-primary">
                          {addOn.price}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {addOn.desc}
                      </p>
                      {featured && (
                        <p className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                          <Sparkles className="h-3 w-3" />
                          Your answers point here
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                {PROPOSAL_AUD_NOTE}. Ad spend is paid directly to Meta — we
                never mark it up. Managed CRM is a service priced separately
                from your app subscription.
              </p>
            </div>

            {/* CTA */}
            <div className="rounded-3xl border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-transparent p-7 shadow-lg md:p-9">
              <h2 className="text-xl font-bold text-foreground md:text-2xl">
                Book a 15-minute walkthrough
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                We will review your funnel, follow-up and numbers, then tell you
                honestly whether Phase 1 makes sense — or whether the app on its
                own is the better answer.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full px-8 py-6 text-base font-bold shadow-[0_0_30px_-5px_hsl(var(--primary))]"
                >
                  <a
                    href={GROWTH_AUDIT_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book a 15-minute walkthrough
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-primary/25 px-8 py-6 text-base font-bold hover:bg-primary/10 hover:text-primary"
                >
                  <a href={MANAGED_CRM_PROPOSAL_LINK}>See the full proposal</a>
                </Button>
              </div>
            </div>
          </>
        ) : (
          /* Not quite yet */
          <div className="rounded-3xl border border-border/60 bg-card p-7 shadow-sm md:p-9">
            <h2 className="text-xl font-bold text-foreground md:text-2xl">
              What to do instead
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Start on the app and build the system yourself with the Learning
              Hub, the Process Resource Library and the 24/7 support portal — or
              come back for a walkthrough when your enquiry volume, database or
              budget has moved. We will still be here.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="rounded-full px-8 py-6 text-base font-bold shadow-[0_0_30px_-5px_hsl(var(--primary))]"
              >
                <SectionLink href="/#pricing">
                  See the app plans
                  <ArrowRight className="ml-2 h-5 w-5" />
                </SectionLink>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-primary/25 px-8 py-6 text-base font-bold hover:bg-primary/10 hover:text-primary"
              >
                <a href={MANAGED_CRM_PROPOSAL_LINK}>
                  Read what Managed CRM includes
                </a>
              </Button>
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
          <Button
            variant="ghost"
            onClick={reset}
            className="text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Retake the fit check
          </Button>
          <a
            href={DIAGNOSTIC_LINK}
            className="text-sm font-semibold text-primary hover:underline"
          >
            Want the app plan quiz instead?
          </a>
        </div>
      </div>
    );
  }

  /* Question steps */
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-16">
      <div className="mb-10">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-muted-foreground">
            Question {step} of {totalSteps}
          </span>
          <span className="text-sm text-muted-foreground">{progress}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {current && (
        <div
          key={current.id}
          className="animate-in fade-in slide-in-from-bottom-4 duration-300"
        >
          <h1 className="mb-3 text-2xl font-bold tracking-tight text-foreground md:text-4xl">
            {current.title}
          </h1>
          {current.subtitle && (
            <p className="mb-8 text-base text-muted-foreground">
              {current.subtitle}
            </p>
          )}

          <div className="space-y-3">
            {current.choices.map((choice, i) => (
              <button
                key={choice.label}
                onClick={() => pickChoice(i)}
                className={`group flex w-full items-center justify-between gap-4 rounded-2xl border-2 p-5 text-left transition-all duration-200 ${
                  answers[current.id] === i
                    ? "border-primary bg-primary/10"
                    : "border-border/50 bg-card hover:border-primary/40 hover:bg-primary/5"
                }`}
              >
                <span>
                  <span className="block text-base font-medium text-foreground">
                    {choice.label}
                  </span>
                  {choice.hint && (
                    <span className="mt-0.5 block text-sm text-muted-foreground">
                      {choice.hint}
                    </span>
                  )}
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground/40 transition-all group-hover:translate-x-1 group-hover:text-primary/60" />
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 text-center">
        <Button
          variant="ghost"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>

      <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
        <ClipboardCheck className="h-4 w-4 text-primary" />
        Takes about 90 seconds · no obligation
      </p>
    </div>
  );
};

export default SuitabilitySurvey;
