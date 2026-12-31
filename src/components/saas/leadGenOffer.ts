/**
 * The full breakdown of the Consistent Lead Flow offer. Kept in one place so
 * the hidden panel on the homepage and any future page stay identical.
 *
 * Pricing runs on the same ladder as Reduce Marketing Overwhelm: $2,997/mo for
 * the first 90 days month-to-month, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate, then
 * month-to-month with 30 days' notice. Ad spend is always separate.
 */
export const LEAD_GEN_OFFER = {
  name: "Consistent Lead Flow",
  price: "$2,997/mo",
  priceNote:
    "First 90 days, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate",
  pricing: [
    {
      label: "Months 1–3",
      value: "$2,997/mo — month-to-month, no lock-in",
    },
    {
      label: "Months 4–15",
      value: "$1,997/mo from month 4 — month-to-month, or a 12-month lock-in",
    },
    {
      label: "Month 16+",
      value: "$1,997/mo — month-to-month, 30 days' notice",
    },
  ],
  intro:
    "Meta lead generation and retargeting, built and managed for you, wired straight into your CRM. It runs on the same pricing ladder as Reduce Marketing Overwhelm, and we only start it once your follow-up engine can handle the volume — paid leads without a follow-up engine just get wasted.",
  included: [
    "Campaign strategy, account setup and audience research",
    "Ad copy written for your offer — not a template",
    "Static graphics plus light video editing and captions from your raw phone clips",
    "Lead forms connected straight into your CRM pipeline",
    "Retargeting for people who visited but never enquired",
    "Speed-to-lead SMS and email the moment a lead lands",
    "Monthly reporting on cost per lead and cost per booked job",
  ],
  adSpend: {
    recommended: "$100/day — about $3,000/mo",
    minimum: "$66/day — about $2,000/mo",
    note: "Ad spend is paid directly to Meta on your own ad account. We never mark it up and never take a percentage of it.",
  },
  steps: [
    {
      title: "Demo call",
      body: "We review your offer, margins and follow-up before a dollar is spent. If the numbers do not work, we say so.",
    },
    {
      title: "Offer & creative",
      body: "We build the hook, the landing page and the first three ad variations — copy, graphics and captions included.",
    },
    {
      title: "Launch",
      body: "Campaigns go live with lead forms wired into your pipeline and speed-to-lead switched on before the first click.",
    },
    {
      title: "Optimise",
      body: "Weekly checks on cost per lead, creative rotation and retargeting, with a monthly report on what each lead became.",
    },
  ],
  goodFit: [
    "You already have a follow-up system that can handle more enquiries",
    "Your average job value justifies a $2,000–$3,000/mo ad budget",
    "You can answer — or automate an answer to — a lead within five minutes",
  ],
  notFit: [
    "You cannot take on more work right now",
    "Your average job value is a few hundred dollars or less",
    "Nobody follows up on enquiries today",
  ],
  note: "Consistent Lead Flow is priced in AUD, separately from your app subscription and from Reduce Marketing Overwhelm: $2,997/mo for the first 90 days, month-to-month, then $1,997/mo from month 4 — month-to-month, or lock in 12 months to hold the rate. Ad spend is separate and paid directly to Meta — recommended $3,000/mo with a $2,000/mo minimum. Nothing starts without a signed scope after your demo call.",
};
