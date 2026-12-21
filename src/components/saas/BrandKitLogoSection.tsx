import { useState, type ReactNode } from "react";
import { Ban, Check, Ruler, TriangleAlert } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import {
  BrandLockup,
  BrandSection,
  BrandSymbol,
  CopyButton,
  FileLink,
  SubHeading,
  useCopy,
} from "./BrandKitBits";
import { WAVING_MONSTER } from "./data";
import {
  LOCKUP_SNIPPET,
  WORDMARK_SVG,
  type BrandSectionLink,
} from "./brandKit";

const ON_COLOUR = [
  { hex: "#46E212", mono: "black" as const, label: "Growth Green" },
  { hex: "#1D252F", mono: "white" as const, label: "Ink" },
  { hex: "#EEB913", mono: "black" as const, label: "Signal Yellow" },
  { hex: "#E4FCD6", mono: "black" as const, label: "Green Tint" },
  { hex: "#FFFFFF", mono: "black" as const, label: "White" },
  { hex: "#2D3A4D", mono: "white" as const, label: "Slate" },
];

const MisuseTile = ({
  label,
  children,
  background,
}: {
  label: string;
  children: ReactNode;
  background?: string;
}) => (
  <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-muted/40 px-4">
    <span className="absolute right-2 top-2 z-10 inline-flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-destructive-foreground">
      <Ban className="h-3 w-3" />
    </span>
    <div
      className="flex w-full items-center justify-center"
      style={background ? { background } : undefined}
    >
      {children}
    </div>
    <span className="absolute bottom-2 left-3 right-3 truncate text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
      {label}
    </span>
  </div>
);

export const BrandKitLogoSection = ({
  section,
}: {
  section: BrandSectionLink;
}) => {
  const { copied, copy } = useCopy();
  const [width, setWidth] = useState(220);
  const tooSmall = width < 64;

  return (
    <BrandSection
      id={section.id}
      number={section.number}
      title={section.title}
      kicker="Logo · versions, space and rules"
    >
      {/* Versions */}
      <SubHeading
        title="Versions"
        note="The combined lockup comes first. The symbol works alone where space is tight; the wordmark where the symbol is already shown."
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="flex flex-col rounded-2xl border border-border/60 bg-card p-5 shadow-sm">
          <div className="flex h-32 items-center justify-center rounded-xl bg-muted/40">
            <BrandLockup width={300} />
          </div>
          <p className="mt-4 text-sm font-bold text-foreground">Combined</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Symbol plus wordmark. The default everywhere there is room.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <CopyButton
              value={LOCKUP_SNIPPET}
              label="Copy HTML"
              copied={copied}
              onCopy={copy}
            />
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-border/60 bg-card p-5 shadow-sm">
          <div className="flex h-32 items-center justify-center rounded-xl bg-muted/40">
            <BrandSymbol size={92} />
          </div>
          <p className="mt-4 text-sm font-bold text-foreground">Symbol</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            The monster alone: app icon, avatar, favicon, tight corners.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <FileLink href={WAVING_MONSTER} download>
              PNG
            </FileLink>
            <CopyButton
              value={WAVING_MONSTER}
              label="Copy URL"
              copied={copied}
              onCopy={copy}
            />
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-border/60 bg-card p-5 shadow-sm">
          <div className="flex h-32 items-center justify-center rounded-xl bg-muted/40">
            <span className="font-display text-xl font-extrabold uppercase tracking-[-0.03em] text-foreground">
              Growth<span className="text-primary">Monster</span>
            </span>
          </div>
          <p className="mt-4 text-sm font-bold text-foreground">Wordmark</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Set in Montserrat 800, tight-tracked. Never retype it in another
            face.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <FileLink href={WORDMARK_SVG} download>
              SVG
            </FileLink>
            <CopyButton
              value="GROWTH MONSTER"
              label="Copy text"
              copied={copied}
              onCopy={copy}
            />
          </div>
        </div>
      </div>

      {/* Construction + clear space */}
      <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
          <SubHeading
            title="Construction"
            note="The symbol and the wordmark share the same height. Half a symbol separates them."
            className="mb-5"
          />
          <div className="flex flex-wrap items-center gap-3 rounded-xl bg-muted/40 px-3 py-6 sm:gap-4 sm:px-4 sm:py-8">
            <BrandSymbol size={48} className="sm:hidden" />
            <BrandSymbol size={64} className="hidden sm:block" />
            <div className="flex flex-col items-center gap-1">
              <div className="h-12 w-6 border-x border-dashed border-primary/70 sm:h-16 sm:w-8" />
              <span className="font-mono text-[10px] text-muted-foreground">
                ½ symbol
              </span>
            </div>
            <span className="font-display text-base font-extrabold uppercase tracking-[-0.03em] text-foreground sm:text-2xl">
              Growth<span className="text-primary">Monster</span>
            </span>
          </div>
          <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-muted-foreground">
            <li className="flex gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              Symbol height = wordmark cap height.
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              Gap = half the symbol width. Never tighter.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
          <SubHeading
            title="Clear space"
            note="Keep one symbol of empty space on every side. Nothing enters it — not text, not an image, not the edge of the page."
            className="mb-5"
          />
          <div className="flex items-center justify-center rounded-xl bg-muted/40 py-6">
            <div className="border border-dashed border-primary/60 p-8">
              <BrandLockup width={260} />
            </div>
          </div>
          <p className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            <Ruler className="h-3.5 w-3.5 text-primary" />= 1 symbol on all four
            sides
          </p>
        </div>
      </div>

      {/* Minimum size */}
      <div className="mt-12 rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
        <SubHeading
          title="Minimum size"
          note="On screen the lockup is never narrower than 64 pixels. Below that the monster turns to mush and the wordmark stops reading."
          className="mb-5"
        />
        <div className="flex min-h-[120px] items-center justify-center rounded-xl bg-muted/40 px-4 py-8">
          <BrandLockup width={width} />
        </div>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Slider
            value={[width]}
            min={24}
            max={240}
            step={4}
            onValueChange={([next]) => setWidth(next)}
            thumbLabel="Logo width in pixels"
            className="max-w-md"
          />
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold text-foreground">
              {width} px
            </span>
            {tooSmall ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-destructive">
                <TriangleAlert className="h-3 w-3" />
                Too small
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-primary">
                <Check className="h-3 w-3" />
                Readable
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Black and white */}
      <div className="mt-12">
        <SubHeading
          title="Black and white"
          note="When colour is not possible — invoices, embroidery, single-colour print — use the mark in black or in white. Nothing in between."
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
            <div className="flex h-32 items-center justify-center rounded-xl bg-white">
              <BrandLockup width={260} mono="black" />
            </div>
            <p className="mt-4 text-sm font-bold text-foreground">
              Black on light
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              For white and pale backgrounds.
            </p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
            <div className="flex h-32 items-center justify-center rounded-xl bg-[#1D252F]">
              <BrandLockup width={260} mono="white" />
            </div>
            <p className="mt-4 text-sm font-bold text-foreground">
              White on dark
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              For ink, slate and photography.
            </p>
          </div>
        </div>
      </div>

      {/* On colour */}
      <div className="mt-12">
        <SubHeading
          title="On colour"
          note="On our colours the logo is ink. On ink and slate, it is white. Never put the full-colour lockup on a busy photo."
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {ON_COLOUR.map((colour) => (
            <div
              key={colour.label}
              className="overflow-hidden rounded-xl border border-border/60"
            >
              <div
                className="flex h-24 items-center justify-center px-3"
                style={{ background: colour.hex }}
              >
                <BrandLockup width={140} mono={colour.mono} />
              </div>
              <div className="bg-card px-3 py-2">
                <p className="text-[11px] font-bold text-foreground">
                  {colour.label}
                </p>
                <p className="font-mono text-[10px] uppercase text-muted-foreground">
                  {colour.hex}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Misuse */}
      <div className="mt-12">
        <SubHeading
          title="Misuse"
          note="The logo is used as it is. Never change its shape, its colours or its layout."
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <MisuseTile label="Do not stretch it">
            <div style={{ transform: "scaleX(1.55)" }}>
              <BrandLockup width={150} />
            </div>
          </MisuseTile>
          <MisuseTile label="Do not squash it">
            <div style={{ transform: "scaleY(0.55)" }}>
              <BrandLockup width={150} />
            </div>
          </MisuseTile>
          <MisuseTile label="Do not rotate it">
            <div style={{ transform: "rotate(-9deg)" }}>
              <BrandLockup width={150} />
            </div>
          </MisuseTile>
          <MisuseTile label="Do not recolour it">
            <div style={{ filter: "hue-rotate(155deg) saturate(1.6)" }}>
              <BrandLockup width={150} />
            </div>
          </MisuseTile>
          <MisuseTile label="Do not drop the contrast">
            <div style={{ opacity: 0.22 }}>
              <BrandLockup width={150} />
            </div>
          </MisuseTile>
          <MisuseTile
            label="Do not sit it on a busy visual"
            background="repeating-linear-gradient(45deg,#46E212 0 10px,#EEB913 10px 20px,#1D252F 20px 30px)"
          >
            <BrandLockup width={150} />
          </MisuseTile>
          <MisuseTile label="Do not stack it">
            <div className="flex flex-col items-center gap-1">
              <BrandSymbol size={34} />
              <span className="font-display text-xs font-extrabold uppercase tracking-[-0.02em] text-foreground">
                Growth<span className="text-primary">Monster</span>
              </span>
            </div>
          </MisuseTile>
          <MisuseTile label="Do not change the font">
            <span className="font-serif text-lg font-bold italic text-foreground">
              Growth<span className="text-primary">Monster</span>
            </span>
          </MisuseTile>
        </div>
      </div>
    </BrandSection>
  );
};

export default BrandKitLogoSection;
