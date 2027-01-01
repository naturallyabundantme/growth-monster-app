import { ArrowRight, CircleCheck, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DIAGNOSTIC_LINK, GROWTH_AUDIT_LINK } from "./data";
import { SectionLink } from "./SectionLink";
import {
  SERVICE_RUNGS,
  SERVICE_RUNGS_HEADING,
  SERVICE_RUNGS_NOTE,
} from "./serviceRungs";

/**
 * The weekly and per-member rungs — the services that sit between the app plans
 * and full managed. Shown on the managed proposal and the "how we help" page.
 */
export const ServiceRungsSection = ({
  className = "",
  tone = "muted",
  showManaged = true,
}: {
  className?: string;
  tone?: "muted" | "plain";
  /** The managed rung is redundant on the managed proposal page itself. */
  showManaged?: boolean;
}) => {
  const rungs = showManaged
    ? SERVICE_RUNGS
    : SERVICE_RUNGS.filter((rung) => rung.id !== "managed");

  return (
    <section
      id="smaller-rungs"
      className={`scroll-mt-28 border-b border-border/40 py-16 lg:py-20 ${
        tone === "muted" ? "bg-muted/40" : ""
      } ${className}`}
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            {SERVICE_RUNGS_HEADING.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {SERVICE_RUNGS_HEADING.lead}{" "}
            <span className="italic text-primary">
              {SERVICE_RUNGS_HEADING.accent}
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {SERVICE_RUNGS_HEADING.sub}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rungs.map((rung) => (
            <div
              key={rung.id}
              className={`flex flex-col rounded-2xl border bg-card p-6 shadow-sm ${
                rung.featured
                  ? "border-2 border-primary/40 shadow-lg shadow-primary/10"
                  : "border-border/60"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-extrabold leading-tight tracking-tight text-foreground">
                  {rung.name}
                </h3>
                {rung.badge ? (
                  <span className="shrink-0 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-primary">
                    {rung.badge}
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                {rung.tagline}
              </p>
              <p className="mt-3 text-2xl font-black tracking-tight text-foreground">
                {rung.price}
              </p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-muted-foreground">
                {rung.priceNote}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {rung.desc}
              </p>
              <ul className="mt-4 flex-1 space-y-2">
                {rung.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-sm">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{bullet}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-start gap-2 border-t border-border/60 pt-4 text-xs leading-relaxed text-muted-foreground">
                <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <span>{rung.notIncluded}</span>
              </p>
              {rung.cta && rung.href ? (
                <SectionLink
                  href={rung.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                >
                  {rung.cta}
                  <ArrowRight className="h-4 w-4" />
                </SectionLink>
              ) : null}
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-3xl border-2 border-primary/25 bg-primary/5 p-7 text-center sm:p-9">
          <h3 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
            Not sure which rung you need?
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Take the suitability quiz for an instant read on where your leak
            actually is, or book a demo and we will tell you honestly which rung
            to start on — including when the free Growth Portal is the right
            answer.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              className="h-12 rounded-full px-7 text-sm font-bold shadow-lg shadow-primary/25"
            >
              <a href={DIAGNOSTIC_LINK}>
                Take the suitability quiz
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-full border-2 border-primary/30 px-7 text-sm font-bold hover:bg-primary/10 hover:text-primary"
            >
              <a
                href={GROWTH_AUDIT_LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
          {SERVICE_RUNGS_NOTE}
        </p>
      </div>
    </section>
  );
};

export default ServiceRungsSection;
