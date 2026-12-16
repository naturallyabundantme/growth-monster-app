import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  ArrowRight,
  RotateCcw,
  Sparkles,
  Compass,
  CheckCircle2,
  CircleCheck,
  AlertCircle,
  ClipboardCheck,
  Lock,
} from "lucide-react";
import { hasIntroAccess } from "@/lib/introAccess";
import {
  PLANS,
  INTRO_OPTIN_LINK,
  SURVEY_LINK,
  planCheckoutLink,
} from "@/components/saas/data";
import { NextStepPaths } from "@/components/saas/NextStepPaths";
import { UsageNote } from "@/components/saas/UsageDisclosure";
import { SectionLink } from "@/components/saas/SectionLink";

type PlanId = "tester" | "starter" | "professional" | "expert";

interface AnswerOption {
  label: string;
  hint?: string;
  scores: Partial<Record<PlanId, number>>;
  fit: number;
}

interface Question {
  id: string;
  title: string;
  subtitle?: string;
  options: AnswerOption[];
}

const QUESTIONS: Question[] = [
  {
    id: "role",
    title: "Which best describes your role?",
    subtitle: "The app is built for three kinds of growth people.",
    options: [
      {
        label: "Entrepreneur or founder",
        hint: "You are the whole growth team",
        scores: { tester: 2, starter: 2, professional: 1 },
        fit: 2,
      },
      {
        label: "Business development manager",
        hint: "You are measured on pipeline",
        scores: { professional: 2, expert: 1 },
        fit: 2,
      },
      {
        label: "Marketing manager",
        hint: "You need to prove campaign return",
        scores: { professional: 2, expert: 1 },
        fit: 2,
      },
      {
        label: "Operations or team lead",
        hint: "You keep the systems running",
        scores: { starter: 1, professional: 2 },
        fit: 1,
      },
    ],
  },
  {
    id: "team",
    title: "How many people will use it?",
    options: [
      {
        label: "Just me",
        scores: { tester: 3, starter: 2 },
        fit: 2,
      },
      {
        label: "2 – 5 people",
        scores: { starter: 3, professional: 1 },
        fit: 2,
      },
      {
        label: "6 – 20 people",
        scores: { professional: 3 },
        fit: 2,
      },
      {
        label: "More than 20",
        scores: { expert: 3, professional: 1 },
        fit: 2,
      },
    ],
  },
  {
    id: "stack",
    title: "How do you manage leads and follow-up today?",
    options: [
      {
        label: "Spreadsheets, inbox and memory",
        hint: "Nothing is really connected",
        scores: { tester: 2, starter: 2 },
        fit: 2,
      },
      {
        label: "A patchwork of 5+ tools",
        hint: "They do not talk to each other",
        scores: { professional: 3 },
        fit: 3,
      },
      {
        label: "One CRM, but it is not automated",
        scores: { professional: 2, expert: 1 },
        fit: 2,
      },
      {
        label: "Mostly automated already",
        scores: { expert: 3 },
        fit: 1,
      },
    ],
  },
  {
    id: "bottleneck",
    title: "What is costing you the most growth right now?",
    options: [
      {
        label: "Not enough leads",
        scores: { professional: 2, expert: 1 },
        fit: 2,
      },
      {
        label: "Leads slip through follow-up",
        scores: { starter: 2, professional: 2 },
        fit: 3,
      },
      {
        label: "Too many disconnected tools",
        scores: { professional: 3 },
        fit: 3,
      },
      {
        label: "No visibility into what is working",
        scores: { professional: 2, expert: 2 },
        fit: 3,
      },
      {
        label: "No time to build the systems",
        scores: { expert: 3 },
        fit: 2,
      },
    ],
  },
  {
    id: "budget",
    title: "What monthly software spend feels right?",
    subtitle: "Be honest — a plan you resent is a plan you cancel.",
    options: [
      {
        label: "Under $30",
        scores: { tester: 3, starter: 1 },
        fit: 2,
      },
      {
        label: "$30 – $100",
        scores: { starter: 3 },
        fit: 2,
      },
      {
        label: "$100 – $200",
        scores: { professional: 2, expert: 2 },
        fit: 2,
      },
      {
        label: "$200+",
        scores: { expert: 3 },
        fit: 1,
      },
    ],
  },
  {
    id: "help",
    title: "How much hands-on help do you want?",
    options: [
      {
        label: "I will figure it out myself",
        scores: { tester: 2, starter: 2 },
        fit: 2,
      },
      {
        label: "Give me templates and SOPs",
        scores: { starter: 2, professional: 2 },
        fit: 2,
      },
      {
        label: "I want live growth sessions",
        hint: "Expert plan, $197/mo",
        scores: { expert: 3 },
        fit: 2,
      },
    ],
  },
];

const PLAN_RANK: PlanId[] = ["expert", "professional", "starter", "tester"];

const PLAN_REASONS: Record<PlanId, string[]> = {
  tester: [
    "Cheapest way to test every CRM feature properly",
    "1 user and 1,500 contacts is enough to prove the workflow",
    "Free setup session + free custom website build included",
  ],
  starter: [
    "Room for 2 users and 3,000 contacts",
    "Every CRM feature from day one",
    "Learning Hub, Resource Library, support portal + free setup session",
  ],
  professional: [
    "10 users and 10,000 contacts",
    "Unlimited automations and full reporting",
    "Free setup session + free custom website build",
  ],
  expert: [
    "Unlimited users and contacts",
    "1 live growth session every month",
    "Priority support and lowest usage rates",
  ],
};

const MAX_FIT = QUESTIONS.length * 3;

const DiagnosticQuiz = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [selected, setSelected] = useState<number | null>(null);

  const totalSteps = QUESTIONS.length;
  const isWelcome = step === 0;
  const isResults = step > totalSteps;
  const currentQuestion = !isWelcome && !isResults ? QUESTIONS[step - 1] : null;
  const progress = Math.min(100, Math.round((step / totalSteps) * 100));

  const handleAnswer = (optionIndex: number) => {
    if (!currentQuestion) return;
    setAnswers({ ...answers, [currentQuestion.id]: optionIndex });
    setSelected(optionIndex);
    setTimeout(() => {
      setStep(step + 1);
      setSelected(null);
    }, 220);
  };

  const goBack = () => {
    const prevStep = step - 1;
    if (prevStep <= 0) {
      setStep(0);
      setSelected(null);
      return;
    }
    setStep(prevStep);
    const prevQuestion = QUESTIONS[prevStep - 1];
    setSelected(
      prevQuestion && answers[prevQuestion.id] !== undefined
        ? answers[prevQuestion.id]
        : null,
    );
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setSelected(null);
  };

  const scoreAnswers = () => {
    const planScores: Record<PlanId, number> = {
      tester: 0,
      starter: 0,
      professional: 0,
      expert: 0,
    };
    let fitPoints = 0;

    for (const [qId, optIdx] of Object.entries(answers)) {
      const question = QUESTIONS.find((q) => q.id === qId);
      const option = question?.options[optIdx];
      if (!option) continue;
      fitPoints += option.fit;
      for (const [planId, pts] of Object.entries(option.scores)) {
        planScores[planId as PlanId] += pts ?? 0;
      }
    }

    const ranked = (Object.keys(planScores) as PlanId[]).sort((a, b) => {
      if (planScores[b] !== planScores[a]) return planScores[b] - planScores[a];
      return PLAN_RANK.indexOf(a) - PLAN_RANK.indexOf(b);
    });

    return {
      planScores,
      ranked,
      fitPct: Math.round((fitPoints / MAX_FIT) * 100),
    };
  };

  /* Welcome */
  if (isWelcome) {
    return (
      <div className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-4 py-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_0%,hsl(var(--primary)/0.14),transparent)]" />
        <div className="relative z-10 max-w-2xl text-center">
          <div className="mb-8 inline-flex items-center justify-center rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            <Compass className="mr-2 h-4 w-4" />
            Growth Monster App suitability quiz
          </div>
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-foreground md:text-6xl">
            Is the app{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              right for you
            </span>
            ?
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Six questions about your role, team and bottleneck. You get a plan
            recommendation and an honest suitability score — including when the
            app is not the answer.
          </p>
          <Button
            size="lg"
            onClick={() => setStep(1)}
            className="rounded-full px-8 py-6 text-base font-bold shadow-[0_0_30px_-5px_hsl(var(--primary))] transition-all hover:shadow-[0_0_40px_-5px_hsl(var(--primary))]"
          >
            Start the quiz
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" /> 60 seconds
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-primary/50" />
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" /> No email
              required
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-primary/50" />
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" /> Honest
              recommendation
            </span>
          </div>
        </div>
      </div>
    );
  }

  /* Results */
  if (isResults) {
    const { planScores, ranked, fitPct } = scoreAnswers();
    const topId = ranked[0];
    const topPlan = PLANS.find((p) => p.id === topId) ?? PLANS[0];
    const others = ranked.slice(1, 3).map((id) => ({
      id,
      plan: PLANS.find((p) => p.id === id),
      score: planScores[id],
    }));
    const isIntro = topId === "tester" || topId === "starter";
    // Intro plans stay hidden until the visitor opts in — price included.
    const introLocked = isIntro && !hasIntroAccess();
    // Locked intro plans go to the opt-in; everything else collects payment.
    const ctaHref = introLocked ? INTRO_OPTIN_LINK : planCheckoutLink(topId);
    const ctaLabel = introLocked
      ? "Unlock intro pricing"
      : isIntro
        ? "Select plan — collect payment"
        : "Start 30-day free trial";

    const verdict =
      fitPct >= 75
        ? {
            label: "Strong suitability",
            tone: "text-primary",
            body: "The app matches how you already need to work. You are mostly missing one system to run it all from.",
          }
        : fitPct >= 50
          ? {
              label: "Good suitability",
              tone: "text-primary",
              body: "You will get value quickly, as long as you are willing to move leads and follow-up into one place.",
            }
          : {
              label: "Worth a conversation",
              tone: "text-destructive",
              body: "Software will not fix a process nobody follows. Start with the Learning Hub, or book a session before you commit.",
            };

    return (
      <div className="relative flex items-center justify-center overflow-hidden px-4 py-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_0%,hsl(var(--primary)/0.12),transparent)]" />
        <div className="relative z-10 w-full max-w-3xl">
          <div className="mb-10 text-center">
            <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 shadow-[0_0_30px_-8px_hsl(var(--primary))]">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
              Your recommended{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                plan
              </span>
            </h1>
            <p className="mx-auto max-w-xl text-lg text-muted-foreground">
              Based on your role, team size, bottleneck and budget — here is
              where we would start.
            </p>
          </div>

          {/* Suitability score */}
          <div className="mb-6 rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                Suitability score
              </span>
              <span className={`text-sm font-bold ${verdict.tone}`}>
                {fitPct}% · {verdict.label}
              </span>
            </div>
            <Progress value={fitPct} className="h-2" />
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {verdict.body}
            </p>
          </div>

          {/* Recommended plan */}
          <div className="mb-6 rounded-3xl border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-transparent p-7 shadow-lg md:p-9">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
              <Sparkles className="h-3.5 w-3.5" /> Best match
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                {topPlan.name}
              </h2>
              {introLocked ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Lock className="h-3.5 w-3.5" />
                  Pricing after opt-in
                </span>
              ) : (
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-foreground">
                    {topPlan.price}
                  </span>
                  <span className="text-sm text-muted-foreground">/month</span>
                </div>
              )}
            </div>
            <p className="mt-1 text-sm font-semibold text-primary">
              {topPlan.bestFor}
            </p>
            <ul className="mt-5 space-y-2.5">
              {PLAN_REASONS[topId].map((r) => (
                <li key={r} className="flex items-start gap-2 text-sm">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-muted-foreground">{r}</span>
                </li>
              ))}
              <li className="flex items-start gap-2 text-sm">
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-muted-foreground">
                  Learning Hub, Resource Library, support portal + free setup
                  session included
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-muted-foreground">
                  Free custom website build — ask on your setup session
                </span>
              </li>
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="rounded-full px-8 py-6 text-base font-bold shadow-[0_0_30px_-5px_hsl(var(--primary))]"
              >
                <a href={ctaHref}>
                  {ctaLabel}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-primary/25 px-8 py-6 text-base font-bold hover:bg-primary/10 hover:text-primary"
              >
                <SectionLink href="/#compare-plans">
                  Compare all plans
                </SectionLink>
              </Button>
            </div>
          </div>

          <UsageNote className="mb-6" />

          {/* Other options */}
          {others.length > 0 && (
            <div className="mb-6">
              <h3 className="mb-4 text-center text-sm font-bold uppercase tracking-wider text-muted-foreground">
                Also worth considering
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {others.map(({ id, plan }) =>
                  plan ? (
                    <SectionLink
                      key={id}
                      href="/#pricing"
                      className="group rounded-2xl border border-border/60 bg-card p-5 transition-all hover:border-primary/30 hover:shadow-md"
                    >
                      <div className="flex items-baseline justify-between">
                        <h4 className="font-bold text-foreground group-hover:text-primary">
                          {plan.name}
                        </h4>
                        {plan.locked && !hasIntroAccess() ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            <Lock className="h-3 w-3" />
                            Opt-in
                          </span>
                        ) : (
                          <span className="text-sm font-bold text-foreground">
                            {plan.price}/mo
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {plan.bestFor}
                      </p>
                    </SectionLink>
                  ) : null,
                )}
              </div>
            </div>
          )}

          {/* Honest note */}
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-border/60 bg-muted/50 p-5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              <span className="font-bold text-foreground">
                When the app is not suitable:
              </span>{" "}
              if you need a fully bespoke enterprise build, or you are not ready
              to move leads and follow-up into one system, no software will fix
              that. Start with the Learning Hub, or talk to us first.
            </p>
          </div>

          {/* Managed vs in-house paths */}
          <NextStepPaths />

          {/* Deeper survey */}
          <div className="rounded-2xl border border-border/60 bg-card p-6 text-center shadow-sm">
            <h3 className="text-lg font-bold text-foreground">
              Want a more tailored answer?
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
              The 2-minute survey looks at your industry, goals and timeline,
              then sends you a written recommendation.
            </p>
            <Button
              asChild
              variant="outline"
              className="mt-5 rounded-full border-primary/25 font-bold hover:bg-primary/10 hover:text-primary"
            >
              <a href={SURVEY_LINK}>
                <ClipboardCheck className="mr-2 h-4 w-4" />
                Take the suitability survey
              </a>
            </Button>
          </div>

          <div className="mt-8 text-center">
            <Button
              variant="ghost"
              onClick={reset}
              className="text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Retake the quiz
            </Button>
          </div>
        </div>
      </div>
    );
  }

  /* Question screen */
  return (
    <div className="relative flex items-center justify-center overflow-hidden px-4 py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_0%,hsl(var(--primary)/0.1),transparent)]" />
      <div className="relative z-10 w-full max-w-2xl">
        <div className="mb-10">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-muted-foreground">
              Question {step} of {totalSteps}
            </span>
            <span className="text-sm text-muted-foreground">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {currentQuestion && (
          <div
            key={step}
            className="animate-in fade-in slide-in-from-bottom-4 duration-300"
          >
            <h2 className="mb-3 text-2xl font-bold tracking-tight text-foreground md:text-4xl">
              {currentQuestion.title}
            </h2>
            {currentQuestion.subtitle && (
              <p className="mb-8 text-base text-muted-foreground">
                {currentQuestion.subtitle}
              </p>
            )}

            <div className="space-y-3">
              {currentQuestion.options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className={`group w-full rounded-2xl border-2 p-5 text-left transition-all duration-200 ${
                    selected === i
                      ? "scale-[0.99] border-primary bg-primary/10"
                      : "border-border/50 bg-card hover:border-primary/40 hover:bg-primary/5"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className="block text-base font-medium text-foreground">
                        {option.label}
                      </span>
                      {option.hint && (
                        <span className="mt-0.5 block text-sm text-muted-foreground">
                          {option.hint}
                        </span>
                      )}
                    </div>
                    <ArrowRight
                      className={`h-5 w-5 shrink-0 transition-all ${
                        selected === i
                          ? "text-primary"
                          : "text-muted-foreground/40 group-hover:translate-x-1 group-hover:text-primary/60"
                      }`}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 text-center">
          <Button
            variant="ghost"
            onClick={goBack}
            className="text-muted-foreground hover:text-foreground"
          >
            ← Back
          </Button>
        </div>
      </div>
    </div>
  );
};

export { DiagnosticQuiz };
export default DiagnosticQuiz;
