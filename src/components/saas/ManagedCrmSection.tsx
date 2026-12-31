import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown, CircleCheck, Compass } from "lucide-react";
import {
  GROWTH_AUDIT_LINK,
  GROWTH_AUDIT_NOTE,
  IN_HOUSE_LINK,
  LEAD_GEN_PROPOSAL_LINK,
  MANAGED_CRM_NOTE,
  MANAGED_CRM_OFFERS,
  MANAGED_CRM_PROPOSAL_LINK,
} from "./data";
import { PROPOSAL_PHASES } from "./managedCrmProposal";
import { LeadershipCoachingCard } from "./LeadershipCoachingCard";
import { LeadGenDetails } from "./LeadGenDetails";
import { AddOnComparison } from "./AddOnComparison";

/**
 * The done-for-you side of the business: managed CRM and the lead generation
 * add-on, both quoted separately from the app subscription, both gated behind a
 * demo call so nobody buys a service that does not fit. Leadership coaching
 * lives here too, with the other add-ons.
 */
export const ManagedCrmSection = () => {
  const [leadGenOpen, setLeadGenOpen] = useState(false);
  const leadGenRef = useRef<HTMLDivElement | null>(null);

  const toggleLeadGen = () => {
    const next = !leadGenOpen;
    setLeadGenOpen(next);
    if (next) {
      requestAnimationFrame(() =>
        leadGenRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
      );
    }
  };

  /* /#leadgen opens the breakdown and lands on "Consistent Lead Flow — the
     detail" itself, not the card above it. */
  useEffect(() => {
    const onSection = (event: Event) => {
      const detail = (event as CustomEvent<{ id?: string }>).detail;
      if (detail?.id !== "leadgen") return;
      setLeadGenOpen(true);
      // The panel only exists once open — scroll to it after it renders.
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          leadGenRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          }),
        ),
      );
    };
    window.addEventListener("gm:section", onSection);
    return () => window.removeEventListener("gm:section", onSection);
  }, []);

  return (
    <section
      id="managed-crm"
      className="border-b border-border/40 py-20 lg:py-28"
    >
      <div className="container mx-auto px-4">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Reduce Marketing Overwhelm
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            The app is the tool.{" "}
            <span className="italic text-primary">We can be the team.</span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
            If you would rather not build and run the system yourself, we do it
            for you — and add Consistent Lead Flow when the pipeline needs more
            leads coming in.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {MANAGED_CRM_OFFERS.map((offer) => (
            <div
              key={offer.name}
              className="flex scroll-mt-28 flex-col rounded-3xl border border-border/60 bg-card p-7 shadow-sm sm:p-9"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <offer.icon className="h-6 w-6" />
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                    {offer.tagline}
                  </p>
                  <p className="mt-1 text-2xl font-black tracking-tight text-foreground">
                    {offer.price}
                  </p>
                  <p className="mt-1 max-w-[14rem] text-[11px] leading-snug text-muted-foreground">
                    {offer.priceNote}
                  </p>
                </div>
              </div>
              <h3 className="text-2xl font-extrabold tracking-tight text-foreground">
                {offer.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {offer.desc}
              </p>
              <ul className="mt-5 flex-1 space-y-2">
                {offer.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-sm">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{bullet}</span>
                  </li>
                ))}
              </ul>

              {offer.id === "leadgen" ? (
                <div className="mt-7">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={toggleLeadGen}
                    aria-expanded={leadGenOpen}
                    aria-controls="lead-gen-details"
                    className="w-full rounded-full border-2 border-primary/30 py-6 text-base font-bold hover:bg-primary/10 hover:text-primary"
                  >
                    {leadGenOpen ? "Hide the details" : "Learn more"}
                    <ChevronDown
                      className={`ml-2 h-4 w-4 transition-transform ${
                        leadGenOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Button>
                  <div className="mt-3 flex flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-5">
                    <a
                      href={LEAD_GEN_PROPOSAL_LINK}
                      className="flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                    >
                      See the full proposal
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    <a
                      href={GROWTH_AUDIT_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                    >
                      Book a demo
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ) : (
                <Button
                  asChild
                  variant="outline"
                  className="mt-7 w-full rounded-full border-2 border-primary/30 py-6 text-base font-bold hover:bg-primary/10 hover:text-primary"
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
              )}
            </div>
          ))}
        </div>

        {/* Hidden breakdown — opens from "Learn more" on Consistent Lead Flow */}
        {leadGenOpen && (
          <div id="leadgen" ref={leadGenRef} className="mt-6 scroll-mt-28">
            <LeadGenDetails onClose={() => setLeadGenOpen(false)} />
          </div>
        )}

        {/* Paid add-on — leadership coaching for the people running it */}
        <div className="mt-10">
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                Optional add-on
              </p>
              <h3 className="mt-2 text-xl font-extrabold tracking-tight text-foreground">
                Add leadership coaching to any plan
              </h3>
            </div>
            <p className="text-xs font-semibold text-muted-foreground">
              Priced separately, on top of your subscription
            </p>
          </div>
          <LeadershipCoachingCard />
        </div>

        <AddOnComparison className="mt-12" />

        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
          {MANAGED_CRM_NOTE}
        </p>

        {/* 3-phase roadmap summary — full detail lives on /managed-crm */}
        <div className="mt-10 rounded-3xl border border-border/60 bg-card p-7 shadow-sm sm:p-9">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                How it works
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">
                A 3-phase roadmap — month-to-month to start
              </h3>
            </div>
            <a
              href={MANAGED_CRM_PROPOSAL_LINK}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-primary hover:underline"
            >
              See the full proposal
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {PROPOSAL_PHASES.map((phase) => (
              <div
                key={phase.id}
                className="rounded-2xl border border-border/60 bg-muted/40 p-5"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                  {phase.phase}
                </p>
                <p className="mt-1 text-sm font-bold text-foreground">
                  {phase.name}
                </p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  {phase.term}
                </p>
                <p className="mt-3 text-2xl font-black tracking-tight text-foreground">
                  {phase.price}
                  <span className="text-xs font-bold text-muted-foreground">
                    {phase.unit}
                  </span>
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
            Start month-to-month at $2,997 for 90 days. From month 4 the rate
            drops to $1,997 — a $12,000 annual saving. You can take that rate
            month-to-month or lock it in for 12 months; the term protects the
            rate rather than buying a discount you would otherwise lose. All
            pricing in AUD.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border-2 border-primary/25 bg-primary/5 p-7 sm:p-9">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-background px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                <Compass className="h-3.5 w-3.5" />
                Step one
              </div>
              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Book a demo first
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {GROWTH_AUDIT_NOTE}
              </p>
              <a
                href={IN_HOUSE_LINK}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
              >
                Prefer to own it? Build it in-house
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <Button
              asChild
              className="h-14 rounded-full px-8 text-base font-bold shadow-xl shadow-primary/25"
            >
              <a
                href={GROWTH_AUDIT_LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManagedCrmSection;
