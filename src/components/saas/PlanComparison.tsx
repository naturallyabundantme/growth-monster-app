import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Compass,
  Lock,
  Minus,
  Sparkles,
} from "lucide-react";
import {
  DIAGNOSTIC_LINK,
  INTRO_OPTIN_LINK,
  SIGNUP_LINK,
  SURVEY_LINK,
} from "./data";

type Cell = string | boolean;

/** Anchor id every "Compare all plans" link targets. */
export const COMPARE_ID = "compare-plans";

type Column = {
  name: string;
  price: string;
  bestFor: string;
  highlight?: boolean;
  /** Intro plans stay hidden on the homepage until the visitor opts in. */
  intro?: boolean;
};

const COLUMNS: Column[] = [
  {
    name: "Tester Intro",
    price: "$7",
    bestFor: "Just testing the waters",
    intro: true,
  },
  {
    name: "Starter Intro",
    price: "$27",
    bestFor: "Ready to start building",
    intro: true,
  },
  {
    name: "Expert",
    price: "$167",
    bestFor: "Established teams with real volume",
  },
  {
    name: "Professional",
    price: "$197",
    bestFor: "Scale + monthly live group growth session",
    highlight: true,
  },
];

/* Only what actually differs between plans — every plan already includes all
   CRM features, the Learning Hub, Resource Library and support portal, so those
   rows are not repeated here. */
const ROWS: { label: string; values: Cell[] }[] = [
  {
    label: "Best for",
    values: COLUMNS.map((c) => c.bestFor),
  },
  { label: "Users", values: ["1", "2", "10", "Unlimited"] },
  { label: "Contacts", values: ["1,500", "3,000", "10,000", "Unlimited"] },
  {
    label: "Automations",
    values: ["Included", "Included", "Unlimited", "Unlimited"],
  },
  {
    label: "Support",
    values: ["24/7 portal", "24/7 portal", "24/7 portal", "Priority"],
  },
  {
    label: "Onboarding",
    values: [
      "Self-paced guide",
      "Self-paced guide",
      "1-on-1 session + website",
      "1-on-1 session + website",
    ],
  },
  {
    label: "PAYG rates (email, SMS, AI)",
    values: ["PAYG", "PAYG", "Standard", "Lowest"],
  },
  {
    label: "Monthly live group growth session",
    values: [false, false, false, "1 live session / month"],
  },
  { label: "30-day free trial", values: [false, false, true, true] },
];

const renderCell = (value: Cell) => {
  if (value === true) {
    return (
      <Check className="mx-auto h-4 w-4 text-primary" aria-label="Included" />
    );
  }
  if (value === false) {
    return (
      <Minus
        className="mx-auto h-4 w-4 text-muted-foreground/40"
        aria-label="Not included"
      />
    );
  }
  return (
    <span className="text-xs leading-snug text-muted-foreground">{value}</span>
  );
};

type PlanComparisonProps = {
  /** Anchor id, so "Compare all plans" links can open this section. */
  id?: string;
  triggerLabel?: string;
  /** Hide the Tester/Starter columns (homepage, before the opt-in). */
  lockedIntro?: boolean;
  showSignup?: boolean;
  className?: string;
};

/**
 * Hidden comparison table. It stays collapsed until someone clicks the trigger
 * or follows a "Compare all plans" link, and ends with a nudge to the
 * suitability quiz so people pick a plan from their own numbers.
 */
export const PlanComparison = ({
  id = COMPARE_ID,
  triggerLabel = "Compare all plans",
  lockedIntro = false,
  showSignup = true,
  className = "mt-6",
}: PlanComparisonProps) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const isTarget = (hash: string) =>
      decodeURIComponent(hash.replace(/^#/, "")) === id;

    if (isTarget(window.location.hash)) setOpen(true);

    // SectionLink dispatches this whenever a link scrolls to a section, which
    // covers both same-page clicks and cross-route navigation.
    const onSection = (event: Event) => {
      const detail = (event as CustomEvent<{ id?: string }>).detail;
      if (detail?.id === id) setOpen(true);
    };

    window.addEventListener("gm:section", onSection);
    return () => window.removeEventListener("gm:section", onSection);
  }, [id]);

  const columns = lockedIntro
    ? COLUMNS.filter((column) => !column.intro)
    : COLUMNS;
  const indexes = COLUMNS.map((column, index) => ({ column, index }))
    .filter(({ column }) => !lockedIntro || !column.intro)
    .map(({ index }) => index);
  const rows = ROWS.map((row) => ({
    label: row.label,
    values: indexes.map((index) => row.values[index]),
  }));

  return (
    <Collapsible
      id={id}
      open={open}
      onOpenChange={setOpen}
      className={className}
    >
      <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
        <CollapsibleTrigger asChild>
          <Button
            variant="outline"
            className="rounded-full border-primary/30 font-semibold hover:bg-primary/10 hover:text-primary"
            aria-expanded={open}
          >
            {triggerLabel}
            <ChevronDown
              className={`ml-2 h-4 w-4 transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
            />
          </Button>
        </CollapsibleTrigger>
        {showSignup && (
          <Button asChild className="rounded-full font-bold">
            <a href={SIGNUP_LINK}>
              Start 30 days free
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        )}
      </div>

      <CollapsibleContent className="mt-8">
        <div className="rounded-2xl border border-border/60 bg-card p-4 shadow-sm sm:p-6">
          <div className="mb-5 text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {lockedIntro
                ? "Standard plans, side by side"
                : "All four plans, side by side"}
            </p>
            <h3 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
              Which plan fits your business
            </h3>
          </div>

          <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">
                Comparison of the {columns.map((c) => c.name).join(", ")} plans
              </caption>
              <thead>
                <tr>
                  <th scope="col" className="w-28 pb-3 sm:w-40" />
                  {columns.map((c) => (
                    <th
                      key={c.name}
                      scope="col"
                      className="pb-3 text-center align-bottom"
                    >
                      <div
                        className={`rounded-xl border px-3 py-3 ${
                          c.highlight
                            ? "border-primary bg-primary/5"
                            : "border-border/60 bg-muted/40"
                        }`}
                      >
                        <p className="text-sm font-bold text-foreground">
                          {c.name}
                        </p>
                        <p className="mt-1 text-lg font-black text-foreground">
                          {c.price}
                          <span className="text-xs font-medium text-muted-foreground">
                            /mo
                          </span>
                        </p>
                        {c.highlight && (
                          <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                            Most popular
                          </p>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-t border-border/40">
                    <th
                      scope="row"
                      className="py-3 pr-3 text-left text-xs font-semibold text-foreground sm:text-sm"
                    >
                      {row.label}
                    </th>
                    {row.values.map((value, i) => (
                      <td
                        key={`${row.label}-${i}`}
                        className={`px-2 py-3 text-center align-middle ${
                          columns[i]?.highlight ? "bg-primary/5" : ""
                        }`}
                      >
                        {renderCell(value)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-center text-xs font-semibold text-primary sm:hidden">
            Swipe the table sideways to compare the plans
          </p>

          {lockedIntro && (
            <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-2xl border border-dashed border-primary/40 bg-muted/40 p-4 sm:flex-row">
              <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  <span className="font-bold text-foreground">
                    Two intro plans
                  </span>{" "}
                  sit behind a quick opt-in — enter your details once and their
                  pricing opens.
                </span>
              </p>
              <Button
                asChild
                variant="outline"
                className="shrink-0 rounded-full border-primary/30 font-bold hover:bg-primary/10 hover:text-primary"
              >
                <a href={INTRO_OPTIN_LINK}>Unlock intro pricing</a>
              </Button>
            </div>
          )}

          <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
            Every plan price covers the software only — email, SMS, AI, phone
            numbers, calls and premium workflow actions are billed Pay As You Go
            (PAYG).
          </p>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-primary/25 bg-primary/5 p-5 sm:flex-row">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-bold text-foreground">
                  Not sure which one is right?
                </span>{" "}
                Take the suitability quiz — twelve questions on your growth
                stage, bottleneck and budget, and it recommends a plan. It will
                also tell you honestly if the app is not the right fit.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
              <Button asChild className="rounded-full font-bold">
                <a href={DIAGNOSTIC_LINK}>
                  <Compass className="mr-2 h-4 w-4" />
                  Take the quiz
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-primary/30 font-semibold hover:bg-primary/10 hover:text-primary"
              >
                <a href={SURVEY_LINK}>Managed vs self-serve check</a>
              </Button>
            </div>
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

export default PlanComparison;
