import { ArrowRight, Bot, Hammer } from "lucide-react";
import { MANAGED_CRM_LINK, DONE_FOR_YOU_LINK } from "./data";

const PATHS = [
  {
    icon: Bot,
    eyebrow: "Option A",
    title: "You want a managed CRM",
    body: "Hand the whole stack to a team that runs it for you — campaigns, follow-up, pipelines and reporting, managed end to end.",
    cta: "See managed CRM options",
    href: MANAGED_CRM_LINK,
    domain: "aigrowthagents.com",
  },
  {
    icon: Hammer,
    eyebrow: "Option B",
    title: "You want it built in-house",
    body: "We architect and engineer the self-improving growth machine inside your business, with your team trained to run and improve it.",
    cta: "Build it in your business",
    href: DONE_FOR_YOU_LINK,
    domain: "mygrowthmonster.com",
  },
];

const NextStepPaths = () => (
  <div className="mb-6">
    <h3 className="mb-2 text-center text-sm font-bold uppercase tracking-wider text-muted-foreground">
      Two ways to move forward
    </h3>
    <p className="mx-auto mb-5 max-w-lg text-center text-sm text-muted-foreground">
      Not everyone wants to run the app themselves. Pick the path that matches
      how much you want to own.
    </p>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {PATHS.map(({ icon: Icon, eyebrow, title, body, cta, href, domain }) => (
        <a
          key={title}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col rounded-2xl border border-border/60 bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg"
        >
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            {eyebrow}
          </span>
          <h4 className="mt-1 text-lg font-bold text-foreground group-hover:text-primary">
            {title}
          </h4>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
            {body}
          </p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary">
            {cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
          <span className="mt-1 text-xs text-muted-foreground">{domain}</span>
        </a>
      ))}
    </div>
  </div>
);

export { NextStepPaths };
export default NextStepPaths;
