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
    <div className="container mx-auto flex h-20 items-center justify-between px-4">
      <a href="/" className="flex items-center gap-2.5">
        <img
          src={WAVING_MONSTER}
          alt="Growth Monster logo"
          className="h-11 w-11 object-contain drop-shadow-[0_0_12px_rgba(6,226,122,0.35)]"
        />
        <span className="font-display text-xl font-extrabold uppercase tracking-tight text-foreground">
          Growth<span className="text-primary">Monster</span>
        </span>
      </a>
      <a
        href={backHref}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {backLabel}
      </a>
    </div>
  </header>
);

export default FlowHeader;
