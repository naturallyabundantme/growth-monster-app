import {
  ArrowRight,
  Clock,
  MessageSquare,
  RefreshCw,
  ChartLine,
} from "lucide-react";
import { SectionLink } from "./SectionLink";
import { Reveal } from "./Reveal";

/**
 * The numbers the system actually moves — before and after, in plain figures.
 * Deliberately framed as what the system does rather than as a promised
 * outcome, because the only numbers that matter are the ones in the client's
 * own account.
 */
const CHANGES = [
  {
    icon: Clock,
    before: "A missed call becomes a lost job",
    after: "Texted back in under 60 seconds",
    detail:
      "Speed-to-lead fires the moment an enquiry lands, so the reply arrives before they call the next business on the list.",
  },
  {
    icon: MessageSquare,
    before: "A quote goes quiet after one follow-up",
    after: "3 automated touches over 21 days",
    detail:
      "Day 2, day 5 and day 21, written and scheduled for you — the follow-up that normally never happens because you got busy.",
  },
  {
    icon: RefreshCw,
    before: "Quiet months you cannot explain",
    after: "1 reactivation broadcast a month",
    detail:
      "Your past customers and unclosed quotes get a monthly reason to come back, instead of sitting in a spreadsheet.",
  },
  {
    icon: ChartLine,
    before: "No idea which channel produced the work",
    after: "1 dashboard: leads, pipeline, revenue",
    detail:
      "Every enquiry is tracked from first touch to booked job, so you stop guessing which spend is working.",
  },
];

export const ResultsNumbers = () => (
  <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-28">
    <div className="container mx-auto px-4">
      <Reveal className="mb-14 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          What actually changes
        </p>
        <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          The numbers,{" "}
          <span className="italic text-primary">before and after</span>
        </h2>
        <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Not a promise of a particular result — this is what the system does
          once it is running. The numbers that matter are the ones in your own
          account, and we review those with you.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {CHANGES.map((change, index) => (
          <Reveal
            key={change.after}
            delay={index * 80}
            className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm sm:p-7"
          >
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <change.icon className="h-5 w-5" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Before
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground line-through decoration-muted-foreground/40">
              {change.before}
            </p>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              After
            </p>
            <p className="mt-1 text-xl font-extrabold tracking-tight text-foreground">
              {change.after}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {change.detail}
            </p>
          </Reveal>
        ))}
      </div>

      <p className="mt-8 text-center">
        <SectionLink
          href="/speed-to-lead"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
        >
          See how speed-to-lead works
          <ArrowRight className="h-4 w-4" />
        </SectionLink>
      </p>
    </div>
  </section>
);

export default ResultsNumbers;
