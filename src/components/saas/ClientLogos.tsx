import { CLIENT_LOGOS } from "./data";

export const ClientLogos = () => (
  <section
    aria-label="Present and past clients"
    className="border-b border-border/40 bg-muted/30 py-10"
  >
    <div className="container mx-auto px-4">
      <p className="mb-6 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
        Present &amp; past clients
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent_0,black_80px,black_calc(100%-80px),transparent_100%)]">
        <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex items-center gap-12 pr-12 md:gap-20 md:pr-20"
            >
              {CLIENT_LOGOS.map((logo) => (
                <img
                  key={logo.name}
                  src={logo.src}
                  alt={logo.name}
                  loading="lazy"
                  className={`h-8 w-auto shrink-0 object-contain opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 md:h-10 ${
                    logo.wide ? "max-w-[260px]" : "max-w-[150px]"
                  } ${logo.dark ? "brightness-0" : ""}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ClientLogos;
