import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  CircleCheck,
  Sparkles,
  Compass,
  Video,
  ClipboardCheck,
} from "lucide-react";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";
import {
  SIGNUP_LINK,
  DIAGNOSTIC_LINK,
  SURVEY_LINK,
  INTRO_OPTIN_LINK,
  WAVING_MONSTER,
  FEATURES,
  MOBILE_FEATURE,
  AI_CHAT,
  PERSONAS,
  WHY_US,
  EXPERT_POINTS,
  STEPS,
  FAQS,
} from "./data";
import { PlanGrid } from "./PlanCard";
import { UsageDialogLink } from "./UsageDisclosure";
import { ClientLogos } from "./ClientLogos";
import { Testimonials } from "./Testimonials";
import { hasIntroAccess } from "@/lib/introAccess";

const SectionHeading = ({
  children,
  sub,
  eyebrow,
}: {
  children: ReactNode;
  sub?: string;
  eyebrow?: string;
}) => (
  <div className="mb-14 text-center">
    {eyebrow && (
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
        {eyebrow}
      </p>
    )}
    <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
      {children}
    </h2>
    {sub && (
      <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
        {sub}
      </p>
    )}
  </div>
);

/* Intro pricing stays off the homepage until the visitor has opted in. */
const IntroOnly = ({ children }: { children: ReactNode }) =>
  hasIntroAccess() ? <>{children}</> : null;

const SaaSPage = () => {
  const introUnlocked = hasIntroAccess();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border/40 pb-20 pt-14 lg:pb-28 lg:pt-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_-10%,hsl(var(--primary)/0.18),transparent)]" />
          <div className="container relative z-10 mx-auto px-4">
            <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="max-w-2xl">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                  <Sparkles className="h-4 w-4" />
                  The Growth Monster App
                </div>
                <h1 className="mb-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  One app to run — and{" "}
                  <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text italic text-transparent">
                    grow
                  </span>{" "}
                  — your entire business.
                </h1>
                <p className="mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                  CRM, funnels, email, SMS, bookings, automations and AI in one
                  place — then build lead magnets, opt-in pages, funnels and
                  more from chat with Ask AI, AI Builder and AI Agents. Replace
                  14+ subscriptions and stop losing leads in the gaps.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    asChild
                    className="h-14 rounded-full px-8 text-base font-bold shadow-xl shadow-primary/25"
                  >
                    <a href={SIGNUP_LINK}>
                      Start 30 days free
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-14 rounded-full border-2 border-border px-8 text-base font-bold hover:bg-primary/10 hover:text-primary"
                  >
                    <a href={DIAGNOSTIC_LINK}>
                      <Compass className="mr-2 h-5 w-5" />
                      Take the 60-second suitability quiz
                    </a>
                  </Button>
                </div>
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                  {[
                    "30-day free trial on Professional & Expert",
                    "Cancel anytime",
                  ].map((t) => (
                    <div
                      key={t}
                      className="flex items-center gap-2 text-sm font-semibold text-muted-foreground"
                    >
                      <CircleCheck className="h-4 w-4 text-primary" />
                      {t}
                    </div>
                  ))}
                  <IntroOnly>
                    <a
                      href={INTRO_OPTIN_LINK}
                      className="flex items-center gap-2 text-sm font-semibold text-muted-foreground underline decoration-primary/40 decoration-dotted underline-offset-4 transition-colors hover:text-primary hover:decoration-solid"
                    >
                      <CircleCheck className="h-4 w-4 text-primary" />
                      Intro pricing available
                    </a>
                  </IntroOnly>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-md lg:ml-auto">
                <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
                <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card p-5 shadow-2xl">
                  <img
                    src={WAVING_MONSTER}
                    alt="Growth Monster mascot waving"
                    className="mx-auto h-auto w-full max-w-sm"
                  />
                  <div className="mt-2 rounded-2xl border border-border/60 bg-muted/60 px-4 py-3">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                      One login · one bill · one database
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Everything your growth runs on, in a single app.
                    </p>
                  </div>
                </div>
                <div className="absolute -left-4 top-8 hidden rounded-2xl border border-border/60 bg-background px-4 py-3 shadow-xl sm:block">
                  <p className="text-2xl font-black text-primary">14+</p>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    tools replaced
                  </p>
                </div>
                <IntroOnly>
                  <a
                    href={INTRO_OPTIN_LINK}
                    className="absolute -bottom-10 left-2 hidden rounded-2xl border border-border/60 bg-background px-4 py-3 shadow-xl transition-colors hover:border-primary/50 sm:block"
                  >
                    <p className="text-2xl font-black text-primary">Intro</p>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      pricing available
                    </p>
                  </a>
                </IntroOnly>
              </div>
            </div>
          </div>
        </section>

        <ClientLogos />

        {/* Client results */}
        <Testimonials />

        {/* Who it's for */}
        <section
          id="who"
          className="border-b border-border/40 bg-muted/40 py-20 lg:py-28"
        >
          <div className="container mx-auto px-4">
            <SectionHeading
              eyebrow="Who it's for"
              sub="Three kinds of people get the most out of the app. If you recognise yourself below, the suitability quiz will confirm it in under a minute."
            >
              Built for the people who{" "}
              <span className="italic text-primary">carry growth</span>
            </SectionHeading>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {PERSONAS.map((p) => (
                <div
                  key={p.title}
                  className="flex flex-col rounded-2xl border border-border/60 bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <p.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-primary">
                    {p.line}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                  <ul className="mt-5 flex-1 space-y-2">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm">
                        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="text-muted-foreground">{b}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={DIAGNOSTIC_LINK}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                  >
                    Check your suitability
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-20 lg:py-28">
          <div className="container mx-auto px-4">
            <SectionHeading
              eyebrow="What's inside"
              sub="Replace 14+ business software subscriptions with one app. Everything you need to work smarter, not harder."
            >
              All-in-one business{" "}
              <span className="italic text-primary">growth</span> features
            </SectionHeading>

            <div className="mb-6 flex flex-col gap-6 rounded-2xl border-2 border-primary/25 bg-card p-7 shadow-sm md:flex-row md:items-center">
              <div className="flex flex-1 items-start gap-5">
                <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <MOBILE_FEATURE.icon className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                    Mobile app
                  </p>
                  <h3 className="mt-1 text-xl font-bold tracking-tight text-foreground">
                    {MOBILE_FEATURE.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {MOBILE_FEATURE.desc}
                  </p>
                </div>
              </div>
              <ul className="flex-1 space-y-2 md:max-w-xs">
                {MOBILE_FEATURE.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => (
                <Card
                  key={f.title}
                  className="group relative overflow-hidden border border-border/60 bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <CardContent className="relative flex flex-col p-6">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <f.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold tracking-tight text-foreground">
                      {f.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {f.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Run it from chat */}
        <section id="ai" className="border-t border-border/40 py-20 lg:py-28">
          <div className="container mx-auto px-4">
            <SectionHeading
              eyebrow="Ask AI · AI Builder · AI Agents"
              sub="You do not need to be at a desk to run your business. Ask AI builds lead magnets, opt-in pages, websites, funnels and campaigns from a sentence, AI Builder builds automation workflows, AI Agents execute — all from one chat thread on your phone."
            >
              Run your business{" "}
              <span className="italic text-primary">on the go</span> — by chat
            </SectionHeading>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {AI_CHAT.map((a) => (
                <div
                  key={a.name}
                  className="flex flex-col rounded-2xl border border-primary/20 bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <a.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {a.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {a.desc}
                  </p>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-10 max-w-2xl text-center text-sm font-semibold text-muted-foreground">
              Ask a question, describe what you need, or hand the follow-up to
              an agent. The work keeps moving whether you are at your desk or
              not.
            </p>
          </div>
        </section>

        {/* Why us */}
        <section
          id="why-us"
          className="border-y border-border/40 bg-muted/40 py-20 lg:py-28"
        >
          <div className="container mx-auto px-4">
            <SectionHeading
              eyebrow="Why us"
              sub={
                introUnlocked
                  ? "Software alone does not grow a business — the playbook does. Every plan, including the Tester plan, ships with all of this."
                  : "Software alone does not grow a business — the playbook does. Every plan ships with all of this."
              }
            >
              You are not just buying{" "}
              <span className="italic text-primary">software</span>
            </SectionHeading>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {WHY_US.map((b) => (
                <div
                  key={b.name}
                  className="flex flex-col rounded-2xl border-2 border-primary/20 bg-card p-7 shadow-sm"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <b.icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                      {b.value}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {b.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {b.desc}
                  </p>
                  <ul className="mt-5 flex-1 space-y-2">
                    {b.bullets.map((x) => (
                      <li key={x} className="flex items-start gap-2 text-sm">
                        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="text-muted-foreground">{x}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-sm font-semibold text-muted-foreground">
              {introUnlocked
                ? "Included on Tester, Starter, Professional and Expert — no upsell, no unlock fee."
                : "Included on every plan — no upsell, no unlock fee."}
            </p>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-20 lg:py-28">
          <div className="container mx-auto px-4">
            <SectionHeading
              eyebrow="Pricing"
              sub="Start where you are. Every tier includes every CRM feature plus the Learning Hub, Resource Library and the support portal — ask your questions 24/7. Move up when the volume — or the ambition — does."
            >
              Simple, transparent{" "}
              <span className="italic text-primary">pricing</span>
            </SectionHeading>

            <PlanGrid />

            <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">
              <span className="font-bold text-foreground">
                30-day free trial on Professional &amp; Expert only.
              </span>{" "}
              {introUnlocked
                ? "Tester and Starter are intro plans — paid from day one, cancel anytime."
                : "Cancel anytime."}
            </p>

            <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-between gap-4 rounded-2xl border border-border/60 bg-muted/50 p-6 sm:flex-row">
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-bold text-foreground">Not sure yet?</span>{" "}
                The suitability quiz recommends a tier based on your role, team
                size and budget — and tells you honestly if the app is not right
                for you.
              </p>
              <Button
                asChild
                variant="outline"
                className="shrink-0 rounded-full border-primary/30 font-bold hover:bg-primary/10 hover:text-primary"
              >
                <a href={DIAGNOSTIC_LINK}>Find my plan</a>
              </Button>
            </div>

            <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">
              Every plan price covers the software only.{" "}
              <UsageDialogLink className="font-bold text-primary underline decoration-dotted underline-offset-2 hover:decoration-solid">
                See what is billed pay-per-use
              </UsageDialogLink>{" "}
              — email, SMS, AI, phone numbers, calls and premium workflow
              actions.
            </p>
          </div>
        </section>

        {/* Expert spotlight */}
        <section className="relative overflow-hidden bg-secondary py-20 text-secondary-foreground lg:py-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_85%_0%,hsl(var(--primary)/0.28),transparent)]" />
          <div className="container relative z-10 mx-auto px-4">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  <Video className="h-3.5 w-3.5" />
                  Expert · $197/mo
                </div>
                <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  Live growth sessions,{" "}
                  <span className="text-primary">every month</span>.
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-secondary-foreground/75">
                  The Expert subscription is not just software. You get live
                  growth sessions every month where we coach you on how to
                  architect and engineer your own self-improving growth system —
                  inside your business, with your numbers.
                </p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {EXPERT_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-secondary-foreground/80">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-secondary-foreground/15 bg-background/5 p-7 backdrop-blur">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  Expert plan
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-5xl font-black text-secondary-foreground">
                    $197
                  </span>
                  <span className="text-secondary-foreground/60">/month</span>
                </div>
                <p className="mt-1 text-sm text-secondary-foreground/60">
                  or $1,970/year · 30-day free trial
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Everything in Professional",
                    "Unlimited users & contacts",
                    "Priority support · 24/7 portal + lowest usage rates",
                    "Live growth sessions, every month",
                    "Learning Hub + Process Resource Library",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-secondary-foreground/80">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className="mt-7 w-full rounded-full py-6 text-base font-bold shadow-xl shadow-primary/25"
                >
                  <a href={SIGNUP_LINK}>
                    Start Expert — 30 days free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <a
                  href="#pricing"
                  className="mt-4 block text-center text-sm font-semibold text-secondary-foreground/60 transition-colors hover:text-primary"
                >
                  Compare all plans
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-28">
          <div className="container mx-auto px-4">
            <SectionHeading
              eyebrow="How it works"
              sub="No 40-page proposal, no discovery call you cannot get out of. Three steps, and you can start today."
            >
              From curious to{" "}
              <span className="italic text-primary">compounding</span>
            </SectionHeading>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {STEPS.map((s, i) => (
                <div
                  key={s.title}
                  className="relative rounded-2xl border border-border/60 bg-card p-7 shadow-sm"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-lg font-black text-primary-foreground">
                    {i + 1}
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {introUnlocked ? s.body : (s.lockedBody ?? s.body)}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                className="rounded-full px-7 py-5 font-bold shadow-lg shadow-primary/20"
              >
                <a href={DIAGNOSTIC_LINK}>
                  <Compass className="mr-2 h-4 w-4" />
                  Take the suitability quiz
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-primary/20 px-7 py-5 font-bold hover:bg-primary/10 hover:text-primary"
              >
                <a href={SURVEY_LINK}>
                  <ClipboardCheck className="mr-2 h-4 w-4" />
                  Take the deeper survey
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="border-y border-border/40 bg-muted/40 py-20 lg:py-28"
        >
          <div className="container mx-auto max-w-3xl px-4">
            <SectionHeading
              eyebrow="FAQ"
              sub="The honest answers, including the ones that might talk you out of it."
            >
              Frequently asked{" "}
              <span className="italic text-primary">questions</span>
            </SectionHeading>
            <Accordion type="single" collapsible className="w-full space-y-3">
              {FAQS.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="rounded-xl border border-border/60 bg-card px-5"
                >
                  <AccordionTrigger className="text-left text-base font-semibold hover:text-primary">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="leading-relaxed text-muted-foreground">
                    {introUnlocked ? f.a : (f.lockedA ?? f.a)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4">
            <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/70 p-10 text-center shadow-2xl shadow-primary/25 md:p-16">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-background/20 blur-2xl" />
              <h2 className="relative mb-4 text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
                Not sure if the app suits your business?
              </h2>
              <p className="relative mx-auto mb-8 max-w-xl text-lg text-primary-foreground/80">
                Find out in 60 seconds. The quiz scores your role, team size,
                bottleneck and budget against every plan — then tells you where
                to start, or whether to wait.
              </p>
              <div className="relative flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  asChild
                  className="h-14 rounded-full bg-primary-foreground px-8 text-base font-bold text-primary hover:bg-primary-foreground/90"
                >
                  <a href={DIAGNOSTIC_LINK}>
                    Take the suitability quiz
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-14 rounded-full border-2 border-primary-foreground/40 bg-transparent px-8 text-base font-bold text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  <a href={SIGNUP_LINK}>Start 30 days free</a>
                </Button>
              </div>
              <p className="relative mt-4 text-xs font-semibold text-primary-foreground/70">
                {introUnlocked
                  ? "Trial applies to Professional ($167) and Expert ($197) — Tester and Starter are paid from day one."
                  : "Trial applies to Professional ($167) and Expert ($197)."}
              </p>
              <a
                href={SURVEY_LINK}
                className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-foreground/80 underline-offset-4 hover:text-primary-foreground hover:underline"
              >
                Prefer a deeper look? Take the 2-minute suitability survey
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  );
};

export default SaaSPage;
