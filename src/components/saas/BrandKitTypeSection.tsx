import type { CSSProperties } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { BrandSection, CopyButton, SubHeading, useCopy } from "./BrandKitBits";
import { FONTS, TYPE_SCALE, type BrandSectionLink } from "./brandKit";

const GLYPHS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789&@?!%$#*+=(){}[]/<>“”.,:;";

const DONT_TILES: { label: string; style: CSSProperties }[] = [
  {
    label: "Line spacing too loose",
    style: { lineHeight: 2.2 },
  },
  {
    label: "Line spacing too tight",
    style: { lineHeight: 0.86 },
  },
  {
    label: "Stretched",
    style: { transform: "scaleX(1.35)" },
  },
  {
    label: "Shadow",
    style: {
      textShadow: "0 6px 0 rgba(29,37,47,0.35)",
    },
  },
  {
    label: "Outline",
    style: {
      color: "transparent",
      WebkitTextStroke: "1px #1D252F",
    },
  },
  {
    label: "Letters too tight",
    style: { letterSpacing: "-0.09em" },
  },
];

export const BrandKitTypeSection = ({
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
      kicker="Typography · two families"
    >
      <SubHeading
        title="The two families"
        note="Montserrat sets the headlines. Inter carries the rest: clear at any size, warm at every weight."
      />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {FONTS.map((font) => (
          <div
            key={font.name}
            className="flex flex-col rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  {font.role}
                </p>
                <h4 className="mt-1 text-2xl font-extrabold tracking-tight text-foreground">
                  {font.name}
                </h4>
              </div>
              <span
                className="text-6xl font-extrabold leading-none text-foreground"
                style={{
                  fontFamily: font.display
                    ? "Montserrat, sans-serif"
                    : "Inter, sans-serif",
                }}
              >
                Aa
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {font.body}
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
              Weights {font.weights}
            </p>
            <p
              className="mt-4 break-words rounded-xl bg-muted/50 px-3 py-2 text-[11px] leading-relaxed text-muted-foreground"
              style={{
                fontFamily: font.display
                  ? "Montserrat, sans-serif"
                  : "Inter, sans-serif",
              }}
            >
              {GLYPHS}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-primary" />
                {font.license}
              </span>
              <a
                href={font.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
              >
                Get it on Google Fonts
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <SubHeading
          title="Hierarchy"
          note="Headlines in Montserrat 800, text in Inter 400. These are the sizes the site actually uses."
        />
        <div className="divide-y divide-border/60 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
          {TYPE_SCALE.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 gap-4 p-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-center lg:gap-8 lg:p-6"
            >
              <div>
                <p className="text-sm font-bold text-foreground">{row.label}</p>
                <p className="mt-1 font-mono text-[10px] leading-relaxed text-muted-foreground">
                  {row.meta}
                </p>
                <div className="mt-3">
                  <CopyButton
                    value={row.css}
                    label="Copy CSS"
                    copied={copied}
                    onCopy={copy}
                  />
                </div>
              </div>
              <p
                className={`${row.className} tracking-tight text-foreground`}
                style={{
                  fontFamily: row.display
                    ? "Montserrat, sans-serif"
                    : "Inter, sans-serif",
                  fontWeight: row.display ? 800 : 400,
                }}
              >
                {row.sample}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <SubHeading
          title="Don'ts"
          note="Set the type as it is drawn: no effects, no distortion, no fiddling with the spacing."
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {DONT_TILES.map((tile) => (
            <div
              key={tile.label}
              className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl border border-border/60 bg-muted/40 px-4"
            >
              <p
                className="text-center text-sm font-bold text-foreground"
                style={tile.style}
              >
                Growth systems
              </p>
              <span className="absolute bottom-2 left-3 right-3 truncate text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                {tile.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </BrandSection>
  );
};

export default BrandKitTypeSection;
