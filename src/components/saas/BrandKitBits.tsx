import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Check, Copy, Download, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { WAVING_MONSTER } from "./data";
import type { Swatch } from "./brandKit";

/* ------------------------------------------------------------------ *
 * Copy to clipboard
 * ------------------------------------------------------------------ */

export const useCopy = (resetAfter = 1800) => {
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(null), resetAfter);
    return () => window.clearTimeout(timer);
  }, [copied, resetAfter]);

  const copy = useCallback(async (value: string, key?: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      /* clipboard blocked — the label still confirms the intent */
    }
    setCopied(key ?? value);
  }, []);

  return { copied, copy };
};

type CopyButtonProps = {
  value: string;
  label?: string;
  copiedLabel?: string;
  copied: string | null;
  onCopy: (value: string, key?: string) => void;
  className?: string;
  icon?: boolean;
};

export const CopyButton = ({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  copied,
  onCopy,
  className,
  icon = true,
}: CopyButtonProps) => {
  const isCopied = copied === value;
  return (
    <button
      type="button"
      onClick={() => onCopy(value, value)}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border/70 px-3 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isCopied && "border-primary/60 text-primary",
        className,
      )}
    >
      {icon &&
        (isCopied ? (
          <Check className="h-3.5 w-3.5" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        ))}
      {isCopied ? copiedLabel : label}
    </button>
  );
};

export const FileLink = ({
  href,
  download,
  children,
  className,
}: {
  href: string;
  download?: boolean;
  children: ReactNode;
  className?: string;
}) => (
  <a
    href={href}
    {...(download
      ? { download: "" }
      : { target: "_blank", rel: "noopener noreferrer" })}
    className={cn(
      "inline-flex items-center gap-1.5 rounded-full border border-border/70 px-3 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary",
      className,
    )}
  >
    {download ? (
      <Download className="h-3.5 w-3.5" />
    ) : (
      <ExternalLink className="h-3.5 w-3.5" />
    )}
    {children}
  </a>
);

/* ------------------------------------------------------------------ *
 * Logo lockup
 * ------------------------------------------------------------------ */

const monoFilter = (mono?: "black" | "white") =>
  mono === "black"
    ? "grayscale(1) brightness(0)"
    : mono === "white"
      ? "grayscale(1) brightness(0) invert(1)"
      : undefined;

export const BrandSymbol = ({
  size = 96,
  mono,
  className,
}: {
  size?: number;
  mono?: "black" | "white";
  className?: string;
}) => (
  <img
    src={WAVING_MONSTER}
    alt="Growth Monster symbol"
    width={size}
    height={size}
    loading="lazy"
    style={{ width: size, height: size, filter: monoFilter(mono) }}
    className={cn("shrink-0 object-contain", className)}
  />
);

/**
 * The lockup is sized from its total width: the wordmark runs about 9.7em,
 * the symbol is 2em tall and the gap is 0.3em — so 12em ≈ the full lockup.
 */
export const BrandLockup = ({
  width = 260,
  mono,
  className,
}: {
  width?: number;
  mono?: "black" | "white";
  className?: string;
}) => {
  const fontSize = Math.max(8, Math.round(width / 12));
  const symbol = Math.round(fontSize * 2);
  const gap = Math.round(fontSize * 0.3);
  const color =
    mono === "white" ? "#FFFFFF" : mono === "black" ? "#000000" : undefined;

  return (
    <span className={cn("inline-flex items-center", className)} style={{ gap }}>
      <BrandSymbol size={symbol} mono={mono} />
      <span
        className="font-display font-extrabold uppercase leading-none"
        style={{ fontSize, letterSpacing: "-0.03em", color }}
      >
        <span className={mono ? undefined : "text-foreground"}>Growth</span>
        <span className={mono ? undefined : "text-primary"}>Monster</span>
      </span>
    </span>
  );
};

/* ------------------------------------------------------------------ *
 * Layout helpers
 * ------------------------------------------------------------------ */

export const BrandSection = ({
  id,
  number,
  title,
  kicker,
  children,
}: {
  id: string;
  number: string;
  title: string;
  kicker: string;
  children: ReactNode;
}) => (
  <section
    id={id}
    className="scroll-mt-32 border-b border-border/40 py-16 lg:py-24"
  >
    <div className="container mx-auto px-4">
      <div className="mb-10 flex flex-col gap-3 border-b border-border/60 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            {kicker}
          </p>
          <h2 className="mt-2 flex items-baseline gap-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            <span className="font-mono text-sm font-bold text-muted-foreground sm:text-base">
              {number}
            </span>
            {title}
          </h2>
        </div>
      </div>
      {children}
    </div>
  </section>
);

export const SubHeading = ({
  title,
  note,
  className,
}: {
  title: string;
  note?: string;
  className?: string;
}) => (
  <div className={cn("mb-6", className)}>
    <h3 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
      {title}
    </h3>
    {note && (
      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {note}
      </p>
    )}
  </div>
);

export const SwatchCard = ({
  swatch,
  copied,
  onCopy,
  large,
}: {
  swatch: Swatch;
  copied: string | null;
  onCopy: (value: string, key?: string) => void;
  large?: boolean;
}) => {
  const isCopied = copied === swatch.hex;
  return (
    <button
      type="button"
      onClick={() => onCopy(swatch.hex, swatch.hex)}
      className="group overflow-hidden rounded-2xl border border-border/60 bg-card text-left shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div
        className={cn(
          "relative flex items-start justify-end border-b border-border/50 p-3",
          large ? "h-32" : "h-20",
        )}
        style={{ background: swatch.hex }}
      >
        <span className="rounded-full bg-white/90 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-[#1D252F] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          {isCopied ? "Copied" : "Copy"}
        </span>
      </div>
      <div className="p-4">
        <p className="text-sm font-bold text-foreground">{swatch.name}</p>
        <p className="mt-0.5 font-mono text-xs uppercase text-muted-foreground">
          {swatch.hex}
        </p>
        <p className="mt-1 font-mono text-[10px] text-muted-foreground/70">
          RGB {swatch.rgb}
        </p>
        {swatch.note && (
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {swatch.note}
          </p>
        )}
      </div>
    </button>
  );
};
