import { useMemo, useState, type ElementType } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  CircleCheck,
  Receipt,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionLink } from "./SectionLink";
import { Reveal } from "./Reveal";
import { APP_PRICING_LINK } from "./appPricingLink";
import { BOOK_DEMO_LINK } from "./demoCalendar";
import {
  ASCENSION_INTRO,
  ASCENSION_NOTE,
  ASCENSION_STAGES,
} from "./homeContent";
import {
  LADDER_BUILDER_COPY,
  LADDER_INCLUDES,
  LADDER_OPTIONS,
  LADDER_OPTION_MAP,
  STAGE_PACKAGES,
  TIER_LABELS,
  TIER_ORDER,
  includedBy,
  type LadderOption,
} from "./ladderPackage";

const money = (value: number) =>
  `$${Math.round(value).toLocaleString("en-AU")}`;

const priceLabel = (option: LadderOption) =>
  option.priceAfter && option.priceAfter !== option.price
    ? `${option.price} → ${option.priceAfter}`
    : option.price;

const OptionRow = ({
  option,
  selected,
  includedIn,
  onToggle,
}: {
  option: LadderOption;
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
    className={`flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors ${
      includedIn
        ? "cursor-not-allowed border-border/40 bg-muted/40"
        : selected
          ? "border-primary bg-primary/10"
          : "border-border/60 bg-card hover:border-primary/40 hover:bg-primary/5"
    }`}
  >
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
    <span className="min-w-0 flex-1">
      <span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-xs font-bold leading-snug text-foreground">
          {option.name}
        </span>
        <span
          className={`text-xs font-black ${
            includedIn ? "text-muted-foreground line-through" : "text-primary"
          }`}
        >
          {priceLabel(option)}
        </span>
        {includedIn ? (
          <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.1em] text-muted-foreground">
            {LADDER_BUILDER_COPY.includedIn} {includedIn}
          </span>
        ) : (
          option.badge && (
            <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.1em] text-primary">
              {option.badge}
            </span>
          )
        )}
      </span>
      <span className="mt-1 block text-[11px] leading-relaxed text-muted-foreground">
        {option.detail}
      </span>
    </span>
  </button>
);

/** The free Growth Portal: always in the package, never tickable. */
const LockedRow = ({ option }: { option: LadderOption }) => (
  <div className="flex items-start gap-2.5 rounded-xl border border-primary/25 bg-primary/10 px-3 py-2.5">
    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border border-primary bg-primary text-primary-foreground">
      <Check className="h-3 w-3" strokeWidth={3} />
    </span>
    <span className="min-w-0 flex-1">
      <span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-xs font-bold leading-snug text-foreground">
          {option.name}
        </span>
        <span className="text-xs font-black text-primary">{option.price}</span>
        <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.1em] text-primary">
          {LADDER_BUILDER_COPY.includedLabel}
        </span>
      </span>
      <span className="mt-1 block text-[11px] leading-relaxed text-muted-foreground">
        {option.detail}
      </span>
    </span>
  </div>
);

const PackageSummary = ({
  chosen,
  first,
  after,
  onRemove,
  onClear,
}: {
  chosen: LadderOption[];
  first: number;
  after: number;
  onRemove: (id: string) => void;
  onClear: () => void;
}) => {
  const stepsDown = Math.round(after) !== Math.round(first);
  const paid = chosen.filter((option) => !option.locked);
  // Collapsed by default on phones so the basket never pushes the ladder down.
  const [open, setOpen] = useState(false);

  return (
    <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-sm">
      <div className="border-b border-border/60 px-5 py-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
          {LADDER_BUILDER_COPY.eyebrow}
        </p>
        <h3 className="mt-1.5 text-lg font-extrabold tracking-tight text-foreground">
          {LADDER_BUILDER_COPY.title}
        </h3>
        <p className="mt-1 hidden text-[11px] leading-relaxed text-muted-foreground lg:block">
          {LADDER_BUILDER_COPY.hint}
        </p>
      </div>

      <div className="px-5 py-4">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-2 rounded-xl border border-border/60 bg-muted/30 px-3 py-2 text-left lg:hidden"
        >
          <span className="text-xs font-black text-foreground">
            {paid.length === 0
              ? LADDER_BUILDER_COPY.emptyShort
              : `≈ ${money(first)}/mo · ${paid.length} item${paid.length === 1 ? "" : "s"}`}
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        <div className={`mt-3 lg:mt-0 ${open ? "" : "hidden"} lg:block`}>
          <ul className="space-y-2">
            {chosen.map((option) => (
              <li
                key={option.id}
                className="flex items-start justify-between gap-2 rounded-xl border border-border/60 bg-muted/30 px-3 py-2"
              >
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold leading-snug text-foreground">
                    {option.name}
                  </span>
                  <span className="mt-0.5 block text-[11px] font-semibold text-muted-foreground">
                    {option.locked
                      ? LADDER_BUILDER_COPY.includedLabel
                      : priceLabel(option)}
                  </span>
                </span>
                {option.locked ? (
                  <span className="shrink-0 rounded-full bg-primary/15 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.1em] text-primary">
                    {LADDER_BUILDER_COPY.includedLabel}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onRemove(option.id)}
                    aria-label={`Remove ${option.name}`}
                    className="shrink-0 rounded-full p-1 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </li>
            ))}
          </ul>

          {paid.length === 0 ? (
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              {LADDER_BUILDER_COPY.empty}
            </p>
          ) : (
            <>
              <div className="mt-4 flex items-center gap-2">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Receipt className="h-3.5 w-3.5" />
                </span>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  {LADDER_BUILDER_COPY.estimateLabel} · {paid.length} item
                  {paid.length === 1 ? "" : "s"}
                </p>
              </div>
              <p className="mt-1.5 text-xl font-black tracking-tight text-foreground">
                ≈ {money(first)}/mo
                {stepsDown && (
                  <span className="ml-1.5 text-xs font-bold text-muted-foreground">
                    {" "}
                    months 1–3
                  </span>
                )}
              </p>
              {stepsDown && (
                <p className="text-sm font-bold text-muted-foreground">
                  then ≈ {money(after)}/mo from month 4
                </p>
              )}
            </>
          )}

          <button
            type="button"
            onClick={onClear}
            className="mt-2 text-[11px] font-semibold text-primary underline decoration-dotted underline-offset-4 hover:decoration-solid"
          >
            {LADDER_BUILDER_COPY.clear}
          </button>

          <p className="mt-3 text-[10px] leading-relaxed text-muted-foreground">
            {LADDER_BUILDER_COPY.estimateNote}
          </p>
        </div>
      </div>

      <div className="space-y-2 border-t border-border/60 bg-muted/40 px-5 py-4">
        <Button
          asChild
          className="h-11 w-full rounded-full text-sm font-bold shadow-lg shadow-primary/25"
        >
          <a href={BOOK_DEMO_LINK} target="_blank" rel="noopener noreferrer">
            {LADDER_BUILDER_COPY.quoteCta}
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
        <Button
          asChild
          variant="outline"
          className="h-11 w-full rounded-full border-2 border-primary/30 text-sm font-bold hover:bg-primary/10 hover:text-primary"
        >
          <SectionLink href={APP_PRICING_LINK}>
            {LADDER_BUILDER_COPY.signupCta}
          </SectionLink>
        </Button>
      </div>
    </div>
  );
};

/**
 * Revenue stage is the spine, and the level of help that fits that stage sits
 * inside it: two app plans, three done-for-you starter rungs, three full
 * managed rungs. Every priced option is tickable, so the visitor builds their
 * own package as they read and sees the monthly estimate update beside it. The
 * free Growth Portal is always in the package and cannot be removed.
 */
export const AscensionSection = () => {
  // The free Growth Portal is in every package and cannot be removed.
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  const toggle = (option: LadderOption) => {
    if (option.locked) return;
    // Already covered by a bigger rung in the package — nothing to add.
    if (includedBy(option.id, selected)) return;
    setSelected((current) => {
      const next = { ...current };
      if (option.group) {
        LADDER_OPTIONS.forEach((other) => {
          if (other.group === option.group) delete next[other.id];
        });
      }
      if (current[option.id]) {
        delete next[option.id];
        return next;
      }
      next[option.id] = true;
      // A bigger rung takes the smaller ones it already covers out of the
      // package, so nobody is charged twice for the same work.
      (LADDER_INCLUDES[option.id] ?? []).forEach((includedId) => {
        delete next[includedId];
      });
      return next;
    });
  };

  const remove = (id: string) => {
    if (LADDER_OPTION_MAP[id]?.locked) return;
    setSelected((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  };

  const { chosen, first, after } = useMemo(() => {
    const picked = LADDER_OPTIONS.filter(
      (option) => option.locked || selected[option.id],
    );
    return {
      chosen: picked,
      first: picked.reduce((total, option) => total + option.monthly, 0),
      after: picked.reduce(
        (total, option) => total + (option.monthlyAfter ?? option.monthly),
        0,
      ),
    };
  }, [selected]);

  return (
    <section
      id="how-we-help"
      className="scroll-mt-24 border-b border-border/40 bg-muted/40 py-20 lg:py-28"
    >
      <div className="container mx-auto px-4">
        <Reveal className="mb-12 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
            What fits at each stage · monthly revenue
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            From your first dollar to{" "}
            <span className="italic text-primary">$1M a month</span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {ASCENSION_INTRO}
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm font-semibold text-primary">
            {LADDER_BUILDER_COPY.prompt}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
          <div className="order-2 lg:order-1">
            <ol className="relative mx-auto max-w-4xl space-y-6">
              {/* The rail the rungs hang off — the dashes flow downward. */}
              <div
                aria-hidden="true"
                className="animate-flow-line absolute bottom-8 left-6 top-8 hidden w-[2px] opacity-40 sm:block"
              />
              {ASCENSION_STAGES.map((stage, index) => {
                const Cta: ElementType = stage.external ? "a" : SectionLink;
                const externalProps = stage.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {};
                const stagePackage = STAGE_PACKAGES[stage.id] ?? {
                  options: [],
                };
                const stageOptions = stagePackage.options
                  .map((id) => LADDER_OPTION_MAP[id])
                  .filter(Boolean);
                const optionGroups = TIER_ORDER.map((tier) => ({
                  tier,
                  label: TIER_LABELS[tier],
                  items: stageOptions.filter((option) => option.tier === tier),
                })).filter((group) => group.items.length > 0);

                return (
                  <li
                    key={stage.id}
                    id={stage.id}
                    className="relative scroll-mt-28"
                  >
                    <Reveal className="relative flex gap-4 sm:gap-6">
                      <div className="relative z-10 hidden shrink-0 sm:block">
                        <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary/30 bg-background text-primary shadow-sm">
                          <stage.icon className="h-5 w-5" />
                          <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-black text-primary-foreground">
                            {index + 1}
                          </span>
                        </div>
                      </div>

                      <div className="min-w-0 flex-1 rounded-3xl border border-border/60 bg-card p-6 shadow-sm transition-all hover:border-primary/40 hover:shadow-lg sm:p-8">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="min-w-0">
                            <p className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                              <stage.icon className="h-3.5 w-3.5" />
                              {stage.range}
                            </p>
                            <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground">
                              {stage.stage}
                            </h3>
                          </div>
                          <div className="text-left sm:text-right">
                            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                              {stage.help}
                            </p>
                            <p className="mt-1 text-2xl font-black tracking-tight text-foreground">
                              {stage.price}
                            </p>
                            <p className="mt-1 max-w-[16rem] text-[11px] leading-snug text-muted-foreground">
                              {stage.priceNote}
                            </p>
                          </div>
                        </div>

                        <div className="mt-6 grid grid-cols-1 gap-5 border-t border-border/60 pt-5 md:grid-cols-2">
                          <div>
                            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                              <AlertCircle className="h-3.5 w-3.5" />
                              What is really happening
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                              {stage.reality}
                            </p>
                          </div>
                          <div>
                            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                              <Sparkles className="h-3.5 w-3.5" />
                              The level of help that fits
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                              {stage.helpDetail}
                            </p>
                          </div>
                        </div>

                        <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                          {stage.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2 text-xs"
                            >
                              <CircleCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                              <span className="leading-relaxed text-muted-foreground">
                                {bullet}
                              </span>
                            </li>
                          ))}
                        </ul>

                        {optionGroups.length > 0 ? (
                          <div className="mt-5 rounded-2xl border border-dashed border-primary/30 bg-primary/5 p-4">
                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                              {LADDER_BUILDER_COPY.stageLabel}
                            </p>
                            <div className="mt-3 space-y-3">
                              {optionGroups.map((group) => (
                                <div key={group.tier}>
                                  <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                                    {group.label}
                                  </p>
                                  <div className="space-y-2">
                                    {group.items.map((option) =>
                                      option.locked ? (
                                        <LockedRow
                                          key={option.id}
                                          option={option}
                                        />
                                      ) : (
                                        <OptionRow
                                          key={option.id}
                                          option={option}
                                          selected={Boolean(
                                            selected[option.id],
                                          )}
                                          includedIn={includedBy(
                                            option.id,
                                            selected,
                                          )}
                                          onToggle={() => toggle(option)}
                                        />
                                      ),
                                    )}
                                  </div>
                                  {group.tier === "software" &&
                                  stagePackage.starterNote ? (
                                    <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                                      {LADDER_BUILDER_COPY.starterNote}{" "}
                                      <a
                                        href={
                                          LADDER_BUILDER_COPY.starterNoteHref
                                        }
                                        className="font-bold text-primary underline decoration-dotted underline-offset-4 hover:decoration-solid"
                                      >
                                        {LADDER_BUILDER_COPY.starterNoteCta}
                                      </a>
                                    </p>
                                  ) : null}
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        <Button
                          asChild
                          variant="outline"
                          className="mt-6 w-full rounded-full border-2 border-primary/30 text-sm font-bold hover:bg-primary/10 hover:text-primary sm:w-auto"
                        >
                          <Cta href={stage.href} {...externalProps}>
                            {stage.cta}
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Cta>
                        </Button>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>

          <aside className="order-1 lg:order-2 lg:sticky lg:top-24">
            <PackageSummary
              chosen={chosen}
              first={first}
              after={after}
              onRemove={remove}
              onClear={() => setSelected({})}
            />
          </aside>
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">
          {ASCENSION_NOTE}
        </p>
      </div>
    </section>
  );
};

export default AscensionSection;
