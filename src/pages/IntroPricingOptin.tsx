import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  GraduationCap,
  Library,
  LifeBuoy,
  AlertCircle,
} from "lucide-react";
import {
  postTrackingEvent,
  getTrackingSessionId,
  TRACKING_IDS,
  HONEYPOT_FIELD,
  isHoneypotFilled,
  isValidEmail,
  isValidFullName,
} from "@/lib/tracking";
import { grantIntroAccess } from "@/lib/introAccess";
import { isHumanVerified, markHumanVerified } from "@/lib/humanCheck";
import { recordSpamEvent } from "@/lib/spamLog";
import { SEOHead } from "@/components/SEOHead";
import { FlowHeader } from "@/components/saas/FlowHeader";
import { HumanCheck } from "@/components/saas/HumanCheck";

const INTRO_PRICING_URL = "/intro-pricing";

type FieldErrors = {
  name?: string;
  email?: string;
  human?: string;
};

const IntroPricingOptin = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [human, setHuman] = useState(() => isHumanVerified());

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};

    if (!name.trim()) {
      next.name = "Enter your full name.";
    } else if (!isValidFullName(name)) {
      next.name = "Enter your first and last name.";
    }

    if (!email.trim()) {
      next.email = "Enter your email address.";
    } else if (!isValidEmail(email)) {
      next.email = "That email address does not look right.";
    }

    if (!human) {
      next.human = "Press and hold the button below to confirm you're human.";
    }

    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot: a bot filled the hidden field — pretend success, never send.
    if (isHoneypotFilled(honeypot)) {
      recordSpamEvent({
        kind: "honeypot",
        label: "Honeypot field filled",
        detail: "Intro pricing opt-in",
      });
      setSubmitted(true);
      grantIntroAccess();
      setTimeout(() => {
        window.location.href = INTRO_PRICING_URL;
      }, 1200);
      return;
    }

    const found = validate();
    if (Object.keys(found).length > 0) {
      if (found.human) {
        recordSpamEvent({
          kind: "human_check_failed",
          label: "Submitted without the human check",
          detail: "Intro pricing opt-in",
        });
      }
      setErrors(found);
      return;
    }
    setErrors({});

    const trimmedName = name.trim();
    const firstSpace = trimmedName.indexOf(" ");
    const firstName =
      firstSpace === -1 ? trimmedName : trimmedName.slice(0, firstSpace);
    const lastName = firstSpace === -1 ? "" : trimmedName.slice(firstSpace + 1);

    postTrackingEvent({
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "intro-pricing-optin",
      formData: {
        first_name: firstName,
        last_name: lastName,
        email: email.trim().toLowerCase(),
      },
      formLabels: {
        first_name: "First Name",
        last_name: "Last Name",
        email: "Email Address",
      },
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
      trackingId: TRACKING_IDS.trackingId,
      locationId: TRACKING_IDS.locationId,
      projectId: TRACKING_IDS.projectId,
      sessionId: getTrackingSessionId(),
      properties: {
        deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
          ? "mobile"
          : "desktop",
        source: "ai_studio",
        projectId: TRACKING_IDS.projectId,
        formName: "Intro Pricing Opt In",
      },
    });

    markHumanVerified();
    setSubmitted(true);
    grantIntroAccess();
    setTimeout(() => {
      window.location.href = INTRO_PRICING_URL;
    }, 1200);
  };

  const clearError = (field: keyof FieldErrors) =>
    setErrors((prev) => ({ ...prev, [field]: undefined }));

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SEOHead
        title="Unlock Intro Pricing | Growth Monster App"
        description="Enter your details to unlock the Tester and Starter intro plans for the Growth Monster App — every CRM feature plus the Learning Hub and Resource Library."
        canonical="/intro-pricing-optin"
        noIndex
        ogImage="https://vibe.filesafe.space/1797392340012962990/assets/d93a02a8-8d9a-4eaa-b0e7-996f44e95da0.png"
      />
      <FlowHeader backLabel="Back" />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_20%,hsl(var(--primary)/0.12),transparent)]" />

        <div className="relative z-10 mx-auto w-full max-w-lg">
          <div className="mb-8 space-y-4 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-5 py-2 text-sm font-bold uppercase tracking-wider text-primary">
              <Sparkles className="h-4 w-4" />
              Intro plans
            </div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl">
              Unlock <span className="text-gradient-brand">intro pricing</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Your name and email unlocks the Tester and Starter intro plans,
              plus the Learning Hub and Resource Library.
            </p>
            <p className="text-sm text-muted-foreground">
              One step — submit once and intro pricing stays unlocked in this
              browser, so you can come back to it any time.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-border/50 bg-card p-6 shadow-xl sm:p-8">
            {submitted ? (
              <div className="space-y-3 py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 animate-bounce text-primary" />
                <h2 className="text-lg font-bold text-foreground">
                  You're in — pricing unlocked!
                </h2>
                <p className="text-sm text-muted-foreground">
                  Taking you straight to the intro plans.
                </p>
              </div>
            ) : (
              <>
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot — hidden from humans, bots fill it */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                  >
                    <input
                      type="text"
                      name={HONEYPOT_FIELD}
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="intro-name"
                      className="text-sm font-semibold"
                    >
                      Full name <span className="text-primary">*</span>
                    </Label>
                    <Input
                      id="intro-name"
                      type="text"
                      autoComplete="name"
                      placeholder="First and last name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        clearError("name");
                      }}
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "intro-name-error" : undefined
                      }
                      className="rounded-lg border-border bg-background focus:border-primary"
                    />
                    {errors.name ? (
                      <p
                        id="intro-name-error"
                        className="flex items-start gap-1.5 text-xs font-semibold text-destructive"
                      >
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        {errors.name}
                      </p>
                    ) : (
                      <p className="text-xs text-muted-foreground">
                        First and last name are both required.
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="intro-email"
                      className="text-sm font-semibold"
                    >
                      Email <span className="text-primary">*</span>
                    </Label>
                    <Input
                      id="intro-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearError("email");
                      }}
                      required
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "intro-email-error" : undefined
                      }
                      className="rounded-lg border-border bg-background focus:border-primary"
                    />
                    {errors.email ? (
                      <p
                        id="intro-email-error"
                        className="flex items-start gap-1.5 text-xs font-semibold text-destructive"
                      >
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        {errors.email}
                      </p>
                    ) : (
                      <p className="text-xs text-muted-foreground">
                        We send your plan link here — no spam, ever.
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <HumanCheck
                      verified={human}
                      onVerified={() => {
                        markHumanVerified();
                        setHuman(true);
                        clearError("human");
                      }}
                    />
                    {errors.human && (
                      <p
                        id="intro-human-error"
                        className="flex items-start gap-1.5 text-xs font-semibold text-destructive"
                      >
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        {errors.human}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full rounded-lg py-6 font-display text-base font-bold shadow-lg shadow-primary/20"
                  >
                    Unlock intro pricing
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>

                <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                  By opting in you agree to be contacted by{" "}
                  <span className="font-semibold text-foreground">
                    Growth Monster
                  </span>{" "}
                  by email, SMS or phone about the app, your plan and your
                  results. We use cookies and tracking as described in the
                  cookie notice. You can opt out at any time.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-2 border-t border-border/60 pt-5 text-xs font-semibold text-muted-foreground sm:grid-cols-3">
                  <span className="flex items-center gap-1.5">
                    <GraduationCap className="h-4 w-4 text-primary" />
                    Learning Hub
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Library className="h-4 w-4 text-primary" />
                    Resource Library
                  </span>
                  <span className="flex items-center gap-1.5">
                    <LifeBuoy className="h-4 w-4 text-primary" />
                    Support portal · ask 24/7
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>Your information is secure. We hate spam too.</span>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Not sure which tier?{" "}
            <a
              href="/diagnostic"
              className="font-semibold text-primary hover:underline"
            >
              Take the suitability quiz first
            </a>
          </p>
        </div>
      </main>

      <footer className="border-t border-border/40 bg-muted/40 py-6 text-center text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Growth Monster. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default IntroPricingOptin;
