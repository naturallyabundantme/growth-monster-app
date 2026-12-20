import { CircleCheck } from "lucide-react";
import {
  NO_BRAINER_EXTRAS,
  NO_BRAINER_HEADLINE,
  NO_BRAINER_SUB,
  SETUP_EXTRAS,
} from "./data";

/**
 * The three extras (Learning Hub, Process Resource Library, 24/7 Support
 * Portal) are presented as their own value block, separate from the
 * setup-session and website inclusions.
 */
export const WhyUsSection = () => (
  <section
    id="why-us"
    className="border-y border-border/40 bg-muted/40 py-20 lg:py-28"
  >
    <div className="container mx-auto px-4">
      <div className="mb-14 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Why us
        </p>
        <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          You are not just buying{" "}
          <span className="italic text-primary">software</span>
        </h2>
        <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Software alone does not grow a business — the playbook does. Every
          plan, Tester included, ships with the three extras below, and
          Professional and Expert add $1,994 of done-with-you setup.
        </p>
      </div>

      {/* The three no-brainer extras */}
      <div className="rounded-3xl border-2 border-primary/25 bg-card p-6 shadow-sm sm:p-8">
        <div className="mb-8 max-w-3xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
            The no-brainer extras
          </p>
          <h3 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            {NO_BRAINER_HEADLINE}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {NO_BRAINER_SUB}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {NO_BRAINER_EXTRAS.map((b) => (
            <div
              key={b.name}
              className="flex flex-col rounded-2xl border border-primary/20 bg-primary/5 p-6"
            >
              <div className="mb-5 flex items-center justify-between gap-2">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <b.icon className="h-6 w-6" />
                </div>
                <span className="whitespace-nowrap rounded-full bg-background px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                  {b.value}
                </span>
              </div>
              <h4 className="text-lg font-bold tracking-tight text-foreground">
                {b.name}
              </h4>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-primary">
                {b.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {b.desc}
              </p>
              <ul className="mt-5 flex-1 space-y-2">
                {b.bullets.map((x) => (
                  <li key={x} className="flex items-start gap-2 text-sm">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Professional & Expert only — $1,994 of setup value */}
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {SETUP_EXTRAS.map((b) => (
          <div
            key={b.name}
            className="flex flex-col rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <b.icon className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                {b.value}
              </span>
            </div>
            <h4 className="text-lg font-bold tracking-tight text-foreground">
              {b.name}
            </h4>
            <p className="mt-1 text-xs font-bold uppercase tracking-wider text-primary">
              {b.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {b.desc}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-10 text-center text-sm font-semibold text-muted-foreground">
        Learning Hub, Resource Library and Support Portal on every plan — Tester
        included. 1-on-1 onboarding + custom website ($1,994 value) on
        Professional and Expert.
      </p>

      <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">
        And it does not stop at your business: every plan helps rewild the
        planet with{" "}
        <a
          href="#giving-back"
          className="font-bold text-primary underline decoration-dotted underline-offset-2 hover:decoration-solid"
        >
          PlanetWild
        </a>
        , and registered charities use the app free.
      </p>
    </div>
  </section>
);

export default WhyUsSection;
