import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  ArrowRight,
  ChevronDown,
  CircleCheck,
  Info,
  Mail,
  MessageSquare,
  Phone,
  PhoneCall,
  Receipt,
  Sparkles,
  Workflow,
} from "lucide-react";
import { PAY_PER_USE_LINK } from "./data";

const USAGE_ITEMS = [
  {
    icon: Phone,
    name: "Business phone numbers",
    desc: "Every number you provision — local, toll-free or international — carries a small monthly rental plus per-minute call charges.",
  },
  {
    icon: MessageSquare,
    name: "SMS & MMS",
    desc: "Billed per message segment sent and received. Long messages and media count as more than one segment.",
  },
  {
    icon: Mail,
    name: "Email sends",
    desc: "Billed per email delivered beyond your plan's included allowance — campaign, workflow and transactional sends alike.",
  },
  {
    icon: Sparkles,
    name: "AI usage",
    desc: "AI content, image generation and AI-assisted workflows are billed per request or per token used.",
  },
  {
    icon: PhoneCall,
    name: "Calls, voicemail & recordings",
    desc: "Inbound and outbound minutes, voicemail drops and call recordings are metered per minute or per recording.",
  },
  {
    icon: Workflow,
    name: "Premium workflow actions",
    desc: "Third-party actions inside automations — lookups, enrichment, messaging add-ons — are billed per execution.",
  },
];

const USAGE_NOTES = [
  "Your subscription covers the software. Ad spend and consumables are separate.",
  "Rates are published up front, so you can estimate cost before you send.",
  "Usage is itemised on your monthly invoice — no hidden platform fee.",
  "Professional gets standard usage rates; Expert unlocks our lowest rates.",
  "You are only billed for what you actually use.",
];

const UsageItems = ({ columns }: { columns: "two" | "three" }) => (
  <div
    className={
      columns === "three"
        ? "grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        : "grid grid-cols-1 gap-4 sm:grid-cols-2"
    }
  >
    {USAGE_ITEMS.map((item) => (
      <div
        key={item.name}
        className="rounded-xl border border-border/60 bg-card p-5 shadow-sm"
      >
        <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <item.icon className="h-5 w-5" />
        </div>
        <h3 className="text-sm font-bold text-foreground">{item.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {item.desc}
        </p>
      </div>
    ))}
  </div>
);

const UsageNotes = () => (
  <ul className="grid gap-2.5 sm:grid-cols-2">
    {USAGE_NOTES.map((note) => (
      <li key={note} className="flex items-start gap-2 text-sm">
        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <span className="text-muted-foreground">{note}</span>
      </li>
    ))}
  </ul>
);

const RatesButton = ({ className = "" }: { className?: string }) => (
  <Button
    asChild
    variant="outline"
    className={`rounded-full border-primary/30 font-bold hover:bg-primary/10 hover:text-primary ${className}`}
  >
    <a href={PAY_PER_USE_LINK} target="_blank" rel="noopener noreferrer">
      <Receipt className="mr-2 h-4 w-4" />
      View current pay-per-use rates
    </a>
  </Button>
);

/** The full pay-per-use disclosure, shown on demand in a dialog. */
export const UsageDialog = ({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="max-h-[88vh] w-[calc(100%-1.5rem)] max-w-3xl gap-0 overflow-y-auto p-0">
      <div className="border-b border-border/60 bg-muted/50 px-6 py-6 sm:px-8">
        <DialogHeader>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Usage &amp; consumables
          </p>
          <DialogTitle className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            What is <span className="italic text-primary">pay-per-use</span>,
            exactly
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Your plan pays for the software. Anything that costs us money to
            send or run — messages, calls, numbers, AI — is billed per use at
            published rates. Here is the full list, so there are no surprises on
            your invoice.
          </DialogDescription>
        </DialogHeader>
      </div>

      <div className="px-6 py-6 sm:px-8">
        <UsageItems columns="two" />

        <div className="mt-6 rounded-2xl border border-primary/15 bg-muted/50 p-6">
          <h3 className="text-base font-bold text-foreground">
            How usage billing works
          </h3>
          <div className="mt-4">
            <UsageNotes />
          </div>
          <div className="mt-5 flex flex-col items-start gap-3">
            <RatesButton />
            <p className="text-xs text-muted-foreground">
              Rates are reviewed regularly and always shown before you send.
            </p>
          </div>
        </div>
      </div>
    </DialogContent>
  </Dialog>
);

/** Collapsible disclosure for the intro pricing page — closed until clicked. */
export const UsageDisclosureCard = ({
  open: openProp,
  onOpenChange,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
} = {}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = openProp ?? internalOpen;

  const setOpen = (next: boolean) => {
    setInternalOpen(next);
    onOpenChange?.(next);
  };

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      id="usage"
      className="scroll-mt-24 rounded-2xl border border-primary/15 bg-muted/60"
    >
      <CollapsibleTrigger className="group flex w-full items-start justify-between gap-4 p-6 text-left sm:p-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Usage &amp; consumables
          </p>
          <h2 className="mt-2 text-2xl font-bold text-foreground">
            Additional costs &amp; consumables
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Intro plans do not include ad spend or consumables. Click to see
            every usage-based charge — phone numbers, SMS, email, AI, calls and
            premium workflow actions — and how they are billed.
          </p>
        </div>
        <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent className="px-6 pb-6 sm:px-8 sm:pb-8">
        <div className="border-t border-border/60 pt-6">
          <UsageItems columns="two" />
          <div className="mt-6">
            <UsageNotes />
          </div>
          <RatesButton className="mt-6" />
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};

/** One-line reminder for quiz and survey results. */
export const UsageNote = ({ className = "" }: { className?: string }) => (
  <div
    className={`flex items-start gap-3 rounded-2xl border border-border/60 bg-muted/50 p-5 ${className}`}
  >
    <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
    <p className="text-sm leading-relaxed text-muted-foreground">
      <span className="font-bold text-foreground">
        Plan price covers the software, not usage.
      </span>{" "}
      Email, SMS, AI, phone numbers, calls and premium workflow actions are
      billed per use at published rates.{" "}
      <a
        href={PAY_PER_USE_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
      >
        See the pay-per-use rates
        <ArrowRight className="h-3.5 w-3.5" />
      </a>
    </p>
  </div>
);

/** A plan feature line that opens the pay-per-use disclosure. */
export const UsageFeatureButton = ({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className={`group flex w-full items-start gap-2 text-left text-sm ${className}`}
      >
        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <span className="text-muted-foreground underline decoration-dotted decoration-muted-foreground/50 underline-offset-2 transition-colors group-hover:text-primary group-hover:decoration-primary">
          {label}
        </span>
      </button>
      <UsageDialog open={open} onOpenChange={setOpen} />
    </>
  );
};

/** Inline text link (e.g. footer) that opens the pay-per-use disclosure. */
export const UsageDialogLink = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className={className}
      >
        {children}
      </button>
      <UsageDialog open={open} onOpenChange={setOpen} />
    </>
  );
};

export default UsageDialog;
