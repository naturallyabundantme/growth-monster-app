import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";
import { ClientLogos } from "./ClientLogos";
import { Testimonials } from "./Testimonials";
import { AscensionSection } from "./AscensionSection";
import { ManagedCrmSection } from "./ManagedCrmSection";
import { IndustriesSection } from "./IndustriesSection";
import { GivingBackSection } from "./GivingBackSection";
import { SectionLink } from "./SectionLink";
import {
  COMPARE_FREE_TIER,
  COMPARE_PAID_TIERS,
  type CompareTier,
} from "./compareOptions";
import {
  ASCENSION_STAGES,
  CONSULTANCY_PROMISES,
  HOME_CLOSING,
  HOME_FAQS,
  HOME_HERO_STATS,
} from "./homeContent";
import { DIAGNOSTIC_LINK, WAVING_MONSTER } from "./data";

const OptionCard = ({ tier }: { tier: CompareTier }) => (
  <div
    className={`flex flex-col rounded-3xl border bg-card p-6 shadow-sm ${
      tier.highlight
        ? "border-primary/40 ring-1 ring-primary/20"
        : "border-border/60"
    }`}
  >
    <div className="flex items-center gap-2">
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <tier.icon className="h-4 w-4" />
      </span>
      <p className="text-[10px] font-bold uppercase leading-tight tracking-[0.14em] text-primary">
        {tier.eyebrow}
      </p>
    </div>
    <h3 className="mt-3 text-xl font-extrabold tracking-tight text-foreground">
      {tier.name}
    </h3>
    <p className="mt-2 text-2xl font-black tracking-tight text-foreground">
      {tier.price}
    </p>
    <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
      {tier.priceNote}
    </p>
    <p className="mt-4 text-sm font-bold text-foreground">{tier.tagline}</p>
    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
      Best for: {tier.bestFor}
    </p>
    <ul className="mt-4 flex-1 space-y-2 border-t border-border/60 pt-4">
      {tier.bullets.map((bullet) => (
        <li key={bullet} className="flex items-start gap-2 text-xs">
          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
          <span className="leading-relaxed text-muted-foreground">
            {bullet}
          </span>
        </li>
      ))}
    </ul>
    <Button
      asChild
      variant={tier.highlight ? "default" : "outline"}
      className={`mt-6 w-full rounded-full text-sm font-bold ${
        tier.highlight
          ? "shadow-lg shadow-primary/25"
          : "border-2 border-primary/30 hover:bg-primary/10 hover:text-primary"
      }`}
    >
      <a
        href={tier.href}
        {...(tier.external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {tier.cta}
        <ArrowRight className="ml-2 h-4 w-4" />
      </a>
    </Button>
  </div>
);

/**
 * The homepage: a growth consultancy first. The path from the first dollar to
 * $200k+ a month is the spine; the app is the engine underneath it, and its
 * features and pricing live on /app.
 */
export const HomePage = () => (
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
                Growth consultancy · $0 → $200k+ a month
              </div>
              <h1 className="mb-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Grow the business{" "}
                <span className="text-gradient-brand italic">without</span>{" "}
                burning out the person running it.
              </h1>
              <p className="mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                We help ambitious founders and service businesses build
                self-improving growth systems — the strategy, the systems and
                the team to run them. Start free, run it yourself with coaching,
                or have us build and run it for you. One partner from your first
                dollar to $200k+ a month.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  className="h-14 rounded-full px-8 text-base font-bold shadow-xl shadow-primary/25"
                >
                  <a
                    href={HOME_CLOSING.primary.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book a growth audit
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
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                {[
                  "No lock-in to start",
                  "We tell you when it is not a fit",
                  "Free Growth Portal to start today",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2 text-sm font-semibold text-muted-foreground"
                  >
                    <Check className="h-4 w-4 text-primary" />
                    {point}
                  </div>
                ))}
              </div>
            </div>

            {/* The ladder, at a glance */}
            <div className="relative mx-auto w-full max-w-md lg:ml-auto">
              <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card p-5 shadow-2xl sm:p-6">
                <div className="flex items-center gap-3">
                  <img
                    src={WAVING_MONSTER}
                    alt="Growth Monster mascot waving"
                    className="h-12 w-12 shrink-0 object-contain"
                  />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                      What fits where you are
                    </p>
                    <p className="text-sm font-bold text-foreground">
                      One partner, seven levels of help
                    </p>
                  </div>
                </div>
                <ul className="mt-5 space-y-2">
                  {ASCENSION_STAGES.map((stage, index) => (
                    <li
                      key={stage.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/40 px-3 py-2.5"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[11px] font-black text-primary">
                          {index + 1}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                            {stage.range}
                          </span>
                          <span className="block truncate text-xs font-semibold text-foreground">
                            {stage.help}
                          </span>
                        </span>
                      </span>
                      <span className="shrink-0 text-xs font-black text-foreground">
                        {stage.price}
                      </span>
                    </li>
                  ))}
                </ul>
                <SectionLink
                  href="/#how-we-help"
                  className="mt-4 flex items-center justify-center gap-1.5 text-sm font-bold text-primary hover:underline"
                >
                  See what changes at each stage
                  <ArrowRight className="h-4 w-4" />
                </SectionLink>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {HOME_HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border/60 bg-card px-5 py-4 text-center shadow-sm"
              >
                <p className="text-2xl font-black tracking-tight text-primary">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientLogos />

      {/* Client results */}
      <Testimonials />

      {/* What fits at each stage */}
      <AscensionSection />

      {/* Ways to work with us */}
      <section
        id="options"
        className="scroll-mt-24 border-b border-border/40 py-20 lg:py-28"
      >
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Ways to work with us
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Same engine —{" "}
              <span className="italic text-primary">you choose the help</span>
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Self-serve, fully managed, or built inside your business and
              handed over. The app is the engine underneath all of them; the
              service is who builds and runs it.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {COMPARE_PAID_TIERS.map((tier) => (
              <OptionCard key={tier.id} tier={tier} />
            ))}
          </div>

          <div className="mt-5 rounded-3xl border border-primary/25 bg-card p-6 shadow-sm lg:p-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)_auto] lg:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <COMPARE_FREE_TIER.icon className="h-4 w-4" />
                  </span>
                  <p className="text-[10px] font-bold uppercase leading-tight tracking-[0.14em] text-primary">
                    {COMPARE_FREE_TIER.eyebrow}
                  </p>
                </div>
                <h3 className="mt-3 text-xl font-extrabold tracking-tight text-foreground">
                  {COMPARE_FREE_TIER.name}
                </h3>
                <p className="mt-1 text-2xl font-black tracking-tight text-foreground">
                  {COMPARE_FREE_TIER.price}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
                  {COMPARE_FREE_TIER.priceNote}
                </p>
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">
                  {COMPARE_FREE_TIER.tagline}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Best for: {COMPARE_FREE_TIER.bestFor}
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-2 border-t border-border/60 pt-4 sm:grid-cols-2">
                  {COMPARE_FREE_TIER.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-xs">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span className="leading-relaxed text-muted-foreground">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:w-56">
                <Button
                  asChild
                  variant="outline"
                  className="w-full rounded-full border-2 border-primary/30 text-sm font-bold hover:bg-primary/10 hover:text-primary"
                >
                  <a
                    href={COMPARE_FREE_TIER.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {COMPARE_FREE_TIER.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center">
            <a
              href="/compare"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
            >
              Compare all four options side by side
              <ArrowRight className="h-4 w-4" />
            </a>
          </p>
        </div>
      </section>

      {/* Managed CRM — the done-for-you service */}
      <ManagedCrmSection />

      {/* Industry playbooks */}
      <IndustriesSection />

      {/* Why us — the consultancy promises */}
      <section
        id="why-us"
        className="scroll-mt-24 border-b border-border/40 bg-muted/40 py-20 lg:py-28"
      >
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Why us
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Growth that does not cost you{" "}
              <span className="italic text-primary">your health</span>
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Most growth advice assumes you have unlimited hours. We build for
              the founder who has none to spare.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CONSULTANCY_PROMISES.map((promise) => (
              <div
                key={promise.title}
                className="flex flex-col rounded-2xl border border-border/60 bg-card p-7 shadow-sm"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <promise.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-foreground">
                  {promise.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {promise.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Giving back */}
      <GivingBackSection />

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-24 border-y border-border/40 bg-muted/40 py-20 lg:py-28"
      >
        <div className="container mx-auto max-w-3xl px-4">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              FAQ
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Frequently asked{" "}
              <span className="italic text-primary">questions</span>
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
              The honest answers, including the ones that might talk you out of
              it.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full space-y-3">
            {HOME_FAQS.map((faq, index) => (
              <AccordionItem
                key={faq.q}
                value={`home-faq-${index}`}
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
            <h2 className="relative mb-4 text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
              {HOME_CLOSING.title}
            </h2>
            <p className="relative mx-auto mb-8 max-w-xl text-lg text-primary-foreground/80">
              {HOME_CLOSING.body}
            </p>
            <div className="relative flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                className="h-14 rounded-full bg-primary-foreground px-8 text-base font-bold text-primary-bright hover:bg-primary-foreground/90"
              >
                <a
                  href={HOME_CLOSING.primary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {HOME_CLOSING.primary.label}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-14 rounded-full border-2 border-primary-foreground/40 bg-transparent px-8 text-base font-bold text-primary-foreground hover:bg-primary-foreground hover:text-primary-bright"
              >
                <a href={HOME_CLOSING.secondary.href}>
                  {HOME_CLOSING.secondary.label}
                </a>
              </Button>
            </div>
            <p className="relative mt-4 text-xs font-semibold text-primary-foreground/70">
              No pitch, no 40-page proposal — just an honest read on where you
              are and what would move the needle.
            </p>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
);

export default HomePage;
