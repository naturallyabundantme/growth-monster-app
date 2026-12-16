import { useState } from "react";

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
  Minus,
  Sparkles,
} from "lucide-react";
import { DIAGNOSTIC_LINK, SIGNUP_LINK, SURVEY_LINK } from "./data";

type Cell = string | boolean;

const COLUMNS: {
  name: string;
  price: string;
  bestFor: string;
  highlight?: boolean;
}[] = [
  { name: "Tester Intro", price: "$7", bestFor: "Just testing the waters" },
  { name: "Starter Intro", price: "$27", bestFor: "Ready to start building" },
  {
    name: "Professional",
    price: "$167",
    bestFor: "Established teams with real volume",
  },
  {
    name: "Expert",
    price: "$197",
    bestFor: "Scale + live growth sessions",
    highlight: true,
  },
];

const ROWS: { label: string; values: Cell[] }[] = [
  {
    label: "Best for",
    values: COLUMNS.map((c) => c.bestFor),
  },
  { label: "Users", values: ["1", "2", "10", "Unlimited"] },
  { label: "Contacts", values: ["1,500", "3,000", "10,000", "Unlimited"] },
  { label: "All CRM features", values: [true, true, true, true] },
  { label: "Learning Hub", values: [true, true, true, true] },
  { label: "Process Resource Library", values: [true, true, true, true] },
  {
    label: "24/7 support portal",
    values: [true, true, true, "Priority"],
  },
  { label: "Free setup session", values: [true, true, true, true] },
  { label: "Free custom website build", values: [true, true, true, true] },
  {
    label: "Automations",
    values: ["Included", "Included", "Unlimited", "Unlimited"],
  },
  {
    label: "Usage rates (email, SMS, AI)",
    values: ["Pay-per-use", "Pay-per-use", "Standard", "Lowest"],
  },
  {
    label: "Live growth session",
    values: [false, false, false, "1 per month"],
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

/**
 * Hidden comparison table for the intro pricing page. Opens from the
 * "Compare standard plans" button and ends with a nudge to the suitability
 * quiz, so people pick a plan from their own numbers rather than the price tag.
 */
export const PlanComparison = () => {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="mt-6">
      <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
        <CollapsibleTrigger asChild>
          <Button
            variant="outline"
            className="rounded-full border-primary/30 font-semibold hover:bg-primary/10 hover:text-primary"
            aria-expanded={open}
          >
            Compare standard plans
            <ChevronDown
              className={`ml-2 h-4 w-4 transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
            />
          </Button>
        </CollapsibleTrigger>
        <Button asChild className="rounded-full font-bold">
          <a href={SIGNUP_LINK}>
            Start 30 days free
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </div>

      <CollapsibleContent className="mt-8">
        <div className="rounded-2xl border border-border/60 bg-card p-4 shadow-sm sm:p-6">
          <div className="mb-5 text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              All four plans, side by side
            </p>
            <h3 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
              Which plan fits your business
            </h3>
          </div>

          <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">
                Comparison of the Tester, Starter, Professional and Expert plans
              </caption>
              <thead>
                <tr>
                  <th scope="col" className="w-28 pb-3 sm:w-40" />
                  {COLUMNS.map((c) => (
                    <th
                      key={c.name}
                      scope="col"
                      className={`pb-3 text-center align-bottom ${
                        c.highlight ? "" : ""
                      }`}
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
                {ROWS.map((row) => (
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
                          COLUMNS[i].highlight ? "bg-primary/5" : ""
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
            Swipe the table sideways to compare all four plans
          </p>

          <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
            Every plan price covers the software only — email, SMS, AI, phone
            numbers, calls and premium workflow actions are billed per use.
          </p>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-primary/25 bg-primary/5 p-5 sm:flex-row">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-bold text-foreground">
                  Not sure which one is right?
                </span>{" "}
                Take the suitability quiz — 60 seconds, and it recommends a plan
                based on your role, team size and budget. It will also tell you
                honestly if the app is not the right fit.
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
                <a href={SURVEY_LINK}>Deeper survey</a>
              </Button>
            </div>
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

export default PlanComparison;
