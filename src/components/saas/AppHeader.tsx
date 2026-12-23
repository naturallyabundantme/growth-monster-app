import { Button } from "@/components/ui/button";
import { Menu, Compass } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  WAVING_MONSTER,
  SIGNUP_LINK,
  LOGIN_LINK,
  DIAGNOSTIC_LINK,
  SURVEY_LINK,
  IN_HOUSE_LINK,
  COMPARE_LINK,
} from "./data";
import { BOOK_DEMO_LINK } from "./demoCalendar";
import { SectionLink } from "./SectionLink";
import { INDUSTRIES } from "./industries";

const NAV = [
  ["How we help", "/#how-we-help"],
  ["Ways to work", "/#options"],
  ["Managed CRM", "/#managed-crm"],
  ["Industries", "/#industries"],
  ["App", "/app"],
  ["Results", "/#testimonials"],
  ["FAQ", "/#faq"],
];

export const AppHeader = () => (
  <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/70">
    <div className="container mx-auto flex h-16 items-center justify-between gap-2 px-4 sm:h-20 sm:gap-4">
      <a href="/" className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
        <img
          src={WAVING_MONSTER}
          alt="Growth Monster logo"
          className="h-8 w-8 shrink-0 object-contain drop-shadow-[0_0_12px_rgba(6,226,122,0.35)] min-[360px]:h-9 min-[360px]:w-9 sm:h-11 sm:w-11"
        />
        <span className="min-w-0 truncate font-display text-[11px] font-extrabold uppercase tracking-tight text-foreground min-[360px]:text-sm sm:text-xl 2xl:text-2xl">
          Growth<span className="text-primary">Monster</span>
        </span>
        <span className="shrink-0 rounded-full border border-border/70 px-1 py-0.5 text-[8px] font-bold tracking-[0.1em] text-muted-foreground min-[360px]:px-1.5 min-[360px]:text-[9px] min-[360px]:tracking-[0.14em] sm:px-2 sm:text-[10px] sm:tracking-[0.18em]">
          App
        </span>
      </a>

      <nav
        aria-label="Main"
        className="hidden items-center justify-center gap-0.5 xl:flex"
      >
        {NAV.map(([label, href]) => (
          <SectionLink
            key={label}
            href={href}
            className="whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
          >
            {label}
          </SectionLink>
        ))}
      </nav>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
        <a
          href={DIAGNOSTIC_LINK}
          className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary 2xl:inline-flex"
        >
          <Compass className="h-4 w-4" />
          Suitability quiz
        </a>
        <a
          href={LOGIN_LINK}
          className="hidden px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
        >
          Log in
        </a>
        <Button
          asChild
          className="h-10 rounded-full px-3 text-xs font-bold shadow-lg shadow-primary/25 sm:h-11 sm:px-5 sm:text-sm"
        >
          <a href={BOOK_DEMO_LINK} target="_blank" rel="noopener noreferrer">
            <span className="sm:hidden">Demo</span>
            <span className="hidden sm:inline">Book demo</span>
          </a>
        </Button>

        <Sheet>
          <SheetTrigger asChild className="xl:hidden">
            <Button variant="ghost" size="icon" className="h-10 w-10">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[300px] overflow-y-auto sm:w-[360px]"
          >
            <nav className="mt-8 flex flex-col gap-1 pb-8">
              {NAV.map(([label, href]) => (
                <SheetClose asChild key={label}>
                  <SectionLink
                    href={href}
                    className="rounded-lg px-3 py-3 text-lg font-semibold text-foreground transition-colors hover:bg-accent/60 hover:text-primary"
                  >
                    {label}
                  </SectionLink>
                </SheetClose>
              ))}
              <SheetClose asChild>
                <a
                  href="/app#pricing"
                  className="rounded-lg px-3 py-3 text-lg font-semibold text-foreground transition-colors hover:bg-accent/60 hover:text-primary"
                >
                  App pricing
                </a>
              </SheetClose>
              <p className="mt-4 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                Industry playbooks
              </p>
              {INDUSTRIES.map((industry) => (
                <SheetClose asChild key={industry.slug}>
                  <a
                    href={`/industries/${industry.slug}`}
                    className="rounded-lg px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent/60 hover:text-primary"
                  >
                    {industry.navLabel}
                  </a>
                </SheetClose>
              ))}
              <div className="my-3 border-t border-border/60" />
              <SheetClose asChild>
                <a
                  href={DIAGNOSTIC_LINK}
                  className="rounded-lg px-3 py-3 text-lg font-semibold text-foreground transition-colors hover:bg-accent/60 hover:text-primary"
                >
                  Suitability quiz
                </a>
              </SheetClose>
              <SheetClose asChild>
                <a
                  href={SURVEY_LINK}
                  className="rounded-lg px-3 py-3 text-lg font-semibold text-foreground transition-colors hover:bg-accent/60 hover:text-primary"
                >
                  Managed vs self-serve check
                </a>
              </SheetClose>
              <SheetClose asChild>
                <a
                  href={IN_HOUSE_LINK}
                  className="rounded-lg px-3 py-3 text-lg font-semibold text-foreground transition-colors hover:bg-accent/60 hover:text-primary"
                >
                  Build it in-house
                </a>
              </SheetClose>
              <SheetClose asChild>
                <a
                  href={COMPARE_LINK}
                  className="rounded-lg px-3 py-3 text-lg font-semibold text-foreground transition-colors hover:bg-accent/60 hover:text-primary"
                >
                  Compare all four options
                </a>
              </SheetClose>
              <SheetClose asChild>
                <a
                  href="/compare-crm"
                  className="rounded-lg px-3 py-3 text-lg font-semibold text-foreground transition-colors hover:bg-accent/60 hover:text-primary"
                >
                  Compare CRMs
                </a>
              </SheetClose>
              <SheetClose asChild>
                <a
                  href={LOGIN_LINK}
                  className="rounded-lg px-3 py-3 text-lg font-semibold text-foreground transition-colors hover:bg-accent/60 hover:text-primary"
                >
                  Log in
                </a>
              </SheetClose>
              <SheetClose asChild>
                <a
                  href={BOOK_DEMO_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3.5 text-base font-bold text-primary-foreground shadow-lg shadow-primary/25"
                >
                  Book demo
                </a>
              </SheetClose>
              <SheetClose asChild>
                <a
                  href={SIGNUP_LINK}
                  className="mt-2 inline-flex w-full items-center justify-center rounded-full border-2 border-border px-6 py-3 text-base font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Get started
                </a>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  </header>
);

export default AppHeader;
