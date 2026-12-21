import { ArrowRight, CircleCheck, Hammer, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";
import { GROWTH_AUDIT_LINK, MANAGED_CRM_PROPOSAL_LINK } from "./data";
import {
  IN_HOUSE_AUD_NOTE,
  IN_HOUSE_CLOSING,
  IN_HOUSE_COMPARISON,
  IN_HOUSE_INCLUDES,
  IN_HOUSE_INTRO,
  IN_HOUSE_PLAN_NOTE,
  IN_HOUSE_POINTS,
  IN_HOUSE_STAGES,
  IN_HOUSE_WHY,
} from "./inHouseBuild";

/**
 * The done-with-you path: we architect and engineer the self-improving growth
 * machine inside the business, train the team, then coach it every month.
 */
export const InHouseBuildPage = () => (
  <div className="min-h-screen bg-background text-foreground">
    <AppHeader />

    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/40 pb-16 pt-14 lg:pb-24 lg:pt-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_-10%,hsl(var(--primary)/0.18),transparent)]" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <Hammer className="h-3.5 w-3.5" />
              Build it in-house · done with you
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              We build the growth machine inside your business — then{" "}
              <span className="italic text-primary">hand you the keys</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {IN_HOUSE_INTRO}
            </p>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Built in your account · Your team trained · {IN_HOUSE_AUD_NOTE}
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
                <a href="#stages">See how the build runs</a>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {IN_HOUSE_POINTS.map((point) => (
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

      {/* Why in-house */}
      <section className="border-b border-border/40 bg-muted/40 py-14 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {IN_HOUSE_WHY.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold tracking-tight text-foreground">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Build stages */}
      <section
        id="stages"
        className="scroll-mt-24 border-b border-border/40 py-20 lg:py-28"
      >
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              How it works
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Four stages,{" "}
              <span className="italic text-primary">one system</span>
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
              We do not hand over a login and wish you luck. We blueprint it,
              build it, train your team on it, then coach it month by month.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {IN_HOUSE_STAGES.map((stage) => (
              <div
                key={stage.id}
                className="flex flex-col rounded-3xl border border-border/60 bg-card p-7 shadow-sm"
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                    {stage.stage}
                  </span>
                  <span className="rounded-full border border-border/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {stage.term}
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold tracking-tight text-foreground">
                  {stage.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {stage.desc}
                </p>
                <ul className="mt-5 flex-1 space-y-2">
                  {stage.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-sm">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              What's included
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              What we build{" "}
              <span className="italic text-primary">with you</span>
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Everything below is built inside your own account, documented, and
              trained with the people who will run it.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {IN_HOUSE_INCLUDES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold tracking-tight text-foreground">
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

      {/* In-house vs managed */}
      <section className="border-b border-border/40 py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Which one fits
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              In-house or{" "}
              <span className="italic text-primary">fully managed</span>
            </h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Same engine, different owner. In-house means your team runs it;
              managed means ours does.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-sm">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Build it in-house compared with fully managed CRM
              </caption>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="w-40 border-b border-border/60 px-5 py-6 align-bottom text-sm font-bold text-foreground sm:w-56 sm:px-6"
                  >
                    What changes
                  </th>
                  <th
                    scope="col"
                    className="border-b border-l border-border/60 bg-primary/5 px-5 py-6 align-bottom sm:px-6"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                      Done with you
                    </p>
                    <p className="mt-1 text-lg font-extrabold tracking-tight text-foreground">
                      Build it in-house
                    </p>
                  </th>
                  <th
                    scope="col"
                    className="border-b border-l border-border/60 px-5 py-6 align-bottom sm:px-6"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                      Done for you
                    </p>
                    <p className="mt-1 text-lg font-extrabold tracking-tight text-foreground">
                      Managed CRM
                    </p>
                  </th>
                </tr>
              </thead>
              <tbody>
                {IN_HOUSE_COMPARISON.map((row) => (
                  <tr key={row.label} className="border-b border-border/40">
                    <th
                      scope="row"
                      className="px-5 py-4 text-left text-xs font-semibold text-foreground sm:px-6"
                    >
                      {row.label}
                    </th>
                    <td className="border-l border-border/40 bg-primary/5 px-5 py-4 text-xs leading-snug text-muted-foreground sm:px-6">
                      {row.inHouse}
                    </td>
                    <td className="border-l border-border/40 px-5 py-4 text-xs leading-snug text-muted-foreground sm:px-6">
                      {row.managed}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
            {IN_HOUSE_PLAN_NOTE} {IN_HOUSE_AUD_NOTE}.
          </p>
        </div>
      </section>

      {/* Getting started */}
      <section className="relative overflow-hidden bg-secondary py-20 text-secondary-foreground lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_85%_0%,hsl(var(--primary)/0.28),transparent)]" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-2xl rounded-3xl border border-secondary-foreground/15 bg-background/5 p-7 text-center backdrop-blur sm:p-9">
            <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Step one
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Start with the{" "}
              <span className="italic text-primary">growth audit</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary-foreground/75">
              {IN_HOUSE_CLOSING}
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
                  Book a 60-minute growth audit
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full rounded-full border-2 border-secondary-foreground/25 bg-transparent px-7 py-6 text-base font-bold text-secondary-foreground hover:bg-primary/10 hover:text-primary sm:w-auto"
              >
                <a href={MANAGED_CRM_PROPOSAL_LINK}>See the managed option</a>
              </Button>
            </div>
            <p className="mt-5 text-xs uppercase tracking-[0.16em] text-secondary-foreground/50">
              {IN_HOUSE_AUD_NOTE}
            </p>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
);

export default InHouseBuildPage;
