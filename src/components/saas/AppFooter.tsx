import { Fragment } from "react";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { buildUtmUrl } from "@/lib/utm";
import { UsageDialogLink } from "./UsageDisclosure";
import { SectionLink } from "./SectionLink";
import { CRM_COMPETITORS } from "./crmComparisons";
import {
  WAVING_MONSTER,
  SIGNUP_LINK,
  LOGIN_LINK,
  PRIVACY_LINK,
  TERMS_LINK,
  BRAND_SITE_LINK,
  INTRO_OPTIN_LINK,
  DIAGNOSTIC_LINK,
  SURVEY_LINK,
  PLANET_WILD_CODE,
  PLANET_WILD_LINK,
  PLANET_WILD_LOGO,
} from "./data";

const FACEBOOK_URL = buildUtmUrl("https://www.facebook.com/growthmonsterorg", {
  campaign: "footer-social",
  content: "facebook",
});
const INSTAGRAM_URL = buildUtmUrl(
  "https://www.instagram.com/growthmonsterorg",
  { campaign: "footer-social", content: "instagram" },
);
const LINKEDIN_URL = buildUtmUrl(
  "https://www.linkedin.com/company/growthmonsterorg",
  { campaign: "footer-social", content: "linkedin" },
);

const PRODUCT_LINKS = [
  ["What fits at each stage", "/how-we-help"],
  ["Ways to work with us", "/#options"],
  ["Reduce marketing overwhelm", "/managed-crm"],
  ["Consistent Lead Flow (Meta ads)", "/consistent-lead-flow"],
  ["Leadership performance coaching", "/leadership-performance-coaching"],
  ["Compare all four options", "/compare"],
  ["Build it in-house", "/build-in-house"],
  ["Fractional CRO ($200k+/mo)", "/cro"],
  ["The app", "/app"],
  ["App pricing", "/app#pricing"],
  ["Giving back", "/#giving-back"],
  ["Brand kit", "/brand-kit"],
  ["Why us", "/#why-us"],
  ["FAQ", "/#faq"],
];

/**
 * One link per competitor, each jumping to that comparison on /compare-crm,
 * plus the grouped comparison against a stack of single-purpose tools.
 */
const COMPARISON_LINKS: [string, string][] = [
  ...CRM_COMPETITORS.map(
    (competitor) =>
      [
        `Growth Monster App vs ${competitor.name}`,
        `/compare-crm#${competitor.id}`,
      ] as [string, string],
  ),
  ["Growth Monster App vs a stack of small tools", "/compare-crm#stack"],
];

const INDUSTRY_LINKS = [
  ["Coaches & consultants", "/industries/coaches-consultants"],
  ["Professional services", "/industries/professional-services"],
  ["Trade services", "/industries/trade-services"],
  ["Product businesses", "/industries/product-businesses"],
  ["Service businesses", "/industries/service-businesses"],
];

/**
 * The search-intent pages, in the order buyers search them: the problem, the
 * leak, then the tool, then the price, then the person.
 */
const GUIDE_LINKS: [string, string][] = [
  ["How to get more clients", "/guides/how-to-get-more-clients"],
  ["How to get more customers", "/guides/consistent-leads-not-referrals"],
  ["Lead generation Australia", "/lead-generation"],
  ["Missed call text back & speed to lead", "/speed-to-lead"],
  ["Quote follow-up automation", "/quote-follow-up"],
  ["How to get more Google reviews", "/google-reviews-automation"],
  ["Online booking system for small business", "/booking-system"],
  ["CRM software Australia", "/crm-for-service-businesses"],
  ["CRM pricing Australia", "/crm-pricing-australia"],
  ["Business growth consultant", "/business-growth-consultant"],
];

const START_LINKS = [
  ["Suitability quiz", DIAGNOSTIC_LINK],
  ["Managed vs self-serve check", SURVEY_LINK],
  ["Intro pricing", INTRO_OPTIN_LINK],
  ["Start 30 days free (Expert & Professional)", SIGNUP_LINK],
  ["Log in", LOGIN_LINK],
];

export const AppFooter = () => (
  <footer className="border-t border-border/40 bg-secondary pb-10 pt-16 text-secondary-foreground">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <a href="/" className="flex items-center gap-2.5">
            <img
              src={WAVING_MONSTER}
              alt="Growth Monster logo"
              className="h-10 w-10 object-contain"
            />
            <span className="font-display text-xl font-extrabold uppercase tracking-tight text-secondary-foreground">
              Growth<span className="text-primary">Monster</span>
            </span>
          </a>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-secondary-foreground/70">
            A growth consultancy for ambitious founders and service businesses.
            We build self-improving growth systems — strategy, systems and the
            team to run them — from your first dollar to $1M a month, without
            burning out the person running the business.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Growth Monster on Facebook"
              className="text-secondary-foreground/70 transition-colors hover:text-primary"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Growth Monster on Instagram"
              className="text-secondary-foreground/70 transition-colors hover:text-primary"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Growth Monster on LinkedIn"
              className="text-secondary-foreground/70 transition-colors hover:text-primary"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-secondary-foreground">
            How we help
          </h3>
          <ul className="space-y-2.5 text-sm text-secondary-foreground/70">
            {PRODUCT_LINKS.map(([label, href]) => (
              <Fragment key={label}>
                <li>
                  <SectionLink
                    href={href}
                    className="transition-colors hover:text-primary"
                  >
                    {label}
                  </SectionLink>
                </li>
                {label === "App pricing" && (
                  <li>
                    <UsageDialogLink className="transition-colors hover:text-primary">
                      Usage &amp; rates
                    </UsageDialogLink>
                  </li>
                )}
              </Fragment>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-secondary-foreground">
            Industries
          </h3>
          <ul className="space-y-2.5 text-sm text-secondary-foreground/70">
            {INDUSTRY_LINKS.map(([label, href]) => (
              <li key={label}>
                <a href={href} className="transition-colors hover:text-primary">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-secondary-foreground">
            Get started
          </h3>
          <ul className="space-y-2.5 text-sm text-secondary-foreground/70">
            {START_LINKS.map(([label, href]) => (
              <li key={label}>
                <a href={href} className="transition-colors hover:text-primary">
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={PRIVACY_LINK}
                className="transition-colors hover:text-primary"
              >
                Privacy policy
              </a>
            </li>
            <li>
              <a
                href={TERMS_LINK}
                className="transition-colors hover:text-primary"
              >
                Terms of service
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 border-t border-secondary-foreground/10 pt-8">
        <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-secondary-foreground">
          Guides
        </h3>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-2.5 text-sm text-secondary-foreground/70 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDE_LINKS.map(([label, href]) => (
            <li key={label}>
              <a href={href} className="transition-colors hover:text-primary">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 border-t border-secondary-foreground/10 pt-8">
        <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-secondary-foreground">
          Comparisons
        </h3>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-2.5 text-sm text-secondary-foreground/70 sm:grid-cols-2 lg:grid-cols-3">
          {COMPARISON_LINKS.map(([label, href]) => (
            <li key={label}>
              <SectionLink
                href={href}
                className="transition-colors hover:text-primary"
              >
                {label}
              </SectionLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex flex-col gap-6 border-t border-secondary-foreground/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <a
            href={PLANET_WILD_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit PlanetWild.com"
            className="shrink-0 transition-opacity hover:opacity-80"
          >
            <img
              src={PLANET_WILD_LOGO}
              alt="PlanetWild logo"
              loading="lazy"
              className="h-10 w-auto object-contain"
            />
          </a>
          <p className="text-sm leading-relaxed text-secondary-foreground/70">
            A proud supporter of{" "}
            <a
              href={PLANET_WILD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-primary hover:underline"
            >
              PlanetWild.com
            </a>
            . Join with code{" "}
            <span className="font-mono font-bold text-secondary-foreground">
              {PLANET_WILD_CODE}
            </span>{" "}
            to plant more trees.
          </p>
        </div>
        <p className="text-sm leading-relaxed text-secondary-foreground/70">
          Registered charities use the app free.{" "}
          <a
            href="/#giving-back"
            className="font-bold text-primary hover:underline"
          >
            Apply for charity access
          </a>
          .
        </p>
      </div>

      <div className="mt-8 border-t border-secondary-foreground/10 pt-6">
        <p className="text-sm leading-relaxed text-secondary-foreground/70">
          This is the product and service site — the app, the managed service
          and the growth work. Our brand, charity and rewilding story lives at{" "}
          <a
            href={BRAND_SITE_LINK}
            className="font-bold text-primary hover:underline"
          >
            growthmonster.org
          </a>
          .
        </p>
      </div>

      <div className="mt-6 border-t border-secondary-foreground/10 pt-6 text-xs leading-relaxed text-secondary-foreground/50">
        <p className="max-w-4xl">
          All third-party trademarks (including logos and icons) referenced by
          Growth Monster remain the property of their respective owners. Unless
          specifically identified as such, Growth Monster&apos;s use of
          third-party trademarks does not indicate any relationship,
          sponsorship, or endorsement between Growth Monster and the owners of
          these trademarks.
        </p>
        <p className="mt-4 flex flex-col justify-between gap-2 sm:flex-row">
          <span>
            © {new Date().getFullYear()} Growth Monster. All rights reserved.
          </span>
          <span>
            Made with <span aria-hidden="true">❤️</span>
            <span className="sr-only">love</span> in Australia, the Philippines
            &amp; India.
          </span>
        </p>
      </div>
    </div>
  </footer>
);

export default AppFooter;
