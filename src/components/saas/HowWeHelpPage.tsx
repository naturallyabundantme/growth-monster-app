import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";
import { AscensionSection } from "./AscensionSection";
import { SectionLink } from "./SectionLink";
import { GROWTH_AUDIT_LINK } from "./data";
import { ServiceRungsSection } from "./ServiceRungsSection";

/**
 * The seven revenue stages, moved off the homepage onto their own page. The
 * homepage now only answers "who does the work?"; this page answers "what fits
 * the size of business I actually have?".
 */
export const HowWeHelpPage = () => (
  <div className="min-h-screen bg-background text-foreground">
    <AppHeader />

    <main>
      <AscensionSection />

      <section className="border-b border-border/40 py-16 lg:py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                label: "Run it yourself",
                body: "Self-serve app plans from $167/mo, with lower-cost intro plans after a quick opt-in. You build and run it, with the Learning Hub, Process Resource Library and 24/7 support portal.",
                href: "/app#pricing",
                cta: "See the app plans",
              },
              {
                label: "We run it",
                body: "Reduce Marketing Overwhelm — $2,997/mo for the first 90 days, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate. We build it and run it.",
                href: "/managed-crm",
                cta: "See the managed proposal",
              },
              {
                label: "We build it for you",
                body: "Built for you — we architect and engineer the system inside your business, train your team and hand over the keys.",
                href: "/build-in-house",
                cta: "See the in-house build",
              },
            ].map((option) => (
              <div
                key={option.label}
                className="flex flex-col rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
              >
                <h2 className="text-lg font-extrabold tracking-tight text-foreground">
                  {option.label}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {option.body}
                </p>
                <SectionLink
                  href={option.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                >
                  {option.cta}
                  <ArrowRight className="h-4 w-4" />
                </SectionLink>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border-2 border-primary/25 bg-primary/5 p-7 text-center sm:p-9">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
              Not sure which stage you are at?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Book a demo and we will look at your funnel, your follow-up and
              your numbers, then name the stage and the honest next step —
              including when the free option is the right one.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                className="h-12 rounded-full px-7 text-sm font-bold shadow-lg shadow-primary/25"
              >
                <a
                  href={GROWTH_AUDIT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a demo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-12 rounded-full border-2 border-primary/30 px-7 text-sm font-bold hover:bg-primary/10 hover:text-primary"
              >
                <SectionLink href="/diagnostic">
                  Take the suitability quiz
                </SectionLink>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <ServiceRungsSection tone="muted" />
    </main>

    <AppFooter />
  </div>
);

export default HowWeHelpPage;
