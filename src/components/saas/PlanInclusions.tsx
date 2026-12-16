import { CircleCheck } from "lucide-react";
import { INCLUDED_EVERY_PLAN, NO_BRAINER_EXTRAS } from "./data";

/** Pricing-block summary: the three extras first, then the setup inclusions. */
export const PlanInclusions = () => (
  <div className="mb-8 rounded-2xl border border-primary/25 bg-primary/5 p-6">
    <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
      The no-brainer extras — every plan, Tester included
    </p>
    <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
      {NO_BRAINER_EXTRAS.map((item) => (
        <li key={item.name} className="flex items-start gap-2 text-sm">
          <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span className="font-semibold text-foreground">{item.name}</span>
        </li>
      ))}
    </ul>
    <div className="mt-5 border-t border-primary/15 pt-4">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
        Also included on every plan
      </p>
      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {INCLUDED_EVERY_PLAN.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm">
            <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span className="font-semibold text-foreground">{item}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Just ask about the website on your free setup session.
      </p>
    </div>
  </div>
);

export default PlanInclusions;
