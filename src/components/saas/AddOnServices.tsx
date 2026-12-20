import { ArrowRight, CircleCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  GROWTH_AUDIT_LINK,
  MANAGED_CRM_NOTE,
  MANAGED_CRM_OFFERS,
} from "./data";

export type AddOnId = "managed" | "leadgen";

type AddOnServicesProps = {
  /** Add-ons the answers actually point to — empty means neither is needed yet. */
  recommended?: AddOnId[];
  className?: string;
};

/**
 * Reduce Marketing Overwhelm and Consistent Lead Flow, shown at the end of the quiz so
 * people can see the services that sit on top of their plan — each one quoted
 * only after a growth audit.
 */
const AddOnServices = ({ recommended = [], className }: AddOnServicesProps) => {
  const anyRecommended = recommended.length > 0;

  return (
    <div className={className}>
      <h3 className="mb-2 text-center text-sm font-bold uppercase tracking-wider text-muted-foreground">
        Add-on services
      </h3>
      <p className="mx-auto mb-5 max-w-lg text-center text-sm text-muted-foreground">
        {anyRecommended
          ? "Your answers point to help beyond the app. Both are priced separately from your plan — the managed core runs at $1,997/mo ongoing (Phase 1 is $2,997/mo for the first 90 days), plus optional add-ons — and only quoted after a growth audit."
          : "Optional extras, priced separately from your plan. Your answers say the app on its own is enough for now — you can add these whenever you want."}
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {MANAGED_CRM_OFFERS.map((offer) => {
          const featured = recommended.includes(offer.id as AddOnId);
          return (
            <div
              key={offer.id}
              className={`flex flex-col rounded-2xl border p-6 ${
                featured
                  ? "border-primary/40 bg-primary/5"
                  : "border-border/60 bg-card"
              }`}
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                  <offer.icon className="h-5 w-5 text-primary" />
                </div>
                {featured && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                    <Sparkles className="h-3 w-3" />
                    Recommended for you
                  </span>
                )}
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                {offer.tagline}
              </span>
              <h4 className="mt-1 text-lg font-bold text-foreground">
                {offer.name}
              </h4>
              <p className="mt-1 text-sm font-bold text-foreground">
                {offer.price}
              </p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {offer.desc}
              </p>
              <ul className="mt-4 space-y-2">
                {offer.bullets.slice(0, 2).map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-sm">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{bullet}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                variant={featured ? "default" : "outline"}
                className={`mt-5 w-full rounded-full font-bold ${
                  featured
                    ? ""
                    : "border-primary/25 hover:bg-primary/10 hover:text-primary"
                }`}
              >
                <a
                  href={GROWTH_AUDIT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a growth audit
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
        {MANAGED_CRM_NOTE}
      </p>
    </div>
  );
};

export { AddOnServices };
export default AddOnServices;
