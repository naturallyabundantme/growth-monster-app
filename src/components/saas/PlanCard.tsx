import { Button } from "@/components/ui/button";
import { CalendarClock, CircleCheck, Lock, Sparkles } from "lucide-react";
import { PLANS, INTRO_OPTIN_LINK } from "./data";
import type { Plan } from "./plans";
import { UsageFeatureButton } from "./UsageDisclosure";

const USAGE_PREFIX = "Billed Pay As You Go";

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
    {plan.spotlight && (
      <div className="mt-4 flex items-start gap-2 rounded-xl border border-primary/30 bg-primary/10 p-3">
        <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <p className="text-xs font-semibold leading-relaxed text-foreground">
          {plan.spotlight}
        </p>
      </div>
    )}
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

/* Intro plan pricing never appears on the homepage — only behind the opt-in. */
const IntroUnlockCard = () => (
  <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-dashed border-primary/40 bg-muted/40 p-6 sm:col-span-2 xl:col-span-2">
    <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-2xl" />
    <div className="relative">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
        <Lock className="h-3 w-3" />
        Perfect Plans To Get Started
      </div>
      <h3 className="flex items-center gap-2 text-lg font-bold text-foreground">
        <Sparkles className="h-4 w-4 text-primary" />
        Intro plans
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
        Two low-cost intro plans sit behind a quick opt-in. Enter your details
        once and the plans and their pricing open on the intro pricing page.
      </p>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {[
          "All CRM features",
          "Learning Hub",
          "Process Resource Library",
          "24/7 support portal — ask anything",
          "Self-paced onboarding guide",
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

const PlanGrid = () => (
  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
    <IntroUnlockCard />
    {PLANS.filter((plan) => !plan.locked).map((plan) => (
      <PlanCard key={plan.id} plan={plan} />
    ))}
  </div>
);

export { PlanCard, PlanGrid, IntroUnlockCard };
export default PlanCard;
