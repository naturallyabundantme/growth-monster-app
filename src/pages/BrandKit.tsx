import { SEOHead } from "@/components/SEOHead";
import BrandKitPage from "@/components/saas/BrandKitPage";

const OG_IMAGE =
  "https://vibe.filesafe.space/1797392340012962990/assets/d93a02a8-8d9a-4eaa-b0e7-996f44e95da0.png";

const BrandKit = () => (
  <>
    <SEOHead
      title="Growth Monster Brand Kit — Logo, Colours & Typography"
      description="Download the Growth Monster logo, copy the brand colours and see the typography, icon and social rules — clear space, minimum size and misuse included."
      canonical="/brand-kit"
      ogImage={OG_IMAGE}
      schemaJson={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Growth Monster Brand Kit",
        description:
          "Official Growth Monster brand guidelines: logo versions, clear space, minimum size, colour palette, typography, iconography and downloadable assets.",
        url: "https://growthmonster.org/brand-kit",
        about: {
          "@type": "Organization",
          name: "Growth Monster",
          url: "https://growthmonster.org",
        },
      }}
    />
    <BrandKitPage />
  </>
);

export default BrandKit;
