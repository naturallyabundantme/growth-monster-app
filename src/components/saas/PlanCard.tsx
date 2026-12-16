import { Button } from "@/components/ui/button";
import { CircleCheck, Lock } from "lucide-react";
import { PLANS, INTRO_OPTIN_LINK } from "./data";
import { hasIntroAccess } from "@/lib/introAccess";
import { UsageFeatureButton } from "./UsageDisclosure";

const USAGE_PREFIX = "Usage billed separately";

type Plan = (typeof PLANS)[number];

// Tester and Starter stay locked until the visitor opts in to intro pricing.
const PlanCard = ({ plan }: { plan: Plan }) => {
  const locked = plan.locked && !hasIntroAccess();

  return (
    <div
      className={
        plan.highlight
          ? "relative flex flex-col rounded-2xl border-2 border-primary bg-card p-6 shadow-2xl shadow-primary/10"
          : "relative flex flex-col rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-shadow hover:shadow-lg"
      }
    >
      {plan.badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
          {plan.badge}
        </div>
      )}
      <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
      <p className="mt-1 min-h-[2.5rem] text-xs leading-relaxed text-muted-foreground">
        {plan.bestFor}
      </p>
      <div className="mt-3 flex items-baseline gap-1">
        {locked ? (
          <span className="inline-flex items-center gap-2 text-2xl font-black tracking-[0.15em] text-muted-foreground">
            <Lock className="h-5 w-5" />
            •••
          </span>
        ) : (
          <>
            <span className="text-4xl font-black text-foreground">
              {plan.price}
            </span>
            <span className="text-sm text-muted-foreground">/month</span>
          </>
        )}
      </div>
      <p className="text-xs text-muted-foreground">
        {locked ? "Unlock to see intro pricing" : `or ${plan.yearly}`}
      </p>
      <ul className="mt-5 flex-1 space-y-2.5">
        {plan.features.map((f) =>
          f.startsWith(USAGE_PREFIX) ? (
            <li key={f}>
              <UsageFeatureButton label={f} />
            </li>
          ) : (
            <li key={f} className="flex items-start gap-2 text-sm">
              <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="text-muted-foreground">{f}</span>
            </li>
          ),
        )}
      </ul>
      <Button
        asChild
        variant={plan.highlight ? "default" : "outline"}
        className={
          plan.highlight
            ? "mt-6 w-full rounded-full py-5 font-bold shadow-lg shadow-primary/25"
            : "mt-6 w-full rounded-full border-primary/20 py-5 font-bold hover:bg-primary/10 hover:text-primary"
        }
      >
        <a href={locked ? INTRO_OPTIN_LINK : plan.href}>
          {locked ? "Unlock intro pricing" : plan.cta}
        </a>
      </Button>
    </div>
  );
};

export { PlanCard };
export default PlanCard;
