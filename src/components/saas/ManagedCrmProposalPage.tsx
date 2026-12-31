import { ArrowRight, CircleCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";
import { GROWTH_AUDIT_LINK } from "./data";
import { ManagedCrmComparison } from "./ManagedCrmComparison";
import { AddOnComparison } from "./AddOnComparison";
import { ServiceRungsSection } from "./ServiceRungsSection";
import {
  PROPOSAL_ADDONS,
  PROPOSAL_AD_SPEND_NOTE,
  PROPOSAL_AUD_NOTE,
  PROPOSAL_CLOSING,
  PROPOSAL_CORE,
  PROPOSAL_FAIR_USE_NOTE,
  PROPOSAL_GUARANTEE_POINTS,
  PROPOSAL_INTRO,
  PROPOSAL_PAINS,
  PROPOSAL_PHASES,
  PROPOSAL_ROADMAP_NOTE,
  PROPOSAL_STEPS,
} from "./managedCrmProposal";

/**
 * The managed CRM & growth systems proposal — the done-for-you offer for
 * Australian service-based businesses, priced in AUD.
 */
export const ManagedCrmProposalPage = () => (
  <div className="min-h-screen bg-background text-foreground">
    <AppHeader />

    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/40 pb-16 pt-14 lg:pb-24 lg:pt-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_-10%,hsl(var(--primary)/0.18),transparent)]" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Reduce Marketing Overwhelm
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Stop losing leads to slow follow-ups, scattered spreadsheets and{" "}
              <span className="italic text-primary">quiet months</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {PROPOSAL_INTRO}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Reduce Marketing Overwhelm is our managed CRM service — one name,
              one invoice. New clients pay{" "}
              <strong>$2,997/mo for the first 90 days</strong>, then $1,997/mo
              from month 4 — month-to-month, or lock in 12 months to hold the
              rate. Nothing is forced.
            </p>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Prepared for Australian service-based businesses ·{" "}
              {PROPOSAL_AUD_NOTE}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                asChild
                className="h-14 rounded-full px-8 text-base font-bold shadow-xl shadow-primary/25"
              >
                <a
                  href={GROWTH_AUDIT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-14 rounded-full border-2 border-border px-8 text-base font-bold hover:bg-primary/10 hover:text-primary"
              >
                <a href="#roadmap">See the 3-phase roadmap</a>
              </Button>
            </div>
            <a
              href="#comparison"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary underline-offset-4 hover:underline"
            >
              Compare the three phases side by side
              <ArrowRight className="h-4 w-4" />
            </a>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {PROPOSAL_GUARANTEE_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-sm font-semibold text-muted-foreground"
                >
                  <CircleCheck className="h-4 w-4 shrink-0 text-primary" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What this fixes */}
      <section className="border-b border-border/40 bg-muted/40 py-14 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROPOSAL_PAINS.map((pain) => (
              <div
                key={pain.title}
                className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <pain.icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold tracking-tight text-foreground">
                  {pain.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {pain.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-phase roadmap */}
      <section
        id="roadmap"
        className="scroll-mt-24 border-b border-border/40 py-20 lg:py-28"
      >
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              How it works
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Our 3-phase <span className="italic text-primary">roadmap</span>
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
              {PROPOSAL_ROADMAP_NOTE}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PROPOSAL_PHASES.map((phase) => (
              <div
                key={phase.id}
                className={`flex flex-col rounded-3xl border bg-card p-7 shadow-sm ${
                  phase.badge === "Start here"
                    ? "border-primary/40 ring-1 ring-primary/20"
                    : "border-border/60"
                }`}
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                    {phase.phase}
                  </span>
                  {phase.badge && (
                    <span className="rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                      {phase.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-2xl font-extrabold tracking-tight text-foreground">
                  {phase.name}
                </h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {phase.term}
                </p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-4xl font-black tracking-tight text-foreground">
                    {phase.price}
                  </span>
                  <span className="text-sm font-bold text-muted-foreground">
                    {phase.unit}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {phase.desc}
                </p>
                <ul className="mt-5 flex-1 space-y-2">
                  {phase.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-sm">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{bullet}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-border/60 pt-4 text-xs leading-relaxed text-muted-foreground">
                  {phase.note}
                </p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
            {PROPOSAL_AUD_NOTE}. Reduce Marketing Overwhelm is a service priced
            separately from your Growth Monster App subscription.
          </p>
        </div>
      </section>

      {/* Phase comparison — side by side */}
      <ManagedCrmComparison />

      {/* Core inclusions */}
      <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              What's included
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Your managed <span className="italic text-primary">core</span>
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Everything you need to capture, nurture and convert leads —
              handled for you.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROPOSAL_CORE.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
            {PROPOSAL_FAIR_USE_NOTE}
          </p>
        </div>
      </section>

      {/* Optional add-ons */}
      <section className="border-b border-border/40 py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Optional growth add-ons
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Pair the engine with{" "}
              <span className="italic text-primary">more</span>
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Add higher-level strategy, active lead generation or leadership
              coaching whenever you are ready — they all sit on top of your
              managed core.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {PROPOSAL_ADDONS.map((addon) => (
              <div
                key={addon.name}
                className="flex flex-col rounded-3xl border border-border/60 bg-card p-7 shadow-sm sm:p-9"
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <addon.icon className="h-6 w-6" />
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                      {addon.tagline}
                    </p>
                    <p className="mt-1 text-xl font-black tracking-tight text-foreground">
                      {addon.price}
                    </p>
                  </div>
                </div>
                <h3 className="text-2xl font-extrabold tracking-tight text-foreground">
                  {addon.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {addon.desc}
                </p>
                <ul className="mt-5 flex-1 space-y-2">
                  {addon.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-sm">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
            {PROPOSAL_AD_SPEND_NOTE} {PROPOSAL_AUD_NOTE}.
          </p>
        </div>
      </section>

      {/* Add-ons compared side by side */}
      <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <AddOnComparison />
        </div>
      </section>

      {/* The smaller rungs — weekly and per-member services */}
      <ServiceRungsSection tone="plain" />

      {/* Getting started */}
      <section className="relative overflow-hidden bg-secondary py-20 text-secondary-foreground lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_85%_0%,hsl(var(--primary)/0.28),transparent)]" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Ready to get started?
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Three steps to <span className="italic text-primary">live</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROPOSAL_STEPS.map((step, i) => (
              <div
                key={step.title}
                className="rounded-2xl border border-secondary-foreground/15 bg-background/5 p-7 backdrop-blur"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-lg font-black text-primary-foreground">
                  {i + 1}
                </div>
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary-foreground/75">
                  {step.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-secondary-foreground/15 bg-background/5 p-7 text-center backdrop-blur sm:p-9">
            <p className="text-lg font-bold">
              Growth Monster · growthmonster.app
            </p>
            <p className="mt-2 text-sm leading-relaxed text-secondary-foreground/75">
              {PROPOSAL_CLOSING}
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                className="w-full rounded-full px-7 py-6 text-base font-bold shadow-xl shadow-primary/25 sm:w-auto"
              >
                <a
                  href={GROWTH_AUDIT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full rounded-full border-2 border-secondary-foreground/25 bg-transparent px-7 py-6 text-base font-bold text-secondary-foreground hover:bg-primary/10 hover:text-primary sm:w-auto"
              >
                <a href="/app#pricing">See the app plans</a>
              </Button>
            </div>
            <p className="mt-5 text-xs uppercase tracking-[0.16em] text-secondary-foreground/50">
              {PROPOSAL_AUD_NOTE}
            </p>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
);

export default ManagedCrmProposalPage;
