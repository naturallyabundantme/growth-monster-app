/**
 * Lightweight, client-side bot protection for Growth Monster.
 *
 * There is no backend here, so "bot safety" is three cheap signals stacked:
 *  1. a hidden honeypot field (bots fill it, humans never see it),
 *  2. a press-and-hold confirmation (a script cannot hold a pointer down),
 *  3. a per-visit verification flag so a verified human is not asked twice.
 *
 * The flag lives in sessionStorage: it clears when the tab closes, so a fresh
 * visit is re-checked, but a human booking two calls in one session is not
 * interrupted twice.
 */

export const HUMAN_VERIFIED_KEY = "gm_human_verified";

/** How long the visitor must hold the button to pass the check. */
export const HOLD_MS = 1400;

export const isHumanVerified = (): boolean => {
  try {
    return sessionStorage.getItem(HUMAN_VERIFIED_KEY) === "1";
  } catch {
    return false;
  }
};

export const markHumanVerified = (): void => {
  try {
    sessionStorage.setItem(HUMAN_VERIFIED_KEY, "1");
  } catch {
    // Private mode or a sandboxed frame — the check still runs per page.
  }
};

/** Any link that opens the booking calendar is gated behind the human check. */
export const isBookingUrl = (href: string): boolean =>
  /link\.growthmonster\.app\/widget\/booking\//i.test(href);
