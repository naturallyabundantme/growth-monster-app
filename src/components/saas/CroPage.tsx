import { ArrowRight, CircleCheck, Compass, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";
import { DIAGNOSTIC_LINK, GROWTH_AUDIT_LINK } from "./data";
import {
  CRO_CADENCE,
  CRO_FAQS,
  CRO_INCLUDES,
  CRO_INTRO,
  CRO_POINTS,
  CRO_PRICING,
  CRO_WHO,
} from "./croOffer";

/**
 * Fractional CRO — the $200,000+/mo offer, on its own page so the commercial
 * model is never confused with the $167–$197 app plans. Linked from the final
 * stage of the homepage ladder and the footer, never from the hero.
 */
export const CroPage = () => (
  <div className="min-h-screen bg-background text-foreground">
    <AppHeader />

    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/40 pb-16 pt-14 lg:pb-24 lg:pt-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_-10%,hsl(var(--primary)/0.18),transparent)]" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
              <Compass className="h-3.5 w-3.5 shrink-0" />
              Fractional CRO &amp; growth partner · $200,000+/mo only
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Own the revenue number —{" "}
              <span className="italic text-primary">without hiring a CRO</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {CRO_INTRO}
            </p>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.16em] text-muted-foreground">
              $200,000+/mo revenue · ≈$2.4M ARR and up · By engagement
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
                  Book a 60-minute growth audit
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-14 rounded-full border-2 border-border px-8 text-base font-bold hover:bg-primary/10 hover:text-primary"
              >
                <a href={DIAGNOSTIC_LINK}>Take the suitability quiz</a>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {CRO_POINTS.map((point) => (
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

      {/* Who it is for */}
      <section className="border-b border-border/40 bg-muted/40 py-14 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Who this is for
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Four signs you need the seat filled
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CRO_WHO.map((item) => (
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
        </div>
      </section>

      {/* What is included */}
      <section
        id="included"
        className="scroll-mt-24 border-b border-border/40 py-20 lg:py-28"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                What you get
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                One person accountable for{" "}
                <span className="italic text-primary">the whole number</span>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Not another consultant with a deck. Someone in the room who owns
                the revenue target, the forecast and the cadence that gets you
                there — and coaches the leaders who run it.
              </p>
              <div className="mt-8 rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Investment
                </p>
                <p className="mt-1 text-2xl font-black tracking-tight text-foreground">
                  {CRO_PRICING.price}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {CRO_PRICING.note}
                </p>
                <p className="mt-3 border-t border-border/60 pt-3 text-xs leading-relaxed text-muted-foreground">
                  {CRO_PRICING.detail}
                </p>
              </div>
            </div>
            <ul className="space-y-3">
              {CRO_INCLUDES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-border/60 bg-card p-4 shadow-sm"
                >
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm leading-relaxed text-foreground">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Cadence */}
      <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              How it works
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Audit, plan,{" "}
              <span className="italic text-primary">
                then a monthly cadence
              </span>
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
              It starts with an honest read on whether this is warranted at all.
              If it is, the cadence does the work — not a launch and a
              disappearing act.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CRO_CADENCE.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl border border-border/60 bg-card p-7 shadow-sm"
              >
                <span className="text-xs font-black tracking-[0.2em] text-primary">
                  {stage.step}
                </span>
                <h3 className="mt-3 text-lg font-bold tracking-tight text-foreground">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {stage.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-24 border-b border-border/40 py-20 lg:py-28"
      >
        <div className="container mx-auto max-w-3xl px-4">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              FAQ
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              The honest answers
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full space-y-3">
            {CRO_FAQS.map((faq, index) => (
              <AccordionItem
                key={faq.q}
                value={`cro-faq-${index}`}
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

      {/* Closing */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/70 p-10 text-center shadow-2xl shadow-primary/25 md:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-background/20 blur-2xl" />
            <p className="relative mb-3 inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-primary-foreground">
              <Sparkles className="h-3.5 w-3.5" />
              $200,000+/mo only
            </p>
            <h2 className="relative mb-4 text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
              Start with the growth audit
            </h2>
            <p className="relative mx-auto mb-8 max-w-xl text-lg text-primary-foreground/80">
              We will look at your funnel, your follow-up and your numbers, then
              tell you honestly whether a fractional CRO is the right next step
              — or whether a build, Managed CRM or the app gets you there for
              less.
            </p>
            <div className="relative flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                className="h-14 rounded-full bg-primary-foreground px-8 text-base font-bold text-primary-bright hover:bg-primary-foreground/90"
              >
                <a
                  href={GROWTH_AUDIT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a 60-minute growth audit
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-14 rounded-full border-2 border-primary-foreground/40 bg-transparent px-8 text-base font-bold text-primary-foreground hover:bg-primary-foreground hover:text-primary-bright"
              >
                <a href={DIAGNOSTIC_LINK}>Take the suitability quiz</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
);

export default CroPage;
