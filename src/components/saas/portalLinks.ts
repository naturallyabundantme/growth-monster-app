import { buildUtmUrl } from "@/lib/utm";

/**
 * The Growth Portal — free templates, SOPs and a place to ask questions.
 * Both quiz results screens offer it as the no-cost DIY path, so each link
 * carries its own UTM content value to show which option was clicked.
 */
export const GROWTH_PORTAL_LINK = buildUtmUrl("https://mygrowthmonster.com", {
  campaign: "growth-portal-free",
  content: "results-figure-it-out-myself",
  medium: "referral",
});

export const GROWTH_PORTAL_SOPS_LINK = buildUtmUrl(
  "https://mygrowthmonster.com",
  {
    campaign: "growth-portal-free",
    content: "results-templates-and-sops",
    medium: "referral",
  },
);

/** The free-portal offer card that sits where the paid add-on used to. */
export const GROWTH_PORTAL_OFFER_LINK = buildUtmUrl(
  "https://mygrowthmonster.com",
  {
    campaign: "growth-portal-free",
    content: "pricing-free-portal-offer",
    medium: "referral",
  },
);
