import { ArrowUpRight, BookOpen, LifeBuoy } from "lucide-react";
import { GROWTH_PORTAL_LINK, GROWTH_PORTAL_SOPS_LINK } from "./portalLinks";

const OPTIONS = [
  {
    icon: LifeBuoy,
    title: "I will figure it out myself",
    body: "No problem — the Growth Portal is there just in case you have any questions along the way.",
    cta: "Open the Growth Portal",
    href: GROWTH_PORTAL_LINK,
  },
  {
    icon: BookOpen,
    title: "Give me my templates and SOPs",
    body: "Good news — they are free in our Growth Portal. Help yourself.",
    cta: "Get the templates & SOPs",
    href: GROWTH_PORTAL_SOPS_LINK,
  },
];

/**
 * The free DIY path offered on both quiz results screens: the Growth Portal,
 * with templates and SOPs, for people who are not ready to buy a plan.
 */
export const GrowthPortalPaths = ({
  className = "",
}: {
  className?: string;
}) => (
  <div
    className={`rounded-2xl border border-border/60 bg-card p-6 shadow-sm ${className}`}
  >
    <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
      Not ready for a plan? Start free
    </h2>
    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
      Two ways to get moving today without spending anything.
    </p>
    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {OPTIONS.map((option) => {
        const Icon = option.icon;
        return (
          <a
            key={option.title}
            href={option.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-xl border border-border/60 bg-background p-4 transition-all hover:border-primary/40 hover:bg-primary/5"
          >
            <span className="flex items-center gap-2">
              <Icon className="h-4 w-4 shrink-0 text-primary" />
              <span className="text-sm font-bold text-foreground group-hover:text-primary">
                {option.title}
              </span>
            </span>
            <span className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">
              {option.body}
            </span>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">
              {option.cta}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        );
      })}
    </div>
  </div>
);

export default GrowthPortalPaths;
