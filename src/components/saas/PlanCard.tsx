import { Button } from "@/components/ui/button";
import { CircleCheck, Lock, Sparkles } from "lucide-react";
import { PLANS, INTRO_OPTIN_LINK } from "./data";
import { hasIntroAccess } from "@/lib/introAccess";
import { UsageFeatureButton } from "./UsageDisclosure";

const USAGE_PREFIX = "Usage billed separately";

type Plan = (typeof PLANS)[number];

const PlanCard = ({ plan }: { plan: Plan }) => (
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
      <span className="text-4xl font-black text-foreground">{plan.price}</span>
      <span className="text-sm text-muted-foreground">/month</span>
    </div>
    <p className="text-xs text-muted-foreground">or {plan.yearly}</p>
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
      <a href={plan.href}>{plan.cta}</a>
    </Button>
  </div>
);

/* Tester and Starter are hidden entirely until the visitor opts in. */
const IntroUnlockCard = () => (
  <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-dashed border-primary/40 bg-muted/40 p-6 sm:col-span-2 xl:col-span-2">
    <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-2xl" />
    <div className="relative">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
        <Lock className="h-3 w-3" />
        Hidden until you opt in
      </div>
      <h3 className="flex items-center gap-2 text-lg font-bold text-foreground">
        <Sparkles className="h-4 w-4 text-primary" />
        Intro plans — Tester &amp; Starter
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
        Two low-cost intro plans sit behind a quick opt-in. Enter your details
        once and both plans — with pricing — appear here and on the intro
        pricing page.
      </p>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {[
          "All CRM features",
          "Learning Hub ($5,000+ value)",
          "Process Resource Library ($997 value)",
          "24/7 support portal — ask anything",
        ].map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm">
            <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span className="text-muted-foreground">{f}</span>
          </li>
        ))}
      </ul>
    </div>
    <Button
      asChild
      className="relative mt-6 w-full rounded-full py-5 font-bold shadow-lg shadow-primary/20 sm:w-auto sm:self-start sm:px-8"
    >
      <a href={INTRO_OPTIN_LINK}>
        <Lock className="mr-2 h-4 w-4" />
        Unlock intro pricing
      </a>
    </Button>
  </div>
);

const PlanGrid = () => {
  const unlocked = hasIntroAccess();
  const visiblePlans = PLANS.filter((plan) => unlocked || !plan.locked);

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {!unlocked && <IntroUnlockCard />}
      {visiblePlans.map((plan) => (
        <PlanCard key={plan.id} plan={plan} />
      ))}
    </div>
  );
};

export { PlanCard, PlanGrid, IntroUnlockCard };
export default PlanCard;
