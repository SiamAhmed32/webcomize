import Link from "next/link";
import type { ReactNode } from "react";
import { icons, type IconName } from "@/data/icons";

export const Mark = ({ className = "" }: { className?: string }) => (
  <svg className={`mark ${className}`} viewBox="12 16 238 180" aria-hidden="true">
    <path d="M44 19l71 124-28 49L15 68z" />
    <path d="M130 19l72 124-29 49-72-124z" />
    <path d="M217 22l30 51-28 50-31-51z" />
  </svg>
);

export const Arrow = () => (
  <svg className="ar" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const Tick = () => (
  <svg className="tk" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const Icon = ({ name }: { name: IconName }) => (
  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
    <path d={icons[name]} />
  </svg>
);

/** Text that rolls on hover. Used inside every button. */
export const Roll = ({ children }: { children: string }) => (
  <span className="roll" data-t={children}>
    <span>{children}</span>
  </span>
);

/** Button-shaped link. `look` is one or more of: white, ghost, line, sm, wide, solid. */
export function Btn({ href, children, look = "" }: { href: string; children: string; look?: string }) {
  return (
    <Link className={`btn ${look}`} href={href}>
      <Roll>{children}</Roll>
      <Arrow />
    </Link>
  );
}

export const Ext = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} className={className} target="_blank" rel="noopener">
    {children}
  </a>
);

/** Structured data for search engines. */
export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);
