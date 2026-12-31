# Offer proof-check — growthmonster.app vs Offer Breakdown (31 Dec 2026)

**Scope:** every public route on growthmonster.app (28 routes), plus `index.html` meta, `public/llms.txt`, `public/sitemap.xml`, and the four live checkout pages.
**Method:** source scan of all copy files + live render + clicking every buy/trial CTA.
**Status:** findings only. No site copy was changed. Nothing here authorises a change without Josh's exact approval.

**Note on the brief:** the document names **mygrowthmonster.com** as the managed-offer site. The site audited is **growthmonster.app**, which the document assigns to the app/self-run role. That mismatch is finding C1 and it colours several others.

---

## CRITICAL — wrong price, term or checkout

### C1. Two live checkout pages have the wrong plan title (P0 from 28 Dec still open)
| Site says | Checkout actually says |
|---|---|
| Expert = **$167** | `…/6a026303c58f48c13d666a40` → **"Professional Monthly"**, AU$167, 10 users / 10,000 contacts |
| Professional = **$197** | `…/684a5a324ad9c93891a6a89d` → **"Expert Monthly"**, AU$197, unlimited |

Every "Start 30-day trial" and plan CTA on `/`, `/app`, `/intro-pricing`, `/diagnostic`, `/survey`, `/compare`, `/compare-crm`, `/crm-pricing-australia`, `/industries/*` sends people to a page that names the wrong plan. **Do not send traffic until fixed.**

### C2. "ex GST" is wrong on 55 lines across 30 files
Growth Monster is not GST-registered; the stated price is the total. The site says the opposite on the homepage pricing note, `/managed-crm`, `/how-we-help`, `/survey`, `/diagnostic`, `/lead-generation`, `/crm-pricing-australia`, `/compare`, `/compare-crm`, `/booking-system`, `/quote-follow-up`, `/google-reviews-automation`, `/speed-to-lead`, `/business-growth-consultant`, `/build-in-house`, `/app`, the 404, and `llms.txt`.
Examples: `ManagedCrmSection.tsx:245` "pricing in AUD, ex GST"; `leadGenOffer.ts:71` "priced in AUD, ex GST"; `crmComparisons.ts:17` "Growth Monster pricing is AUD, ex GST".
**Should say:** "All prices in AUD. No GST is added — the price shown is the total charged."

### C3. Annual prepay is advertised and sold, but undecided
`plans.ts` shows `$70/year`, `$270/year`, `$1,670/year`, `$1,970/year`; rendered on `PlanCard.tsx:30` and `IntroPricingPage.tsx:123`. Both yearly options are **live at checkout** ("Professional Yearly AU$1,670.00 / year", "Expert Yearly AU$1,970.00 / year").
**Per doc:** UNRESOLVED #9 — "Setup fee and annual prepay — undecided; do not advertise either."

### C4. Intro-tier contact limits contradict the live checkout
| Site | Checkout |
|---|---|
| Tester $7 — "1 user · **1,500 contacts**" | "1 Users & **1,000** Contacts" |
| Starter $27 — "2 users · **3,000 contacts**" | "2 Users & **2,500** Contacts" |

Also invented for $7/$27 (UNRESOLVED #1 — "must not invent feature lists, user/contact limits, or support levels"): "All CRM features", "Learning Hub", "Process Resource Library", "24/7 support portal", "Self-paced onboarding guide", "Billed PAYG".

### C5. "Strategy is included in Managed and never sold separately" — the site sells it separately
`growthAddon.ts` / `GrowthAddonCard.tsx` / `AddOnComparison.tsx` / `DiagnosticQuiz.tsx:390` / `ManagedCrm.tsx:93` / `llms.txt:55,69` all sell **"Growth + Strategy Upgrade +$1,000/mo"**.
**Per doc:** stale wording ("Growth + Strategy +$1,000 — superseded by Performance Coaching per member") **and** a direct contradiction of the universal rule.

### C6. The $197 plan's coaching cadence is wrong
Site (everywhere): "one **live group growth session every month**" — `plans.ts:94,101`, `AppPage.tsx:335`, `crmComparisons.ts:42,85,280`, `crmForServiceBusinesses.ts:138,168`, `crmPricingAustralia.ts:80`, `homeContent.ts:104`, `InHouseBuild.tsx:67`, FAQ `data.tsx:577`.
**Per doc:** Rung 2 = "**weekly** group coaching call, manager-led, with Josh as monthly guest" + monthly performance audit. Monthly is the wrong cadence and the wrong product.

### C7. "No lock-in" sits next to a 12-month term
`ManagedCrmSection.tsx:241-245`: "You can take that rate month-to-month **or lock it in for 12 months**". `homeContent.ts:266`: "you can lock in a 12-month term for a $1,000/mo discount — **your choice**".
**Per doc:** the $2,997-class structure is 3 months month-to-month **then a 12-month commitment** — not optional. Also UNRESOLVED #5: whether Managed carries the 12-month structure is **not decided**, yet the site states "$1,997/mo on a 12-month term" as settled in ~20 places.

---

## MAJOR — scope mismatches

### M1. Five rungs of the ladder are missing entirely
No page sells, mentions or links to:
- **Rung 3 — Paid audit $997 once** (credited to Managed month 1 within 30 days)
- **Rung 3a — Follow-Up Management $197/week**
- **Rung 3b — CRO Audit & Testing $197/week**
- **Rung 4a — Ads Management entry $100/week, 14-day free trial** ($0 Day 7, first $100 Day 14, 7 days' notice)
- **Rung 6 — Performance Coaching & Accountability, per member $2,997 → $1,997**

The site instead offers a **free 60-minute growth audit** everywhere — i.e. it gives away the rung the doc prices at $997, and has no paid-audit path or credit mechanism.

### M2. Ads is one product on the site, two on the ladder
Site's "Consistent Lead Flow" = $2,997 → $1,997, described as "Facebook and Instagram campaigns built and managed / ad copy, static graphics and light video editing / recommended ad spend $100/day".
**Per doc:** that price is **Ads Growth — creative director, per platform** (Meta and Google are separate units; both = $5,994 → $3,994), including **3 campaigns per platform (Offer / Retargeting / Awareness), generated video + static, creative testing, some editing**. The site never mentions per-platform units, the three campaigns, or creative testing. The $100/week entry tier is absent, so the honest "$100/week vs creative director" distinction cannot be made.

### M3. Managed usage is modelled differently
Site: "one AU phone number, call minutes, routine AI usage and **up to 1,500 SMS segments a month**" (`data.tsx:149`, `managedCrmProposal.ts:211,258,263`, `compareOptions.ts:76`, `addOnComparison.ts:52`, `speedToLead.ts:165`, `crmPricingAustralia.ts:131`, `llms.txt:67`).
**Per doc:** Managed includes **$100/month usage credits** (SMS/AI/phone; **not email**, not ad spend), overage PAYG at rates shown before start. A segment allowance is a different commercial promise.

### M4. Managed is called three things
"Managed CRM" (56 occurrences) vs "Reduce Marketing Overwhelm" (40) vs the doc's **"Managed Follow-Up"**. `llms.txt` claims "one service, one name — Reduce Marketing Overwhelm" while the product name in the page titles, `/compare`, `/compare-crm`, the four SEO pages, `/business-growth-consultant` and the 404 is "Managed CRM".

### M5. Domain roles are mixed
- The managed offer lives on **growthmonster.app** (doc: app/self-run only; managed belongs on mygrowthmonster.com).
- The free Growth Portal CTA points to **mygrowthmonster.com** (`portalLinks.ts` ×3) — the managed-offer domain — not **mygrowth.monster**.
- Charity free CRM is described as "the app free" on growthmonster.app; doc puts it on **growthmonster.org**.

### M6. Front-door positioning does not match the brief
Doc front-door line: "You're fully booked. But everything still runs through you." Who it's for: **established, fully booked** service businesses.
Site hero: eyebrow "**Self-improving** growth systems for service businesses", H1 "Build a business that improves itself. Stop being the system.", sub "For founder-led service businesses **stuck in the hustle**", proof bar "**$0 → $1M/month**".
Doc explicitly bans "self-improving" at the front door, and the $0→$1M ladder targets a different buyer than "fully booked". "bottleneck" also appears at the front door (`Diagnostic.tsx`, `quizQuestions.ts`, `IndustriesSection.tsx`, `PlanComparison.tsx`, `AppPage.tsx:507`).

### M7. Charity claims exceed the approved basis
`data.tsx:88,97,106,119,121,608-609` and `GivingBackSection.tsx:187-190`: "Every registered charity gets our **complete** CRM and automation platform free — including onboarding, training and ongoing support… **unlimited contacts**… ACNC registered or the equivalent in your country."
**Per doc:** eligibility, cap and terms are **UNRESOLVED** — "must not be stated as settled". The 20% charity discount (explored, not decided) is correctly absent.

### M8. $7/$27 are hidden behind an opt-in
Doc lists them as public rung 0a. Site hides them (`locked: true`, "Unlock to see intro pricing", `/intro-pricing` → opt-in, `noIndex`). This follows an earlier instruction, but it conflicts with the doc's ladder — needs a decision, not a silent difference.

---

## MINOR — wording, proof and claims

### m1. $997 is used as a "value" while also being the audit price
"1-on-1 onboarding session (value $997) + custom website (value $997) — $1,994 of value" appears on `/app`, `/intro-pricing`, `/crm-pricing-australia`, `/survey`, `/diagnostic`, `llms.txt`, `seo.ts`. The doc prices the **paid audit at $997 once**. Two different things at the same number invites a "so the audit is free?" question.

### m2. "No setup fee" is advertised
`IntroPricingPage.tsx:90`: "No lock-in, no setup fee." Setup fee is UNRESOLVED #9 — do not advertise either way.

### m3. All nine testimonials need consent verification
`data.tsx` TESTIMONIALS: Anna Woodley, Marnie Ndour, Milo, Santosh (video); Daniel Fuerst, Lainie, Cheyne Kilburn, Reisha Terene, Ann-Maree (quotes). Doc: "nine existing site testimonials have no consent on record and none are quotable until consent is confirmed." Cheyne and Reisha are coaching/mindset praise, not CRM proof — doc also warns proof must not be attributed to Growth Monster that isn't Growth Monster's.

### m4. Give-back list is incomplete
Doc basis includes **Togetherness Thursdays**, **Ecosia.org** and **Who Gives A Crap**. Site covers only PlanetWild and The Mini Farm Project. The PlanetWild referral detail ("12 trees… six for you, six for the person you refer") is not in the doc — confirm before keeping.

### m5. Ad-spend minimum is a site-only figure
"Recommended $100/day ($3,000/mo), minimum floor $66/day ($2,000/mo)" (`leadGenOffer.ts:40`, `leadGeneration.ts:61,180`, `managedCrmProposal.ts:295`). The doc says ad spend is separate and paid direct — it does not set a floor. Not a conflict, but it is an unpriced-in-doc commitment.

### m6. "Guarantee" naming
`PROPOSAL_GUARANTEE_POINTS` is a misnomer (contents are "one invoice / month-to-month for 90 days / $1,000 discount"). No results guarantee or "10 leads" claim exists anywhere — that part is clean.

### m7. Tier naming
Site: "Tester Intro" / "Starter Intro". Doc: "Starter software — $7/month and $27/month". Cosmetic, but it is a third naming scheme for the same two tiers.

---

## Clean — checked and correct

- **No results guarantee** and no "10 leads" guarantee anywhere.
- **"Accelerator"** and other retired tier names: zero occurrences.
- **"Consistent Lead Flow +$2,000"** flat add-on: fully removed; now $2,997 → $1,997.
- **"Do not sell ads while follow-up leaks"** is honoured (`leadGenOffer.ts`, `/lead-generation`, `/managed-crm`).
- **Ad spend paid directly to Meta, never marked up** — stated consistently.
- **30-day trial on $167 and $197 only** — matches, and checkout shows "Total due today AU$0.00 / Total after trial".
- **Free Portal is not sold as free software** — "Start free, and only pick a plan when you want the software doing the work for you."
- **No margin, capacity-cap or internal-appendix figures published.**
- **Privacy and Terms** resolve to live URLs, not "#".

---

## Decisions needed before any fix

1. Which domain carries the managed offer — growthmonster.app or mygrowthmonster.com?
2. Is the 12-month commitment mandatory after month 3, or optional? (Managed and add-ons may differ.)
3. Do the five missing rungs go live, or is the ladder being simplified to what the site already sells?
4. Is the $997 audit replacing the free 60-minute growth audit, or sitting in front of it?
5. $7/$27: public or opt-in-gated, and what are the real limits (checkout says 1,000 and 2,500 contacts)?
6. Annual prepay: keep or remove?
7. Charity: what eligibility, cap and terms can be stated?
