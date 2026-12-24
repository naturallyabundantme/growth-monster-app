import { useEffect, useRef, useState } from "react";
import { Hand, ShieldCheck } from "lucide-react";
import { HOLD_MS } from "@/lib/humanCheck";
import { recordSpamEvent } from "@/lib/spamLog";

type HumanCheckProps = {
  verified: boolean;
  onVerified: () => void;
  className?: string;
  note?: string;
};

/**
 * Press-and-hold human confirmation. A script can fire a click, but it cannot
 * hold a pointer down for a second and a half — which is what makes this a
 * cheap, dependency-free bot filter for forms and booking links.
 */
export const HumanCheck = ({
  verified,
  onVerified,
  className = "",
  note = "Bot protection — keeps spam bookings and fake sign-ups out.",
}: HumanCheckProps) => {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const frame = useRef<number | null>(null);
  const startedAt = useRef(0);
  const progressRef = useRef(0);

  const stopFrame = () => {
    if (frame.current !== null) {
      cancelAnimationFrame(frame.current);
      frame.current = null;
    }
  };

  useEffect(() => stopFrame, []);

  const release = () => {
    stopFrame();
    setHolding(false);
    if (verified) return;

    // A hold that got part way and then let go is the signal we log — a plain
    // tap or a stray blur never reaches this threshold, so the log stays clean.
    const reached = progressRef.current;
    if (reached >= 0.25 && reached < 1) {
      recordSpamEvent({
        kind: "human_check_failed",
        label: "Human check released early",
        detail: `Released at ${Math.round(reached * 100)}%`,
      });
    }

    progressRef.current = 0;
    setProgress(0);
  };

  const step = () => {
    const elapsed = performance.now() - startedAt.current;
    const next = Math.min(1, elapsed / HOLD_MS);
    progressRef.current = next;
    setProgress(next);

    if (next >= 1) {
      frame.current = null;
      setHolding(false);
      onVerified();
      return;
    }

    frame.current = requestAnimationFrame(step);
  };

  const begin = () => {
    if (verified || frame.current !== null) return;
    progressRef.current = 0;
    startedAt.current = performance.now();
    setHolding(true);
    frame.current = requestAnimationFrame(step);
  };

  const label = verified
    ? "Verified — you're human"
    : holding
      ? "Keep holding…"
      : "Press and hold to confirm you're human";

  return (
    <div className={className}>
      <button
        type="button"
        aria-pressed={verified}
        aria-label={
          verified
            ? "Human verification complete"
            : "Press and hold to confirm you are human"
        }
        onPointerDown={(event) => {
          event.preventDefault();
          begin();
        }}
        onPointerUp={release}
        onPointerLeave={release}
        onPointerCancel={release}
        onKeyDown={(event) => {
          if (event.key === " " || event.key === "Enter") {
            event.preventDefault();
            begin();
          }
        }}
        onKeyUp={(event) => {
          if (event.key === " " || event.key === "Enter") release();
        }}
        onBlur={release}
        className={`relative w-full touch-none select-none overflow-hidden rounded-xl border-2 px-4 py-3 text-sm font-bold transition-colors ${
          verified
            ? "border-primary/40 bg-primary/10 text-primary"
            : "border-border bg-background text-foreground hover:border-primary/40"
        }`}
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 bg-primary/15 transition-[width] duration-75"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
        <span className="relative flex items-center justify-center gap-2">
          {verified ? (
            <ShieldCheck className="h-4 w-4 shrink-0" />
          ) : (
            <Hand className="h-4 w-4 shrink-0" />
          )}
          {label}
        </span>
      </button>
      <p className="mt-2 text-center text-xs leading-relaxed text-muted-foreground">
        {note}
      </p>
    </div>
  );
};

export default HumanCheck;
