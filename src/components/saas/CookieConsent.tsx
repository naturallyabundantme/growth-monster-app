import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Cookie, ShieldCheck, X } from "lucide-react";
import { PRIVACY_LINK, TERMS_LINK } from "./data";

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
 * Cookie & tracking notice shown once on load. A slim bar across the bottom of
 * the page that discloses the cookies and tracking we use, and that opting in
 * means Growth Monster may contact you.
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
    <div className="fixed inset-x-0 bottom-0 z-[100000000]">
      <div
        role="dialog"
        aria-labelledby="cookie-consent-title"
        aria-describedby="cookie-consent-body"
        className="border-t border-border/60 bg-card shadow-[0_-8px_24px_-12px_hsl(var(--foreground)/0.25)]"
      >
        <div className="container mx-auto py-3 pl-4 pr-20 sm:pr-24">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <div className="flex min-w-0 flex-1 items-start gap-2.5">
              <Cookie className="mt-0.5 hidden h-4 w-4 shrink-0 text-primary sm:block" />
              <div className="min-w-0">
                <h2
                  id="cookie-consent-title"
                  className="text-xs font-bold uppercase tracking-wider text-foreground"
                >
                  Cookies &amp; tracking
                </h2>
                <p
                  id="cookie-consent-body"
                  className="mt-0.5 text-xs leading-relaxed text-muted-foreground"
                >
                  We use cookies and tracking to keep the site working and see
                  which pages help people decide. Sending us your details means
                  you agree to be contacted by{" "}
                  <span className="font-semibold text-foreground">
                    Growth Monster
                  </span>{" "}
                  by email, SMS or phone. Opt out any time.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowDetails((v) => !v)}
                className="text-[11px] font-semibold text-primary underline decoration-dotted underline-offset-4 hover:decoration-solid"
                aria-expanded={showDetails}
              >
                {showDetails ? "Hide details" : "What we track"}
              </button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => choose("essential")}
                className="h-8 rounded-full border-border px-3 text-xs font-bold hover:bg-primary/10 hover:text-primary"
              >
                Essential only
              </Button>
              <Button
                size="sm"
                onClick={() => choose("all")}
                className="h-8 rounded-full px-4 text-xs font-bold"
              >
                Accept all
              </Button>
              <button
                type="button"
                onClick={() => choose("essential")}
                aria-label="Dismiss and accept essential cookies only"
                className="rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {showDetails && (
            <ul className="mt-3 grid gap-1.5 rounded-lg border border-border/60 bg-muted/40 p-3 text-[11px] leading-relaxed text-muted-foreground sm:grid-cols-2">
              <li>
                <span className="font-bold text-foreground">Essential:</span>{" "}
                keeps the site and forms working, and remembers your choice.
              </li>
              <li>
                <span className="font-bold text-foreground">Analytics:</span>{" "}
                anonymous page and session data so we can see what is useful.
              </li>
              <li>
                <span className="font-bold text-foreground">
                  Form tracking:
                </span>{" "}
                we record what you submit so we can follow up in our CRM.
              </li>
              <li>
                <span className="font-bold text-foreground">Marketing:</span>{" "}
                email, SMS and ad measurement — only after you opt in.
              </li>
            </ul>
          )}

          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] text-muted-foreground">
            <ShieldCheck className="h-3 w-3 text-primary" />
            We never sell your data.
            <a
              href={PRIVACY_LINK}
              className="font-semibold text-primary underline decoration-dotted underline-offset-2 hover:decoration-solid"
            >
              Privacy policy
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={TERMS_LINK}
              className="font-semibold text-primary underline decoration-dotted underline-offset-2 hover:decoration-solid"
            >
              Terms
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
