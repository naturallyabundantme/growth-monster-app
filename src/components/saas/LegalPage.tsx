import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";
import { SectionLink } from "./SectionLink";
import {
  LEGAL_CONTACT_LINK,
  LEGAL_CONTACT_NOTE,
  LEGAL_UPDATED,
  type LegalDoc,
} from "./legalContent";

/**
 * Shared shell for the privacy policy and the terms of service. Long-form,
 * readable, and linked from the footer and the cookie banner so consent always
 * has something real to point at.
 */
export const LegalPage = ({ doc }: { doc: LegalDoc }) => (
  <div className="min-h-screen bg-background text-foreground">
    <AppHeader />

    <main>
      <section className="border-b border-border/40 pb-14 pt-12 lg:pb-16 lg:pt-16">
        <div className="container mx-auto max-w-3xl px-4">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs font-semibold">
            <ol className="flex flex-wrap items-center gap-1.5 text-muted-foreground">
              <li>
                <a href="/" className="hover:text-primary">
                  Home
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground">{doc.title}</li>
            </ol>
          </nav>

          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
            <ShieldCheck className="h-3.5 w-3.5" />
            Legal
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            {doc.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {doc.intro}
          </p>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
            Last updated {LEGAL_UPDATED} · All pricing in AUD, ex GST
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container mx-auto max-w-3xl px-4">
          <ol className="space-y-10">
            {doc.sections.map((section, index) => (
              <li key={section.heading} id={`s-${index + 1}`} className="scroll-mt-28">
                <h2 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                  <span className="mr-2 text-primary">{index + 1}.</span>
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet.slice(0, 40)}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>

          <div className="mt-14 rounded-3xl border border-primary/25 bg-primary/5 p-7 sm:p-9">
            <h2 className="text-xl font-extrabold tracking-tight text-foreground">
              Contact us about this
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {LEGAL_CONTACT_NOTE}
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="h-12 rounded-full px-6 text-sm font-bold shadow-lg shadow-primary/25"
              >
                <a
                  href={LEGAL_CONTACT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a call
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-12 rounded-full border-2 border-primary/30 px-6 text-sm font-bold hover:bg-primary/10 hover:text-primary"
              >
                <SectionLink href={doc.slug === "/privacy" ? "/terms" : "/privacy"}>
                  Read the {doc.slug === "/privacy" ? "terms" : "privacy policy"}
                </SectionLink>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
);

export default LegalPage;
