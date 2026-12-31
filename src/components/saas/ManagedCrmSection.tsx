import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  CircleCheck,
  Compass,
  Megaphone,
  Users,
} from "lucide-react";
import { GROWTH_AUDIT_LINK, GROWTH_AUDIT_NOTE, IN_HOUSE_LINK } from "./data";
import {
  ADDON_COMPARISON_COLUMNS,
  ADDON_COMPARISON_NOTE,
} from "./addOnComparison";
import { LeadGenDetails } from "./LeadGenDetails";

const ADDON_ICONS: Record<string, typeof Briefcase> = {
  managed: Briefcase,
  leadgen: Megaphone,
  "leadership-coaching": Users,
};

/**
 * The three paid add-ons, side by side — Reduce Marketing Overwhelm, Consistent
 * Lead Flow and Leadership Performance Coaching. One card each, one link to the
 * full proposal, and no second table repeating the same three offers.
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
            Three ways to put a team around the tool. Take one, or stack them —
            each is priced separately and quoted after a demo call.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ADDON_COMPARISON_COLUMNS.map((column) => {
            const Icon = ADDON_ICONS[column.id] ?? Briefcase;
            return (
              <article
                key={column.id}
                className={`flex flex-col rounded-3xl border bg-card p-7 shadow-sm ${
                  column.highlight
                    ? "border-primary/40 ring-1 ring-primary/20"
                    : "border-border/60"
                }`}
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                    {column.badge}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold tracking-tight text-foreground">
                  {column.name}
                </h3>
                <p className="mt-2 text-2xl font-black tracking-tight text-foreground">
                  {column.price}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
                  {column.billing}
                </p>

                <ul className="mt-5 space-y-2">
                  {column.included.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <p className="border-t border-border/60 pt-4 text-xs leading-relaxed text-muted-foreground">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-foreground">
                      Who it&apos;s for
                    </span>
                    <span className="mt-1 block">{column.bestFor}</span>
                  </p>

                  <div className="mt-6 flex flex-col gap-3">
                    {column.id === "leadgen" && (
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
                    )}
                    <Button
                      asChild
                      variant="outline"
                      className="w-full rounded-full border-2 border-primary/30 py-6 text-base font-bold hover:bg-primary/10 hover:text-primary"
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
                    <a
                      href={column.cta.href}
                      className="inline-flex items-center justify-center gap-1.5 text-sm font-bold text-primary-bright hover:underline"
                    >
                      See the full proposal
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Hidden breakdown — opens from "Learn more" on Consistent Lead Flow */}
        {leadGenOpen && (
          <div id="leadgen" ref={leadGenRef} className="mt-6 scroll-mt-28">
            <LeadGenDetails onClose={() => setLeadGenOpen(false)} />
          </div>
        )}

        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
          {ADDON_COMPARISON_NOTE}
        </p>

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
