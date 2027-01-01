import { useMemo, useState } from "react";
import { ArrowRight, Check, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionLink } from "./SectionLink";
import { APP_PRICING_LINK } from "./appPricingLink";
import { BOOK_DEMO_LINK } from "./demoCalendar";
import {
  PACKAGE_COPY,
  PACKAGE_GROUPS,
  PACKAGE_INCLUDES,
  PACKAGE_ITEMS,
  PACKAGE_NOTE,
  packageIncludedBy,
  type PackageGroup,
  type PackageItem,
} from "./packageBuilder";

const money = (value: number) =>
  `$${Math.round(value).toLocaleString("en-AU")}`;

const PackageRow = ({
  item,
  selected,
  includedIn,
  onToggle,
}: {
  item: PackageItem;
  selected: boolean;
  /** Set when a bigger rung already covers this one. */
  includedIn?: string;
  onToggle: () => void;
}) => (
  <button
    type="button"
    onClick={onToggle}
    aria-pressed={selected}
    disabled={Boolean(includedIn)}
    className={`w-full rounded-xl border px-3 py-3 text-left transition-colors ${
      includedIn
        ? "cursor-not-allowed border-border/40 bg-muted/40"
        : selected
          ? "border-primary bg-primary/10"
          : "border-border/60 bg-card hover:border-primary/40 hover:bg-primary/5"
    }`}
  >
    <span className="flex items-start justify-between gap-2">
      <span className="flex min-w-0 items-start gap-2">
        <span
          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
            includedIn
              ? "border-muted-foreground/40 bg-muted text-muted-foreground"
              : selected
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background"
          }`}
        >
          {(selected || includedIn) && (
            <Check className="h-3 w-3" strokeWidth={3} />
          )}
        </span>
        <span className="min-w-0">
          <span className="block text-xs font-bold leading-snug text-foreground">
            {item.name}
          </span>
          <span
            className={`mt-0.5 block text-[11px] font-semibold ${
              includedIn
                ? "text-muted-foreground line-through"
                : "text-muted-foreground"
            }`}
          >
            {item.price}
            {item.priceAfter && item.priceAfter !== item.price
              ? ` → ${item.priceAfter}`
              : ""}
          </span>
        </span>
      </span>
      {includedIn ? (
        <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.1em] text-muted-foreground">
          {PACKAGE_COPY.includedIn} {includedIn}
        </span>
      ) : (
        item.badge && (
          <span className="shrink-0 rounded-full bg-primary/15 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.1em] text-primary">
            {item.badge}
          </span>
        )
      )}
    </span>
    <span className="mt-2 block text-[11px] leading-relaxed text-muted-foreground">
      {item.detail}
    </span>
  </button>
);

const PackageColumn = ({
  group,
  selected,
  onToggle,
}: {
  group: PackageGroup;
  selected: Record<string, boolean>;
  onToggle: (group: PackageGroup, item: PackageItem) => void;
}) => (
  <div className="flex flex-col rounded-2xl border border-border/60 bg-muted/30 p-4">
    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
      {group.eyebrow}
    </p>
    <h3 className="mt-1 text-sm font-extrabold tracking-tight text-foreground">
      {group.title}
    </h3>
    <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
      {group.note}
    </p>
    <div className="mt-3 space-y-2">
      {group.items.map((item) => (
        <PackageRow
          key={item.id}
          item={item}
          selected={Boolean(selected[item.id])}
          includedIn={packageIncludedBy(item.id, selected)}
          onToggle={() => onToggle(group, item)}
        />
      ))}
    </div>
  </div>
);

/**
 * "Build your own package" — the picker that sits inside the "Same engine —
 * you choose the help" section. Software is pick-one; the done-for-you rungs
 * and the full managed rungs combine. The estimate is a rough monthly figure;
 * the real number comes back as a quote.
 */
export const PackageBuilder = () => {
  const [selected, setSelected] = useState<Record<string, boolean>>({
    app: true,
  });

  const toggle = (group: PackageGroup, item: PackageItem) => {
    // Already covered by a bigger rung in the package — nothing to add.
    if (packageIncludedBy(item.id, selected)) return;
    setSelected((current) => {
      const next = { ...current };
      if (group.single) {
        group.items.forEach((option) => {
          delete next[option.id];
        });
      }
      if (current[item.id]) {
        delete next[item.id];
        return next;
      }
      next[item.id] = true;
      // A bigger rung takes the smaller ones it already covers out of the
      // package, so nobody is charged twice for the same work.
      (PACKAGE_INCLUDES[item.id] ?? []).forEach((includedId) => {
        delete next[includedId];
      });
      return next;
    });
  };

  const { first, after, count } = useMemo(() => {
    const chosen = PACKAGE_ITEMS.filter((item) => selected[item.id]);
    return {
      first: chosen.reduce((total, item) => total + item.monthly, 0),
      after: chosen.reduce(
        (total, item) => total + (item.monthlyAfter ?? item.monthly),
        0,
      ),
      count: chosen.length,
    };
  }, [selected]);

  const stepsDown = Math.round(after) !== Math.round(first);

  return (
    <div className="mt-5 overflow-hidden rounded-3xl border border-border/60 bg-card shadow-sm">
      <div className="border-b border-border/60 px-6 py-6 lg:px-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
          {PACKAGE_COPY.eyebrow}
        </p>
        <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          {PACKAGE_COPY.lead}{" "}
          <span className="italic text-primary">{PACKAGE_COPY.accent}</span>
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {PACKAGE_COPY.sub}
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 px-6 py-6 lg:grid-cols-3 lg:px-8">
        {PACKAGE_GROUPS.map((group) => (
          <PackageColumn
            key={group.id}
            group={group}
            selected={selected}
            onToggle={toggle}
          />
        ))}
      </div>

      <div className="border-t border-border/60 bg-muted/40 px-6 py-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Receipt className="h-4 w-4" />
              </span>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                {PACKAGE_COPY.estimateLabel}
                {count > 0 ? ` · ${count} item${count === 1 ? "" : "s"}` : ""}
              </p>
            </div>
            {count === 0 ? (
              <p className="mt-2 text-sm font-semibold text-muted-foreground">
                {PACKAGE_COPY.emptyNote}
              </p>
            ) : (
              <p className="mt-2 text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                ≈ {money(first)}/mo
                {stepsDown && (
                  <span className="ml-2 text-base font-bold text-muted-foreground">
                    for months 1–3, then ≈ {money(after)}/mo
                  </span>
                )}
              </p>
            )}
            <p className="mt-2 max-w-xl text-[11px] leading-relaxed text-muted-foreground">
              {PACKAGE_COPY.estimateNote}
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row lg:flex-col lg:items-stretch">
            <Button
              asChild
              className="h-12 rounded-full px-6 text-sm font-bold shadow-lg shadow-primary/25"
            >
              <a
                href={BOOK_DEMO_LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                {PACKAGE_COPY.quoteCta}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-full border-2 border-primary/30 px-6 text-sm font-bold hover:bg-primary/10 hover:text-primary"
            >
              <SectionLink href={APP_PRICING_LINK}>
                {PACKAGE_COPY.signupCta}
              </SectionLink>
            </Button>
          </div>
        </div>
        <p className="mt-4 border-t border-border/60 pt-4 text-[11px] leading-relaxed text-muted-foreground">
          {PACKAGE_NOTE}
        </p>
      </div>
    </div>
  );
};

export default PackageBuilder;
