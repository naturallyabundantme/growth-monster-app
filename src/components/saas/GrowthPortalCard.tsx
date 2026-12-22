import { ArrowRight, CircleCheck, Gift } from "lucide-react";
import { GROWTH_PORTAL_OFFER_LINK } from "./portalLinks";

/**
 * The free Growth Portal offer — templates, SOPs, training and a place to ask
 * questions, with no plan required. Sits where the paid Growth + Strategy
 * add-on used to, so the first thing beside the plans is something free.
 */
export const GrowthPortalCard = ({
  className = "",
}: {
  className?: string;
}) => (
  <div
    className={`rounded-2xl border-2 border-dashed border-primary/40 bg-muted/40 p-6 text-left sm:p-7 ${className}`}
  >
    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Gift className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Free — no plan required
          </p>
          <h3 className="mt-1 text-lg font-extrabold tracking-tight text-foreground">
            The Growth Portal
          </h3>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Templates, SOPs, training and a place to ask questions along the
            way. Start free, and only pick a plan when you want the software
            doing the work for you.
          </p>
        </div>
      </div>
      <div className="shrink-0 rounded-xl border border-primary/25 bg-background px-4 py-3 text-center">
        <p className="text-xl font-black text-foreground">$0</p>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          forever
        </p>
      </div>
    </div>

    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
      {[
        "Plug-and-play templates and SOPs",
        "Training and step-by-step walkthroughs",
        "Guidance when you get stuck",
        "No card, no trial, no lock-in",
      ].map((bullet) => (
        <li key={bullet} className="flex items-start gap-2 text-sm">
          <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span className="text-muted-foreground">{bullet}</span>
        </li>
      ))}
    </ul>

    <a
      href={GROWTH_PORTAL_OFFER_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
    >
      Open the free Growth Portal
      <ArrowRight className="h-4 w-4" />
    </a>
  </div>
);

export default GrowthPortalCard;
