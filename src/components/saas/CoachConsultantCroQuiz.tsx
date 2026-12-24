import { useState } from "react";
import { ArrowLeft, ArrowRight, CircleCheck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GROWTH_AUDIT_LINK } from "./data";
import {
  CRO_QUIZ_QUESTIONS,
  CRO_QUIZ_RESULTS,
  scoreCroQuiz,
} from "./coachConsultantCroQuiz";

/**
 * The four-question check that sits under the consultant / coach / CRO cards.
 * One question per screen, no welcome step, and the result always ends on the
 * growth audit — the same call whichever seat the visitor lands on.
 */
export const CoachConsultantCroQuiz = () => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [step, setStep] = useState(0);

  const total = CRO_QUIZ_QUESTIONS.length;
  const finished = step >= total;
  const question = CRO_QUIZ_QUESTIONS[step];
  const result = finished ? CRO_QUIZ_RESULTS[scoreCroQuiz(answers)] : null;

  const choose = (optionIndex: number) => {
    setAnswers((current) => ({ ...current, [question.id]: optionIndex }));
    setStep((current) => current + 1);
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <div className="mx-auto mt-10 max-w-3xl">
      <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-xl sm:p-8">
        {!finished && question && (
          <>
            <div className="flex items-center justify-between gap-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                Question {step + 1} of {total}
              </p>
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((current) => current - 1)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-muted-foreground transition-colors hover:text-primary"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back
                </button>
              )}
            </div>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${((step + 1) / total) * 100}%` }}
              />
            </div>

            <h3 className="mt-6 text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
              {question.title}
            </h3>
            {question.subtitle && (
              <p className="mt-1.5 text-sm text-muted-foreground">
                {question.subtitle}
              </p>
            )}

            <div className="mt-5 space-y-2.5">
              {question.options.map((option, index) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => choose(index)}
                  className="group flex w-full items-start gap-3 rounded-xl border border-border/60 bg-background px-4 py-3 text-left transition-all hover:border-primary/50 hover:bg-primary/5"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-border text-[10px] font-black text-muted-foreground transition-colors group-hover:border-primary group-hover:text-primary">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-foreground group-hover:text-primary">
                      {option.label}
                    </span>
                    {option.hint && (
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                        {option.hint}
                      </span>
                    )}
                  </span>
                </button>
              ))}
            </div>
          </>
        )}

        {finished && result && (
          <>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              Your answer
            </p>
            <h3 className="mt-2 text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
              {result.label}
            </h3>
            <p className="mt-1 text-base font-bold text-primary">
              {result.headline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {result.body}
            </p>

            <p className="mt-4 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 text-sm font-bold text-foreground">
              {result.price}
            </p>

            <ul className="mt-4 space-y-2">
              {result.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2 text-sm">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="leading-relaxed text-muted-foreground">
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                asChild
                className="h-12 rounded-full px-6 text-sm font-bold shadow-lg shadow-primary/25"
              >
                <a
                  href={GROWTH_AUDIT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a 60-minute growth audit
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-12 rounded-full border-2 border-primary/30 px-6 text-sm font-bold hover:bg-primary/10 hover:text-primary"
              >
                <a href={result.secondary.href}>{result.secondary.label}</a>
              </Button>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
              <p className="text-xs leading-relaxed text-muted-foreground">
                The audit is the same call whichever seat you land on — we will
                tell you if the answer is a cheaper one.
              </p>
              <button
                type="button"
                onClick={restart}
                className="inline-flex items-center gap-1 text-xs font-bold text-muted-foreground transition-colors hover:text-primary"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Start again
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CoachConsultantCroQuiz;
