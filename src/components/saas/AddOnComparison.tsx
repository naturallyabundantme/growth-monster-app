import { ArrowRight, CircleCheck } from "lucide-react";
import {
  ADDON_COMPARISON_COLUMNS,
  ADDON_COMPARISON_NOTE,
} from "./addOnComparison";

const ROW_LABEL =
  "w-[112px] border-b border-border/60 bg-muted/40 p-4 align-top text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground sm:w-[190px] sm:p-5 sm:text-[11px] sm:tracking-[0.16em]";

/**
 * Side-by-side comparison of the four paid add-ons — Growth + Strategy,
 * Reduce Marketing Overwhelm, Consistent Lead Flow and Leadership Performance
 * Coaching — showing price, what is included and who each one is for.
 */
export const AddOnComparison = ({ className = "" }: { className?: string }) => (
  <div id="addon-comparison" className={`scroll-mt-28 ${className}`}>
    <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
          Compare the add-ons
        </p>
        <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">
          Four add-ons,{" "}
          <span className="italic text-primary">side by side</span>
        </h3>
      </div>
      <p className="text-xs font-semibold text-muted-foreground lg:hidden">
        Swipe the table to compare →
      </p>
    </div>

    <div className="overflow-x-auto rounded-3xl border border-border/60 bg-card shadow-sm">
      <table className="w-full min-w-[1120px] border-collapse text-left align-top">
        <caption className="sr-only">
          Growth Monster add-ons compared by price, what is included and who
          each one is for
        </caption>
        <thead>
          <tr>
            <th scope="col" className={ROW_LABEL}>
              Add-on
            </th>
            {ADDON_COMPARISON_COLUMNS.map((column) => (
              <th
                key={column.id}
                scope="col"
                className={`border-b border-l border-border/60 p-5 align-top ${
                  column.highlight ? "bg-primary/5" : "bg-card"
                }`}
              >
                <span className="inline-flex rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                  {column.badge}
                </span>
                <p className="mt-3 text-lg font-extrabold leading-tight tracking-tight text-foreground">
                  {column.name}
                </p>
                <p className="mt-2 text-xl font-black tracking-tight text-foreground">
                  {column.price}
                </p>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row" className={ROW_LABEL}>
              How it&apos;s billed
            </th>
            {ADDON_COMPARISON_COLUMNS.map((column) => (
              <td
                key={column.id}
                className={`border-b border-l border-border/60 p-5 align-top text-sm leading-relaxed text-muted-foreground ${
                  column.highlight ? "bg-primary/5" : ""
                }`}
              >
                {column.billing}
              </td>
            ))}
          </tr>

          <tr>
            <th scope="row" className={ROW_LABEL}>
              What&apos;s included
            </th>
            {ADDON_COMPARISON_COLUMNS.map((column) => (
              <td
                key={column.id}
                className={`border-b border-l border-border/60 p-5 align-top ${
                  column.highlight ? "bg-primary/5" : ""
                }`}
              >
                <ul className="space-y-2">
                  {column.included.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </td>
            ))}
          </tr>

          <tr>
            <th scope="row" className={ROW_LABEL}>
              Who it&apos;s for
            </th>
            {ADDON_COMPARISON_COLUMNS.map((column) => (
              <td
                key={column.id}
                className={`border-b border-l border-border/60 p-5 align-top text-sm leading-relaxed text-muted-foreground ${
                  column.highlight ? "bg-primary/5" : ""
                }`}
              >
                {column.bestFor}
              </td>
            ))}
          </tr>

          <tr>
            <th scope="row" className={ROW_LABEL}>
              Works with
            </th>
            {ADDON_COMPARISON_COLUMNS.map((column) => (
              <td
                key={column.id}
                className={`border-b border-l border-border/60 p-5 align-top text-sm leading-relaxed text-muted-foreground ${
                  column.highlight ? "bg-primary/5" : ""
                }`}
              >
                {column.worksWith}
              </td>
            ))}
          </tr>

          <tr>
            <th scope="row" className={ROW_LABEL}>
              Next step
            </th>
            {ADDON_COMPARISON_COLUMNS.map((column) => (
              <td
                key={column.id}
                className={`border-l border-border/60 p-5 align-top ${
                  column.highlight ? "bg-primary/5" : ""
                }`}
              >
                <a
                  href={column.cta.href}
                  {...(column.cta.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                >
                  {column.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>

    <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
      {ADDON_COMPARISON_NOTE}
    </p>
  </div>
);

export default AddOnComparison;
