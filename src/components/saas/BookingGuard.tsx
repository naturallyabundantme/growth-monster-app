import { useEffect, useState } from "react";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { HumanCheck } from "./HumanCheck";
import {
  isBookingUrl,
  isHumanVerified,
  markHumanVerified,
} from "@/lib/humanCheck";
import { recordSpamEvent } from "@/lib/spamLog";

/**
 * Global gate in front of every booking link on the site. A click on the
 * booking calendar is intercepted once per visit and passed through the human
 * check, so automated scripts cannot fill the calendar with fake calls.
 */
export const BookingGuard = () => {
  const [pending, setPending] = useState<string | null>(null);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      if (!isBookingUrl(href)) return;
      if (isHumanVerified()) return;

      event.preventDefault();
      event.stopPropagation();
      recordSpamEvent({
        kind: "booking_blocked",
        label: "Booking click held for the human check",
        detail: "Calendar link",
      });
      setVerified(false);
      setPending(href);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const openBooking = () => {
    if (!pending) return;
    window.open(pending, "_blank", "noopener,noreferrer");
    setPending(null);
  };

  return (
    <Dialog
      open={Boolean(pending)}
      onOpenChange={(open) => {
        if (!open) setPending(null);
      }}
    >
      <DialogContent className="max-w-md rounded-2xl border-2 border-border/60">
        <DialogHeader>
          <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <CalendarCheck className="h-5 w-5" />
          </div>
          <DialogTitle className="text-xl font-extrabold tracking-tight">
            Quick human check
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
            One press keeps automated bookings out of our calendar. Confirm
            you're human and we'll open the booking page.
          </DialogDescription>
        </DialogHeader>

        <HumanCheck
          verified={verified}
          onVerified={() => {
            markHumanVerified();
            setVerified(true);
          }}
        />

        <Button
          type="button"
          disabled={!verified}
          onClick={openBooking}
          className="w-full rounded-full font-bold shadow-lg shadow-primary/25"
        >
          Continue to booking
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          You only need to do this once per visit.
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default BookingGuard;
