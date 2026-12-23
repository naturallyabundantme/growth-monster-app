// Homepage hero A/B test: sticky variant assignment plus exposure and click
// tracking. The variant is stored per browser so a visitor always sees the same
// headline (and the numbers stay honest when they come back).

import {
  HERO_EXPERIMENT,
  HERO_VARIANTS,
  HERO_VARIANT_IDS,
  heroVariantById,
  type HeroVariant,
} from "@/components/saas/heroVariants";

const STORAGE_KEY = "gm_hero_variant";
const SEEN_KEY = "gm_hero_variant_seen";
const PREVIEW_PARAM = "hero";

const readStored = (): HeroVariant | undefined => {
  try {
    return heroVariantById(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return undefined;
  }
};

const store = (variant: HeroVariant) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, variant.id);
  } catch {
    // Storage can be blocked; the visitor still gets a variant for this view.
  }
};

/** `?hero=2` forces a variant — used for internal previews and QA. */
export const heroPreviewParam = (): string | null => {
  try {
    return new URLSearchParams(window.location.search).get(PREVIEW_PARAM);
  } catch {
    return null;
  }
};

/**
 * The variant this visitor sees: an explicit `?hero=` override wins, then the
 * stored assignment, then an even random split on first visit.
 */
export const resolveHeroVariant = (): HeroVariant => {
  const forced = heroVariantById(heroPreviewParam());
  if (forced) {
    store(forced);
    return forced;
  }

  const stored = readStored();
  if (stored) return stored;

  const picked =
    HERO_VARIANTS[Math.floor(Math.random() * HERO_VARIANT_IDS.length)];
  store(picked);
  return picked;
};

const sendEvent = (name: string, params: Record<string, string>) => {
  try {
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void })
      .gtag;
    gtag?.("event", name, params);
  } catch {
    // Analytics must never break the page.
  }
  try {
    const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void })
      .fbq;
    fbq?.("trackCustom", name, params);
  } catch {
    // ignore
  }
};

/** One impression per variant per session, so reloads do not skew the split. */
export const trackHeroImpression = (variant: HeroVariant) => {
  try {
    const seen = window.sessionStorage.getItem(SEEN_KEY);
    if (seen === variant.id) return;
    window.sessionStorage.setItem(SEEN_KEY, variant.id);
  } catch {
    // ignore
  }
  sendEvent("hero_test_impression", {
    experiment: HERO_EXPERIMENT,
    variant: variant.id,
    variant_label: variant.label,
  });
};

export const trackHeroCta = (variant: HeroVariant, cta: string) => {
  sendEvent("hero_test_cta", {
    experiment: HERO_EXPERIMENT,
    variant: variant.id,
    variant_label: variant.label,
    cta,
  });
};
