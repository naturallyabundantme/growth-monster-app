import { ArrowRight, Bot, Hammer, Sparkles } from "lucide-react";
import { MANAGED_CRM_LINK, DONE_FOR_YOU_LINK } from "./data";

export type PathId = "managed" | "inhouse";
export type PathRecommendation = PathId | "both" | "none";

type Path = {
  id: PathId;
  icon: typeof Bot;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  domain: string;
};

const PATHS: Path[] = [
  {
    id: "managed",
    icon: Bot,
    eyebrow: "Done for you",
    title: "You want a managed CRM",
    body: "Hand the whole stack to a team that runs it for you — campaigns, follow-up, pipelines and reporting, managed end to end.",
    cta: "See managed CRM options",
    href: MANAGED_CRM_LINK,
    domain: "aigrowthagents.com",
  },
  {
    id: "inhouse",
    icon: Hammer,
    eyebrow: "Done with you",
    title: "You want it built in-house",
    body: "We architect and engineer the self-improving growth machine inside your business, with your team trained to run and improve it.",
    cta: "Build it in your business",
    href: DONE_FOR_YOU_LINK,
    domain: "mygrowthmonster.com",
  },
];

const PathCard = ({ path, featured }: { path: Path; featured?: boolean }) => {
  const { icon: Icon, eyebrow, title, body, cta, href, domain } = path;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex flex-col rounded-2xl border p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg ${
        featured
          ? "border-primary/40 bg-primary/5 hover:border-primary/60"
          : "border-border/60 bg-card hover:border-primary/40"
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        {featured && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
            <Sparkles className="h-3 w-3" />
            Recommended for you
          </span>
        )}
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
  );
};

type NextStepPathsProps = {
  /** Defaults to showing both paths, which is what the quiz does. */
  recommended?: PathRecommendation;
  reason?: string;
};

const NextStepPaths = ({
  recommended = "both",
  reason,
}: NextStepPathsProps) => {
  if (recommended === "none") {
    return (
      <div className="mb-6 rounded-2xl border border-border/60 bg-muted/40 p-5 text-center">
        <p className="text-sm leading-relaxed text-muted-foreground">
          <span className="font-bold text-foreground">
            You do not need a managed or done-for-you build.
          </span>{" "}
          Your answers say you are ready to run it yourself — start on the plan
          above and use the Learning Hub, the Process Resource Library and the
          24/7 support portal to build it.
        </p>
      </div>
    );
  }

  if (recommended === "both") {
    return (
      <div className="mb-6">
        <h3 className="mb-2 text-center text-sm font-bold uppercase tracking-wider text-muted-foreground">
          Two ways to move forward
        </h3>
        <p className="mx-auto mb-5 max-w-lg text-center text-sm text-muted-foreground">
          Not everyone wants to run the app themselves. Pick the path that
          matches how much you want to own.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PATHS.map((path) => (
            <PathCard key={path.id} path={path} />
          ))}
        </div>
      </div>
    );
  }

  const primary = PATHS.find((p) => p.id === recommended) ?? PATHS[0];
  const secondary = PATHS.find((p) => p.id !== recommended) ?? PATHS[1];

  return (
    <div className="mb-6">
      <h3 className="mb-2 text-center text-sm font-bold uppercase tracking-wider text-muted-foreground">
        How much do you want to own?
      </h3>
      <p className="mx-auto mb-5 max-w-lg text-center text-sm text-muted-foreground">
        {reason ??
          "Based on your answers, one of these paths fits better than the other."}
      </p>
      <PathCard path={primary} featured />
      <a
        href={secondary.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-3 flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-card px-5 py-4 transition-all hover:border-primary/40 hover:shadow-md"
      >
        <span className="text-sm leading-relaxed text-muted-foreground">
          <span className="font-bold text-foreground">Prefer to own it?</span>{" "}
          {secondary.title} — {secondary.domain}
        </span>
        <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
      </a>
    </div>
  );
};

export { NextStepPaths };
export default NextStepPaths;
