import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Calculator, Info, Receipt } from "lucide-react";
import { PAY_PER_USE_LINK } from "./data";

/**
 * Indicative per-unit PAYG rates in AUD. The live rate sheet is the source of
 * truth — this estimator exists so people can sanity-check a monthly number
 * before they pick a plan, not to quote exact invoices.
 */
const RATES = {
  standard: { sms: 0.045, email: 0.0015, ai: 0.02 },
  lowest: { sms: 0.036, email: 0.0012, ai: 0.016 },
} as const;

type Tier = keyof typeof RATES;

type UsageKey = "sms" | "email" | "ai";

const INPUTS: {
  key: UsageKey;
  label: string;
  hint: string;
  min: number;
  max: number;
  step: number;
}[] = [
  {
    key: "sms",
    label: "SMS segments",
    hint: "A long or media message counts as more than one segment",
    min: 0,
    max: 5000,
    step: 100,
  },
  {
    key: "email",
    label: "Emails sent",
    hint: "Campaign, workflow and transactional sends",
    min: 0,
    max: 20000,
    step: 500,
  },
  {
    key: "ai",
    label: "AI requests",
    hint: "Content, image generation and AI workflow steps",
    min: 0,
    max: 2000,
    step: 50,
  },
];

const DEFAULT_USAGE: Record<UsageKey, number> = {
  sms: 500,
  email: 4000,
  ai: 200,
};

const number = new Intl.NumberFormat("en-AU");
const money = new Intl.NumberFormat("en-AU", {
  style: "currency",
  currency: "AUD",
  maximumFractionDigits: 2,
});

/** Email is fractions of a cent, so it reads better per 1,000 sends. */
const rateLabel = (key: UsageKey, rate: number) =>
  key === "email"
    ? `${money.format(rate * 1000)} per 1,000`
    : `${money.format(rate)} each`;

/**
 * Small PAYG cost estimator: three sliders, an indicative monthly usage total,
 * and a reminder that the plan price covers the software only.
 */
export const PaygEstimator = ({ className = "" }: { className?: string }) => {
  const [tier, setTier] = useState<Tier>("standard");
  const [usage, setUsage] = useState<Record<UsageKey, number>>(DEFAULT_USAGE);

  const rates = RATES[tier];

  const lines = useMemo(
    () =>
      INPUTS.map((input) => ({
        ...input,
        qty: usage[input.key],
        rate: rates[input.key],
        cost: usage[input.key] * rates[input.key],
      })),
    [rates, usage],
  );

  const total = lines.reduce((sum, line) => sum + line.cost, 0);

  return (
    <div
      id="payg-estimator"
      className={`rounded-2xl border border-border/60 bg-card p-6 shadow-sm sm:p-7 ${className}`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
              Pay As You Go
            </p>
            <h3 className="mt-1 text-lg font-extrabold tracking-tight text-foreground">
              Estimate your monthly usage cost
            </h3>
            <p className="mt-1 max-w-md text-sm leading-relaxed text-muted-foreground">
              Move the sliders to a typical month for your business. The plan
              price is separate — this is only what you send and run.
            </p>
          </div>
        </div>

        <div
          className="flex shrink-0 rounded-full border border-border/60 bg-muted/50 p-1"
          role="group"
          aria-label="PAYG rate tier"
        >
          {(
            [
              { id: "standard", label: "Standard" },
              { id: "lowest", label: "Professional lowest" },
            ] as { id: Tier; label: string }[]
          ).map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setTier(option.id)}
              aria-pressed={tier === option.id}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                tier === option.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_260px] lg:gap-8">
        <div className="space-y-5">
          {lines.map((line) => (
            <div key={line.key}>
              <div className="mb-2 flex items-baseline justify-between gap-3">
                <label
                  htmlFor={`payg-${line.key}`}
                  className="text-sm font-bold text-foreground"
                >
                  {line.label}
                </label>
                <span className="text-sm font-black tabular-nums text-foreground">
                  {number.format(line.qty)}
                </span>
              </div>
              <Slider
                id={`payg-${line.key}`}
                value={[line.qty]}
                min={line.min}
                max={line.max}
                step={line.step}
                onValueChange={([value]) =>
                  setUsage((current) => ({ ...current, [line.key]: value }))
                }
                thumbLabel={line.label}
              />
              <p className="mt-1.5 text-xs text-muted-foreground">
                {line.hint} · {rateLabel(line.key, line.rate)}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-primary/25 bg-primary/5 p-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Estimated usage
            </p>
            <p className="mt-1 text-3xl font-black tracking-tight text-foreground">
              {money.format(total)}
            </p>
            <p className="text-xs font-semibold text-muted-foreground">
              per month, on top of your plan
            </p>

            <ul className="mt-4 space-y-1.5 border-t border-primary/20 pt-4">
              {lines.map((line) => (
                <li
                  key={line.key}
                  className="flex items-baseline justify-between gap-2 text-xs"
                >
                  <span className="text-muted-foreground">{line.label}</span>
                  <span className="font-bold tabular-nums text-foreground">
                    {money.format(line.cost)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <Button
            asChild
            variant="outline"
            className="mt-5 w-full rounded-full border-primary/30 font-bold hover:bg-primary/10 hover:text-primary"
          >
            <a
              href={PAY_PER_USE_LINK}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Receipt className="mr-2 h-4 w-4" />
              Current rates
            </a>
          </Button>
        </div>
      </div>

      <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
        <span>
          Indicative estimate only — phone numbers, call minutes, voicemail and
          premium workflow actions are billed separately at published rates.
          Expert plans pay standard rates; Professional unlocks the lowest
          rates.
        </span>
      </p>
    </div>
  );
};

export default PaygEstimator;
