import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "./industries";

/**
 * Homepage hub for the industry playbooks. Each card links to its own page so
 * the verticals are crawlable and one click from the homepage.
 */
export const IndustriesSection = () => (
  <section id="industries" className="border-b border-border/40 py-20 lg:py-28">
    <div className="container mx-auto px-4">
      <div className="mb-14 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Industries
        </p>
        <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Built for <span className="italic text-primary">your</span> industry
        </h2>
        <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
          The app is one platform, but the systems are not generic. Pick your
          industry to see the four leaks we fix, the three workflows we build
          and the plan most businesses like yours start on.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map((industry) => {
          const Icon = industry.icon;
          return (
            <a
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="group flex flex-col rounded-2xl border border-border/60 bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-foreground">
                {industry.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {industry.quickFacts[2]?.value}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                See the playbook
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          );
        })}

        <div className="flex flex-col justify-center rounded-2xl border-2 border-dashed border-primary/40 bg-muted/40 p-7">
          <h3 className="text-lg font-bold tracking-tight text-foreground">
            Not sure which one you are?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            The suitability quiz asks about your growth stage, role, team and
            bottleneck — then recommends a plan, not just a page.
          </p>
          <a
            href="/diagnostic"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
          >
            Take the suitability quiz
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default IndustriesSection;
