import type { ElementType } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionLink } from "./SectionLink";
import {
  ASCENSION_INTRO,
  ASCENSION_NOTE,
  ASCENSION_STAGES,
} from "./homeContent";

/**
 * The ascension model: revenue stage is the spine, and the level of help that
 * fits that stage sits inside it. One partner from the first dollar to $200k+ a
 * month.
 */
export const AscensionSection = () => (
  <section
    id="ascension"
    className="scroll-mt-24 border-b border-border/40 bg-muted/40 py-20 lg:py-28"
  >
    <div className="container mx-auto px-4">
      <div className="mb-14 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          The ascension model · monthly revenue
        </p>
        <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          From your first dollar to{" "}
          <span className="italic text-primary">$200k+ a month</span>
        </h2>
        <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
          {ASCENSION_INTRO}
        </p>
      </div>

      <ol className="relative mx-auto max-w-4xl space-y-6">
        {/* The rail the rungs hang off — decorative only. */}
        <div
          aria-hidden="true"
          className="absolute bottom-8 left-6 top-8 hidden w-px bg-border sm:block"
        />
        {ASCENSION_STAGES.map((stage, index) => {
          const Cta: ElementType = stage.external ? "a" : SectionLink;
          const externalProps = stage.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {};

          return (
            <li key={stage.id} id={stage.id} className="relative scroll-mt-28">
              <div className="relative flex gap-4 sm:gap-6">
                <div className="relative z-10 hidden shrink-0 sm:block">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-primary/30 bg-background text-lg font-black text-primary">
                    {index + 1}
                  </div>
                </div>

                <div className="min-w-0 flex-1 rounded-3xl border border-border/60 bg-card p-6 shadow-sm sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                        <stage.icon className="h-3.5 w-3.5" />
                        {stage.range}
                      </p>
                      <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground">
                        {stage.stage}
                      </h3>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                        {stage.help}
                      </p>
                      <p className="mt-1 text-2xl font-black tracking-tight text-foreground">
                        {stage.price}
                      </p>
                      <p className="mt-1 max-w-[16rem] text-[11px] leading-snug text-muted-foreground">
                        {stage.priceNote}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-5 border-t border-border/60 pt-5 md:grid-cols-2">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                        What is really happening
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {stage.reality}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
                        The level of help that fits
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {stage.helpDetail}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {stage.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs"
                      >
                        <CircleCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                        <span className="leading-relaxed text-muted-foreground">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    variant="outline"
                    className="mt-6 w-full rounded-full border-2 border-primary/30 text-sm font-bold hover:bg-primary/10 hover:text-primary sm:w-auto"
                  >
                    <Cta href={stage.href} {...externalProps}>
                      {stage.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Cta>
                  </Button>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">
        {ASCENSION_NOTE}
      </p>
    </div>
  </section>
);

export default AscensionSection;
