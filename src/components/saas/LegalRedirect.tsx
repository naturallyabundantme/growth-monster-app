import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * The privacy policy and terms of service live on the app domain
 * (go.mygrowth.monster). These local routes exist only so old links and
 * bookmarks keep working — they hand the visitor straight over.
 */
export const LegalRedirect = ({
  href,
  label,
}: {
  href: string;
  label: string;
}) => {
  useEffect(() => {
    window.location.replace(href);
  }, [href]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-extrabold tracking-tight">
          Taking you to our {label}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Our {label} is hosted on the app domain. If nothing happens in a few
          seconds, use the link below.
        </p>
        <a
          href={href}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-primary underline decoration-dotted underline-offset-4 hover:decoration-solid"
        >
          Open the {label}
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
};

export default LegalRedirect;
