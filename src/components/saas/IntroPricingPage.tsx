import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Check, CircleCheck, Compass } from "lucide-react";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";
import {
  DIAGNOSTIC_LINK,
  FAQS,
  NO_BRAINER_EXTRAS,
  NO_BRAINER_HEADLINE,
  NO_BRAINER_SUB,
  PLAN_167_PAYMENT_LINK,
  PLAN_197_PAYMENT_LINK,
  SETUP_EXTRAS,
  STARTER_PAYMENT_LINK,
  TESTER_PAYMENT_LINK,
} from "./data";
import { UsageDialogLink, UsageFeatureButton } from "./UsageDisclosure";
import { PaygEstimator } from "./PaygEstimator";
import { PlanComparison } from "./PlanComparison";
import { GrowthPortalCard } from "./GrowthPortalCard";
import { SectionLink } from "./SectionLink";
import { GivingBackSection } from "./GivingBackSection";

const INTRO_PLANS = [
  {
    name: "Tester Intro",
    tagline: "Just testing the waters",
    price: "$7",
    yearly: "$70/year",
    popular: false,
    link: TESTER_PAYMENT_LINK,
    features: [
      "All CRM features",
      "1 user · 1,500 contacts",
      "Learning Hub — courses and walkthroughs",
      "Process Resource Library — SOPs and templates",
      "24/7 support portal — ask anything",
      "Self-paced onboarding guide — step-by-step setup",
      "*Billed Pay As You Go (PAYG): email, SMS, AI",
    ],
  },
  {
    name: "Starter Intro",
    tagline: "Ready to start building",
    price: "$27",
    yearly: "$270/year",
    popular: true,
    link: STARTER_PAYMENT_LINK,
    features: [
      "All CRM features",
      "2 users · 3,000 contacts",
      "Learning Hub — courses and walkthroughs",
      "Process Resource Library — SOPs and templates",
      "24/7 support portal — ask anything",
      "Self-paced onboarding guide — step-by-step setup",
      "*Billed Pay As You Go (PAYG): email, SMS, AI",
    ],
  },
];

const IntroPricingPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppHeader />

      <main>
        {/* Hero + plans */}
        <section className="relative overflow-hidden border-b border-border/40 pb-20 pt-16 lg:pt-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_-10%,hsl(var(--primary)/0.16),transparent)]" />
          <div className="container relative z-10 mx-auto max-w-5xl px-4">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                Intro pricing
              </div>
              <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Start from{" "}
                <span className="text-gradient-brand italic">$7/month</span>
              </h1>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Every CRM feature plus the Learning Hub, Resource Library, 24/7
                support portal and a self-paced onboarding guide, at a price
                that lets you test the app properly. The 1-on-1 onboarding
                session and custom website build ($1,994 of value) come with
                Expert and Professional. No lock-in, no setup fee.
              </p>
            </div>

            <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
              {INTRO_PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={
                    plan.popular
                      ? "relative flex flex-col rounded-2xl border-2 border-primary bg-card shadow-2xl shadow-primary/10"
                      : "relative flex flex-col rounded-2xl border-2 border-border/50 bg-card shadow-sm transition-all hover:shadow-lg"
                  }
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                      Best for beginners
                    </div>
                  )}
                  <div className="flex flex-col p-8 pb-0">
                    <h2 className="text-2xl font-bold tracking-tight text-foreground">
                      {plan.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {plan.tagline}
                    </p>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-4xl font-black text-foreground">
                        {plan.price}
                      </span>
                      <span className="text-muted-foreground">/month</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      or {plan.yearly}
                    </p>
                  </div>
                  <ul className="flex-1 space-y-3 px-8 py-6">
                    {plan.features.map((f) =>
                      f.startsWith("*Billed Pay As You Go") ? (
                        <li key={f}>
                          <UsageFeatureButton label={f} />
                        </li>
                      ) : (
                        <li key={f} className="flex items-start gap-3">
                          <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                          <span className="text-sm text-muted-foreground">
                            {f}
                          </span>
                        </li>
                      ),
                    )}
                  </ul>
                  <div className="p-8 pt-0">
                    <Button
                      asChild
                      variant={plan.popular ? "default" : "outline"}
                      className={
                        plan.popular
                          ? "w-full rounded-full py-6 font-bold shadow-lg shadow-primary/25"
                          : "w-full rounded-full border-primary/20 py-6 font-bold hover:bg-primary/10 hover:text-primary"
                      }
                    >
                      <a href={plan.link}>Select plan</a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">
              Every plan price covers the software only.{" "}
              <UsageDialogLink className="font-bold text-primary underline decoration-dotted underline-offset-2 hover:decoration-solid">
                See what is billed Pay As You Go (PAYG)
              </UsageDialogLink>{" "}
              — email, SMS, AI, phone numbers, calls and premium workflow
              actions.
            </p>

            <PaygEstimator className="mx-auto mt-8 max-w-4xl" />

            <GrowthPortalCard className="mx-auto mt-8 max-w-4xl" />

            <p className="mx-auto mt-4 max-w-4xl text-center text-sm leading-relaxed text-muted-foreground">
              Want the strategy layer on top?{" "}
              <SectionLink
                href="/#managed-crm"
                className="font-bold text-primary underline decoration-dotted underline-offset-2 hover:decoration-solid"
              >
                See the optional add-ons
              </SectionLink>{" "}
              — Growth + Strategy Upgrade (+$1,000/mo), Reduce Marketing
              Overwhelm and Consistent Lead Flow.
            </p>

            <div className="mx-auto mt-10 flex max-w-4xl flex-col items-center justify-between gap-4 rounded-2xl border border-border/60 bg-muted/50 p-6 sm:flex-row">
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-bold text-foreground">
                  Not sure which tier?
                </span>{" "}
                The suitability quiz matches your growth stage, role, team size
                and budget to a plan — twelve questions, no sign-up.
              </p>
              <Button
                asChild
                variant="outline"
                className="shrink-0 rounded-full border-primary/30 font-bold hover:bg-primary/10 hover:text-primary"
              >
                <a href={DIAGNOSTIC_LINK}>
                  <Compass className="mr-2 h-4 w-4" />
                  Find my plan
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Why us — the three no-brainer extras, kept separate */}
        <section className="border-b border-border/40 bg-muted/40 py-20">
          <div className="container mx-auto max-w-5xl px-4">
            <div className="mb-12 text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                Why us
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                You are not just buying software
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">
                {NO_BRAINER_SUB}
              </p>
            </div>

            <div className="rounded-3xl border-2 border-primary/25 bg-card p-6 shadow-sm sm:p-8">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                The no-brainer extras
              </p>
              <h3 className="text-2xl font-extrabold tracking-tight text-foreground">
                {NO_BRAINER_HEADLINE}
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {NO_BRAINER_EXTRAS.map((b) => (
                  <div
                    key={b.name}
                    className="flex flex-col rounded-2xl border border-primary/20 bg-primary/5 p-6"
                  >
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                        <b.icon className="h-5 w-5" />
                      </div>
                      <span className="whitespace-nowrap rounded-full bg-background px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                        {b.value}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-foreground">
                      {b.name}
                    </h4>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-primary">
                      {b.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {b.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                Expert &amp; Professional only
              </p>
              <h3 className="text-xl font-extrabold tracking-tight text-foreground">
                $1,994 of setup value, included in the plan
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                The 1-on-1 onboarding session (value $997) and the custom
                website build (value $997) come with Expert ($167) and
                Professional ($197). Tester and Starter include a self-paced
                onboarding guide.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {SETUP_EXTRAS.map((b) => (
                <div
                  key={b.name}
                  className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
                >
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <b.icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                      {b.value}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-foreground">
                    {b.name}
                  </h4>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-primary">
                    {b.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Need more power? + hidden plan comparison */}
        <section className="py-20">
          <div className="container mx-auto max-w-4xl px-4">
            <div className="text-center">
              <h3 className="text-xl font-bold text-foreground">
                Need more power?
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
                Higher limits, unlimited users, priority support and live growth
                sessions every month live on our standard plans — and both
                standard plans start with a 30-day free trial. The Tester and
                Starter intro plans above are paid from day one.
              </p>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild className="rounded-full px-7 py-5 font-bold">
                  <a href={PLAN_167_PAYMENT_LINK}>
                    Start Expert — 30 days free
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-primary/30 px-7 py-5 font-bold hover:bg-primary/10 hover:text-primary"
                >
                  <a href={PLAN_197_PAYMENT_LINK}>
                    Start Professional — 30 days free
                  </a>
                </Button>
              </div>
            </div>
            <PlanComparison />
          </div>
        </section>

        {/* Giving back — PlanetWild rewilding + free for registered charities */}
        <GivingBackSection />

        {/* FAQ */}
        <section className="border-t border-border/40 bg-muted/40 py-20">
          <div className="container mx-auto max-w-3xl px-4">
            <h2 className="mb-10 text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
              Questions before you start
            </h2>
            <Accordion type="single" collapsible className="w-full space-y-3">
              {FAQS.slice(0, 6).map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="rounded-xl border border-border/60 bg-card px-5"
                >
                  <AccordionTrigger className="text-left text-base font-semibold hover:text-primary">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-muted-foreground">
              <CircleCheck className="h-4 w-4 text-primary" />
              Questions answered? Pick a plan above — both intro plans are paid
              from day one and you can cancel any time.
            </p>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  );
};

export default IntroPricingPage;
