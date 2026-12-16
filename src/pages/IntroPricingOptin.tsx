import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  GraduationCap,
  Library,
  LifeBuoy,
  AlertCircle,
  User,
  Mail,
} from "lucide-react";
import {
  postTrackingEvent,
  getTrackingSessionId,
  TRACKING_IDS,
  HONEYPOT_FIELD,
  isHoneypotFilled,
  isValidEmail,
  isValidFullName,
  emailsMatch,
} from "@/lib/tracking";
import { grantIntroAccess } from "@/lib/introAccess";
import { SEOHead } from "@/components/SEOHead";
import { FlowHeader } from "@/components/saas/FlowHeader";

const INTRO_PRICING_URL = "/intro-pricing";

type FieldErrors = {
  name?: string;
  email?: string;
  confirmEmail?: string;
};

const IntroPricingOptin = () => {
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const validateName = (): FieldErrors => {
    if (!name.trim()) return { name: "Enter your full name." };
    if (!isValidFullName(name))
      return { name: "Enter your first and last name." };
    return {};
  };

  const validateEmails = (): FieldErrors => {
    const next: FieldErrors = {};

    if (!email.trim()) {
      next.email = "Enter your email address.";
    } else if (!isValidEmail(email)) {
      next.email = "That email address does not look right.";
    }

    if (!confirmEmail.trim()) {
      next.confirmEmail = "Type your email address again to verify it.";
    } else if (!emailsMatch(email, confirmEmail)) {
      next.confirmEmail = "The two email addresses do not match.";
    }

    return next;
  };

  // Step 1 — name is required before the email step opens.
  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateName();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    setErrors({});
    setStep(2);
  };

  // Step 2 — email typed twice, then access is granted.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot: a bot filled the hidden field — pretend success, never send.
    if (isHoneypotFilled(honeypot)) {
      setSubmitted(true);
      grantIntroAccess();
      setTimeout(() => {
        window.location.href = INTRO_PRICING_URL;
      }, 1200);
      return;
    }

    const nameErrors = validateName();
    if (Object.keys(nameErrors).length > 0) {
      setErrors(nameErrors);
      setStep(1);
      return;
    }

    const emailErrors = validateEmails();
    if (Object.keys(emailErrors).length > 0) {
      setErrors(emailErrors);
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
              Unlock{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                intro pricing
              </span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Two quick steps — your name, then your email — unlocks the Tester
              and Starter intro plans, plus the Learning Hub and Resource
              Library.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-border/50 bg-card p-6 shadow-xl sm:p-8">
            {submitted ? (
              <div className="space-y-3 py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 animate-bounce text-primary" />
                <h2 className="text-lg font-bold text-foreground">
                  Verified — pricing unlocked!
                </h2>
                <p className="text-sm text-muted-foreground">
                  Taking you straight to the intro plans.
                </p>
              </div>
            ) : (
              <>
                {/* Step indicator */}
                <div className="mb-6 flex items-center gap-3">
                  {[
                    { n: 1 as const, label: "Your name", icon: User },
                    { n: 2 as const, label: "Verify email", icon: Mail },
                  ].map((s) => {
                    const active = step === s.n;
                    const done = step > s.n;
                    const Icon = s.icon;
                    return (
                      <div key={s.n} className="flex flex-1 items-center gap-2">
                        <span
                          className={
                            active || done
                              ? "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
                              : "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-muted-foreground"
                          }
                        >
                          {done ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <Icon className="h-4 w-4" />
                          )}
                        </span>
                        <span
                          className={
                            active
                              ? "text-xs font-bold uppercase tracking-wider text-foreground"
                              : "text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                          }
                        >
                          Step {s.n} · {s.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {step === 1 ? (
                  <form
                    onSubmit={handleContinue}
                    noValidate
                    className="space-y-5"
                  >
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

                    <Button
                      type="submit"
                      className="w-full rounded-lg py-6 font-display text-base font-bold shadow-lg shadow-primary/20"
                    >
                      Continue to email
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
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

                    <div className="rounded-lg border border-border/60 bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
                      Verifying for{" "}
                      <span className="font-semibold text-foreground">
                        {name.trim()}
                      </span>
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
                          clearError("confirmEmail");
                        }}
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "intro-email-error" : undefined
                        }
                        className="rounded-lg border-border bg-background focus:border-primary"
                      />
                      {errors.email && (
                        <p
                          id="intro-email-error"
                          className="flex items-start gap-1.5 text-xs font-semibold text-destructive"
                        >
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor="intro-email-confirm"
                        className="text-sm font-semibold"
                      >
                        Confirm email <span className="text-primary">*</span>
                      </Label>
                      <Input
                        id="intro-email-confirm"
                        type="email"
                        autoComplete="email"
                        placeholder="Type your email again"
                        value={confirmEmail}
                        onChange={(e) => {
                          setConfirmEmail(e.target.value);
                          clearError("confirmEmail");
                        }}
                        required
                        aria-invalid={Boolean(errors.confirmEmail)}
                        aria-describedby={
                          errors.confirmEmail
                            ? "intro-email-confirm-error"
                            : "intro-email-confirm-hint"
                        }
                        className="rounded-lg border-border bg-background focus:border-primary"
                      />
                      {errors.confirmEmail ? (
                        <p
                          id="intro-email-confirm-error"
                          className="flex items-start gap-1.5 text-xs font-semibold text-destructive"
                        >
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          {errors.confirmEmail}
                        </p>
                      ) : (
                        <p
                          id="intro-email-confirm-hint"
                          className="text-xs text-muted-foreground"
                        >
                          We ask twice so your details are verified and your
                          plan link reaches the right inbox.
                        </p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      className="w-full rounded-lg py-6 font-display text-base font-bold shadow-lg shadow-primary/20"
                    >
                      Verify &amp; reveal pricing
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>

                    <button
                      type="button"
                      onClick={() => {
                        setErrors({});
                        setStep(1);
                      }}
                      className="flex w-full items-center justify-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Back to your name
                    </button>
                  </form>
                )}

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
                    24/7 support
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
