import { WAVING_MONSTER } from "@/components/saas/data";

/**
 * Shared SEO / AEO building blocks.
 *
 * Every page emits the same entity graph — one Organization, one WebSite and
 * one SoftwareApplication node, all referenced by @id — so search engines and
 * answer engines resolve "Growth Monster" to the same entity no matter which
 * URL they land on.
 */

export const SITE_ORIGIN = "https://growthmonster.app";
export const SITE_NAME = "Growth Monster App";
export const BRAND_NAME = "Growth Monster";
export const SITE_LANGUAGE = "en-AU";

/**
 * The split between the two domains, stated once and reused everywhere:
 * growthmonster.app is the product and service site (app plans, managed
 * service, in-house build, CRO, guides). growthmonster.org is the brand,
 * charity and rewilding site. Every canonical, @id and schema URL on this
 * site points at .app so the two never compete for the same entity.
 */
export const BRAND_SITE = "https://growthmonster.org";

export const DEFAULT_OG_IMAGE =
  "https://vibe.filesafe.space/1797392340012962990/assets/d93a02a8-8d9a-4eaa-b0e7-996f44e95da0.png";

export const LOGO_URL = WAVING_MONSTER;

export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
export const APP_ID = `${SITE_ORIGIN}/#app`;

export const SOCIAL_PROFILES = [
  "https://www.facebook.com/growthmonsterorg",
  "https://www.instagram.com/growthmonsterorg",
  "https://www.linkedin.com/company/growthmonsterorg",
  BRAND_SITE,
];

export const absoluteUrl = (path: string) =>
  path.startsWith("http") ? path : `${SITE_ORIGIN}${path}`;

export type Crumb = { name: string; path: string };

/** The brand entity. One per site, referenced everywhere by @id. */
export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: BRAND_NAME,
  alternateName: SITE_NAME,
  legalName: "Growth Monster",
  url: SITE_ORIGIN,
  logo: {
    "@type": "ImageObject",
    "@id": `${SITE_ORIGIN}/#logo`,
    url: LOGO_URL,
    contentUrl: LOGO_URL,
    caption: "Growth Monster logo",
  },
  image: LOGO_URL,
  slogan: "One app to run — and grow — your entire business.",
  description:
    "Growth Monster builds self-improving growth systems for service businesses. growthmonster.app is the product and service site: the all-in-one Growth Monster App (CRM, funnels, email, SMS, bookings, automations and AI), Reduce Marketing Overwhelm (the managed service), managed ads, an in-house growth system build, fractional CRO and the free Growth Portal.",
  sameAs: SOCIAL_PROFILES,
  areaServed: [
    { "@type": "Country", name: "Australia" },
    { "@type": "Country", name: "New Zealand" },
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "United Kingdom" },
  ],
  knowsAbout: [
    "CRM software",
    "marketing automation",
    "speed-to-lead automation",
    "email marketing",
    "SMS marketing",
    "sales funnels",
    "lead generation",
    "business growth systems",
    "AI agents for business",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: "https://my.growthmonster.app",
      availableLanguage: ["English"],
      areaServed: "AU",
    },
  ],
});

/** The site entity, so answer engines know the canonical home of the brand. */
export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  alternateName: BRAND_NAME,
  url: SITE_ORIGIN,
  inLanguage: SITE_LANGUAGE,
  publisher: { "@id": ORGANIZATION_ID },
  about: { "@id": APP_ID },
});

/** The product entity, with every plan and what the product actually does. */
export const softwareApplicationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": APP_ID,
  name: SITE_NAME,
  alternateName: "Growth Monster",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "CRM and marketing automation",
  operatingSystem: "Web, iOS, Android",
  url: SITE_ORIGIN,
  description:
    "All-in-one growth platform combining CRM, funnels, websites, email, SMS, bookings, surveys, automations and AI — runnable by chat with Ask AI, AI Builder and AI Agents — plus a Learning Hub, Process Resource Library and 24/7 support portal on every plan.",
  image: LOGO_URL,
  screenshot: DEFAULT_OG_IMAGE,
  publisher: { "@id": ORGANIZATION_ID },
  featureList: [
    "CRM with pipelines, deals and contact records",
    "Websites, landing pages and sales funnels built by chat",
    "Email newsletters, sequences and broadcasts",
    "Two-way SMS, missed-call textback and speed-to-lead automation",
    "Booking calendars, reminders and no-show follow-up",
    "Forms, surveys and lead-qualifying quizzes",
    "AI Builder automation workflows",
    "AI Agents that follow up, answer and book appointments",
    "Ask AI that builds pages, funnels and workflows",
    "Mobile app for running the business on the go",
    "Learning Hub, Process Resource Library and 24/7 support portal",
  ],
  offers: [
    {
      "@type": "Offer",
      name: "Intro plans (Tester and Starter)",
      priceCurrency: "AUD",
      availability: "https://schema.org/InStock",
      description:
        "Lower-cost intro plans with every CRM feature, the Learning Hub, Process Resource Library, support portal and a self-paced onboarding guide. Pricing unlocks after a quick opt-in.",
    },
    {
      "@type": "Offer",
      name: "Expert",
      price: "167",
      priceCurrency: "AUD",
      availability: "https://schema.org/InStock",
      description:
        "30-day free trial, 1-on-1 onboarding session (value $997) and a custom website build (value $997).",
    },
    {
      "@type": "Offer",
      name: "Professional",
      price: "197",
      priceCurrency: "AUD",
      availability: "https://schema.org/InStock",
      description:
        "30-day free trial, 1-on-1 onboarding session, custom website build and one live group growth session every month.",
    },
  ],
});

/** Breadcrumbs — helps search engines and answer engines place a page. */
export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: absoluteUrl(crumb.path),
  })),
});

/** FAQPage — the single biggest AEO win: answers written to be quoted. */
export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
});

/**
 * Article — for the guides. `author` and `publisher` both point at the brand
 * entity so a guide is attributed to Growth Monster rather than to nobody.
 */
export const articleSchema = ({
  headline,
  description,
  path,
  datePublished,
  dateModified,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${absoluteUrl(path)}#article`,
  headline,
  description,
  inLanguage: SITE_LANGUAGE,
  datePublished,
  dateModified: dateModified ?? datePublished,
  mainEntityOfPage: { "@id": `${absoluteUrl(path)}#webpage` },
  author: { "@id": ORGANIZATION_ID },
  publisher: { "@id": ORGANIZATION_ID },
  image: DEFAULT_OG_IMAGE,
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": APP_ID },
});

/**
 * A WebPage node that ties a URL to the brand entity.
 * Pass `speakable` selectors to mark the passages an assistant should quote.
 */
export const webPageSchema = ({
  name,
  description,
  path,
  about,
  speakable,
}: {
  name: string;
  description: string;
  path: string;
  about?: object;
  speakable?: string[];
}) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${absoluteUrl(path)}#webpage`,
  url: absoluteUrl(path),
  name,
  description,
  inLanguage: SITE_LANGUAGE,
  isPartOf: { "@id": WEBSITE_ID },
  about: about ?? { "@id": APP_ID },
  publisher: { "@id": ORGANIZATION_ID },
  ...(speakable && speakable.length > 0
    ? {
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: speakable,
        },
      }
    : {}),
});
