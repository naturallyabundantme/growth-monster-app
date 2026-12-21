import { SEOHead } from "@/components/SEOHead";
import BrandKitPage from "@/components/saas/BrandKitPage";
import { DEFAULT_OG_IMAGE, webPageSchema } from "@/lib/seo";

const TITLE = "Growth Monster Brand Kit — Logo, Colours & Typography";
const DESCRIPTION =
  "Download the Growth Monster logo, copy the brand colours and see the typography, icon and social rules — clear space and misuse included.";

const BrandKit = () => (
  <>
    <SEOHead
      title={TITLE}
      description={DESCRIPTION}
      canonical="/brand-kit"
      ogImage={DEFAULT_OG_IMAGE}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Brand kit", path: "/brand-kit" },
      ]}
      schemaJson={[
        webPageSchema({
          name: TITLE,
          description: DESCRIPTION,
          path: "/brand-kit",
          about: {
            "@type": "Organization",
            name: "Growth Monster",
            url: "https://growthmonster.org",
          },
        }),
        {
          "@context": "https://schema.org",
          "@type": "ImageObject",
          name: "Growth Monster logo",
          contentUrl:
            "https://storage.googleapis.com/msgsndr/uDrkCUWr9CIY1iBpi0Qc/media/32b0721e-91f9-44c2-90ce-c170959627a0.png",
          caption: "Official Growth Monster logo",
          creditText: "Growth Monster",
          creator: { "@type": "Organization", name: "Growth Monster" },
        },
      ]}
    />
    <BrandKitPage />
  </>
);

export default BrandKit;
