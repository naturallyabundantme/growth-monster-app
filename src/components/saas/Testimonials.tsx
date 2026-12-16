import { useState } from "react";
import { Play, Quote } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { TESTIMONIALS, type Testimonial } from "./data";

const VIDEO_TESTIMONIALS = TESTIMONIALS.filter((t) => t.video);
const QUOTE_TESTIMONIALS = TESTIMONIALS.filter((t) => t.quote);

const VideoCard = ({
  testimonial,
  onPlay,
}: {
  testimonial: Testimonial;
  onPlay: () => void;
}) => (
  <button
    type="button"
    onClick={onPlay}
    className="group overflow-hidden rounded-2xl border border-border/60 bg-card text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
  >
    <div className="relative aspect-video w-full overflow-hidden bg-secondary">
      {testimonial.poster && (
        <img
          src={testimonial.poster}
          alt={`${testimonial.name} video testimonial`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
      <span className="absolute inset-0 bg-secondary/25 transition-colors group-hover:bg-secondary/10" />
      <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition-transform group-hover:scale-110">
        <Play className="ml-0.5 h-6 w-6 fill-current" />
      </span>
    </div>
    <div className="p-5">
      <p className="text-base font-bold text-foreground">{testimonial.name}</p>
      {testimonial.role && (
        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
      )}
    </div>
  </button>
);

const QuoteCard = ({ testimonial }: { testimonial: Testimonial }) => (
  <figure className="flex h-full flex-col justify-between rounded-2xl border border-border/60 bg-card p-7 shadow-sm">
    <div>
      <Quote className="mb-4 h-7 w-7 shrink-0 text-primary/40" />
      {testimonial.screenshot && (
        <div className="mb-4 overflow-hidden rounded-xl border border-border/60 bg-muted/30">
          <img
            src={testimonial.screenshot}
            alt={`${testimonial.name} recommendation`}
            loading="lazy"
            className="w-full object-contain"
          />
        </div>
      )}
      <blockquote className="text-base italic leading-relaxed text-foreground">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
    </div>
    <figcaption className="mt-6 border-t border-border/60 pt-4">
      <p className="text-sm font-bold text-foreground">{testimonial.name}</p>
      {testimonial.role && (
        <p className="text-xs text-muted-foreground">{testimonial.role}</p>
      )}
    </figcaption>
  </figure>
);

export const Testimonials = () => {
  const [active, setActive] = useState<Testimonial | null>(null);

  return (
    <section id="testimonials" className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">
            Results
          </p>
          <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Client success <span className="italic text-primary">stories</span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Don&rsquo;t just take our word for it. Hear from the businesses
            we&rsquo;ve helped grow.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VIDEO_TESTIMONIALS.map((t) => (
            <VideoCard
              key={t.name}
              testimonial={t}
              onPlay={() => setActive(t)}
            />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {QUOTE_TESTIMONIALS.map((t) => (
            <QuoteCard key={t.name} testimonial={t} />
          ))}
        </div>
      </div>

      <Dialog
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) setActive(null);
        }}
      >
        <DialogContent className="max-w-3xl overflow-hidden p-0">
          <DialogTitle className="sr-only">
            {active ? `${active.name} testimonial` : "Client testimonial"}
          </DialogTitle>
          {active?.video && (
            <video
              key={active.video}
              src={active.video}
              poster={active.poster}
              controls
              autoPlay
              playsInline
              preload="none"
              className="aspect-video w-full bg-secondary"
            />
          )}
          <div className="px-6 pb-6 pt-4 pr-12">
            <p className="text-base font-bold text-foreground">
              {active?.name}
            </p>
            {active?.role && (
              <p className="text-xs text-muted-foreground">{active.role}</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Testimonials;
