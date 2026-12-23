import { useEffect, useState } from "react";
import {
  heroPreviewParam,
  resolveHeroVariant,
  trackHeroImpression,
} from "@/lib/heroTest";
import type { HeroVariant } from "./heroVariants";

/**
 * The hero headline and subhead, rendered from whichever copy variant this
 * visitor is assigned. The surrounding hero (eyebrow, CTAs, proof points) is
 * identical for every variant so the test isolates the copy.
 */
export const HeroCopy = () => {
  const [variant] = useState<HeroVariant>(() => resolveHeroVariant());
  const [previewing] = useState(() => Boolean(heroPreviewParam()));

  useEffect(() => {
    trackHeroImpression(variant);
  }, [variant]);

  return (
    <>
      {previewing && (
        <p className="mb-4 flex w-fit items-center gap-2 rounded-full border border-dashed border-primary/40 bg-muted/60 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Hero test · variant {variant.id} · {variant.label}
        </p>
      )}
      <h1 className="mb-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
        {variant.lead}{" "}
        <span className="text-gradient-brand italic">{variant.accent}</span>
      </h1>
      <p className="mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
        {variant.subhead}
      </p>
    </>
  );
};

export default HeroCopy;
