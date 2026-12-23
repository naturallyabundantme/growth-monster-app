import { ArrowRight, CalendarCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CardGrid,
  CheckList,
  ContentPage,
  FeatureGrid,
  OptionGrid,
  PlanTable,
  SectionHeading,
  StepList,
} from "./ContentPage";
import {
  BOOKING_SYSTEM_CHANNELS_CAPTION,
  BOOKING_SYSTEM_CHANNELS_HEAD,
  BOOKING_SYSTEM_CHANNELS_ROWS,
  BOOKING_SYSTEM_CLOSING,
  BOOKING_SYSTEM_FAQS,
  BOOKING_SYSTEM_FEATURES,
  BOOKING_SYSTEM_HERO,
  BOOKING_SYSTEM_OPTIONS,
  BOOKING_SYSTEM_ORDER,
  BOOKING_SYSTEM_PROBLEMS,
  BOOKING_SYSTEM_RELATED,
  BOOKING_SYSTEM_STEPS,
} from "./bookingSystem";
import { APP_PRICING_LINK } from "./appPricingLink";

/**
 * `/booking-system` — the leak page for the gap between "yes" and "booked".
 * One primary term, one CTA block, breadcrumbs.
 */
export const BookingSystemPage = () => (
  <ContentPage
    breadcrumb="Online booking"
    eyebrow={BOOKING_SYSTEM_HERO.eyebrow}
    icon={CalendarCheck}
    headline={BOOKING_SYSTEM_HERO.headline}
    sub={BOOKING_SYSTEM_HERO.sub}
    primary={BOOKING_SYSTEM_HERO.primary}
    secondary={BOOKING_SYSTEM_HERO.secondary}
    heroNote={BOOKING_SYSTEM_HERO.heroNote}
    heroCard={BOOKING_SYSTEM_HERO.heroCard}
    faqs={BOOKING_SYSTEM_FAQS}
    faqHeading="Online booking, answered"
    related={BOOKING_SYSTEM_RELATED}
    closing={BOOKING_SYSTEM_CLOSING}
  >
    {/* Where bookings leak */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The problem"
          sub="Four places an appointment disappears between the enquiry and the calendar — none of them show up in a marketing report."
        >
          Where the bookings{" "}
          <span className="italic text-primary">actually leak</span>
        </SectionHeading>
        <CardGrid items={BOOKING_SYSTEM_PROBLEMS} />
      </div>
    </section>

    {/* The channels */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The comparison"
          sub="The same enquiry, five different booking processes. Only the last one protects the calendar."
        >
          What each booking method{" "}
          <span className="italic text-primary">costs you</span>
        </SectionHeading>
        <PlanTable
          head={BOOKING_SYSTEM_CHANNELS_HEAD}
          rows={BOOKING_SYSTEM_CHANNELS_ROWS}
          caption={BOOKING_SYSTEM_CHANNELS_CAPTION}
        />
      </div>
    </section>

    {/* How it works */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="How it works"
          sub="Five steps, in this order. Availability rules come first — a booking page that offers slots you cannot do creates more work, not less."
        >
          How online booking <span className="italic text-primary">works</span>
        </SectionHeading>
        <StepList steps={BOOKING_SYSTEM_STEPS} />
      </div>
    </section>

    {/* Inside the app */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="What's inside"
          sub="Every plan includes every feature — the difference is who builds and runs it."
        >
          What it looks like{" "}
          <span className="italic text-primary">inside the app</span>
        </SectionHeading>
        <FeatureGrid items={BOOKING_SYSTEM_FEATURES} />
        <div className="mx-auto mt-8 max-w-3xl rounded-2xl border-2 border-primary/25 bg-card p-6 text-center shadow-sm">
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-bold text-foreground">
              Plus the part most software leaves out:
            </span>{" "}
            the Learning Hub, the Process Resource Library, the 24/7 support
            portal and a self-paced onboarding guide on every plan — and a
            1-on-1 setup session plus a custom website build ($1,994 of value)
            on Expert and Professional.
          </p>
        </div>
      </div>
    </section>

    {/* Three ways */}
    <section className="border-b border-border/40 bg-muted/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Ways to get it running"
          sub="Same workflows, different amount of you. Pick the level of help that fits where the business is right now."
        >
          Three ways to <span className="italic text-primary">fix it</span>
        </SectionHeading>
        <OptionGrid items={BOOKING_SYSTEM_OPTIONS} />
      </div>
    </section>

    {/* The order */}
    <section className="border-b border-border/40 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="The order to fix it in"
          sub="Decide how the week should run before you build the page. The rules are the hard part; the page is the easy part."
        >
          Rules first,{" "}
          <span className="italic text-primary">then the link</span>
        </SectionHeading>
        <div className="mx-auto max-w-3xl rounded-2xl border border-border/60 bg-card p-7 shadow-sm">
          <CheckList items={BOOKING_SYSTEM_ORDER} />
          <div className="mt-6 flex flex-col gap-4 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
              <Zap className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              Step one takes an hour with a whiteboard. The rest is what we
              build during a setup session or a managed engagement.
            </p>
            <Button
              asChild
              className="shrink-0 rounded-full font-bold shadow-lg shadow-primary/25"
            >
              <a href={APP_PRICING_LINK}>
                See the app plans
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  </ContentPage>
);

export default BookingSystemPage;
