import { CircleCheck, TrendingUp } from "lucide-react";
import { GROWTH_AUDIT_LINK } from "./data";
import { GROWTH_ADDON } from "./growthAddon";

/**
 * Optional Growth + Strategy add-on ($1,000/mo) — monthly growth session,
 * custom dashboards & reporting, and pipeline conversion auditing. Sits beside
 * the plan pricing so it reads as an upgrade, never a hidden cost.
 */
export const GrowthAddonCard = ({ className = "" }: { className?: string }) => (
  <div
    className={`rounded-2xl border border-primary/25 bg-primary/5 p-6 text-left sm:p-7 ${className}`}
  >
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <TrendingUp className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Optional add-on
          </p>
          <h3 className="mt-1 text-lg font-extrabold tracking-tight text-foreground">
            {GROWTH_ADDON.name}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {GROWTH_ADDON.desc}
          </p>
        </div>
      </div>
      <div className="shrink-0 rounded-xl border border-primary/25 bg-background px-4 py-3 text-center">
        <p className="text-xl font-black text-foreground">
          {GROWTH_ADDON.price}
        </p>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          on top of your plan
        </p>
      </div>
    </div>

    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
      {GROWTH_ADDON.bullets.map((bullet) => (
        <li key={bullet} className="flex items-start gap-2 text-sm">
          <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span className="text-muted-foreground">{bullet}</span>
        </li>
      ))}
    </ul>

    <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
      Optional and priced separately from your subscription — add it whenever
      you want the strategy layer, not just the software.{" "}
      <a
        href={GROWTH_AUDIT_LINK}
        className="font-semibold text-primary underline decoration-dotted underline-offset-2 hover:decoration-solid"
      >
        Book a 60-minute growth audit
      </a>
    </p>
  </div>
);

export default GrowthAddonCard;
