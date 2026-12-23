/**
 * Homepage hero copy test.
 *
 * Three headline/subhead pairs run against each other. Everything else in the
 * hero (eyebrow, CTAs, proof points) stays identical so the test measures the
 * copy, not the layout. Variant 1 is the control.
 */

export type HeroVariantId = "1" | "2" | "3";

export type HeroVariant = {
  id: HeroVariantId;
  /** Short internal name, used in analytics and the preview chip. */
  label: string;
  /** Headline before the highlighted phrase. */
  lead: string;
  /** The highlighted phrase (italic, brand gradient). */
  accent: string;
  subhead: string;
};

export const HERO_EXPERIMENT = "home-hero-copy";

export const HERO_VARIANTS: HeroVariant[] = [
  {
    id: "1",
    label: "Burnt out",
    lead: "Everything still runs through you.",
    accent: "That's why you're burnt out.",
    subhead:
      "We help founders design and implement self-improving systems across marketing, sales and delivery — for consistent growth, at least maintaining or growing profit, and a business that gives you freedom instead of pressure.",
  },
  {
    id: "2",
    label: "Bottleneck",
    lead: "Your business shouldn't need you",
    accent: "for every decision.",
    subhead:
      "We install self-improving systems that remove you as the bottleneck, so you can grow consistently, cut decision fatigue and get your time back without sacrificing profit.",
  },
  {
    id: "3",
    label: "Improves itself",
    lead: "Build a business that improves itself.",
    accent: "Stop being the system.",
    subhead:
      "For founder-led businesses stuck in the hustle: we design the systems, tracking and team rhythms that drive growth and profit while reducing burnout.",
  },
];

export const HERO_VARIANT_IDS = HERO_VARIANTS.map((variant) => variant.id);

export const heroVariantById = (id: string | null): HeroVariant | undefined =>
  HERO_VARIANTS.find((variant) => variant.id === id);
