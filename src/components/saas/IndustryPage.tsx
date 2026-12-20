import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  ChevronRight,
  CircleCheck,
  Compass,
  Quote,
  Sparkles,
} from "lucide-react";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";
import { SectionLink } from "./SectionLink";
import { INDUSTRIES, type Industry } from "./industries";
import { PLANS, DIAGNOSTIC_LINK, INTRO_OPTIN_LINK, SIGNUP_LINK } from "./data";
import { hasIntroAccess } from "@/lib/introAccess";

const SectionHeading = ({
  eyebrow,
  children,
  sub,
}: {
  eyebrow: string;
  children: ReactNode;
  sub?: string;
}) => (
  <div className="mb-12 text-center">
    <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
      {eyebrow}
    </p>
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

export const IndustryPage = ({ industry }: { industry: Industry }) => {
  const Icon = industry.icon;
  const plan =
    PLANS.find((p) => p.id === industry.planId) ?? PLANS[PLANS.length - 1];
  const locked = plan.locked && !hasIntroAccess();
  const planHref = locked ? INTRO_OPTIN_LINK : plan.href;
  const planCta = locked ? "Unlock intro pricing" : plan.cta;
  const others = INDUSTRIES.filter((i) => i.slug !== industry.slug);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border/40 pb-16 pt-8 lg:pb-20 lg:pt-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_-10%,hsl(var(--primary)/0.16),transparent)]" />
          <div className="container relative z-10 mx-auto px-4">
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex flex-wrap items-center gap-2 text-xs font-semibold text-muted-foreground"
            >
              <a href="/" className="transition-colors hover:text-primary">
                Home
              </a>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <SectionLink
                href="/#industries"
                className="transition-colors hover:text-primary"
              >
                Industries
              </SectionLink>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="text-foreground">{industry.name}</span>
            </nav>

            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="max-w-2xl">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                  <Icon className="h-4 w-4" />
                  {industry.eyebrow}
                </div>
                <h1 className="mb-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  {industry.headlineLead}{" "}
                  <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text italic text-transparent">
                    {industry.headlineAccent}
                  </span>{" "}
                  {industry.headlineTail}
                </h1>
                <p className="mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                  {industry.sub}
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    asChild
                    className="h-14 rounded-full px-8 text-base font-bold shadow-xl shadow-primary/25"
                  >
                    <a href={DIAGNOSTIC_LINK}>
                      <Compass className="mr-2 h-5 w-5" />
                      Check your suitability
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-14 rounded-full border-2 border-border px-8 text-base font-bold hover:bg-primary/10 hover:text-primary"
                  >
                    <a href={SIGNUP_LINK}>
                      Start 30 days free
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </a>
                  </Button>
                </div>
                <p className="mt-6 text-xs font-semibold text-muted-foreground">
                  Trial applies to Professional ($167) and Expert ($197). Cancel
                  anytime.
                </p>
              </div>

              <div className="w-full rounded-3xl border border-border/60 bg-card p-6 shadow-xl sm:p-7">
                <div className="mb-5 flex items-center gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                    At a glance
                  </p>
                </div>
                <dl className="space-y-4">
                  {industry.quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="border-b border-border/60 pb-4 last:border-0 last:pb-0"
                    >
                      <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold leading-relaxed text-foreground">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Where the money leaks */}
        <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
          <div className="container mx-auto px-4">
            <SectionHeading
              eyebrow="The problem"
              sub="These are the four leaks we see in almost every business like yours — and the reason good months are followed by quiet ones."
            >
              Where the money <span className="italic text-primary">leaks</span>
            </SectionHeading>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {industry.pains.map((pain, i) => (
                <div
                  key={pain.title}
                  className="rounded-2xl border border-border/60 bg-card p-7 shadow-sm"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-black text-primary">
                      {i + 1}
                    </span>
                    <h3 className="text-lg font-bold tracking-tight text-foreground">
                      {pain.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pain.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What we build */}
        <section className="py-20 lg:py-24">
          <div className="container mx-auto px-4">
            <SectionHeading
              eyebrow="What we build for you"
              sub="Three systems, built inside the app during your setup session. Each one is a workflow you can switch on, not a feature you have to remember to use."
            >
              The systems that{" "}
              <span className="italic text-primary">fix it</span>
            </SectionHeading>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {industry.systems.map((system, i) => (
                <div
                  key={system.title}
                  className="flex flex-col rounded-2xl border border-primary/20 bg-card p-7 shadow-sm"
                >
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-lg font-black text-primary-foreground">
                      {i + 1}
                    </span>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                      System
                    </span>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {system.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {system.body}
                  </p>
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {system.steps.map((step) => (
                      <li key={step} className="flex items-start gap-2 text-sm">
                        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="text-muted-foreground">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-y border-border/40 bg-muted/40 py-20 lg:py-24">
          <div className="container mx-auto px-4">
            <SectionHeading
              eyebrow="What's inside"
              sub="Every plan includes every CRM feature — no feature paywalls, no 'contact us' tier."
            >
              The features you will{" "}
              <span className="italic text-primary">live in</span>
            </SectionHeading>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {industry.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-card px-4 py-3 text-sm font-semibold text-foreground shadow-sm"
                >
                  <CircleCheck className="h-4 w-4 shrink-0 text-primary" />
                  {feature}
                </div>
              ))}
            </div>
            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border-2 border-primary/25 bg-card p-6 text-center shadow-sm">
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-bold text-foreground">
                  Plus the part most software leaves out:
                </span>{" "}
                every plan includes the Learning Hub, the Process Resource
                Library, the 24/7 support portal and a self-paced onboarding
                guide — and Professional and Expert add a 1-on-1 onboarding
                session plus a custom website build ($1,994 of value).
              </p>
            </div>
          </div>
        </section>

        {/* Where to start */}
        <section className="py-20 lg:py-24">
          <div className="container mx-auto px-4">
            <SectionHeading
              eyebrow="Where to start"
              sub="A recommendation for this industry, and what the first month looks like once the systems are on."
            >
              The plan most{" "}
              <span className="italic text-primary">
                {industry.name.toLowerCase()}
              </span>{" "}
              start on
            </SectionHeading>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="flex flex-col rounded-2xl border-2 border-primary bg-card p-7 shadow-2xl shadow-primary/10">
                <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                  <Sparkles className="h-3 w-3" />
                  Recommended
                </div>
                <h3 className="text-2xl font-extrabold tracking-tight text-foreground">
                  {plan.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {plan.bestFor}
                </p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-black text-foreground">
                    {locked ? "Intro pricing" : plan.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {locked ? "— unlock to see" : "/month"}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {industry.planReason}
                </p>
                <Button
                  asChild
                  className="mt-6 w-full rounded-full py-5 font-bold shadow-lg shadow-primary/25"
                >
                  <a href={planHref}>{planCta}</a>
                </Button>
                <SectionLink
                  href="/#compare-plans"
                  className="mt-4 block text-center text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
                >
                  Compare all plans
                </SectionLink>
              </div>

              <div className="flex flex-col gap-6">
                <div className="rounded-2xl border border-border/60 bg-card p-7 shadow-sm">
                  <h3 className="text-lg font-bold tracking-tight text-foreground">
                    What changes in the first 30 days
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {industry.first30Days.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm">
                        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {industry.proof && (
                  <figure className="flex flex-1 flex-col justify-between rounded-2xl border border-border/60 bg-muted/50 p-7">
                    <div>
                      <Quote className="mb-3 h-7 w-7 shrink-0 text-primary/40" />
                      <blockquote className="text-sm italic leading-relaxed text-foreground">
                        &ldquo;{industry.proof.quote}&rdquo;
                      </blockquote>
                    </div>
                    <figcaption className="mt-5 border-t border-border/60 pt-4">
                      <p className="text-sm font-bold text-foreground">
                        {industry.proof.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {industry.proof.role}
                      </p>
                    </figcaption>
                  </figure>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-y border-border/40 bg-muted/40 py-20 lg:py-24">
          <div className="container mx-auto max-w-3xl px-4">
            <SectionHeading eyebrow="FAQ">
              Questions from{" "}
              <span className="italic text-primary">
                {industry.name.toLowerCase()}
              </span>
            </SectionHeading>
            <Accordion type="single" collapsible className="w-full space-y-3">
              {industry.faqs.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  value={`industry-faq-${i}`}
                  className="rounded-xl border border-border/60 bg-card px-5"
                >
                  <AccordionTrigger className="text-left text-base font-semibold hover:text-primary">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="leading-relaxed text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Other industries */}
        <section className="py-20 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-10 text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                Other industries
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Not quite you? Try the closest fit.
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((other) => {
                const OtherIcon = other.icon;
                return (
                  <a
                    key={other.slug}
                    href={`/industries/${other.slug}`}
                    className="group flex flex-col rounded-2xl border border-border/60 bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                  >
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <OtherIcon className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-bold text-foreground">
                      {other.name}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-primary">
                      See the playbook
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="pb-20 lg:pb-24">
          <div className="container mx-auto px-4">
            <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/70 p-10 text-center shadow-2xl shadow-primary/25 md:p-14">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-background/20 blur-2xl" />
              <h2 className="relative mb-4 text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl">
                Is the app right for your business?
              </h2>
              <p className="relative mx-auto mb-8 max-w-xl text-lg text-primary-foreground/80">
                The suitability quiz scores your role, team size, bottleneck and
                budget against every plan — and tells you honestly if the app is
                not the right answer.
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
            </div>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  );
};

export default IndustryPage;
