import { AlertTriangle, CircleCheck, Zap } from "lucide-react";
import { Reveal } from "./Reveal";
import { JOURNEY_STEPS, LEAKS, LEAK_IMAGE } from "./leaks";

/**
 * The problem, made visual: every enquiry walks the same five steps, and four
 * of them are where work quietly falls out. Icons and a flowing rail carry the
 * story so it reads at a glance.
 */
export const GrowthLeaksSection = () => (
  <section
    id="leaks"
    className="scroll-mt-24 border-b border-border/40 py-20 lg:py-28"
  >
    <div className="container mx-auto px-4">
      <Reveal className="mb-14 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Where growth leaks
        </p>
        <h2 className="mx-auto mb-4 max-w-4xl text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          You are not short of leads. You are losing{" "}
          <span className="italic text-primary">the ones you already have</span>
        </h2>
        <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Most service businesses do not have a lead problem — they have a
          follow-up problem. Every enquiry walks the same five steps, and four
          of them are where the work quietly falls out.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
        {/* The journey */}
        <Reveal className="rounded-3xl border border-border/60 bg-card p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              The journey every enquiry takes
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-destructive/30 bg-destructive/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-destructive">
              <AlertTriangle className="h-3 w-3" />4 leak points
            </span>
          </div>

          <ol className="mt-6">
            {JOURNEY_STEPS.map((step, index) => (
              <li
                key={step.title}
                className="relative flex gap-4 pb-5 last:pb-0"
              >
                {index < JOURNEY_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="animate-flow-line absolute left-[19px] top-11 h-[calc(100%-2.75rem)] w-[2px] opacity-50"
                  />
                )}
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-primary/25 bg-background text-primary">
                  <step.icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <p className="text-sm font-bold text-foreground">
                      {step.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {step.detail}
                    </p>
                  </div>
                  <p className="mt-1.5 inline-flex items-start gap-1.5 rounded-md bg-destructive/10 px-2 py-1 text-[11px] font-semibold leading-snug text-destructive">
                    <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" />
                    <span>Leak: {step.leak}</span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* The human cost */}
        <Reveal delay={120} className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-border/60 shadow-xl">
            <img
              src={LEAK_IMAGE}
              alt="A service business owner checking his phone in his work ute"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-border/60 bg-card/95 p-4 shadow-lg backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <span
                    aria-hidden="true"
                    className="animate-pulse-ring absolute inset-0 rounded-full bg-primary/30"
                  />
                  <Zap className="relative h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-foreground">
                    Reply in seconds, not hours
                  </p>
                  <p className="text-xs leading-snug text-muted-foreground">
                    The first business to respond usually wins the job.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
            None of this is a marketing problem. It is a system problem — and it
            is fixable in weeks, not years.
          </p>
        </Reveal>
      </div>

      {/* The four leaks, and the fix */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {LEAKS.map((leak, index) => (
          <Reveal
            key={leak.id}
            delay={index * 80}
            className="group flex h-full flex-col rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-destructive/10 text-destructive transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                <leak.icon className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-bold tracking-tight text-foreground">
                {leak.title}
              </h3>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {leak.cost}
            </p>
            <p className="mt-4 flex items-start gap-2 border-t border-border/60 pt-4 text-sm leading-relaxed text-foreground">
              <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                <span className="font-bold">The fix: </span>
                {leak.fix}
              </span>
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default GrowthLeaksSection;
