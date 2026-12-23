/* Every plan CTA collects payment on that plan's own payment page. The two
   standard links are named by price, not tier name: Expert is $167 and
   Professional is $197. */
export const TESTER_PAYMENT_LINK =
  "https://link.growthmonster.app/payment-link/6a03ea238c3f15f97515adc4";
export const STARTER_PAYMENT_LINK =
  "https://link.growthmonster.app/payment-link/6a46d564d6425bc946847ad4";
export const PLAN_167_PAYMENT_LINK =
  "https://link.growthmonster.app/payment-link/6a026303c58f48c13d666a40";
export const PLAN_197_PAYMENT_LINK =
  "https://link.growthmonster.app/payment-link/684a5a324ad9c93891a6a89d";

/** Default "start trial" CTA — the $167 Expert payment page. */
export const SIGNUP_LINK = PLAN_167_PAYMENT_LINK;
export const PRICING_LINK = SIGNUP_LINK;

/** Payment page for a plan id, so quiz and survey results collect payment. */
export const planCheckoutLink = (id: string) => {
  switch (id) {
    case "tester":
      return TESTER_PAYMENT_LINK;
    case "starter":
      return STARTER_PAYMENT_LINK;
    case "professional":
      return PLAN_197_PAYMENT_LINK;
    default:
      return PLAN_167_PAYMENT_LINK;
  }
};
