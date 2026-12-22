import {
  forwardRef,
  useEffect,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";

const HEADER_GAP = 12;

/** Scroll an element into view, offset by the sticky header height. */
export const scrollToSection = (
  hash: string,
  behavior: ScrollBehavior = "smooth",
) => {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  if (!id) return false;
  // Collapsible sections (e.g. the plan comparison, the lead generation
  // breakdown) listen for this and open. Dispatched before the lookup so a
  // target that only renders once opened can be found on the next attempt.
  window.dispatchEvent(new CustomEvent("gm:section", { detail: { id } }));
  const el = document.getElementById(id);
  if (!el) return false;
  const header = document.querySelector("header");
  const offset = (header?.getBoundingClientRect().height ?? 0) + HEADER_GAP;
  const top = Math.max(
    el.getBoundingClientRect().top + window.scrollY - offset,
    0,
  );
  window.scrollTo({ top, behavior });
  return true;
};

type SectionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

/**
 * Anchor link that stays inside the SPA: it navigates to the target route and
 * scrolls to the matching section, including when the hash is already in the
 * URL (plain anchors and React Router both fail that case).
 */
export const SectionLink = forwardRef<HTMLAnchorElement, SectionLinkProps>(
  ({ href, children, onClick, ...rest }, ref) => {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }

      const [rawPath, rawHash] = href.split("#");
      const targetPath = rawPath || pathname;
      const hash = rawHash ? `#${rawHash}` : "";

      event.preventDefault();

      if (pathname === targetPath) {
        window.history.replaceState(null, "", `${targetPath}${hash}`);
        if (hash) scrollToSection(hash);
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      navigate(`${targetPath}${hash}`);
    };

    return (
      <a ref={ref} href={href} onClick={handleClick} {...rest}>
        {children}
      </a>
    );
  },
);
SectionLink.displayName = "SectionLink";

/**
 * Mounted once inside the router: scrolls to `location.hash` after a route
 * change (the SPA renders the section after the browser's native hash jump).
 */
export const ScrollToHash = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    let cancelled = false;
    let frames = 0;
    const timers: number[] = [];

    const attempt = () => {
      if (cancelled) return;
      if (scrollToSection(hash, "auto")) {
        // The browser's own fragment scroll can land after ours on a cold load.
        timers.push(
          window.setTimeout(() => scrollToSection(hash, "auto"), 150),
          window.setTimeout(() => scrollToSection(hash, "auto"), 450),
        );
        return;
      }
      if (frames++ < 60) requestAnimationFrame(attempt);
    };

    attempt();
    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [pathname, hash, key]);

  return null;
};
