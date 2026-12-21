import { ArrowRight, Check, Minus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";
import {
  COMPARE_CLOSING,
  COMPARE_DECISION,
  COMPARE_FREE_TIER,
  COMPARE_INTRO,
  COMPARE_NOTE,
  COMPARE_PAID_TIERS,
  COMPARE_ROWS,
  COMPARE_TIERS,
  type CompareTier,
  type CompareValue,
} from "./compareOptions";

const renderValue = (value: CompareValue) => {
  if (value === true) {
    return (
      <Check className="mx-auto h-4 w-4 text-primary" aria-label="Included" />
    );
  }
  if (value === false) {
    return (
      <Minus
        className="mx-auto h-4 w-4 text-muted-foreground/50"
        aria-label="Not included"
      />
    );
  }
  return (
    <span className="text-xs leading-snug text-muted-foreground">{value}</span>
  );
};

const TierHeader = ({
  tier,
  compact = false,
}: {
  tier: CompareTier;
  compact?: boolean;
}) => (
  <div className="flex flex-col">
    <div className="flex items-center gap-2">
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <tier.icon className="h-4 w-4" />
      </span>
      <p className="text-[10px] font-bold uppercase leading-tight tracking-[0.14em] text-primary">
        {tier.eyebrow}
      </p>
    </div>
    {tier.highlight ? (
      <span className="mt-2 inline-flex w-fit items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary-foreground">
        <Sparkles className="h-2.5 w-2.5" />
        Most popular
      </span>
    ) : (
      // Keeps the plan names and prices aligned across all four columns.
      <span className="mt-2 h-[18px]" aria-hidden="true" />
    )}
    <p
      className={`mt-3 font-extrabold tracking-tight text-foreground ${
        compact ? "text-xl" : "text-lg"
      }`}
    >
      {tier.name}
    </p>
    <p className="mt-2 text-2xl font-black tracking-tight text-foreground">
      {tier.price}
    </p>
    <p className="mt-1 break-words text-[11px] leading-snug text-muted-foreground">
      {tier.priceNote}
    </p>
  </div>
);

const TierCta = ({
  tier,
  className = "",
}: {
  tier: CompareTier;
  className?: string;
}) => (
  <Button
    asChild
    variant={tier.highlight ? "default" : "outline"}
    className={`w-full rounded-full text-sm font-bold ${
      tier.highlight
        ? "shadow-lg shadow-primary/25"
        : "border-2 border-primary/30 hover:bg-primary/10 hover:text-primary"
    } ${className}`}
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
);

/** Option 4 — the free Growth Portal, laid out full width under the paid options. */
const FreePortalCard = ({ tier }: { tier: CompareTier }) => (
  <div className="mt-5 rounded-3xl border border-primary/25 bg-card p-6 shadow-sm lg:p-8">
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)_auto] lg:items-center">
      <TierHeader tier={tier} compact />
      <div>
        <p className="text-sm font-bold text-foreground">{tier.tagline}</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Best for: {tier.bestFor}
        </p>
        <ul className="mt-4 grid grid-cols-1 gap-2 border-t border-border/60 pt-4 sm:grid-cols-2">
          {tier.bullets.map((bullet) => (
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
        <TierCta tier={tier} />
      </div>
    </div>
  </div>
);

/**
 * Four ways to work with Growth Monster, compared side by side: self-serve app
 * plans, managed CRM, the in-house build, and the free Growth Portal.
 */
export const CompareOptionsPage = () => (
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
              Compare your options
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Four ways to run your growth —{" "}
              <span className="italic text-primary">
                one engine behind them
              </span>
              .
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {COMPARE_INTRO}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                asChild
                className="h-14 rounded-full px-8 text-base font-bold shadow-xl shadow-primary/25"
              >
                <a href={COMPARE_CLOSING.primary.href}>
                  {COMPARE_CLOSING.primary.label}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-14 rounded-full border-2 border-border px-8 text-base font-bold hover:bg-primary/10 hover:text-primary"
              >
                <a href="#table">Jump to the comparison</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tier cards */}
      <section className="border-b border-border/40 bg-muted/40 py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {COMPARE_PAID_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`flex flex-col rounded-3xl border bg-card p-6 shadow-sm ${
                  tier.highlight
                    ? "border-primary/40 ring-1 ring-primary/20"
                    : "border-border/60"
                }`}
              >
                <TierHeader tier={tier} compact />
                <p className="mt-4 text-sm font-bold text-foreground">
                  {tier.tagline}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Best for: {tier.bestFor}
                </p>
                <ul className="mt-5 flex-1 space-y-2 border-t border-border/60 pt-5">
                  {tier.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-xs">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span className="leading-relaxed text-muted-foreground">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
                <TierCta tier={tier} className="mt-6" />
              </div>
            ))}
          </div>
          <FreePortalCard tier={COMPARE_FREE_TIER} />
        </div>
      </section>

      {/* Side-by-side comparison */}
      <section
        id="table"
        className="scroll-mt-24 border-b border-border/40 py-20 lg:py-28"
      >
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Side by side
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Who builds it, who runs it,{" "}
              <span className="italic text-primary">what it costs</span>
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
              The same app sits underneath all four. What changes is how much of
              the build and the running you hand over.
            </p>
          </div>

          {/* Desktop: aligned table */}
          <div className="hidden overflow-hidden rounded-3xl border border-border/60 bg-card shadow-sm lg:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Comparison of CRM unmanaged, Managed CRM, Built for you and the
                Free Growth Portal
              </caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="w-44 border-b border-border/60 px-5 py-7 align-bottom"
                  >
                    <p className="text-sm font-bold text-foreground">
                      What changes
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      All pricing in AUD, ex GST
                    </p>
                  </th>
                  {COMPARE_TIERS.map((tier) => (
                    <th
                      key={tier.id}
                      scope="col"
                      className={`border-b border-l border-border/60 px-4 py-7 align-top ${
                        tier.highlight ? "bg-primary/5" : ""
                      }`}
                    >
                      <TierHeader tier={tier} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-border/40">
                    <th
                      scope="row"
                      className="px-5 py-3 text-left text-xs font-semibold text-foreground"
                    >
                      {row.label}
                    </th>
                    {COMPARE_TIERS.map((tier, i) => (
                      <td
                        key={`${row.label}-${tier.id}`}
                        className={`border-l border-border/40 px-4 py-3 text-center align-middle ${
                          tier.highlight ? "bg-primary/5" : ""
                        }`}
                      >
                        {renderValue(row.values[i])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td className="px-5 py-6" />
                  {COMPARE_TIERS.map((tier) => (
                    <td
                      key={`cta-${tier.id}`}
                      className={`border-l border-border/40 px-4 py-6 align-top ${
                        tier.highlight ? "bg-primary/5" : ""
                      }`}
                    >
                      <TierCta tier={tier} />
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Mobile / tablet: one card per option */}
          <div className="grid grid-cols-1 gap-6 lg:hidden">
            {COMPARE_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`flex flex-col rounded-3xl border bg-card p-6 shadow-sm ${
                  tier.highlight
                    ? "border-primary/40 ring-1 ring-primary/20"
                    : "border-border/60"
                }`}
              >
                <TierHeader tier={tier} compact />
                <ul className="mt-5 flex-1 space-y-2 border-t border-border/60 pt-5">
                  {COMPARE_ROWS.map((row) => {
                    const value = row.values[COMPARE_TIERS.indexOf(tier)];
                    return (
                      <li
                        key={row.label}
                        className="flex items-start justify-between gap-3 text-xs"
                      >
                        <span className="shrink-0 font-semibold text-foreground">
                          {row.label}
                        </span>
                        <span className="min-w-0 flex-1 break-words text-right">
                          {value === true ? (
                            <Check
                              className="ml-auto h-4 w-4 text-primary"
                              aria-label="Included"
                            />
                          ) : value === false ? (
                            <Minus
                              className="ml-auto h-4 w-4 text-muted-foreground/50"
                              aria-label="Not included"
                            />
                          ) : (
                            <span className="text-muted-foreground">
                              {value}
                            </span>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <TierCta tier={tier} className="mt-6" />
              </div>
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
            {COMPARE_NOTE}
          </p>
          <p className="mt-4 text-center">
            <a
              href="/compare-crm"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
            >
              Comparing us with HubSpot, Pipedrive or Zoho? See the CRM-by-CRM
              comparison
              <ArrowRight className="h-4 w-4" />
            </a>
          </p>
        </div>
      </section>

      {/* Which one fits */}
      <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Which one fits
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Pick by{" "}
              <span className="italic text-primary">who does the work</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {COMPARE_DECISION.map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
                <a
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                >
                  {item.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative overflow-hidden bg-secondary py-20 text-secondary-foreground lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_85%_0%,hsl(var(--primary)/0.28),transparent)]" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-2xl rounded-3xl border border-secondary-foreground/15 bg-background/5 p-7 text-center backdrop-blur sm:p-9">
            <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              <COMPARE_CLOSING.icon className="h-3.5 w-3.5" />
              Next step
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {COMPARE_CLOSING.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary-foreground/75">
              {COMPARE_CLOSING.body}
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                className="w-full rounded-full px-7 py-6 text-base font-bold shadow-xl shadow-primary/25 sm:w-auto"
              >
                <a href={COMPARE_CLOSING.primary.href}>
                  {COMPARE_CLOSING.primary.label}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full rounded-full border-2 border-secondary-foreground/25 bg-transparent px-7 py-6 text-base font-bold text-secondary-foreground hover:bg-primary/10 hover:text-primary sm:w-auto"
              >
                <a
                  href={COMPARE_CLOSING.secondary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {COMPARE_CLOSING.secondary.label}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
);

export default CompareOptionsPage;
