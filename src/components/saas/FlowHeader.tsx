import { ArrowLeft } from "lucide-react";
import { WAVING_MONSTER } from "./data";

export const FlowHeader = ({
  backHref = "/",
  backLabel = "Back to the app",
}: {
  backHref?: string;
  backLabel?: string;
}) => (
  <header className="w-full border-b border-border/40 bg-background/85 backdrop-blur">
    <div className="container mx-auto flex h-20 items-center justify-between gap-2 px-4">
      <a href="/" className="flex min-w-0 items-center gap-2 sm:gap-2.5">
        <img
          src={WAVING_MONSTER}
          alt="Growth Monster logo"
          className="h-9 w-9 shrink-0 object-contain drop-shadow-[0_0_12px_rgba(6,226,122,0.35)] sm:h-11 sm:w-11"
        />
        <span className="min-w-0 truncate font-display text-base font-extrabold uppercase tracking-tight text-foreground sm:text-xl">
          Growth<span className="text-primary">Monster</span>
        </span>
        <span className="shrink-0 rounded-full border border-border/70 px-1.5 py-0.5 text-[9px] font-bold tracking-[0.14em] text-muted-foreground sm:px-2 sm:text-[10px] sm:tracking-[0.18em]">
          App
        </span>
      </a>
      <a
        href={backHref}
        className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        <span className="hidden min-[380px]:inline">{backLabel}</span>
        <span className="sr-only min-[380px]:hidden">{backLabel}</span>
      </a>
    </div>
  </header>
);

export default FlowHeader;
