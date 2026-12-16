const INTRO_ACCESS_KEY = "intro_pricing_access";

/** Marks this browser session as having opted in to see intro pricing. */
export const grantIntroAccess = () => {
  try {
    sessionStorage.setItem(INTRO_ACCESS_KEY, "granted");
  } catch {
    // Private mode / blocked storage: the gate simply stays closed.
  }
};

/** True once the visitor has completed the intro pricing opt-in this session. */
export const hasIntroAccess = () => {
  try {
    return sessionStorage.getItem(INTRO_ACCESS_KEY) === "granted";
  } catch {
    return false;
  }
};
