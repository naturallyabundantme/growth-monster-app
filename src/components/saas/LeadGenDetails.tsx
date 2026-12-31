import { Button } from "@/components/ui/button";
import { ArrowRight, Check, CircleCheck, Minus, Wallet, X } from "lucide-react";
import { GROWTH_AUDIT_LINK } from "./data";
import { LEAD_GEN_OFFER } from "./leadGenOffer";

type LeadGenDetailsProps = {
  onClose: () => void;
  className?: string;
};

/**
 * The hidden breakdown behind "Learn more" on the Consistent Lead Flow card:
 * what is included, what ad spend looks like, how it runs, and who it is
 * genuinely not for.
 */
export const LeadGenDetails = ({
  onClose,
  className = "",
}: LeadGenDetailsProps) => (
  <div
    id="lead-gen-details"
    className={`scroll-mt-24 rounded-3xl border-2 border-primary/25 bg-card p-7 shadow-sm sm:p-9 ${className}`}
  >
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
          Consistent Lead Flow — the detail
        </p>
        <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          What Consistent Lead Flow actually includes
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {LEAD_GEN_OFFER.intro}
        </p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Hide the lead generation details"
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
      >
        <X className="h-4 w-4" />
      </button>
    </div>

    <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div>
        <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">
          What is included
        </h4>
        <ul className="mt-4 space-y-2.5">
          {LEAD_GEN_OFFER.included.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm">
              <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-border/60 bg-muted/40 p-6">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Wallet className="h-5 w-5" />
        </div>
        <h4 className="mt-4 text-sm font-bold uppercase tracking-wider text-foreground">
          Management and ad spend
        </h4>
        <dl className="mt-4 space-y-3 text-sm">
          {LEAD_GEN_OFFER.pricing.map((phase) => (
            <div key={phase.label}>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                {phase.label}
              </dt>
              <dd className="font-bold text-foreground">{phase.value}</dd>
            </div>
          ))}
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Ad spend — recommended
            </dt>
            <dd className="font-bold text-foreground">
              {LEAD_GEN_OFFER.adSpend.recommended}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Ad spend — minimum floor
            </dt>
            <dd className="font-bold text-foreground">
              {LEAD_GEN_OFFER.adSpend.minimum}
            </dd>
          </div>
        </dl>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          {LEAD_GEN_OFFER.adSpend.note}
        </p>
      </div>
    </div>

    <div className="mt-9">
      <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">
        How it runs
      </h4>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {LEAD_GEN_OFFER.steps.map((step, i) => (
          <div
            key={step.title}
            className="rounded-2xl border border-border/60 bg-muted/40 p-5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-black text-primary-foreground">
              {i + 1}
            </div>
            <p className="mt-3 text-sm font-bold text-foreground">
              {step.title}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {step.body}
            </p>
          </div>
        ))}
      </div>
    </div>

    <div className="mt-9 grid gap-4 sm:grid-cols-2">
      <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6">
        <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-foreground">
          <Check className="h-4 w-4 text-primary" />A good fit when
        </h4>
        <ul className="mt-3 space-y-2">
          {LEAD_GEN_OFFER.goodFit.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm">
              <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-border/60 bg-muted/40 p-6">
        <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-foreground">
          <Minus className="h-4 w-4 text-muted-foreground" />
          Not yet when
        </h4>
        <ul className="mt-3 space-y-2">
          {LEAD_GEN_OFFER.notFit.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm">
              <Minus className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              <span className="text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
      {LEAD_GEN_OFFER.note}
    </p>

    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
      <Button
        asChild
        className="h-12 rounded-full px-7 font-bold shadow-lg shadow-primary/20"
      >
        <a href={GROWTH_AUDIT_LINK} target="_blank" rel="noopener noreferrer">
          Book a 60-minute growth audit
          <ArrowRight className="ml-2 h-4 w-4" />
        </a>
      </Button>
      <button
        type="button"
        onClick={onClose}
        className="text-sm font-bold text-muted-foreground underline decoration-dotted underline-offset-2 transition-colors hover:text-primary hover:decoration-solid"
      >
        Hide the details
      </button>
    </div>
  </div>
);

export default LeadGenDetails;
