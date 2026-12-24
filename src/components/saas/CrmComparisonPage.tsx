import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Check,
  Info,
  Layers,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";
import {
  CRM_COMPARE_CLOSING,
  CRM_COMPARE_INTRO,
  CRM_COMPETITORS,
  CRM_PRICING_NOTE,
  CRM_ROW_LABELS,
  GROWTH_MONSTER_VALUES,
  STACK_BREAKS,
  STACK_COST_NOTE,
  STACK_JOBS,
  STACK_WHEN_RIGHT,
  type CrmCompetitor,
} from "./crmComparisons";

const JumpChip = ({ href, children }: { href: string; children: string }) => (
  <a
    href={href}
    className="rounded-full border border-border/70 bg-card px-3.5 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
  >
    {children}
  </a>
);

const WinList = ({
  items,
  highlight = false,
  alert = false,
}: {
  items: string[];
  highlight?: boolean;
  alert?: boolean;
}) => (
  <ul className="mt-4 space-y-2.5">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-2.5">
        {alert ? (
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/60" />
        ) : (
          <Check
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              highlight ? "text-primary" : "text-muted-foreground/60"
            }`}
          />
        )}
        <span className="text-sm leading-relaxed text-muted-foreground">
          {item}
        </span>
      </li>
    ))}
  </ul>
);

/** One competitor, compared row by row against Growth Monster. */
const CompetitorSection = ({
  competitor,
  index,
}: {
  competitor: CrmCompetitor;
  index: number;
}) => (
  <section
    id={competitor.id}
    className={`scroll-mt-24 border-b border-border/40 py-16 lg:py-20 ${
      index % 2 === 1 ? "bg-muted/40" : ""
    }`}
  >
    <div className="container mx-auto px-4">
      <div className="max-w-3xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          {competitor.category}
        </p>
        <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Growth Monster vs{" "}
          <span className="italic text-primary">{competitor.name}</span>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          {competitor.tagline}
        </p>
        <p className="mt-3 text-sm font-semibold text-foreground">
          {competitor.difference}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Where {competitor.name} wins
          </p>
          <WinList items={competitor.theirWins} />
        </div>
        <div className="rounded-2xl border border-primary/30 bg-primary/5 p-6 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Where Growth Monster wins
          </p>
          <WinList items={competitor.ourWins} highlight />
        </div>
      </div>

      {/* Desktop: aligned comparison table */}
      <div className="mt-8 hidden overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm lg:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Growth Monster compared with {competitor.name}
          </caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="w-40 border-b border-border/60 px-5 py-5 align-bottom text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground"
              >
                What changes
              </th>
              <th
                scope="col"
                className="w-[30%] border-b border-l border-border/60 bg-primary/5 px-5 py-5 align-bottom"
              >
                <span className="text-sm font-extrabold text-foreground">
                  Growth Monster
                </span>
                <span className="mt-1 block text-[11px] font-semibold text-primary">
                  From $167/mo · AUD ex GST
                </span>
              </th>
              <th
                scope="col"
                className="border-b border-l border-border/60 px-5 py-5 align-bottom"
              >
                <span className="text-sm font-extrabold text-foreground">
                  {competitor.name}
                </span>
                <span className="mt-1 block text-[11px] font-semibold text-muted-foreground">
                  {competitor.entryPrice}
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {CRM_ROW_LABELS.map((label, i) => (
              <tr
                key={label}
                className="border-b border-border/40 last:border-0"
              >
                <th
                  scope="row"
                  className="px-5 py-3 text-left text-xs font-semibold text-foreground"
                >
                  {label}
                </th>
                <td className="border-l border-border/40 bg-primary/5 px-5 py-3 align-top">
                  <span className="text-xs leading-relaxed text-foreground/80">
                    {GROWTH_MONSTER_VALUES[i]}
                  </span>
                </td>
                <td className="border-l border-border/40 px-5 py-3 align-top">
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {competitor.values[i]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: stacked rows */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm lg:hidden">
        {CRM_ROW_LABELS.map((label, i) => (
          <div
            key={label}
            className="border-b border-border/40 p-4 last:border-0"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
              {label}
            </p>
            <div className="mt-2 space-y-2">
              <div className="rounded-lg bg-primary/5 p-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
                  Growth Monster
                </p>
                <p className="mt-1 text-xs leading-relaxed text-foreground/80">
                  {GROWTH_MONSTER_VALUES[i]}
                </p>
              </div>
              <div className="rounded-lg bg-muted/60 p-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                  {competitor.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {competitor.values[i]}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border/60 bg-card p-5">
          <p className="text-sm font-bold text-foreground">
            Choose {competitor.name} if…
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {competitor.chooseThem}
          </p>
        </div>
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-5">
          <p className="text-sm font-bold text-foreground">
            Choose Growth Monster if…
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {competitor.chooseUs}
          </p>
        </div>
      </div>
    </div>
  </section>
);

/**
 * Growth Monster compared with the CRMs people shortlist — one by one — and
 * with a stack of single-purpose tools grouped together.
 */
export const CrmComparisonPage = () => (
  <div className="min-h-screen bg-background text-foreground">
    <AppHeader />

    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/40 pb-14 pt-14 lg:pb-20 lg:pt-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_-10%,hsl(var(--primary)/0.18),transparent)]" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              CRM comparison
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Growth Monster vs the CRM{" "}
              <span className="italic text-primary">you are weighing up</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {CRM_COMPARE_INTRO}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                asChild
                className="h-14 rounded-full px-8 text-base font-bold shadow-xl shadow-primary/25"
              >
                <a href={CRM_COMPARE_CLOSING.primary.href}>
                  {CRM_COMPARE_CLOSING.primary.label}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-14 rounded-full border-2 border-border px-8 text-base font-bold hover:bg-primary/10 hover:text-primary"
              >
                <a href="#short-version">Jump to the comparisons</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Jump nav */}
      <section className="border-b border-border/40 bg-muted/40 py-6">
        <div className="container mx-auto px-4">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Compare one by one
          </p>
          <div className="flex flex-wrap gap-2">
            {CRM_COMPETITORS.map((competitor) => (
              <JumpChip key={competitor.id} href={`#${competitor.id}`}>
                {competitor.name}
              </JumpChip>
            ))}
            <JumpChip href="#stack">A stack of small tools</JumpChip>
          </div>
        </div>
      </section>

      {/* Short version */}
      <section
        id="short-version"
        className="scroll-mt-24 border-b border-border/40 py-16 lg:py-20"
      >
        <div className="container mx-auto px-4">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              The short version
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Nine CRMs,{" "}
              <span className="italic text-primary">one honest summary</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              What each tool is genuinely best at, what it costs to start, and
              where we differ. The detail is below, one competitor at a time.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Growth Monster compared with nine popular CRMs at a glance
              </caption>
              <thead>
                <tr className="border-b border-border/60">
                  <th
                    scope="col"
                    className="px-4 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground sm:px-5"
                  >
                    Tool
                  </th>
                  <th
                    scope="col"
                    className="hidden px-5 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground md:table-cell"
                  >
                    Best for
                  </th>
                  <th
                    scope="col"
                    className="hidden px-5 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground sm:table-cell"
                  >
                    Entry price (USD)
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground sm:px-5"
                  >
                    Where we differ
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/40 bg-primary/5">
                  <th
                    scope="row"
                    className="px-4 py-4 text-left text-sm font-extrabold text-foreground sm:px-5"
                  >
                    Growth Monster
                  </th>
                  <td className="hidden px-5 py-4 text-xs leading-relaxed text-muted-foreground md:table-cell">
                    Service businesses that want one app
                  </td>
                  <td className="hidden px-5 py-4 text-xs font-semibold text-foreground sm:table-cell">
                    From $167/mo (AUD)
                  </td>
                  <td className="px-4 py-4 text-xs leading-relaxed text-foreground/80 sm:px-5">
                    One price, every feature — CRM, email, SMS, funnels,
                    bookings and AI in one app.
                  </td>
                </tr>
                {CRM_COMPETITORS.map((competitor) => (
                  <tr
                    key={competitor.id}
                    className="border-b border-border/40 last:border-0"
                  >
                    <th
                      scope="row"
                      className="px-4 py-4 text-left text-sm font-bold text-foreground sm:px-5"
                    >
                      <a
                        href={`#${competitor.id}`}
                        className="hover:text-primary hover:underline"
                      >
                        {competitor.name}
                      </a>
                    </th>
                    <td className="hidden px-5 py-4 text-xs leading-relaxed text-muted-foreground md:table-cell">
                      {competitor.bestFor}
                    </td>
                    <td className="hidden px-5 py-4 text-xs text-muted-foreground sm:table-cell">
                      {competitor.entryPrice}
                    </td>
                    <td className="px-4 py-4 text-xs leading-relaxed text-muted-foreground sm:px-5">
                      {competitor.difference}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 flex gap-2 rounded-xl bg-muted/60 p-4 text-[11px] leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            {CRM_PRICING_NOTE}
          </p>
        </div>
      </section>

      {/* One by one */}
      {CRM_COMPETITORS.map((competitor, index) => (
        <CompetitorSection
          key={competitor.id}
          competitor={competitor}
          index={index}
        />
      ))}

      {/* The stack of small tools */}
      <section
        id="stack"
        className="scroll-mt-24 border-b border-border/40 py-16 lg:py-20"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              The other option
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Or the stack:{" "}
              <span className="italic text-primary">
                twelve tools doing one thing each
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Most service businesses do not choose a CRM — they accumulate one.
              A website here, Calendly there, Mailchimp for the newsletter,
              Zapier holding it together. Here is what that stack looks like
              next to one app.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                A typical stack of single-purpose tools compared with Growth
                Monster
              </caption>
              <thead>
                <tr className="border-b border-border/60">
                  <th
                    scope="col"
                    className="px-4 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground sm:px-5"
                  >
                    The job
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground sm:px-5"
                  >
                    Typical stack
                  </th>
                  <th
                    scope="col"
                    className="hidden px-5 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground sm:table-cell"
                  >
                    Indicative USD/mo
                  </th>
                  <th
                    scope="col"
                    className="hidden bg-primary/5 px-5 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-primary lg:table-cell"
                  >
                    In Growth Monster
                  </th>
                </tr>
              </thead>
              <tbody>
                {STACK_JOBS.map((row) => (
                  <tr
                    key={row.job}
                    className="border-b border-border/40 last:border-0"
                  >
                    <th
                      scope="row"
                      className="px-4 py-3 text-left text-xs font-semibold text-foreground sm:px-5"
                    >
                      {row.job}
                    </th>
                    <td className="px-4 py-3 text-xs text-muted-foreground sm:px-5">
                      {row.tools}
                      <span className="mt-1 block text-[11px] leading-snug text-primary lg:hidden">
                        In Growth Monster: {row.growthMonster}
                      </span>
                    </td>
                    <td className="hidden px-5 py-3 text-xs text-muted-foreground sm:table-cell">
                      {row.cost}
                    </td>
                    <td className="hidden bg-primary/5 px-5 py-3 text-xs leading-relaxed text-foreground/80 lg:table-cell">
                      {row.growthMonster}
                    </td>
                  </tr>
                ))}
                <tr className="bg-primary/5">
                  <th
                    scope="row"
                    className="px-4 py-4 text-left text-xs font-extrabold uppercase tracking-[0.12em] text-foreground sm:px-5"
                  >
                    Growth Monster
                  </th>
                  <td className="px-4 py-4 text-xs font-semibold text-foreground sm:px-5">
                    One app, one login, one bill
                    <span className="mt-1 block text-[11px] font-bold text-primary sm:hidden">
                      From $167/mo + PAYG
                    </span>
                  </td>
                  <td className="hidden px-5 py-4 text-xs font-bold text-foreground sm:table-cell">
                    From $167/mo + PAYG
                  </td>
                  <td className="hidden px-5 py-4 text-xs font-semibold text-foreground lg:table-cell">
                    Every job above, in one place
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold tracking-tight text-foreground">
                What the stack actually costs
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {STACK_COST_NOTE}
              </p>
              <p className="mt-4 rounded-xl bg-muted/60 p-3 text-xs leading-relaxed text-muted-foreground">
                {STACK_WHEN_RIGHT}
              </p>
            </div>

            <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold tracking-tight text-foreground">
                Where a stack quietly breaks
              </h3>
              <WinList items={STACK_BREAKS} alert />
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative overflow-hidden bg-secondary py-16 text-secondary-foreground lg:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_85%_0%,hsl(var(--primary)/0.28),transparent)]" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-2xl rounded-3xl border border-secondary-foreground/15 bg-background/5 p-7 text-center backdrop-blur sm:p-9">
            <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Next step
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {CRM_COMPARE_CLOSING.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary-foreground/75">
              {CRM_COMPARE_CLOSING.body}
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                className="w-full rounded-full px-7 py-6 text-base font-bold shadow-xl shadow-primary/25 sm:w-auto"
              >
                <a href={CRM_COMPARE_CLOSING.primary.href}>
                  {CRM_COMPARE_CLOSING.primary.label}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full rounded-full border-2 border-secondary-foreground/25 bg-transparent px-7 py-6 text-base font-bold text-secondary-foreground hover:bg-primary/10 hover:text-primary sm:w-auto"
              >
                <a
                  href={CRM_COMPARE_CLOSING.secondary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {CRM_COMPARE_CLOSING.secondary.label}
                </a>
              </Button>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-bold text-secondary-foreground/70">
              <a
                href={CRM_COMPARE_CLOSING.tertiary.href}
                className="inline-flex items-center gap-1 hover:text-primary"
              >
                {CRM_COMPARE_CLOSING.tertiary.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={CRM_COMPARE_CLOSING.managed.href}
                className="inline-flex items-center gap-1 hover:text-primary"
              >
                {CRM_COMPARE_CLOSING.managed.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
);

export default CrmComparisonPage;
