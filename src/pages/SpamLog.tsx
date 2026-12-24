import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Bug,
  CalendarX,
  Eraser,
  RefreshCw,
  ShieldCheck,
  UserX,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/SEOHead";
import { FlowHeader } from "@/components/saas/FlowHeader";
import {
  SPAM_LOG_EVENT,
  clearSpamLog,
  formatSpamAge,
  readSpamLog,
  type SpamEvent,
  type SpamEventKind,
} from "@/lib/spamLog";

const KIND_META: Record<
  SpamEventKind,
  { label: string; icon: typeof Bug; tone: string }
> = {
  honeypot: {
    label: "Honeypot",
    icon: Bug,
    tone: "border-destructive/30 bg-destructive/10 text-destructive",
  },
  human_check_failed: {
    label: "Failed human check",
    icon: UserX,
    tone: "border-primary/30 bg-primary/10 text-primary",
  },
  booking_blocked: {
    label: "Blocked booking",
    icon: CalendarX,
    tone: "border-border bg-muted text-foreground",
  },
};

const Stat = ({
  label,
  value,
  hint,
}: {
  label: string;
  value: number;
  hint?: string;
}) => (
  <div className="rounded-xl border border-border/60 bg-card p-4">
    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
      {label}
    </p>
    <p className="mt-1 font-display text-3xl font-extrabold tracking-tight text-foreground">
      {value}
    </p>
    {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
  </div>
);

const SpamLog = () => {
  const [events, setEvents] = useState<SpamEvent[]>([]);
  const [now, setNow] = useState(() => Date.now());

  const refresh = useCallback(() => {
    setEvents(readSpamLog());
    setNow(Date.now());
  }, []);

  useEffect(() => {
    refresh();
    window.addEventListener(SPAM_LOG_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(SPAM_LOG_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [refresh]);

  const stats = useMemo(() => {
    const dayAgo = now - 24 * 60 * 60 * 1000;
    return {
      total: events.length,
      last24h: events.filter((event) => event.at >= dayAgo).length,
      honeypot: events.filter((event) => event.kind === "honeypot").length,
      checks: events.filter((event) => event.kind === "human_check_failed")
        .length,
      bookings: events.filter((event) => event.kind === "booking_blocked")
        .length,
    };
  }, [events, now]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SEOHead
        title="Spam Log | Growth Monster App"
        description="Internal view of bot attempts blocked in this browser — honeypot triggers, failed human checks and blocked booking clicks."
        canonical="/spam-log"
        noIndex
      />
      <FlowHeader backLabel="Back to the app" />

      <main className="container mx-auto flex-1 px-4 py-10 md:py-14">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                <ShieldCheck className="h-3.5 w-3.5" />
                Internal
              </span>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                Spam log
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Every bot attempt our filters blocked in this browser — the
                hidden honeypot field, failed press-and-hold checks and booking
                clicks that never reached the calendar.
              </p>
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={refresh}
                className="rounded-full"
              >
                <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                Refresh
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  clearSpamLog();
                  refresh();
                }}
                disabled={events.length === 0}
                className="rounded-full"
              >
                <Eraser className="mr-1.5 h-3.5 w-3.5" />
                Clear log
              </Button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            <Stat label="Blocked total" value={stats.total} />
            <Stat label="Last 24 hours" value={stats.last24h} />
            <Stat label="Honeypot hits" value={stats.honeypot} />
            <Stat
              label="Failed checks"
              value={stats.checks + stats.bookings}
              hint={`${stats.checks} form · ${stats.bookings} booking`}
            />
          </div>

          <section className="mt-8" aria-labelledby="spam-log-list">
            <h2
              id="spam-log-list"
              className="font-display text-lg font-extrabold tracking-tight"
            >
              Attempts
            </h2>

            {events.length === 0 ? (
              <div className="mt-3 rounded-xl border border-dashed border-border/70 bg-card/60 p-8 text-center">
                <ShieldCheck className="mx-auto h-8 w-8 text-primary" />
                <p className="mt-3 text-sm font-semibold text-foreground">
                  Nothing blocked yet in this browser.
                </p>
                <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-muted-foreground">
                  Bots are stopped silently, so a quiet log is good news. Submit
                  the opt-in form without the human check, or fail a hold, to
                  see an entry appear here.
                </p>
              </div>
            ) : (
              <ul className="mt-3 space-y-2">
                {events.map((event) => {
                  const meta = KIND_META[event.kind] ?? KIND_META.honeypot;
                  const Icon = meta.icon;
                  return (
                    <li
                      key={event.id}
                      className="flex flex-col gap-2 rounded-xl border border-border/60 bg-card p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span
                          className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${meta.tone}`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-foreground">
                            {event.label}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            <span className="font-semibold text-foreground/80">
                              {meta.label}
                            </span>
                            {event.detail ? ` · ${event.detail}` : ""}
                            {` · ${event.path}`}
                          </p>
                        </div>
                      </div>
                      <time
                        dateTime={new Date(event.at).toISOString()}
                        title={new Date(event.at).toLocaleString("en-AU")}
                        className="shrink-0 pl-11 text-xs font-semibold text-muted-foreground sm:pl-0"
                      >
                        {formatSpamAge(event.at, now)}
                      </time>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <p className="mt-8 rounded-xl border border-border/60 bg-muted/40 p-4 text-xs leading-relaxed text-muted-foreground">
            This log lives in this browser's local storage only — it is not
            shared between devices or visitors, and it is cleared when the log
            is emptied or the browser data is wiped. Keep the URL unlinked; it
            is marked{" "}
            <span className="font-semibold text-foreground">noindex</span> so
            search engines never surface it.
          </p>
        </div>
      </main>
    </div>
  );
};

export default SpamLog;
