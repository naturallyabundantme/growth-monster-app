import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  CircleCheck,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  Lock,
} from "lucide-react";
import { hasIntroAccess } from "@/lib/introAccess";
import {
  postTrackingEvent,
  getTrackingSessionId,
  TRACKING_IDS,
  isValidNameAndEmail,
  HONEYPOT_FIELD,
  isHoneypotFilled,
} from "@/lib/tracking";
import { PLANS, SIGNUP_LINK, INTRO_OPTIN_LINK, DIAGNOSTIC_LINK } from "./data";
import { NextStepPaths } from "./NextStepPaths";
import { UsageNote } from "./UsageDisclosure";
import { SectionLink } from "./SectionLink";

type PlanId = "tester" | "starter" | "professional" | "expert";

const PLAN_RANK: PlanId[] = ["expert", "professional", "starter", "tester"];

const PLAN_REASONS: Record<PlanId, string> = {
  tester:
    "The cheapest way to test every CRM feature properly. One user, 1,500 contacts, plus a free setup session and a free custom website build.",
  starter:
    "Room for two users and 3,000 contacts, with every CRM feature plus the Learning Hub, Resource Library, support portal, free setup session and free custom website build from day one.",
  professional:
    "Built for a real team: 10 users, 10,000 contacts, unlimited automations, full reporting, a free setup session and a free custom website build.",
  expert:
    "Unlimited users and contacts, priority support, lowest usage rates and one live growth session every month.",
};

interface Choice {
  label: string;
  scores: Partial<Record<PlanId, number>>;
  fit: number;
}

interface SurveyStep {
  id: string;
  title: string;
  subtitle?: string;
  kind: "choice" | "text";
  placeholder?: string;
  choices?: Choice[];
}

const STEPS: SurveyStep[] = [
  {
    id: "role",
    title: "Which role best describes you?",
    subtitle: "We tailor the recommendation to how you actually work.",
    kind: "choice",
    choices: [
      {
        label: "Entrepreneur / founder",
        scores: { tester: 2, starter: 2, professional: 1 },
        fit: 2,
      },
      {
        label: "Business development manager",
        scores: { professional: 2, expert: 1 },
        fit: 2,
      },
      {
        label: "Marketing manager",
        scores: { professional: 2, expert: 1 },
        fit: 2,
      },
      {
        label: "Operations / team lead",
        scores: { starter: 1, professional: 2 },
        fit: 1,
      },
      { label: "Other", scores: { starter: 1, professional: 1 }, fit: 1 },
    ],
  },
  {
    id: "team",
    title: "How many people will use the app?",
    kind: "choice",
    choices: [
      { label: "Just me", scores: { tester: 3, starter: 2 }, fit: 2 },
      { label: "2-5 people", scores: { starter: 3, professional: 1 }, fit: 2 },
      { label: "6-20 people", scores: { professional: 3 }, fit: 2 },
      { label: "More than 20", scores: { expert: 3, professional: 1 }, fit: 2 },
    ],
  },
  {
    id: "industry",
    title: "What industry are you in?",
    subtitle:
      "Optional, but it helps us point you at the right templates and SOPs.",
    kind: "text",
    placeholder: "e.g. professional services, real estate, coaching, trades",
  },
  {
    id: "goal",
    title: "What is the number one outcome you want?",
    kind: "choice",
    choices: [
      {
        label: "More qualified leads",
        scores: { professional: 2, expert: 1 },
        fit: 2,
      },
      {
        label: "Better follow-up and conversion",
        scores: { starter: 2, professional: 2 },
        fit: 3,
      },
      {
        label: "Replace disconnected tools",
        scores: { professional: 3 },
        fit: 3,
      },
      {
        label: "Clear reporting and visibility",
        scores: { professional: 2, expert: 2 },
        fit: 3,
      },
      {
        label: "Build systems without hiring",
        scores: { expert: 3 },
        fit: 2,
      },
    ],
  },
  {
    id: "timeline",
    title: "When would you want this running?",
    kind: "choice",
    choices: [
      { label: "This week", scores: { professional: 1, expert: 2 }, fit: 3 },
      { label: "This month", scores: { starter: 1, professional: 2 }, fit: 3 },
      { label: "Next quarter", scores: { starter: 2, tester: 1 }, fit: 2 },
      { label: "Just researching", scores: { tester: 3 }, fit: 1 },
    ],
  },
  {
    id: "budget",
    title: "What monthly software spend feels right?",
    subtitle: "A plan you resent is a plan you cancel — be honest.",
    kind: "choice",
    choices: [
      { label: "Under $30", scores: { tester: 3, starter: 1 }, fit: 2 },
      { label: "$30-$100", scores: { starter: 3 }, fit: 2 },
      { label: "$100-$200", scores: { professional: 2, expert: 2 }, fit: 2 },
      { label: "$200+", scores: { expert: 3 }, fit: 1 },
    ],
  },
];

const MAX_FIT = STEPS.filter((s) => s.kind === "choice").length * 3;

const CUSTOM_FIELD_IDS = {
  role: "FFOouDSz81yq8jm7TS1y",
  team: "3AZRt29s2tCoJHm7LZgA",
  industry: "nExVzQDVmIH31DdNp7Wv",
  goal: "t2NDWEGt1Lb39BkzClE1",
  timeline: "jPb5L9KsuE7MM4VMPU5Y",
  budget: "bbnYhtnk03MIAK48GQzr",
  plan: "7drrP1omLf3LLO4oQqzd",
  fitScore: "FqBNRgX5zgoPsnC0TUUD",
};

const CUSTOM_FIELD_LABELS = {
  role: "Role",
  team: "Team Size",
  industry: "Industry",
  goal: "Primary Goal",
  timeline: "Implementation Timeline",
  budget: "Monthly Budget",
  plan: "Recommended Plan",
  fitScore: "Suitability Score",
};

export const SuitabilitySurvey = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [industry, setIndustry] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const totalSteps = STEPS.length;
  const isContact = step === totalSteps;
  const isDone = step > totalSteps;
  const current = step < totalSteps ? STEPS[step] : null;
  const progress = Math.min(100, Math.round((step / totalSteps) * 100));

  const scoreAnswers = () => {
    const planScores: Record<PlanId, number> = {
      tester: 0,
      starter: 0,
      professional: 0,
      expert: 0,
    };
    let fitPoints = 0;

    for (const [stepId, choiceIdx] of Object.entries(answers)) {
      const surveyStep = STEPS.find((s) => s.id === stepId);
      const choice = surveyStep?.choices?.[choiceIdx];
      if (!choice) continue;
      fitPoints += choice.fit;
      for (const [planId, pts] of Object.entries(choice.scores)) {
        planScores[planId as PlanId] += pts ?? 0;
      }
    }

    const ranked = (Object.keys(planScores) as PlanId[]).sort((a, b) => {
      if (planScores[b] !== planScores[a]) return planScores[b] - planScores[a];
      return PLAN_RANK.indexOf(a) - PLAN_RANK.indexOf(b);
    });

    return {
      ranked,
      fitPct: Math.round((fitPoints / MAX_FIT) * 100),
    };
  };

  const pickChoice = (index: number) => {
    if (!current) return;
    setAnswers((prev) => ({ ...prev, [current.id]: index }));
    setStep((s) => s + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (isHoneypotFilled(honeypot)) {
      setSubmitted(true);
      setStep(totalSteps + 1);
      return;
    }

    if (!isValidNameAndEmail(name, email)) {
      setError("Please add your name and a valid email address.");
      return;
    }

    const { ranked, fitPct } = scoreAnswers();
    const topPlan = PLANS.find((p) => p.id === ranked[0]) ?? PLANS[0];
    const label = (id: string) => {
      const surveyStep = STEPS.find((s) => s.id === id);
      const idx = answers[id];
      return surveyStep?.choices?.[idx]?.label ?? "";
    };

    const trimmedName = name.trim();
    const firstSpace = trimmedName.indexOf(" ");
    const firstName =
      firstSpace === -1 ? trimmedName : trimmedName.slice(0, firstSpace);
    const lastName = firstSpace === -1 ? "" : trimmedName.slice(firstSpace + 1);

    postTrackingEvent(
      {
        type: "external_form_submission",
        timestamp: Date.now(),
        formId: "app-fit-survey",
        formData: {
          first_name: firstName,
          last_name: lastName,
          email: email.trim(),
        },
        formLabels: {
          first_name: "First Name",
          last_name: "Last Name",
          email: "Email Address",
        },
        url: window.location.href,
        title: document.title,
        path: window.location.pathname,
        trackingId: TRACKING_IDS.trackingId,
        locationId: TRACKING_IDS.locationId,
        projectId: TRACKING_IDS.projectId,
        sessionId: getTrackingSessionId(),
        properties: {
          deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
            ? "mobile"
            : "desktop",
          source: "ai_studio",
          projectId: TRACKING_IDS.projectId,
          formName: "App Suitability Survey",
        },
      },
      {
        customFields: {
          [CUSTOM_FIELD_IDS.role]: {
            value: label("role"),
            label: CUSTOM_FIELD_LABELS.role,
          },
          [CUSTOM_FIELD_IDS.team]: {
            value: label("team"),
            label: CUSTOM_FIELD_LABELS.team,
          },
          [CUSTOM_FIELD_IDS.industry]: {
            value: industry.trim() || undefined,
            label: CUSTOM_FIELD_LABELS.industry,
          },
          [CUSTOM_FIELD_IDS.goal]: {
            value: label("goal"),
            label: CUSTOM_FIELD_LABELS.goal,
          },
          [CUSTOM_FIELD_IDS.timeline]: {
            value: label("timeline"),
            label: CUSTOM_FIELD_LABELS.timeline,
          },
          [CUSTOM_FIELD_IDS.budget]: {
            value: label("budget"),
            label: CUSTOM_FIELD_LABELS.budget,
          },
          [CUSTOM_FIELD_IDS.plan]: {
            value: topPlan.name,
            label: CUSTOM_FIELD_LABELS.plan,
          },
          [CUSTOM_FIELD_IDS.fitScore]: {
            value: fitPct,
            label: CUSTOM_FIELD_LABELS.fitScore,
          },
        },
      },
    );

    setSubmitted(true);
    setStep(totalSteps + 1);
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
    setIndustry("");
    setName("");
    setEmail("");
    setSubmitted(false);
    setError("");
  };

  /* Result */
  if (isDone) {
    const { ranked, fitPct } = scoreAnswers();
    const topPlan = PLANS.find((p) => p.id === ranked[0]) ?? PLANS[0];
    const isIntro = topPlan.id === "tester" || topPlan.id === "starter";
    // Intro plans stay hidden until the visitor opts in — price included.
    const introLocked = isIntro && !hasIntroAccess();

    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-16">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 shadow-[0_0_30px_-8px_hsl(var(--primary))]">
            <CheckCircle2 className="h-8 w-8 text-primary" />
          </div>
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            {submitted
              ? "Thanks — here is your recommendation"
              : "Your recommendation"}
          </h1>
          <p className="mx-auto max-w-xl text-lg text-muted-foreground">
            We have matched your answers to a starting plan. A human will follow
            up by email if you want a second opinion.
          </p>
        </div>

        <div className="mb-6 rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Suitability score
            </span>
            <span className="text-sm font-bold text-primary">{fitPct}%</span>
          </div>
          <Progress value={fitPct} className="h-2" />
        </div>

        <div className="rounded-3xl border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-transparent p-7 shadow-lg md:p-9">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
            <Sparkles className="h-3.5 w-3.5" /> Recommended start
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
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {PLAN_REASONS[topPlan.id as PlanId]}
          </p>
          <ul className="mt-5 space-y-2.5">
            {topPlan.features.slice(0, 5).map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-muted-foreground">{f}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-full px-8 py-6 text-base font-bold shadow-[0_0_30px_-5px_hsl(var(--primary))]"
            >
              <a href={isIntro ? INTRO_OPTIN_LINK : SIGNUP_LINK}>
                {isIntro ? "Unlock intro pricing" : "Start 30-day free trial"}
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-primary/25 px-8 py-6 text-base font-bold hover:bg-primary/10 hover:text-primary"
            >
              <SectionLink href="/#pricing">Compare all plans</SectionLink>
            </Button>
          </div>
        </div>

        <UsageNote className="mt-6" />

        <NextStepPaths />

        <div className="mt-8 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
          <Button
            variant="ghost"
            onClick={reset}
            className="text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Retake the survey
          </Button>
          <a
            href={DIAGNOSTIC_LINK}
            className="text-sm font-semibold text-primary hover:underline"
          >
            Prefer the 60-second quiz instead?
          </a>
        </div>
      </div>
    );
  }

  /* Contact step */
  if (isContact) {
    return (
      <div className="mx-auto w-full max-w-xl px-4 py-16">
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-muted-foreground">
              Last step
            </span>
            <span className="text-sm text-muted-foreground">100%</span>
          </div>
          <Progress value={100} className="h-2" />
        </div>

        <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-foreground">
          Where should we send it?
        </h1>
        <p className="mb-8 text-lg text-muted-foreground">
          We will show your recommendation now and email a copy you can share
          with your team.
        </p>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border-2 border-border/50 bg-card p-6 shadow-xl sm:p-8"
        >
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
          >
            <input
              type="text"
              name={HONEYPOT_FIELD}
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="survey-name" className="text-sm font-semibold">
                Full name
              </Label>
              <Input
                id="survey-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="rounded-lg border-border bg-background focus:border-primary"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="survey-email" className="text-sm font-semibold">
                Email
              </Label>
              <Input
                id="survey-email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="rounded-lg border-border bg-background focus:border-primary"
              />
            </div>

            {error && (
              <p className="text-sm font-semibold text-destructive">{error}</p>
            )}

            <Button
              type="submit"
              className="w-full rounded-lg py-6 font-display text-base font-bold shadow-lg shadow-primary/20"
            >
              Show my recommendation
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <p className="text-xs leading-relaxed text-muted-foreground">
              By opting in you agree to be contacted by{" "}
              <span className="font-semibold text-foreground">
                Growth Monster
              </span>{" "}
              by email, SMS or phone about the app, your plan and your results.
              We use cookies and tracking as described in the cookie notice. You
              can opt out at any time.
            </p>

            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" />
              No spam. Unsubscribe any time.
            </div>
          </div>
        </form>

        <div className="mt-6 text-center">
          <Button
            variant="ghost"
            onClick={() => setStep(step - 1)}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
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
            Step {step + 1} of {totalSteps}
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

          {current.kind === "choice" ? (
            <div className="space-y-3">
              {current.choices?.map((choice, i) => (
                <button
                  key={choice.label}
                  onClick={() => pickChoice(i)}
                  className={`group flex w-full items-center justify-between gap-4 rounded-2xl border-2 p-5 text-left transition-all duration-200 ${
                    answers[current.id] === i
                      ? "border-primary bg-primary/10"
                      : "border-border/50 bg-card hover:border-primary/40 hover:bg-primary/5"
                  }`}
                >
                  <span className="text-base font-medium text-foreground">
                    {choice.label}
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground/40 transition-all group-hover:translate-x-1 group-hover:text-primary/60" />
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <Input
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder={current.placeholder}
                className="rounded-lg border-border bg-background py-6 text-base focus:border-primary"
              />
              <Button
                onClick={() => setStep((s) => s + 1)}
                className="w-full rounded-full py-6 text-base font-bold"
              >
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}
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
        Takes about 2 minutes · no obligation
      </p>
    </div>
  );
};

export default SuitabilitySurvey;
