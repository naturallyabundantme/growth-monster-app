import { ArrowRight, Check, Minus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GROWTH_AUDIT_LINK } from "./data";
import {
  PROPOSAL_AUD_NOTE,
  PROPOSAL_COMPARISON_COLUMNS,
  PROPOSAL_COMPARISON_NOTE,
  PROPOSAL_COMPARISON_ROWS,
  type ComparisonValue,
  type ProposalComparisonColumn,
} from "./managedCrmProposal";

/** Anchor id, so links can jump straight to the comparison. */
export const COMPARISON_ID = "comparison";

const renderValue = (value: ComparisonValue) => {
  if (value === true) {
    return (
      <Check
        className="mx-auto h-4 w-4 text-primary"
        aria-label="Included"
      />
    );
  }
  if (value === false) {
    return (
      <Minus
        className="mx-auto h-4 w-4 text-muted-foreground/50"
        aria-label="Not required"
      />
    );
  }
  return (
    <span className="text-xs leading-snug text-muted-foreground">{value}</span>
  );
};

const PhaseHeader = ({
  column,
  compact = false,
}: {
  column: ProposalComparisonColumn;
  compact?: boolean;
}) => (
  <div className="flex flex-col">
    <div className="flex flex-wrap items-center gap-2">
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
        {column.phase}
      </p>
      {column.badge && (
        <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
          <Sparkles className="h-3 w-3" />
          {column.badge}
        </span>
      )}
    </div>
    <p
      className={`mt-2 font-extrabold tracking-tight text-foreground ${
        compact ? "text-xl" : "text-2xl"
      }`}
    >
      {column.name}
    </p>
    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
      {column.term}
    </p>
    <p className="mt-4 text-3xl font-black tracking-tight text-foreground">
      {column.price}
      <span className="text-sm font-bold text-muted-foreground">
        {column.unit}
      </span>
    </p>
    <p className="mt-1 text-xs text-muted-foreground">
      ~{column.annual}/yr equivalent
    </p>
    <p
      className={`mt-3 text-xs font-bold ${
        column.savings ? "text-primary" : "text-muted-foreground/70"
      }`}
    >
      {column.savings
        ? `Saves ${column.savings} vs Phase 1`
        : "No commitment discount"}
    </p>
  </div>
);

const PhaseCta = ({
  column,
  className = "",
}: {
  column: ProposalComparisonColumn;
  className?: string;
}) => (
  <Button
    asChild
    variant={column.highlight ? "default" : "outline"}
    className={`w-full rounded-full font-bold ${
      column.highlight
        ? "shadow-lg shadow-primary/25"
        : "border-2 border-primary/30 hover:bg-primary/10 hover:text-primary"
    } ${className}`}
  >
    <a href={GROWTH_AUDIT_LINK} target="_blank" rel="noopener noreferrer">
      {column.cta}
      <ArrowRight className="ml-2 h-4 w-4" />
    </a>
  </Button>
);

/**
 * Side-by-side comparison of the three managed CRM phases, so the value of
 * committing after the 90-day launch is obvious at a glance.
 */
export const ManagedCrmComparison = () => (
  <section
    id={COMPARISON_ID}
    className="scroll-mt-24 border-b border-border/40 bg-muted/40 py-20 lg:py-28"
  >
    <div className="container mx-auto px-4">
      <div className="mb-12 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Compare the phases
        </p>
        <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Same engine,{" "}
          <span className="italic text-primary">$1,000/mo less</span>
        </h2>
        <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Every phase runs the same Managed CRM core. The only thing that
          changes is the term — and what that term saves you.
        </p>
      </div>

      {/* Desktop: aligned side-by-side table */}
      <div className="hidden overflow-hidden rounded-3xl border border-border/60 bg-card shadow-sm lg:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Side-by-side comparison of the three Managed CRM phases
          </caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="w-56 border-b border-border/60 px-6 py-7 align-bottom"
              >
                <p className="text-sm font-bold text-foreground">
                  What you get
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {PROPOSAL_AUD_NOTE}
                </p>
              </th>
              {PROPOSAL_COMPARISON_COLUMNS.map((column) => (
                <th
                  key={column.id}
                  scope="col"
                  className={`border-b border-l border-border/60 px-5 py-7 align-top ${
                    column.highlight ? "bg-primary/5" : ""
                  }`}
                >
                  <PhaseHeader column={column} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PROPOSAL_COMPARISON_ROWS.map((row) => (
              <tr key={row.label} className="border-b border-border/40">
                <th
                  scope="row"
                  className="px-6 py-3 text-left text-xs font-semibold text-foreground"
                >
                  {row.label}
                </th>
                {PROPOSAL_COMPARISON_COLUMNS.map((column, i) => (
                  <td
                    key={`${row.label}-${column.id}`}
                    className={`border-l border-border/40 px-5 py-3 text-center align-middle ${
                      column.highlight ? "bg-primary/5" : ""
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
              <td className="px-6 py-6" />
              {PROPOSAL_COMPARISON_COLUMNS.map((column) => (
                <td
                  key={`cta-${column.id}`}
                  className={`border-l border-border/40 px-5 py-6 align-top ${
                    column.highlight ? "bg-primary/5" : ""
                  }`}
                >
                  <PhaseCta column={column} />
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Mobile: one card per phase, easy to scan */}
      <div className="grid grid-cols-1 gap-6 lg:hidden">
        {PROPOSAL_COMPARISON_COLUMNS.map((column) => (
          <div
            key={column.id}
            className={`flex flex-col rounded-3xl border bg-card p-6 shadow-sm ${
              column.highlight
                ? "border-primary/40 ring-1 ring-primary/20"
                : "border-border/60"
            }`}
          >
            <PhaseHeader column={column} compact />
            <ul className="mt-5 flex-1 space-y-2 border-t border-border/60 pt-5">
              {PROPOSAL_COMPARISON_ROWS.map((row) => {
                const value = row.values[
                  PROPOSAL_COMPARISON_COLUMNS.indexOf(column)
                ];
                return (
                  <li
                    key={row.label}
                    className="flex items-start justify-between gap-3 text-xs"
                  >
                    <span className="font-semibold text-foreground">
                      {row.label}
                    </span>
                    <span className="shrink-0 text-right">
                      {value === true ? (
                        <Check
                          className="ml-auto h-4 w-4 text-primary"
                          aria-label="Included"
                        />
                      ) : value === false ? (
                        <Minus
                          className="ml-auto h-4 w-4 text-muted-foreground/50"
                          aria-label="Not required"
                        />
                      ) : (
                        <span className="text-muted-foreground">{value}</span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
            <PhaseCta column={column} className="mt-6" />
          </div>
        ))}
      </div>

      <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
        {PROPOSAL_COMPARISON_NOTE}
      </p>
    </div>
  </section>
);

export default ManagedCrmComparison;
