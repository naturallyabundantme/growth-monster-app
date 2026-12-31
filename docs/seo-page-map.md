# SEO page map — the 10 pages to build first

Mapped to the four search buckets, in the order buyers actually search them.
One URL per intent (no cannibalisation): **guides** own informational intent,
**money pages** own commercial intent.

**Status:** all four waves shipped. Wave 1 (pages 4, 8, 9 —
`/speed-to-lead`, `/crm-for-service-businesses`, `/crm-pricing-australia`),
wave 2 (pages 1, 2, 3 — `/guides/how-to-get-more-clients`,
`/guides/consistent-leads-not-referrals`, `/lead-generation`), wave 3 (pages 5,
6, 7 — `/quote-follow-up`, `/google-reviews-automation`, `/booking-system`) and
wave 4 (page 10 — `/business-growth-consultant`). All ten are in the footer
Guides block, in the sitemap and in `llms.txt`; the guides link down to the
money pages and each money page links back to one guide.

> **Keyword validation (24 Dec 2026):** Ubersuggest AU data shows seven of the
> ten primary terms below have zero or near-zero search volume. Titles and H1s
> need retargeting onto the real demand — `crm pricing` (590/mo, SD 15),
> `digital marketing for tradies` (110, SD 12), `marketing for tradies` (260,
> SD 18), `crm software australia` (210, SD 31). Full data, retarget table and
> order of work: **`docs/keyword-research.md`**.

| # | Bucket | URL | Title tag | H1 | Primary terms | Stage | Primary CTA |
|---|---|---|---|---|---|---|---|
| 1 | Problem | `/guides/how-to-get-more-clients` | How to Get More Clients — Consistent Work \| Growth Monster | How to get more clients (without relying on referrals) | how to get more clients; how to get more clients for my business; how to get more clients for a service business | $0–$10k/mo | Free Growth Portal → audit |
| 2 | Problem | `/guides/consistent-leads-not-referrals` | Consistent Leads, Not a Referral Lottery \| Growth Monster | Predictable client flow, not a referral lottery | how to get consistent leads; predictable lead flow; referral lottery; lead generation system | $0–$10k/mo | Free Growth Portal → audit |
| 3 | Problem | `/lead-generation` | Lead Generation for Service Businesses \| Growth Monster | Lead generation for Australian service businesses | lead generation for service businesses; lead generation Australia; marketing for tradies / clinics / coaches | $1k–$50k/mo | Suitability quiz → Consistent Lead Flow |
| 4 | Leak | `/speed-to-lead` | Missed Call Text Back & Speed to Lead \| Growth Monster | Missed call text back and speed to lead | missed call text back; speed to lead; automated lead follow up; instant lead response | $1k–$50k/mo | App pricing ($197) → Managed CRM |
| 5 | Leak | `/quote-follow-up` | Quote Follow-Up Automation \| Growth Monster | Quote follow-up that stops quotes going quiet | quote follow up automation; follow up on quotes; unclosed quotes; quote reminder software | $10k–$100k/mo | Managed CRM → audit |
| 6 | Leak | `/google-reviews-automation` | Get More Google Reviews Automatically \| Growth Monster | Get more Google reviews, automatically | how to get more google reviews automatically; google review request automation; review software Australia | $1k–$50k/mo | App pricing |
| 7 | Leak | `/booking-system` | Online Booking for Tradies & Clinics \| Growth Monster | Online booking that fills the calendar | online booking system for tradies; online booking system for clinics; appointment booking software Australia | $1k–$50k/mo | App pricing |
| 8 | Tool | `/crm-for-service-businesses` | CRM for Australian Service Businesses \| Growth Monster | The CRM for Australian service businesses | best CRM for small business Australia; best CRM software for Australian businesses; CRM for tradies; CRM for coaches; CRM for clinics; marketing automation software Australia | $1k–$100k/mo | App pricing → compare |
| 9 | Tool | `/crm-pricing-australia` | All-in-One CRM Pricing in AUD \| Growth Monster | All-in-one CRM pricing, in AUD, setup included | all-in-one CRM pricing Australia; CRM pricing AUD; CRM setup Australia; done for you CRM Australia | $1k–$100k/mo | App pricing → Managed CRM |
| 10 | Person | `/business-growth-consultant` | Business Growth Consultant Australia \| Growth Monster | A business growth consultant for founder-led service businesses | business growth consultant; business coach australia; business consultant Australia; fractional COO | $10k–$200k+/mo | Growth audit → Fractional CRO |

## Internal links per page

- **1** → 2, `/industries/service-businesses`, `/diagnostic`
- **2** → 1, 3, `/app`
- **3** → `/industries/trade-services`, `/industries/coaches-consultants`, `/managed-crm#leadgen`
- **4** → 5, `/app#pricing`, `/managed-crm`
- **5** → 4, `/managed-crm`, `/survey`
- **6** → 4, `/app#pricing`, `/industries/trade-services`
- **7** → 6, `/app#pricing`, `/industries/professional-services`
- **8** → `/compare-crm`, `/app#pricing`, 4, 5
- **9** → 8, `/compare-crm`, `/managed-crm`, `/app#pricing`
- **10** → `/cro`, `/build-in-house`, `/managed-crm`, `/diagnostic`

## Existing pages to retarget (no new URL)

| Page | Add / retarget |
|---|---|
| `/industries/trade-services` | CRM & marketing for tradies; sections for missed-call text back, quote follow-up, reviews — each linking to the matching guide |
| `/industries/coaches-consultants` | CRM for coaches and consultants; booking + nurture sections |
| `/industries/professional-services` | CRM and booking for clinics and professional services |
| `/industries/service-businesses` | Hub page: link all 10 pages, keep it the canonical "service business" term |
| `/app` | Keep as the money page; add H2s for the leak terms (speed to lead, quote follow-up, reviews, booking) and link out to guides |
| `/compare-crm` | Lead the intro with "best CRM Australia" intent, keep competitor-by-competitor detail |

## Schema per page

- Guides (1, 2, 6, 7): `Article` + `FAQPage` + `BreadcrumbList`
- Process guides (4, 5): `HowTo` + `FAQPage`
- Money pages (8, 9): `SoftwareApplication` + `Offer` (AUD, ex GST)
- `/lead-generation` (3): `Service` + `Offer`
- `/business-growth-consultant` (10): `ProfessionalService` + `OfferCatalog`

## Publish order

1. **Wave 1 (highest commercial intent):** 4, 8, 9
2. **Wave 2 (top of funnel):** 1, 2, 3
3. **Wave 3 (leak long tail):** 5, 6, 7
4. **Wave 4 (high value, low volume):** 10

## Rules

- 800–1,200 words per guide, one primary term, one CTA block, breadcrumbs.
- Footer gets a **Guides** column listing all 10 once wave 2 ships.
- Never target the same term on two URLs; guides link to money pages, money pages link back to one guide.
- Pricing pages always state AUD (no GST is added) and that setup is included — that is the differentiator against US-priced tools.

## Wave 5 — add-on proposals (built 31 Dec 2026)

Each add-on now has its own full proposal page, so the add-on detail can rank
instead of hiding inside `/managed-crm`. One primary term per page, no overlap
with the wave 1–4 pages.

| URL | Primary term | Secondary | Schema | Links to |
|---|---|---|---|---|
| `/consistent-lead-flow` | facebook ads management australia | google ads management australia, meta ads agency | `Service` + `Offer` + `FAQPage` + `BreadcrumbList` | `/managed-crm`, `/lead-generation`, `/quote-follow-up`, `/speed-to-lead` |
| `/leadership-performance-coaching` | business coaching for business owners | leadership coaching australia, accountability coaching | `Service` + `Offer` + `FAQPage` + `BreadcrumbList` | `/managed-crm`, `/business-growth-consultant`, `/how-we-help` |

- `/managed-crm` is retargeted to **managed crm australia** so it no longer
  competes with `/crm-pricing-australia` (crm pricing australia) or
  `/crm-for-service-businesses` (crm for service businesses).
- `/lead-generation` keeps the informational intent (lead generation for service
  businesses); `/consistent-lead-flow` takes the commercial ads-management intent.
- `/business-growth-consultant` keeps the consultant intent;
  `/leadership-performance-coaching` takes the coaching intent.
- Footer "Add-ons" column lists both pages; the add-on comparison table on the
  homepage and `/managed-crm` links each column to its proposal page.
