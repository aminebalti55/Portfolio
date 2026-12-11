import type { ReactNode } from "react";
import { Link } from "next-view-transitions";
import { ArrowUpRight } from "lucide-react";
import s from "./site.module.css";

/** The M mark: orange cap over two cream legs. Parts are classed so the intro can animate them. */
export function Logo({ className, size = 40 }: { className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size * 0.8} viewBox="0 0 40 32" fill="none" aria-hidden="true">
      <path data-part="cap" fill="#FF4D00" d="M0 7.63412V4.86527C0 3.57492 0.512589 2.33742 1.425 1.425C2.33742 0.512589 3.57492 0 4.86527 0H7.1199C7.75892 -0.000268313 8.39173 0.125349 8.98219 0.369678C9.57265 0.614007 10.1092 0.972262 10.5612 1.42398L15.9169 6.77973C16.4238 7.28683 17.0257 7.6891 17.6881 7.96356C18.3505 8.23801 19.0605 8.37927 19.7775 8.37927C20.4945 8.37927 21.2045 8.23801 21.8669 7.96356C22.5293 7.6891 23.1312 7.28683 23.6381 6.77973L28.9938 1.42398C29.4458 0.972262 29.9824 0.614007 30.5728 0.369678C31.1633 0.125349 31.7961 -0.000268313 32.4351 0H34.6897C35.9801 0 37.2176 0.512589 38.13 1.425C39.0424 2.33742 39.555 3.57492 39.555 4.86527V7.63412C36.0676 7.6397 32.7248 9.02804 30.2596 11.4947L19.7775 21.953L9.29543 11.4947C6.83019 9.02804 3.48736 7.6397 0 7.63412Z" />
      <path data-part="leg-l" fill="#F1EEE6" d="M0 9.96786C2.87406 9.96885 5.63004 11.1114 7.6618 13.1441L11.4828 16.9572C12.1439 17.6185 12.6683 18.4036 13.0259 19.2676C13.3836 20.1315 13.5676 21.0575 13.5674 21.9926V32H0V9.96786Z" />
      <path data-part="leg-r" fill="#F1EEE6" d="M39.555 9.96786C36.681 9.96885 33.925 11.1114 31.8932 13.1441L28.0722 16.9572C27.4111 17.6185 26.8868 18.4036 26.5291 19.2676C26.1714 20.1315 25.9875 21.0575 25.9877 21.9926V32H39.555V9.96786Z" />
    </svg>
  );
}

export function Brand({ className }: { className?: string }) {
  return (
    <Link href="/" className={`${s.brand} ${className ?? ""}`} aria-label="Med Amine Balti, home">
      <Logo className={s.brandLogo} />
      <span className={s.brandText}>
        <strong>Med Amine Balti</strong>
        <span>Product engineer</span>
      </span>
    </Link>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  kind?: "cream" | "glass" | "nav";
  className?: string;
  external?: boolean;
};

/** One button shape for the whole site: a pill with an arrow dot at the end. */
export function Button({ href, children, kind = "cream", className, external }: ButtonProps) {
  const cls = `${s.btn} ${s[kind]} ${className ?? ""}`;
  const inner = (
    <>
      <span>{children}</span>
      <i className={s.dot} aria-hidden="true">
        <ArrowUpRight size={kind === "nav" ? 17 : 20} strokeWidth={2.2} />
      </i>
    </>
  );
  const isExternal = external ?? /^(https?:|mailto:)/.test(href);
  return isExternal ? (
    <a className={cls} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {inner}
    </a>
  ) : (
    <Link className={cls} href={href}>
      {inner}
    </Link>
  );
}

export function ArrowDot({ tone = "orange", size = 56, className }: { tone?: "orange" | "soft"; size?: number; className?: string }) {
  return (
    <i className={`${s.arrowDot} ${tone === "soft" ? s.arrowSoft : ""} ${className ?? ""}`} style={{ width: size, height: size }} aria-hidden="true">
      <ArrowUpRight size={Math.round(size * 0.4)} strokeWidth={2.2} />
    </i>
  );
}

/** Phosphor duotone icon from /public/icons, painted in the current text colour. */
export function Icon({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  const url = `url(/icons/${name}.svg)`;
  return <i className={`${s.icon} ${className ?? ""}`} style={{ width: size, height: size, WebkitMaskImage: url, maskImage: url }} aria-hidden="true" />;
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className={s.chip}>{children}</span>;
}

export function GithubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

export function LinkedinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
