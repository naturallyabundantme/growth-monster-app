import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  FileText,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";
import { BrandLockup, BrandSymbol, CopyButton, useCopy } from "./BrandKitBits";
import { BrandKitLogoSection } from "./BrandKitLogoSection";
import { BrandKitColourSection } from "./BrandKitColourSection";
import { BrandKitTypeSection } from "./BrandKitTypeSection";
import { BrandKitAssetsSection } from "./BrandKitAssetsSection";
import {
  BRAND_CONTACT_LINK,
  BRAND_SECTIONS,
  BRAND_UPDATED,
  BRAND_YEAR,
  CSS_TOKENS,
  STYLE_GUIDE_URL,
} from "./brandKit";
import { WAVING_MONSTER } from "./data";

const HERO_SWATCHES = [
  { hex: "#46E212", name: "Growth Green" },
  { hex: "#1D252F", name: "Ink" },
  { hex: "#EEB913", name: "Signal Yellow" },
];

export const BrandKitPage = () => {
  const { copied, copy } = useCopy();

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
    >
      <AppHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border/40">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_-10%,hsl(var(--primary)/0.18),transparent)]" />
          <div className="container relative z-10 mx-auto px-4 py-14 lg:py-20">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
              <div>
                <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-primary sm:text-xs">
                  <Sparkles className="h-3.5 w-3.5" />
                  Brand guidelines {BRAND_YEAR} · Brand kit 00
                </div>
                <h1 className="text-5xl font-extrabold leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                  Brand <span className="italic text-primary">kit</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  Logo, colours, typography and assets: everything you need to
                  talk about Growth Monster — and nothing you have to guess at.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    asChild
                    className="h-12 rounded-full px-7 text-sm font-bold shadow-xl shadow-primary/25"
                  >
                    <a href={WAVING_MONSTER} download="">
                      <Download className="mr-2 h-4 w-4" />
                      Download the logo
                    </a>
                  </Button>
                  <CopyButton
                    value={CSS_TOKENS}
                    label="Copy brand colours"
                    copiedLabel="Colours copied"
                    copied={copied}
                    onCopy={copy}
                    className="h-11 justify-center rounded-full border-2 border-border px-6 text-sm"
                  />
                  <Button
                    asChild
                    variant="outline"
                    className="h-12 rounded-full border-2 border-border px-6 text-sm font-bold"
                  >
                    <a href={STYLE_GUIDE_URL} download="">
                      <FileText className="mr-2 h-4 w-4" />
                      Style guide
                    </a>
                  </Button>
                </div>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  Updated {BRAND_UPDATED} · HEX, RGB and HSL included
                </p>
              </div>

              {/* Brand card */}
              <div className="relative">
                <div className="rounded-[2rem] border border-border/60 bg-card p-3 shadow-2xl shadow-primary/10">
                  <div
                    className="relative overflow-hidden rounded-[1.5rem] px-6 py-10"
                    style={{
                      background:
                        "linear-gradient(160deg,#F3FEEC 0%,#E4FCD6 55%,#FFFFFF 100%)",
                    }}
                  >
                    <div className="flex flex-col items-center gap-5">
                      <BrandSymbol
                        size={116}
                        className="drop-shadow-[0_12px_28px_rgba(70,226,18,0.35)]"
                      />
                      <span className="lg:hidden">
                        <BrandLockup width={250} />
                      </span>
                      <span className="hidden lg:inline-flex">
                        <BrandLockup width={320} />
                      </span>
                      <p className="text-center text-[9px] font-bold uppercase tracking-[0.26em] text-muted-foreground">
                        One login · One bill · One database
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 p-3">
                    {HERO_SWATCHES.map((swatch) => (
                      <button
                        key={swatch.hex}
                        type="button"
                        onClick={() => copy(swatch.hex, swatch.hex)}
                        className="group rounded-xl border border-border/60 p-2 text-left transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span
                          className="block h-8 w-full rounded-md"
                          style={{ background: swatch.hex }}
                        />
                        <span className="mt-1.5 block truncate text-[9px] font-bold text-foreground">
                          {swatch.name}
                        </span>
                        <span className="block font-mono text-[9px] uppercase text-muted-foreground">
                          {copied === swatch.hex ? "Copied" : swatch.hex}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section index */}
        <section className="border-b border-border/40 bg-muted/40 py-12 lg:py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {BRAND_SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group flex flex-col rounded-2xl border border-border/60 bg-card p-5 shadow-sm transition-transform hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <section.icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-muted-foreground">
                      {section.number}
                    </span>
                  </div>
                  <p className="mt-4 text-base font-bold tracking-tight text-foreground">
                    {section.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {section.blurb}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
                    Jump in
                    <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Sticky section nav */}
        <div className="sticky top-16 z-40 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:top-20">
          <div className="container mx-auto flex items-center gap-1 overflow-x-auto px-4 py-2">
            {BRAND_SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="shrink-0 rounded-full px-3 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
              >
                <span className="mr-1.5 font-mono text-[10px] text-muted-foreground/70">
                  {section.number}
                </span>
                {section.title}
              </a>
            ))}
            <a
              href={WAVING_MONSTER}
              download=""
              className="ml-auto hidden shrink-0 items-center gap-1.5 rounded-full border border-border/70 px-3 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary md:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              Download logo
            </a>
          </div>
        </div>

        <BrandKitLogoSection section={BRAND_SECTIONS[0]} />
        <BrandKitColourSection section={BRAND_SECTIONS[1]} />
        <BrandKitTypeSection section={BRAND_SECTIONS[2]} />
        <BrandKitAssetsSection section={BRAND_SECTIONS[3]} />

        {/* Closing */}
        <section className="bg-secondary py-16 text-secondary-foreground lg:py-20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
                  Questions about the brand?
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Press, partners, projects —{" "}
                  <span className="italic text-primary">ask us</span>.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-secondary-foreground/70">
                  If you need a size, a colourway or a co-branded lockup that is
                  not in this kit, book a call and we will sort it. Please do
                  not redraw the monster.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  className="h-12 rounded-full px-7 text-sm font-bold shadow-xl shadow-primary/25"
                >
                  <a
                    href={BRAND_CONTACT_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Book a call
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-full border-2 border-secondary-foreground/25 bg-transparent px-7 text-sm font-bold text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground"
                >
                  <a href="/">
                    Back to the app
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  );
};

export default BrandKitPage;
