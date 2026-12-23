import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, ChevronRight, CircleCheck, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AppHeader } from "./AppHeader";
import { AppFooter } from "./AppFooter";

export type HeroFact = { label: string; value: string };
export type PageCta = { label: string; href: string; external?: boolean };
export type PageFaq = { q: string; a: string };
export type PageLink = {
  label: string;
  href: string;
  note: string;
  external?: boolean;
};
export type CardItem = {
  icon: LucideIcon;
  title: string;
  body: string;
  bullets?: string[];
};
export type StepItem = { title: string; body: string };
export type OptionItem = {
  eyebrow: string;
  name: string;
  price: string;
  body: string;
  bullets: string[];
  cta: string;
  href: string;
  external?: boolean;
  highlight?: boolean;
};

export const SectionHeading = ({
  eyebrow,
  children,
  sub,
}: {
  eyebrow: string;
  children: ReactNode;
  sub?: string;
}) => (
  <div className="mb-12 text-center">
    <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
      {eyebrow}
    </p>
    <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
      {children}
    </h2>
    {sub && (
      <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
        {sub}
      </p>
    )}
  </div>
);

export const Prose = ({ paragraphs }: { paragraphs: string[] }) => (
  <div className="mx-auto max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground">
    {paragraphs.map((paragraph) => (
      <p key={paragraph}>{paragraph}</p>
    ))}
  </div>
);

export const CheckList = ({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) => (
  <ul className={`space-y-2.5 ${className}`}>
    {items.map((item) => (
      <li key={item} className="flex items-start gap-2 text-sm">
        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <span className="leading-relaxed text-muted-foreground">{item}</span>
      </li>
    ))}
  </ul>
);

/** A compact two-up list of feature names, used by the leak pages. */
export const FeatureGrid = ({ items }: { items: string[] }) => (
  <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2">
    {items.map((item) => (
      <div
        key={item}
        className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-card px-4 py-3 text-sm font-semibold text-foreground shadow-sm"
      >
        <CircleCheck className="h-4 w-4 shrink-0 text-primary" />
        {item}
      </div>
    ))}
  </div>
);

export const CardGrid = ({
  items,
  columns = 2,
}: {
  items: CardItem[];
  columns?: 2 | 3;
}) => (
  <div
    className={`grid grid-cols-1 gap-6 ${
      columns === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"
    }`}
  >
    {items.map((item) => {
      const Icon = item.icon;
      return (
        <div
          key={item.title}
          className="flex flex-col rounded-2xl border border-border/60 bg-card p-7 shadow-sm"
        >
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold tracking-tight text-foreground">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {item.body}
          </p>
          {item.bullets && <CheckList items={item.bullets} className="mt-4" />}
        </div>
      );
    })}
  </div>
);

export const StepList = ({ steps }: { steps: StepItem[] }) => (
  <ol className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
    {steps.map((step, index) => (
      <li
        key={step.title}
        className="flex gap-4 rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-base font-black text-primary-foreground">
          {index + 1}
        </span>
        <div>
          <h3 className="text-base font-bold tracking-tight text-foreground">
            {step.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {step.body}
          </p>
        </div>
      </li>
    ))}
  </ol>
);

export const OptionGrid = ({ items }: { items: OptionItem[] }) => (
  <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
    {items.map((item) => (
      <div
        key={item.name}
        className={`flex flex-col rounded-2xl border bg-card p-6 shadow-sm ${
          item.highlight
            ? "border-primary/40 ring-1 ring-primary/20"
            : "border-border/60"
        }`}
      >
        <p className="text-[10px] font-bold uppercase leading-tight tracking-[0.14em] text-primary">
          {item.eyebrow}
        </p>
        <h3 className="mt-2 text-xl font-extrabold tracking-tight text-foreground">
          {item.name}
        </h3>
        <p className="mt-2 text-2xl font-black tracking-tight text-foreground">
          {item.price}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {item.body}
        </p>
        <CheckList items={item.bullets} className="mt-4 flex-1" />
        <Button
          asChild
          variant={item.highlight ? "default" : "outline"}
          className={`mt-6 w-full rounded-full text-sm font-bold ${
            item.highlight
              ? "shadow-lg shadow-primary/25"
              : "border-2 border-primary/30 hover:bg-primary/10 hover:text-primary"
          }`}
        >
          <a
            href={item.href}
            {...(item.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {item.cta}
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </div>
    ))}
  </div>
);

/**
 * A pricing table that stays scannable on a phone: a real table from `md` up,
 * and one card per row below it.
 */
export const PlanTable = ({
  head,
  rows,
  caption,
}: {
  head: string[];
  rows: string[][];
  caption?: string;
}) => (
  <div className="mx-auto max-w-5xl">
    <div className="hidden overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm md:block">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-muted/60">
            {head.map((cell) => (
              <th
                key={cell}
                scope="col"
                className="px-5 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground"
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-border/60 align-top">
              {row.map((cell, index) => (
                <td
                  key={`${row[0]}-${head[index]}`}
                  className={`px-5 py-4 leading-relaxed ${
                    index === 0
                      ? "font-bold text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="space-y-4 md:hidden">
      {rows.map((row) => (
        <div
          key={row[0]}
          className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm"
        >
          <p className="text-base font-extrabold tracking-tight text-foreground">
            {row[0]}
          </p>
          <dl className="mt-3 space-y-2.5">
            {row.slice(1).map((cell, index) => (
              <div key={`${row[0]}-${head[index + 1]}`}>
                <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {head[index + 1]}
                </dt>
                <dd className="mt-0.5 text-sm leading-relaxed text-foreground">
                  {cell}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>

    {caption && (
      <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
        {caption}
      </p>
    )}
  </div>
);

/**
 * The shared shell for the search-intent pages: breadcrumbs, hero with a
 * quick-facts card, free-form sections, FAQ, related links and a closing CTA.
 */
export const ContentPage = ({
  breadcrumb,
  eyebrow,
  icon: Icon,
  headline,
  sub,
  primary,
  secondary,
  heroNote,
  heroCard,
  children,
  faqs,
  faqHeading = "Questions people ask before they start",
  related,
  closing,
}: {
  breadcrumb: string;
  eyebrow: string;
  icon: LucideIcon;
  headline: { lead: string; accent: string; tail?: string };
  sub: string;
  primary: PageCta;
  secondary?: PageCta;
  heroNote?: string;
  heroCard: { title: string; facts: HeroFact[] };
  children: ReactNode;
  faqs: PageFaq[];
  faqHeading?: string;
  related: PageLink[];
  closing: {
    title: string;
    body: string;
    primary: PageCta;
    secondary?: PageCta;
  };
}) => (
  <div className="min-h-screen bg-background text-foreground">
    <AppHeader />

    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/40 pb-16 pt-8 lg:pb-20 lg:pt-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_-10%,hsl(var(--primary)/0.16),transparent)]" />
        <div className="container relative z-10 mx-auto px-4">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs font-semibold text-muted-foreground"
          >
            <a href="/" className="transition-colors hover:text-primary">
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-foreground">{breadcrumb}</span>
          </nav>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                <Icon className="h-4 w-4" />
                {eyebrow}
              </div>
              <h1 className="mb-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {headline.lead}{" "}
                <span className="text-gradient-brand italic">
                  {headline.accent}
                </span>
                {headline.tail ? ` ${headline.tail}` : ""}
              </h1>
              <p className="mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                {sub}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  className="h-14 rounded-full px-8 text-base font-bold shadow-xl shadow-primary/25"
                >
                  <a
                    href={primary.href}
                    {...(primary.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {primary.label}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                {secondary && (
                  <Button
                    asChild
                    variant="outline"
                    className="h-14 rounded-full border-2 border-border px-8 text-base font-bold hover:bg-primary/10 hover:text-primary"
                  >
                    <a
                      href={secondary.href}
                      {...(secondary.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {secondary.label}
                    </a>
                  </Button>
                )}
              </div>
              {heroNote && (
                <p className="mt-6 text-xs font-semibold text-muted-foreground">
                  {heroNote}
                </p>
              )}
            </div>

            <div className="w-full rounded-3xl border border-border/60 bg-card p-6 shadow-xl sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  {heroCard.title}
                </p>
              </div>
              <dl className="space-y-4">
                {heroCard.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="border-b border-border/60 pb-4 last:border-0 last:pb-0"
                  >
                    <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold leading-relaxed text-foreground">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {children}

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-24 border-y border-border/40 bg-muted/40 py-20 lg:py-24"
      >
        <div className="container mx-auto max-w-3xl px-4">
          <SectionHeading eyebrow="FAQ">{faqHeading}</SectionHeading>
          <Accordion type="single" collapsible className="w-full space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.q}
                value={`content-faq-${index}`}
                className="rounded-xl border border-border/60 bg-card px-5"
              >
                <AccordionTrigger className="text-left text-base font-semibold hover:text-primary">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Related */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Keep reading
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              The next thing to look at
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex flex-col rounded-2xl border border-border/60 bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
              >
                <p className="text-sm font-bold text-foreground">
                  {link.label}
                </p>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                  {link.note}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">
                  Open
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="pb-20 lg:pb-24">
        <div className="container mx-auto px-4">
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/70 p-10 text-center shadow-2xl shadow-primary/25 md:p-14">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-background/20 blur-2xl" />
            <div className="relative mb-4 inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-primary-foreground">
              <Sparkles className="h-3.5 w-3.5" />
              No pitch, no pressure
            </div>
            <h2 className="relative mb-4 text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-4xl">
              {closing.title}
            </h2>
            <p className="relative mx-auto mb-8 max-w-xl text-lg text-primary-foreground/80">
              {closing.body}
            </p>
            <div className="relative flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                className="h-14 rounded-full bg-primary-foreground px-8 text-base font-bold text-primary-bright hover:bg-primary-foreground/90"
              >
                <a
                  href={closing.primary.href}
                  {...(closing.primary.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {closing.primary.label}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              {closing.secondary && (
                <Button
                  asChild
                  variant="outline"
                  className="h-14 rounded-full border-2 border-primary-foreground/40 bg-transparent px-8 text-base font-bold text-primary-foreground hover:bg-primary-foreground hover:text-primary-bright"
                >
                  <a href={closing.secondary.href}>{closing.secondary.label}</a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>

    <AppFooter />
  </div>
);

export default ContentPage;
