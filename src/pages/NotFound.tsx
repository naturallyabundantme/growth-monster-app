import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Compass,
  Home,
  LayoutGrid,
  LifeBuoy,
  Sparkles,
  Tag,
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import {
  DIAGNOSTIC_LINK,
  GROWTH_AUDIT_LINK,
  INTRO_OPTIN_LINK,
  LOGIN_LINK,
  MANAGED_CRM_PROPOSAL_LINK,
  WAVING_MONSTER,
} from "@/components/saas/data";

const NEXT_STEPS = [
  {
    icon: LayoutGrid,
    title: "The app & what's included",
    desc: "CRM, funnels, email, SMS, bookings, automations and AI — one login, one bill.",
    href: "/app#features",
    label: "See the platform",
  },
  {
    icon: Tag,
    title: "Plans & pricing",
    desc: "Tester, Starter, Expert and Professional — every plan includes the Learning Hub, Resource Library and 24/7 support portal.",
    href: "/app#pricing",
    label: "View plans",
  },
  {
    icon: Compass,
    title: "Suitability quiz",
    desc: "Eight questions that tell you whether managed or self-serve fits your business.",
    href: DIAGNOSTIC_LINK,
    label: "Take the quiz",
  },
  {
    icon: Sparkles,
    title: "Managed CRM & growth systems",
    desc: "Done-for-you CRM, speed-to-lead and reactivation — from $1,997/mo, AUD ex GST.",
    href: MANAGED_CRM_PROPOSAL_LINK,
    label: "Read the proposal",
  },
];

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SEOHead
        title="Page Not Found | Growth Monster App"
        description="This page has moved or no longer exists. Head back to the Growth Monster App homepage, view plans, or take the suitability quiz to find the right next step."
        canonical="/"
        noIndex
      />

      {/* Brand bar */}
      <header className="border-b border-border/60">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a href="/" className="flex items-center gap-2.5">
            <img
              src={WAVING_MONSTER}
              alt="Growth Monster"
              className="h-9 w-9 rounded-lg object-contain"
            />
            <span className="font-display text-base font-extrabold tracking-tight text-foreground sm:text-lg">
              Growth Monster
            </span>
            <span className="rounded-md border border-primary/30 bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-primary">
              App
            </span>
          </a>
          <a
            href={LOGIN_LINK}
            className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            Log in
          </a>
        </div>
      </header>

      <main className="relative flex-1 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,hsl(var(--primary)/0.10),transparent)]" />

        <div className="relative mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          {/* Hero */}
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Error 404 · Page not found
            </div>

            <h1 className="mb-5 text-3xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              That link has moved.{" "}
              <span className="text-primary">Your next step hasn't.</span>
            </h1>

            <p className="mb-3 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              The page you were looking for has been renamed, retired or never
              existed at this address. Nothing is broken on your account — and
              everything you need is one click away.
            </p>
            <p className="mb-8 max-w-xl text-sm text-muted-foreground">
              Requested:{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                {location.pathname}
              </code>
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-full px-7 text-base font-bold shadow-lg shadow-primary/20"
              >
                <a href="/">
                  <Home className="mr-2 h-5 w-5" />
                  Back to the homepage
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-2 px-7 text-base font-bold"
              >
                <a href={DIAGNOSTIC_LINK}>
                  Take the suitability quiz
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Where to go next */}
          <section className="mt-14 sm:mt-20">
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                Where to go next
              </h2>
              <span className="hidden text-xs font-semibold uppercase tracking-widest text-muted-foreground sm:block">
                Four ways forward
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {NEXT_STEPS.map(({ icon: Icon, title, desc, href, label }) => (
                <a
                  key={title}
                  href={href}
                  className="group flex flex-col rounded-2xl border border-border/70 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 sm:p-6"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                  </div>
                  <h3 className="mb-1.5 font-display text-base font-bold text-foreground">
                    {title}
                  </h3>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {desc}
                  </p>
                  <span className="text-sm font-bold text-primary">
                    {label}
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* Support strip */}
          <section className="mt-10 rounded-2xl border border-border/70 bg-muted/40 p-5 sm:mt-12 sm:p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <LifeBuoy className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-foreground">
                    Still looking for something specific?
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Every plan includes the 24/7 support portal — ask your
                    question any time and a human answers.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <a
                  href={LOGIN_LINK}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-bold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <LifeBuoy className="h-4 w-4" />
                  Support portal
                </a>
                <a
                  href={GROWTH_AUDIT_LINK}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <CalendarClock className="h-4 w-4" />
                  Book a growth audit
                </a>
              </div>
            </div>
          </section>

          <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
            Looking for the intro plans? They unlock after a quick opt-in —{" "}
            <a
              href={INTRO_OPTIN_LINK}
              className="font-semibold text-primary hover:underline"
            >
              unlock intro pricing
            </a>
            .
          </p>
        </div>
      </main>

      <footer className="border-t border-border/60 py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} Growth Monster. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Made with <span aria-hidden="true">❤️</span> for ambitious growth
            businesses.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default NotFound;
