import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Cookie, ShieldCheck, X } from "lucide-react";

const CONSENT_KEY = "gm_cookie_consent";

type ConsentValue = "all" | "essential";

const readConsent = (): ConsentValue | null => {
  try {
    const stored = localStorage.getItem(CONSENT_KEY);
    return stored === "all" || stored === "essential" ? stored : null;
  } catch {
    return null;
  }
};

const saveConsent = (value: ConsentValue) => {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage blocked — the notice simply shows again next visit.
  }
};

/**
 * Cookie & tracking notice shown once on load. Discloses the cookies and
 * tracking we use, and that opting in means Growth Monster may contact you.
 */
export const CookieConsent = () => {
  const [open, setOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    if (readConsent()) return;
    const timer = setTimeout(() => setOpen(true), 600);
    return () => clearTimeout(timer);
  }, []);

  const choose = (value: ConsentValue) => {
    saveConsent(value);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[100000000] p-3 sm:p-6">
      <div
        role="dialog"
        aria-labelledby="cookie-consent-title"
        aria-describedby="cookie-consent-body"
        className="mx-auto max-w-3xl rounded-2xl border-2 border-border/60 bg-card p-5 shadow-2xl shadow-foreground/10 sm:p-6"
      >
        <div className="flex items-start gap-4">
          <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:flex">
            <Cookie className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-3">
              <h2
                id="cookie-consent-title"
                className="text-base font-bold tracking-tight text-foreground sm:text-lg"
              >
                Cookies &amp; tracking
              </h2>
              <button
                type="button"
                onClick={() => choose("essential")}
                aria-label="Dismiss and accept essential cookies only"
                className="-mr-1 -mt-1 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p
              id="cookie-consent-body"
              className="mt-2 text-sm leading-relaxed text-muted-foreground"
            >
              We use cookies and similar tracking to keep the site working,
              remember your choices, and understand which pages help people
              decide. When you send us your details anywhere on this site, you
              agree to be contacted by{" "}
              <span className="font-semibold text-foreground">
                Growth Monster
              </span>{" "}
              by email, SMS or phone about the app, your plan and your results.
              You can opt out at any time.
            </p>

            {showDetails && (
              <ul className="mt-4 space-y-2 rounded-xl border border-border/60 bg-muted/40 p-4 text-xs leading-relaxed text-muted-foreground">
                <li>
                  <span className="font-bold text-foreground">Essential:</span>{" "}
                  keeps the site and forms working, and remembers your cookie
                  choice.
                </li>
                <li>
                  <span className="font-bold text-foreground">Analytics:</span>{" "}
                  anonymous page and session data so we can see which pages and
                  quizzes are useful.
                </li>
                <li>
                  <span className="font-bold text-foreground">
                    Form tracking:
                  </span>{" "}
                  when you submit a form, we record what you sent so we can
                  follow up in our CRM.
                </li>
                <li>
                  <span className="font-bold text-foreground">Marketing:</span>{" "}
                  email, SMS and ad measurement — only after you opt in.
                </li>
              </ul>
            )}

            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
              <Button
                onClick={() => choose("all")}
                className="rounded-full px-6 font-bold shadow-md shadow-primary/20"
              >
                Accept all
              </Button>
              <Button
                variant="outline"
                onClick={() => choose("essential")}
                className="rounded-full border-border px-6 font-bold hover:bg-primary/10 hover:text-primary"
              >
                Essential only
              </Button>
              <button
                type="button"
                onClick={() => setShowDetails((v) => !v)}
                className="text-xs font-semibold text-primary underline decoration-dotted underline-offset-4 hover:decoration-solid sm:ml-2"
                aria-expanded={showDetails}
              >
                {showDetails ? "Hide details" : "What we track"}
              </button>
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              We never sell your data. Opt out of emails or texts any time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
