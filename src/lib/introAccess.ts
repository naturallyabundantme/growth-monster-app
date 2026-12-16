const INTRO_ACCESS_KEY = "intro_pricing_access";
const GRANTED = "granted";

const readStore = (store: () => Storage): boolean | null => {
  try {
    return store().getItem(INTRO_ACCESS_KEY) === GRANTED;
  } catch {
    return null; // storage unavailable (private mode, sandboxed frame)
  }
};

const writeStore = (store: () => Storage) => {
  try {
    store().setItem(INTRO_ACCESS_KEY, GRANTED);
  } catch {
    // Ignore — the other store, or the fail-open below, covers it.
  }
};

/** Marks this browser as having opted in to see intro pricing. */
export const grantIntroAccess = () => {
  writeStore(() => sessionStorage);
  writeStore(() => localStorage);
};

/** True once the visitor has completed the intro pricing opt-in. */
export const hasIntroAccess = () => {
  const session = readStore(() => sessionStorage);
  if (session === true) return true;

  const local = readStore(() => localStorage);
  if (local === true) return true;

  // Both stores threw: never trap the visitor behind an unreachable gate.
  if (session === null && local === null) return true;

  return false;
};
