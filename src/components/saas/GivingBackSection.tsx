import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Check,
  CircleCheck,
  Copy,
  HeartHandshake,
  Trees,
} from "lucide-react";
import {
  BRAND_SITE_LINK,
  CHARITY_APPLY_LINK,
  CHARITY_NOTE,
  CHARITY_POINTS,
  GIVING_BACK_NOTE,
  MFP_LINK,
  MFP_LOGO,
  MFP_NAME,
  PLANET_WILD_CODE,
  PLANET_WILD_LINK,
  PLANET_WILD_LOGO,
  PLANET_WILD_POINTS,
} from "./data";

/**
 * Two commitments sit side by side: the PlanetWild rewilding partnership that
 * every subscription funds, and the free platform registered charities get.
 */
export const GivingBackSection = () => {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(PLANET_WILD_CODE);
      ok = true;
    } catch {
      // Older browsers and non-secure contexts block the clipboard API.
      const field = document.createElement("textarea");
      field.value = PLANET_WILD_CODE;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      ok = document.execCommand("copy");
      document.body.removeChild(field);
    }
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="giving-back"
      className="border-y border-border/40 bg-muted/40 py-20 lg:py-28"
    >
      <div className="container mx-auto px-4">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Giving back
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Growth that gives <span className="italic text-primary">back</span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {GIVING_BACK_NOTE}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* PlanetWild */}
          <div className="flex flex-col rounded-3xl border-2 border-primary/25 bg-card p-7 shadow-sm sm:p-9">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Trees className="h-6 w-6" />
              </div>
              <a
                href={PLANET_WILD_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit PlanetWild.com"
                className="shrink-0 transition-opacity hover:opacity-80"
              >
                <img
                  src={PLANET_WILD_LOGO}
                  alt="PlanetWild logo"
                  loading="lazy"
                  className="h-12 w-auto object-contain"
                />
              </a>
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Growth beyond business
            </p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">
              Helping rewild the planet with PlanetWild
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              A share of our profits funds global initiatives in ecological
              restoration, mental wellness and education through our partnership
              with PlanetWild.com. Every Growth Monster plan you run is helping
              put land, rivers and wildlife back.
            </p>
            <ul className="mt-5 flex-1 space-y-2">
              {PLANET_WILD_POINTS.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-muted-foreground">{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl border border-primary/25 bg-primary/5 p-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                Community code
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <span className="rounded-lg bg-background px-3 py-1.5 font-mono text-lg font-black tracking-[0.18em] text-foreground">
                  {PLANET_WILD_CODE}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={copyCode}
                  className="rounded-full border-primary/30 font-bold hover:bg-primary/10 hover:text-primary"
                >
                  {copied ? (
                    <>
                      <Check className="mr-1.5 h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="mr-1.5 h-4 w-4" />
                      Copy code
                    </>
                  )}
                </Button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Join PlanetWild with our code and they plant{" "}
                <span className="font-bold text-foreground">12 trees</span> —
                six for you, six for your referral.
              </p>
              <a
                href={PLANET_WILD_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
              >
                Join PlanetWild with our code
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Charities */}
          <div className="flex flex-col rounded-3xl border border-border/60 bg-card p-7 shadow-sm sm:p-9">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <a
                href={MFP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${MFP_NAME}`}
                className="shrink-0 transition-opacity hover:opacity-80"
              >
                <img
                  src={MFP_LOGO}
                  alt={`${MFP_NAME} logo`}
                  loading="lazy"
                  className="h-12 w-auto object-contain"
                />
              </a>
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Growth for good
            </p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-foreground">
              Free for registered charities
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Every registered charity gets our complete CRM and automation
              platform free — including onboarding, training and ongoing
              support.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              We also back{" "}
              <a
                href={MFP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-primary underline decoration-dotted underline-offset-2 hover:decoration-solid"
              >
                {MFP_NAME}
              </a>
              , the registered charity building farms that grow fresh food for
              Aussies in need.
            </p>
            <ul className="mt-5 flex-1 space-y-2">
              {CHARITY_POINTS.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-muted-foreground">{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl border border-border/60 bg-muted/60 p-5">
              <p className="text-sm font-bold text-foreground">
                Is your charity eligible?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {CHARITY_NOTE}
              </p>
              <Button
                asChild
                className="mt-4 w-full rounded-full py-5 font-bold shadow-lg shadow-primary/20 sm:w-auto sm:px-7"
              >
                <a
                  href={CHARITY_APPLY_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply for charity access
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-sm leading-relaxed text-muted-foreground">
          The full brand, charity and rewilding story lives at{" "}
          <a
            href={BRAND_SITE_LINK}
            className="font-bold text-primary hover:underline"
          >
            growthmonster.org
          </a>
          .
        </p>
      </div>
    </section>
  );
};

export default GivingBackSection;
