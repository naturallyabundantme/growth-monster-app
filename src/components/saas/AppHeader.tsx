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
  DIAGNOSTIC_LINK,
  SURVEY_LINK,
} from "./data";

const NAV = [
  ["Features", "/#features"],
  ["AI chat", "/#ai"],
  ["Who it's for", "/#who"],
  ["Pricing", "/#pricing"],
  ["Why us", "/#why-us"],
  ["FAQ", "/#faq"],
];

export const AppHeader = () => (
  <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/70">
    <div className="container mx-auto flex h-20 items-center justify-between gap-4 px-4">
      <a href="/" className="flex shrink-0 items-center gap-2.5">
        <img
          src={WAVING_MONSTER}
          alt="Growth Monster logo"
          className="h-11 w-11 object-contain drop-shadow-[0_0_12px_rgba(6,226,122,0.35)]"
        />
        <span className="font-display text-xl font-extrabold uppercase tracking-tight text-foreground sm:text-2xl">
          Growth<span className="text-primary">Monster</span>
          <span className="ml-2 hidden rounded-full border border-border/70 px-2 py-0.5 align-middle text-[10px] font-bold tracking-[0.18em] text-muted-foreground sm:inline-block">
            App
          </span>
        </span>
      </a>

      <nav
        aria-label="Main"
        className="hidden items-center justify-center gap-1 lg:flex"
      >
        {NAV.map(([label, href]) => (
          <a
            key={label}
            href={href}
            className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-2 sm:gap-3">
        <a
          href={DIAGNOSTIC_LINK}
          className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary md:inline-flex"
        >
          <Compass className="h-4 w-4" />
          Suitability quiz
        </a>
        <a
          href={SIGNUP_LINK}
          className="hidden px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
        >
          Log in
        </a>
        <Button
          asChild
          className="h-11 rounded-full px-5 text-sm font-bold shadow-lg shadow-primary/25"
        >
          <a href={SIGNUP_LINK}>Start 30 Days Free</a>
        </Button>

        <Sheet>
          <SheetTrigger asChild className="lg:hidden">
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
                  <a
                    href={href}
                    className="rounded-lg px-3 py-3 text-lg font-semibold text-foreground transition-colors hover:bg-accent/60 hover:text-primary"
                  >
                    {label}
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
                  Suitability survey
                </a>
              </SheetClose>
              <SheetClose asChild>
                <a
                  href={SIGNUP_LINK}
                  className="rounded-lg px-3 py-3 text-lg font-semibold text-foreground transition-colors hover:bg-accent/60 hover:text-primary"
                >
                  Log in
                </a>
              </SheetClose>
              <SheetClose asChild>
                <a
                  href={SIGNUP_LINK}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3.5 text-base font-bold text-primary-foreground shadow-lg shadow-primary/25"
                >
                  Start 30 Days Free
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
