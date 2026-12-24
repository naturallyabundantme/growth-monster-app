/**
 * Browser-local spam log for Growth Monster.
 *
 * There is no backend on this site, so every blocked bot attempt is recorded
 * in localStorage on the visitor's device. That means `/spam-log` shows what
 * this browser has stopped — useful for spot-checking the filters on your own
 * machine, not a site-wide analytics feed.
 */

export type SpamEventKind =
  "honeypot" | "human_check_failed" | "booking_blocked";

export type SpamEvent = {
  id: string;
  kind: SpamEventKind;
  /** Short human label, e.g. "Honeypot field filled". */
  label: string;
  /** Extra context — which form, how far the hold got, etc. */
  detail?: string;
  /** Route the attempt happened on. */
  path: string;
  /** Epoch milliseconds. */
  at: number;
};

export const SPAM_LOG_KEY = "gm_spam_log";
export const SPAM_LOG_EVENT = "gm-spam-log-updated";

/** Keep the log small — this is a spot-check tool, not an archive. */
const MAX_ENTRIES = 100;

const isBrowser = (): boolean => typeof window !== "undefined";

export const readSpamLog = (): SpamEvent[] => {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(SPAM_LOG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is SpamEvent =>
        Boolean(entry) &&
        typeof entry.id === "string" &&
        typeof entry.at === "number" &&
        typeof entry.kind === "string",
    );
  } catch {
    return [];
  }
};

const write = (entries: SpamEvent[]): void => {
  try {
    window.localStorage.setItem(SPAM_LOG_KEY, JSON.stringify(entries));
  } catch {
    // Private mode or a full quota — the page simply shows what it can read.
  }
  window.dispatchEvent(new Event(SPAM_LOG_EVENT));
};

export const recordSpamEvent = (
  event: Omit<SpamEvent, "id" | "at" | "path"> & { path?: string },
): void => {
  if (!isBrowser()) return;

  const entry: SpamEvent = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    at: Date.now(),
    path: event.path ?? window.location.pathname,
    kind: event.kind,
    label: event.label,
    detail: event.detail,
  };

  write([entry, ...readSpamLog()].slice(0, MAX_ENTRIES));
};

export const clearSpamLog = (): void => {
  if (!isBrowser()) return;
  write([]);
};

/** "just now", "4 min ago", "3 h ago", "2 d ago". */
export const formatSpamAge = (at: number, now = Date.now()): string => {
  const seconds = Math.max(0, Math.round((now - at) / 1000));
  if (seconds < 45) return "just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  return `${days} d ago`;
};
