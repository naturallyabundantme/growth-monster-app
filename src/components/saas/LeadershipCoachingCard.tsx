import { CircleCheck, Users } from "lucide-react";
import { GROWTH_AUDIT_LINK, LEADERSHIP_COACHING_LINK } from "./data";
import { LEADERSHIP_COACHING } from "./leadershipCoaching";

/**
 * Optional Leadership Performance Coaching add-on — coaching and accountability
 * for the owner and leaders who carry the growth number. Priced per leader, so it
 * reads as an upgrade rather than a hidden cost.
 */
export const LeadershipCoachingCard = ({
  className = "",
}: {
  className?: string;
}) => (
  <div
    className={`rounded-2xl border border-border/60 bg-card p-6 text-left shadow-sm sm:p-7 ${className}`}
  >
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Users className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Optional add-on
          </p>
          <h3 className="mt-1 text-lg font-extrabold tracking-tight text-foreground">
            {LEADERSHIP_COACHING.name}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {LEADERSHIP_COACHING.desc}
          </p>
        </div>
      </div>
      <div className="shrink-0 rounded-xl border border-border/60 bg-muted/40 px-4 py-3 text-center">
        <p className="text-xl font-black text-foreground">
          {LEADERSHIP_COACHING.price}
        </p>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          per leader
        </p>
      </div>
    </div>

    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
      {LEADERSHIP_COACHING.bullets.map((bullet) => (
        <li key={bullet} className="flex items-start gap-2 text-sm">
          <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span className="text-muted-foreground">{bullet}</span>
        </li>
      ))}
    </ul>

    <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
      {LEADERSHIP_COACHING.priceNote}.{" "}
      <a
        href={GROWTH_AUDIT_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-primary underline decoration-dotted underline-offset-2 hover:decoration-solid"
      >
        Book a demo
      </a>{" "}
      or{" "}
      <a
        href={LEADERSHIP_COACHING_LINK}
        className="font-semibold text-primary underline decoration-dotted underline-offset-2 hover:decoration-solid"
      >
        see the full proposal
      </a>
      .
    </p>
  </div>
);

export default LeadershipCoachingCard;
