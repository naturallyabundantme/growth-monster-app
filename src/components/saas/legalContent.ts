import { GROWTH_AUDIT_LINK } from "./data";

/**
 * Privacy policy and terms of service copy.
 *
 * Written for an Australian audience: AUD, ex GST, the Australian Privacy
 * Principles and the Queensland courts. Kept as data so the two legal pages
 * share one renderer and the wording lives in one place.
 */

export const LEGAL_UPDATED = "24 December 2026";

export const LEGAL_CONTACT_NOTE =
  "Questions about this page, or a request about your own data? Book a call and we will action it, or ask us in the 24/7 support portal inside your account.";

export const LEGAL_CONTACT_LINK = GROWTH_AUDIT_LINK;

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type LegalDoc = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  intro: string;
  sections: LegalSection[];
};

export const PRIVACY_POLICY: LegalDoc = {
  slug: "/privacy",
  title: "Privacy policy",
  metaTitle: "Privacy Policy | Growth Monster",
  description:
    "How Growth Monster collects, uses, stores and protects personal information, including cookies, analytics and advertising pixels, and how to access or correct your data.",
  intro:
    "This policy explains what personal information Growth Monster collects, why we collect it, who we share it with, and the choices you have. It applies to growthmonster.app and to the Growth Monster App itself.",
  sections: [
    {
      heading: "Who we are",
      paragraphs: [
        "Growth Monster is an Australian business that builds growth systems for service businesses: the Growth Monster App, a managed CRM service, in-house growth system builds, and the free Growth Portal.",
        "We handle personal information in line with the Australian Privacy Principles in the Privacy Act 1988 (Cth). Where the GDPR or another privacy law applies to you, we honour the equivalent rights described below.",
      ],
    },
    {
      heading: "What we collect",
      bullets: [
        "Contact details you give us: name, business name, email address, phone number and website.",
        "Enquiry details: what you tell us in a form, a quiz, a survey, a booking or a chat.",
        "Quiz and survey answers: your revenue band, team size, current tools and the bottleneck you describe, so we can recommend a level of help honestly.",
        "Account and billing details: your plan, billing history and GST details. Card details are handled by our payment processor — we do not store full card numbers.",
        "Usage data: pages viewed, links clicked, device and browser type, approximate location from your IP address, and how you use the app.",
        "Communications: emails, SMS messages, support conversations and call notes.",
      ],
    },
    {
      heading: "How we collect it",
      paragraphs: [
        "Directly from you when you fill in a form, take a quiz, book a call, subscribe, reply to an email or message us. Automatically when you browse the site or use the app, through cookies and similar technologies. From third parties such as an advertising platform reporting that a campaign produced an enquiry.",
      ],
    },
    {
      heading: "Why we use it",
      bullets: [
        "To answer your enquiry and recommend the right level of help — including telling you when the free option is the right one.",
        "To provide, support and improve the app and our services.",
        "To bill you correctly, including Pay As You Go usage and GST.",
        "To send the emails and SMS you have asked for, and to follow up on an enquiry you started.",
        "To measure what marketing works, so we stop spending on what does not.",
        "To meet our legal, tax and accounting obligations.",
      ],
    },
    {
      heading: "Cookies, analytics and advertising",
      paragraphs: [
        "We use cookies and similar technologies for three purposes: keeping the site working, measuring traffic and conversions, and advertising.",
        "We use Google Analytics 4, the Meta pixel and Microsoft Clarity for measurement. Clarity records anonymised session behaviour such as clicks and scrolling so we can fix confusing pages. These tools may set cookies and may process data outside Australia.",
        "You can refuse non-essential cookies in the consent banner, block cookies in your browser, or opt out of personalised advertising through your Google and Meta ad settings. Refusing cookies does not stop you using the site.",
      ],
    },
    {
      heading: "Who we share it with",
      paragraphs: [
        "We do not sell personal information. We share it only with service providers who help us run the business, and only as far as they need it:",
      ],
      bullets: [
        "Hosting, CRM and email/SMS delivery providers that store our database and send our communications.",
        "Payment processing and accounting providers that handle billing.",
        "Analytics and advertising platforms that measure and deliver our marketing.",
        "Professional advisers, and authorities where the law requires it.",
      ],
    },
    {
      heading: "Overseas disclosure",
      paragraphs: [
        "Some of our providers store data outside Australia, including in the United States, the European Union and the Philippines, where part of our team is based. We choose providers that offer comparable privacy protections and we remain responsible for the information we send them.",
      ],
    },
    {
      heading: "Marketing and your choices",
      paragraphs: [
        "We only send marketing to people who have asked for it, or who enquired about a service and would reasonably expect a reply. Every marketing email has an unsubscribe link, and every marketing SMS can be opted out of by replying STOP. You can also ask us to delete your details at any time.",
      ],
    },
    {
      heading: "How long we keep it",
      paragraphs: [
        "We keep enquiry and client records for as long as you are a client and for seven years afterwards, because Australian tax law requires it. Marketing lists are cleaned when you unsubscribe or when you have not engaged for two years. Analytics data is retained on the provider's standard retention settings.",
      ],
    },
    {
      heading: "How we protect it",
      paragraphs: [
        "Access is limited to the people who need it, accounts are protected with strong authentication, data is encrypted in transit, and we keep backups. No system is perfectly secure, so if a breach is likely to cause serious harm we will notify affected people and the OAIC as the Notifiable Data Breaches scheme requires.",
      ],
    },
    {
      heading: "Access, correction and deletion",
      paragraphs: [
        "You can ask to see the personal information we hold about you, ask us to correct it, or ask us to delete it. We will respond within 30 days. There is no charge for making a request; we may charge the reasonable cost of producing a large export.",
        "If you are in the app, most of your data is yours to export or delete from your account settings at any time.",
      ],
    },
    {
      heading: "Complaints",
      paragraphs: [
        "If you think we have mishandled your information, tell us first and we will investigate and respond within 30 days. If you are not satisfied, you can complain to the Office of the Australian Information Commissioner at oaic.gov.au.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "We update this policy when our practices change. The date at the top of the page always shows the current version, and material changes are announced by email to clients.",
      ],
    },
  ],
};

export const TERMS_OF_SERVICE: LegalDoc = {
  slug: "/terms",
  title: "Terms of service",
  metaTitle: "Terms of Service | Growth Monster",
  description:
    "The terms that apply to Growth Monster App plans, Pay As You Go usage, the managed growth systems service, in-house builds and the free Growth Portal. All pricing in AUD, ex GST.",
  intro:
    "These terms apply when you use growthmonster.app, subscribe to a Growth Monster App plan, or engage us for a managed service or an in-house build. All pricing is in Australian dollars, excluding GST.",
  sections: [
    {
      heading: "The agreement",
      paragraphs: [
        "By subscribing, booking a paid engagement or using the app, you agree to these terms. If you are agreeing on behalf of a business, you confirm you are authorised to do so. If you do not agree, do not use the service.",
      ],
    },
    {
      heading: "What we provide",
      bullets: [
        "Growth Monster App plans: software access on the plan you choose, plus the Learning Hub, Process Resource Library and 24/7 support portal on every plan.",
        "Pay As You Go usage: email sends, SMS, phone numbers, call minutes, AI usage and premium workflow actions, billed at published rates on top of your plan.",
        "Reduce Marketing Overwhelm: our managed service, where we build and run your CRM, speed-to-lead, newsletters, reactivation and reporting.",
        "Built for you: an in-house growth system build, scoped after an audit, delivered inside your own account and handed to your team.",
        "Free Growth Portal: templates, SOPs, training and guidance, at no cost and with no plan required.",
      ],
    },
    {
      heading: "Plans, billing and GST",
      paragraphs: [
        "Plans are billed monthly in advance in AUD, plus GST where it applies. Pay As You Go usage is billed monthly in arrears and itemised on your invoice. Prices can change with 30 days' notice; a change never applies to a term you have already paid for.",
        "Tester ($7) and Starter ($27) are intro plans and are paid from day one. Expert ($167) and Professional ($197) include a 30-day free trial. If you do not cancel before the trial ends, the plan begins at the listed price.",
      ],
    },
    {
      heading: "Reduce Marketing Overwhelm — phases and term",
      paragraphs: [
        "Phase 1 is $2,997 per month for the first 90 days, month-to-month, cancellable at the end of any month. From month 4 the rate drops to $1,997 per month — a $12,000 annual saving against the Phase 1 rate. You can take that rate month-to-month or lock it in for a 12-month term; the term protects the rate rather than buying a discount you would otherwise lose. From month 16 it continues month-to-month at $1,997 with 30 days' notice.",
        "The managed service is quoted only after a growth audit, and only starts once a scope is signed. Optional add-ons — the Growth + Strategy Upgrade and Consistent Lead Flow — are priced separately and are never added to your account without your written agreement.",
      ],
    },
    {
      heading: "Built for you — in-house builds",
      paragraphs: [
        "An in-house build is scoped in writing after your audit, with staged milestones and payment terms set out in that scope. You own the account, the data and the documentation we produce for you. Build fees are separate from your app plan, which continues to be billed monthly.",
      ],
    },
    {
      heading: "Cancellation and refunds",
      paragraphs: [
        "You can cancel a month-to-month plan at any time from your account settings; access continues to the end of the paid period. A 12-month term can be cancelled early, but the remaining months of the term stay payable. Build engagements follow the milestones in their scope.",
        "Because the app is delivered immediately, we do not refund part-months. If something is genuinely broken and we cannot fix it, tell us — we will make it right or credit the affected period.",
      ],
    },
    {
      heading: "Your responsibilities",
      bullets: [
        "Keep your login details secure and tell us promptly if you suspect unauthorised access.",
        "Only upload contact data you have a lawful right to contact, and honour opt-outs and unsubscribe requests.",
        "Do not send spam, or content that is unlawful, misleading, defamatory or infringes someone else's rights.",
        "Do not resell, sublicense or reverse engineer the app, or use it to build a competing product.",
        "Keep your billing details current.",
      ],
    },
    {
      heading: "Your data and your intellectual property",
      paragraphs: [
        "Your data stays yours. You grant us the licence we need to host, process and transmit it so we can provide the service — nothing more. You can export your contacts, conversations and content at any time. If you leave, we make your data available for export for 30 days, then delete it, subject to our legal retention obligations.",
      ],
    },
    {
      heading: "Our intellectual property",
      paragraphs: [
        "The app, the Learning Hub, the Process Resource Library, our SOPs, templates, blueprints and all Growth Monster branding remain ours. Your plan gives you a licence to use them inside your own business — not to resell or redistribute them.",
      ],
    },
    {
      heading: "Third-party services",
      paragraphs: [
        "The app connects to third-party platforms such as ad networks, payment providers and calendar tools. Their terms and pricing are their own, and we are not responsible for their availability or their charges. Ad spend is paid directly to the ad platform and is never marked up by us.",
      ],
    },
    {
      heading: "Availability and support",
      paragraphs: [
        "We aim to keep the app available at all times and we give notice of planned maintenance where we can. Support is available through the 24/7 support portal on every plan. We do not warrant uninterrupted or error-free operation, and we are not responsible for outages caused by your internet connection, your device or a third-party provider.",
      ],
    },
    {
      heading: "Limits on liability",
      paragraphs: [
        "Nothing in these terms excludes rights you have under the Australian Consumer Law. Subject to that, we are not liable for indirect or consequential loss, loss of profit, loss of opportunity or loss of data, and our total liability for any claim is limited to the fees you paid us in the three months before the claim arose.",
        "We provide systems and guidance, not a guarantee of revenue. Any figures, examples or typical outcomes we describe are illustrations, not promises of a particular result.",
      ],
    },
    {
      heading: "Suspension and termination",
      paragraphs: [
        "We may suspend or end your access if you breach these terms, if your account is overdue, or if your use puts the platform or other clients at risk. Where it is reasonable to do so, we will warn you first and give you the chance to fix it.",
      ],
    },
    {
      heading: "Governing law",
      paragraphs: [
        "These terms are governed by the laws of Queensland, Australia, and the courts of Queensland have jurisdiction over any dispute. Before litigating, both sides agree to attempt to resolve the dispute in good faith.",
      ],
    },
    {
      heading: "Changes to these terms",
      paragraphs: [
        "We may update these terms as the service changes. The date at the top of the page shows the current version, and material changes are announced by email to clients at least 30 days before they take effect.",
      ],
    },
  ],
};

export const LEGAL_DOCS: LegalDoc[] = [PRIVACY_POLICY, TERMS_OF_SERVICE];
