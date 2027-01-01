import {
  ImageDown,
  Palette,
  Shapes,
  Type,
  Bot,
  MessageSquare,
  Zap,
  CalendarCheck,
  Users,
  ChartLine,
  Star,
  Sparkles,
  GraduationCap,
  Library,
  LifeBuoy,
  Smartphone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { GROWTH_AUDIT_LINK, WAVING_MONSTER } from "./data";

export const BRAND_YEAR = "2026";
export const BRAND_UPDATED = "December 2026";

export type BrandSectionLink = {
  id: string;
  number: string;
  title: string;
  blurb: string;
  icon: LucideIcon;
};

export const BRAND_SECTIONS: BrandSectionLink[] = [
  {
    id: "logo",
    number: "01",
    title: "Logo",
    blurb: "Versions, construction, clear space, minimum size and misuse.",
    icon: Shapes,
  },
  {
    id: "colours",
    number: "02",
    title: "Colours",
    blurb: "Palettes, shades and gradients — click any swatch to copy it.",
    icon: Palette,
  },
  {
    id: "typography",
    number: "03",
    title: "Typography",
    blurb: "Montserrat for headlines, Inter for everything else.",
    icon: Type,
  },
  {
    id: "assets",
    number: "04",
    title: "Assets",
    blurb: "Icons, social templates and the files you can download.",
    icon: ImageDown,
  },
];

export type Swatch = {
  name: string;
  hex: string;
  rgb: string;
  note?: string;
};

/** The three colours every Growth Monster layout is built from. */
export const MAIN_PALETTE: Swatch[] = [
  {
    name: "Growth Green",
    hex: "#46E212",
    rgb: "70, 226, 18",
    note: "The signal colour. One word per headline, primary buttons, key numbers. Never body copy.",
  },
  {
    name: "Ink",
    hex: "#1D252F",
    rgb: "29, 37, 47",
    note: "Body text, dark sections and the app chrome. Softer than black, so long copy stays readable.",
  },
  {
    name: "White",
    hex: "#FFFFFF",
    rgb: "255, 255, 255",
    note: "The default surface. Most of the page is white — the green only lands because of it.",
  },
];

/** Accents and support tones. Use them sparingly, one per layout. */
export const SECONDARY_PALETTE: Swatch[] = [
  {
    name: "Signal Yellow",
    hex: "#EEB913",
    rgb: "238, 185, 19",
    note: "The second accent: highlights, badges, the end of a gradient.",
  },
  {
    name: "Deep Green",
    hex: "#164C08",
    rgb: "22, 76, 8",
    note: "Text-safe green. Use for green text on green tints and pale panels.",
  },
  {
    name: "Slate",
    hex: "#2D3A4D",
    rgb: "45, 58, 77",
    note: "The dark section tone. Footer, CTA bands, dark cards.",
  },
  {
    name: "Green Tint",
    hex: "#E4FCD6",
    rgb: "228, 252, 214",
    note: "Quiet green panels and chips behind ink text.",
  },
  {
    name: "Mist",
    hex: "#EEF0F2",
    rgb: "238, 240, 242",
    note: "Hairlines, dividers and quiet card fills.",
  },
];

export const GREEN_RAMP: { step: string; hex: string }[] = [
  { step: "50", hex: "#F3FEEC" },
  { step: "100", hex: "#E4FCD6" },
  { step: "200", hex: "#C9F9B0" },
  { step: "300", hex: "#A5F480" },
  { step: "400", hex: "#74EC47" },
  { step: "500", hex: "#46E212" },
  { step: "600", hex: "#35B60D" },
  { step: "700", hex: "#298C0B" },
  { step: "800", hex: "#1F6A0A" },
  { step: "900", hex: "#164C08" },
];

export const INK_RAMP: { step: string; hex: string }[] = [
  { step: "50", hex: "#F7F8F9" },
  { step: "100", hex: "#EEF0F2" },
  { step: "200", hex: "#D8DDE3" },
  { step: "300", hex: "#BCC4CE" },
  { step: "400", hex: "#9AA6B4" },
  { step: "500", hex: "#7C8A9B" },
  { step: "600", hex: "#5F6E80" },
  { step: "700", hex: "#465565" },
  { step: "800", hex: "#2D3A4D" },
  { step: "900", hex: "#1D252F" },
];

export type Gradient = {
  name: string;
  css: string;
  note: string;
  onDark?: boolean;
};

export const GRADIENTS: Gradient[] = [
  {
    name: "Brand gradient",
    css: "linear-gradient(135deg, #46E212 0%, #EEB913 100%)",
    note: "Campaign graphics and one-off hero moments. Never behind body copy.",
  },
  {
    name: "Green wash",
    css: "linear-gradient(180deg, #F3FEEC 0%, #FFFFFF 100%)",
    note: "Section backgrounds and card fills. The default way to soften a page.",
  },
  {
    name: "Ink fade",
    css: "linear-gradient(135deg, #1D252F 0%, #2D3A4D 100%)",
    note: "Dark sections, footers and the app chrome.",
    onDark: true,
  },
];

export const CSS_TOKENS = `/* Growth Monster design tokens — HSL channel values */
--background: 0 0% 100%;
--foreground: 215 24% 15%;        /* Ink #1D252F */
--primary: 105 85% 48%;           /* Growth Green #46E212 */
--primary-foreground: 215 24% 15%;
--primary-ink: 105 70% 24%;       /* text-safe green #164C08 */
--secondary: 215 24% 24%;         /* Slate #2D3A4D */
--secondary-foreground: 0 0% 100%;
--muted: 210 40% 96.1%;
--muted-foreground: 215 16% 47%;
--border: 214.3 31.8% 91.4%;
--ring: 105 85% 48%;
--radius: 0.75rem;`;

export type FontSpec = {
  name: string;
  role: string;
  weights: string;
  body: string;
  href: string;
  license: string;
  display: boolean;
};

export const FONTS: FontSpec[] = [
  {
    name: "Montserrat",
    role: "Headlines",
    weights: "700 · 800 · 900",
    body: "Geometric, confident and a little loud — the voice of the wordmark. Headlines, section titles, big numbers and buttons that need to shout. Always tight-tracked.",
    href: "https://fonts.google.com/specimen/Montserrat",
    license: "SIL Open Font License 1.1",
    display: true,
  },
  {
    name: "Inter",
    role: "Body & interface",
    weights: "300 · 400 · 500 · 600 · 700 · 800",
    body: "The workhorse. Paragraphs, labels, tables, form fields and anything that has to stay legible at 13px on a phone in the sun.",
    href: "https://fonts.google.com/specimen/Inter",
    license: "SIL Open Font License 1.1",
    display: false,
  },
];

export type TypeScaleRow = {
  label: string;
  sample: string;
  meta: string;
  css: string;
  className: string;
  display: boolean;
};

export const TYPE_SCALE: TypeScaleRow[] = [
  {
    label: "Title",
    sample: "One app to run your business.",
    meta: "Montserrat 800 · 60/63 · −0.6px · 34px on phones",
    css: "font-family: Montserrat, sans-serif;\nfont-weight: 800;\nfont-size: 60px;\nline-height: 63px;\nletter-spacing: -0.6px;",
    className: "text-3xl sm:text-4xl lg:text-[60px] lg:leading-[63px]",
    display: true,
  },
  {
    label: "Subtitle",
    sample: "Growth systems, not more software.",
    meta: "Montserrat 800 · 40/44 · −0.4px · 30px on phones",
    css: "font-family: Montserrat, sans-serif;\nfont-weight: 800;\nfont-size: 40px;\nline-height: 44px;\nletter-spacing: -0.4px;",
    className: "text-2xl sm:text-3xl lg:text-[40px] lg:leading-[44px]",
    display: true,
  },
  {
    label: "Body",
    sample:
      "CRM, funnels, email, SMS, bookings, automations and AI in one place — then run the whole thing from chat.",
    meta: "Inter 400 · 17/28 · 0 · 16px on phones",
    css: "font-family: Inter, sans-serif;\nfont-weight: 400;\nfont-size: 17px;\nline-height: 28px;\nletter-spacing: 0;",
    className: "text-base leading-7 lg:text-[17px]",
    display: false,
  },
  {
    label: "Button",
    sample: "Start 30 days free",
    meta: "Inter 700 · 16/24 · 0",
    css: "font-family: Inter, sans-serif;\nfont-weight: 700;\nfont-size: 16px;\nline-height: 24px;\nletter-spacing: 0;",
    className: "text-base",
    display: false,
  },
];

export const ICON_SET: { icon: LucideIcon; label: string }[] = [
  { icon: Bot, label: "AI agents" },
  { icon: MessageSquare, label: "Conversations" },
  { icon: Zap, label: "Automations" },
  { icon: CalendarCheck, label: "Bookings" },
  { icon: Users, label: "CRM" },
  { icon: ChartLine, label: "Reporting" },
  { icon: Star, label: "Reviews" },
  { icon: Sparkles, label: "Content" },
  { icon: GraduationCap, label: "Learning Hub" },
  { icon: Library, label: "Resource Library" },
  { icon: LifeBuoy, label: "Support" },
  { icon: Smartphone, label: "Mobile app" },
];

export const WORDMARK_SVG = "/brand/growth-monster-wordmark.svg";

/** The written rulebook — voice, colour ratios, type, layout, do/don't. */
export const STYLE_GUIDE_URL = "/brand/growth-monster-brand-style-guide.md";

export const OG_IMAGE =
  "https://vibe.filesafe.space/1797392340012962990/assets/d93a02a8-8d9a-4eaa-b0e7-996f44e95da0.png";

export const LOCKUP_SNIPPET = `<a href="https://growthmonster.app" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none">
  <img src="${WAVING_MONSTER}" alt="Growth Monster" width="44" height="44" />
  <span style="font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:22px;letter-spacing:-0.5px;text-transform:uppercase;color:#1D252F">
    Growth<span style="color:#46E212">Monster</span>
  </span>
</a>`;

export type LogoFile = {
  name: string;
  detail: string;
  format: string;
  href?: string;
  download?: boolean;
  copy?: string;
};

export const LOGO_FILES: LogoFile[] = [
  {
    name: "Symbol",
    detail: "Transparent PNG · 1024px",
    format: "PNG",
    href: WAVING_MONSTER,
    download: true,
  },
  {
    name: "Wordmark",
    detail: "Editable vector · Montserrat 800",
    format: "SVG",
    href: WORDMARK_SVG,
    download: true,
  },
  {
    name: "Lockup",
    detail: "Symbol + wordmark, ready to paste",
    format: "HTML",
    copy: LOCKUP_SNIPPET,
  },
  {
    name: "Social card",
    detail: "Open Graph / link preview · 1200×630",
    format: "PNG",
    href: OG_IMAGE,
  },
];

/** Where to send brand questions — the same call the rest of the site books. */
export const BRAND_CONTACT_LINK = GROWTH_AUDIT_LINK;
