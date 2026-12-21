import { ArrowUpRight, Info } from "lucide-react";
import {
  BrandLockup,
  BrandSection,
  CopyButton,
  FileLink,
  SubHeading,
  useCopy,
} from "./BrandKitBits";
import {
  ICON_SET,
  LOGO_FILES,
  OG_IMAGE,
  type BrandSectionLink,
} from "./brandKit";

export const BrandKitAssetsSection = ({
  section,
}: {
  section: BrandSectionLink;
}) => {
  const { copied, copy } = useCopy();

  return (
    <BrandSection
      id={section.id}
      number={section.number}
      title={section.title}
      kicker="Assets · icons, files and templates"
    >
      <SubHeading
        title="Iconography"
        note="Line icons only, 1.5px stroke, rounded caps — in brand green on light, white on ink. Never filled, never two colours."
      />
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {ICON_SET.map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center gap-2 rounded-xl border border-border/60 bg-card px-3 py-5 shadow-sm"
          >
            <item.icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
            <span className="text-center text-[10px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
          <SubHeading
            title="Social & link previews"
            note="Every shared link uses the same card: ink background, green accent, the lockup and one line about the app."
            className="mb-5"
          />
          <div className="overflow-hidden rounded-xl border border-border/60">
            <div
              className="relative flex aspect-[1200/630] flex-col justify-between p-5 sm:p-7"
              style={{
                background: "linear-gradient(135deg,#1D252F 0%,#2D3A4D 100%)",
              }}
            >
              <div className="flex items-center justify-between">
                <BrandLockup width={200} mono="white" />
                <span className="rounded-full border border-white/25 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.16em] text-white/70 sm:text-[10px]">
                  Growth Monster App
                </span>
              </div>
              <p className="max-w-[85%] font-display text-lg font-extrabold leading-tight tracking-tight text-white sm:text-2xl lg:text-3xl">
                One app to run — and{" "}
                <span style={{ color: "#46E212" }}>grow</span> — your entire
                business.
              </p>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/50 sm:text-[10px]">
                growthmonster.app
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <FileLink href={OG_IMAGE}>Download OG image</FileLink>
            <CopyButton
              value={OG_IMAGE}
              label="Copy image URL"
              copied={copied}
              onCopy={copy}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
          <SubHeading
            title="Logo files"
            note="Everything you need to put the brand on a page, a deck or a van."
            className="mb-5"
          />
          <ul className="divide-y divide-border/60">
            {LOGO_FILES.map((file) => (
              <li
                key={file.name}
                className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-foreground">
                    {file.name}
                    <span className="ml-2 rounded-full bg-muted px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-muted-foreground">
                      {file.format}
                    </span>
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {file.detail}
                  </p>
                </div>
                {file.copy ? (
                  <CopyButton
                    value={file.copy}
                    label="Copy"
                    copied={copied}
                    onCopy={copy}
                  />
                ) : (
                  <FileLink href={file.href ?? "#"} download={file.download}>
                    {file.download ? "Download" : "Open"}
                  </FileLink>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-5 flex gap-2 rounded-xl bg-muted/50 p-3 text-[11px] leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            Need a size, colourway or format that is not here? Ask us and we
            will export it.
          </p>
        </div>
      </div>

      <div className="mt-12 rounded-2xl border border-border/60 bg-muted/40 p-6">
        <h3 className="text-sm font-bold text-foreground">Third-party logos</h3>
        <p className="mt-2 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          Client and partner logos are shown on this site for reference only.
          They remain the property of their owners, and their use does not imply
          any relationship, sponsorship or endorsement beyond the work
          described. Never place a third-party logo inside the Growth Monster
          lockup, and never use one in our colours.
        </p>
        <a
          href="#logo"
          className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
        >
          Back to logo rules
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </BrandSection>
  );
};

export default BrandKitAssetsSection;
