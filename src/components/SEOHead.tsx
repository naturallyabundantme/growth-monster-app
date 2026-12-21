import { Helmet } from "react-helmet-async";
import {
  DEFAULT_OG_IMAGE,
  SITE_LANGUAGE,
  SITE_NAME,
  absoluteUrl,
  breadcrumbSchema,
  type Crumb,
} from "@/lib/seo";

interface SEOHeadProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  noIndex?: boolean;
  /** "article" for comparison/guide pages, "website" for everything else. */
  ogType?: "website" | "article";
  /** Pass the trail and a BreadcrumbList is emitted automatically. */
  breadcrumbs?: Crumb[];
  schemaJson?: object | object[];
}

const INDEXABLE_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

/**
 * Centralised SEO head component.
 * Renders page-specific title, description, canonical, Open Graph,
 * Twitter Card, robots, breadcrumbs and optional JSON-LD structured data.
 * Place this at the top of every page, before the <main> tag.
 */
export const SEOHead = ({
  title,
  description,
  canonical = "/",
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
  ogType = "website",
  breadcrumbs,
  schemaJson,
}: SEOHeadProps) => {
  const fullCanonical = absoluteUrl(canonical);

  const schemas: object[] = [];
  if (breadcrumbs && breadcrumbs.length > 0) {
    schemas.push(breadcrumbSchema(breadcrumbs));
  }
  if (schemaJson) {
    schemas.push(...(Array.isArray(schemaJson) ? schemaJson : [schemaJson]));
  }

  return (
    <Helmet>
      <html lang={SITE_LANGUAGE} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullCanonical} />
      <meta
        name="robots"
        content={noIndex ? "noindex, nofollow" : INDEXABLE_ROBOTS}
      />
      <meta
        name="googlebot"
        content={noIndex ? "noindex, nofollow" : INDEXABLE_ROBOTS}
      />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_AU" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={title} />
      <meta property="og:url" content={fullCanonical} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEOHead;
