import { ArrowRight } from "lucide-react";
import { SectionLink } from "./SectionLink";
import { COMPARE_PAID_TIERS } from "./compareOptions";
import { WAVING_MONSTER } from "./data";

/**
 * The hero card: three ways to work with us, nothing else. The seven revenue
 * stages, the add-ons and the CRO offer each live on their own page — the
 * homepage only has to answer "who does the work?".
 */
export const HeroWaysCard = () => (
  <div className="relative mx-auto w-full max-w-md lg:ml-auto">
    <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
    <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card p-5 shadow-2xl sm:p-6">
      <div className="flex items-center gap-3">
        <img
          src={WAVING_MONSTER}
          alt="Growth Monster mascot waving"
          className="h-12 w-12 shrink-0 object-contain"
        />
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
            Three ways to work with us
          </p>
          <p className="text-sm font-bold text-foreground">
            Same engine — you choose the help
          </p>
        </div>
      </div>

      <ul className="mt-5 space-y-2.5">
        {COMPARE_PAID_TIERS.map((tier, index) => (
          <li key={tier.id}>
            <SectionLink
              href={tier.href}
              className="group flex items-center justify-between gap-3 rounded-xl border border-border/60 bg-muted/40 px-3 py-3 transition-colors hover:border-primary/40 hover:bg-primary/5"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <tier.icon className="h-4 w-4" />
                  <span className="absolute -left-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary text-[8px] font-black text-primary-foreground">
                    {index + 1}
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-bold text-foreground group-hover:text-primary">
                    {tier.tagline}
                  </span>
                  <span className="block truncate text-[11px] font-semibold text-muted-foreground">
                    {tier.name}
                  </span>
                </span>
              </span>
              <span className="shrink-0 text-right">
                <span className="block text-xs font-black text-foreground">
                  {tier.price}
                </span>
                <span className="block text-[10px] font-semibold text-muted-foreground">
                  {tier.effort
                    ? `You ${tier.effort.you}% · Us ${tier.effort.us}%`
                    : ""}
                </span>
              </span>
            </SectionLink>
          </li>
        ))}
      </ul>

      <SectionLink
        href="/how-we-help"
        className="mt-4 flex items-center justify-center gap-1.5 text-sm font-bold text-primary hover:underline"
      >
        See what fits at each revenue stage
        <ArrowRight className="h-4 w-4" />
      </SectionLink>
    </div>
  </div>
);

export default HeroWaysCard;
