import {
  BrandSection,
  CopyButton,
  SubHeading,
  SwatchCard,
  useCopy,
} from "./BrandKitBits";
import {
  CSS_TOKENS,
  GRADIENTS,
  GREEN_RAMP,
  INK_RAMP,
  MAIN_PALETTE,
  SECONDARY_PALETTE,
  type BrandSectionLink,
} from "./brandKit";

const Ramp = ({
  title,
  ramp,
  copied,
  onCopy,
}: {
  title: string;
  ramp: { step: string; hex: string }[];
  copied: string | null;
  onCopy: (value: string, key?: string) => void;
}) => (
  <div>
    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
      {title}
    </p>
    <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
      {ramp.map((shade) => (
        <button
          key={shade.step}
          type="button"
          onClick={() => onCopy(shade.hex, shade.hex)}
          className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          title={`${shade.step} · ${shade.hex}`}
        >
          <span
            className="block h-14 rounded-lg border border-border/50 transition-transform group-hover:-translate-y-0.5"
            style={{ background: shade.hex }}
          />
          <span className="mt-1 block font-mono text-[9px] font-bold text-foreground">
            {shade.step}
          </span>
          <span className="block font-mono text-[9px] uppercase text-muted-foreground">
            {copied === shade.hex ? "Copied" : shade.hex}
          </span>
        </button>
      ))}
    </div>
  </div>
);

export const BrandKitColourSection = ({
  section,
}: {
  section: BrandSectionLink;
}) => {
  const { copied, copy } = useCopy();

  return (
    <BrandSection
      id={section.id}
      number={section.number}
      title={section.title}
      kicker="Colours · three families"
    >
      <SubHeading
        title="Main palette"
        note="A signature green, pure white and a deep ink: the base of every Growth Monster layout. Click a swatch to copy the hex."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {MAIN_PALETTE.map((swatch) => (
          <SwatchCard
            key={swatch.hex}
            swatch={swatch}
            copied={copied}
            onCopy={copy}
            large
          />
        ))}
      </div>

      <div className="mt-12">
        <SubHeading
          title="Secondary palette"
          note="Accents and support tones. One per layout — two at most — or the page starts shouting."
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {SECONDARY_PALETTE.map((swatch) => (
            <SwatchCard
              key={swatch.hex}
              swatch={swatch}
              copied={copied}
              onCopy={copy}
            />
          ))}
        </div>
      </div>

      <div className="mt-12 rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
        <SubHeading
          title="Shades"
          note="Every colour from its base to white and to black. Green carries the brand; ink carries the text."
          className="mb-5"
        />
        <div className="space-y-6">
          <Ramp title="Green" ramp={GREEN_RAMP} copied={copied} onCopy={copy} />
          <Ramp title="Ink" ramp={INK_RAMP} copied={copied} onCopy={copy} />
        </div>
      </div>

      <div className="mt-12">
        <SubHeading
          title="Gradients"
          note="Soft gradients for backgrounds, cards and one-off campaign graphics."
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {GRADIENTS.map((gradient) => (
            <div
              key={gradient.name}
              className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm"
            >
              <div className="h-24" style={{ background: gradient.css }} />
              <div className="p-4">
                <p className="text-sm font-bold text-foreground">
                  {gradient.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {gradient.note}
                </p>
                <div className="mt-3">
                  <CopyButton
                    value={`background: ${gradient.css};`}
                    label="Copy CSS"
                    copied={copied}
                    onCopy={copy}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 overflow-hidden rounded-2xl border border-border/60 bg-[#1D252F] shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/70">
            Design tokens
          </p>
          <CopyButton
            value={CSS_TOKENS}
            label="Copy tokens"
            copied={copied}
            onCopy={copy}
            className="border-white/20 text-white/70 hover:border-[#46E212] hover:text-[#46E212]"
          />
        </div>
        <pre className="overflow-x-auto px-5 py-5 font-mono text-[11px] leading-relaxed text-[#C9F9B0] sm:text-xs">
          {CSS_TOKENS}
        </pre>
      </div>
    </BrandSection>
  );
};

export default BrandKitColourSection;
