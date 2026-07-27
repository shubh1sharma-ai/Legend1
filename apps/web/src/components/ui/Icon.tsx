import type { SVGProps } from "react";

/**
 * The site's only icon source. Hand-drawn on a 24px grid, 1.5px stroke,
 * `currentColor`, round caps and joins — see design.md § Iconography.
 *
 * No emoji anywhere on this site, and no icon library: a dependency would ship
 * several hundred glyphs to render the eleven we use, and its stroke weight and
 * corner radius would not match the hairline language the rest of the page is
 * built from.
 *
 * Outline icons inherit the stroke; the three brand marks are filled paths and
 * opt out via `filled`.
 */

const OUTLINE = {
  "arrow-right": <path d="M4 12h15.5M13.5 5.5 20 12l-6.5 6.5" />,
  "arrow-up-right": <path d="M7.5 16.5 16.5 7.5M8.5 7.5h8v8" />,
  "chevron-down": <path d="m6 9.5 6 6 6-6" />,
  "chevron-right": <path d="m9.5 6 6 6-6 6" />,
  phone: (
    <path d="M6.5 3h3L11 7.5 9 9a12.5 12.5 0 0 0 6 6l1.5-2 4.5 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.5 5.2 2 2 0 0 1 5.5 3Z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="m3.5 6.5 8.5 6 8.5-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21c4.7-4.6 7-8.2 7-11a7 7 0 1 0-14 0c0 2.8 2.3 6.4 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.75V12l3.5 2" />
    </>
  ),
  menu: <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />,
  close: <path d="m5.5 5.5 13 13M18.5 5.5l-13 13" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.75" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.2 12h17.6M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
    </>
  ),
  check: <path d="m4.5 12.5 5 5 10-11" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  document: (
    <>
      <path d="M6 3h8l4 4v14H6Z" />
      <path d="M13.75 3.25V7.25H17.75" />
    </>
  ),
  quote: <path d="M9.5 6c-2.7 1.6-4 3.9-4 7v5h5v-5h-2.5c0-2 .8-3.6 2.4-4.7Zm9 0c-2.7 1.6-4 3.9-4 7v5h5v-5H17c0-2 .8-3.6 2.4-4.7Z" />,
} as const;

const FILLED = {
  linkedin: (
    <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9.75h4v11.25H3Zm7 0h3.83v1.54h.05a4.2 4.2 0 0 1 3.78-2.08C21.3 9.21 22 11.4 22 14.26V21h-4v-5.98c0-1.43-.03-3.26-1.99-3.26-2 0-2.3 1.55-2.3 3.15V21h-4Z" />
  ),
  instagram: (
    <path d="M8 2.75h8A5.25 5.25 0 0 1 21.25 8v8A5.25 5.25 0 0 1 16 21.25H8A5.25 5.25 0 0 1 2.75 16V8A5.25 5.25 0 0 1 8 2.75Zm0 1.75A3.5 3.5 0 0 0 4.5 8v8A3.5 3.5 0 0 0 8 19.5h8a3.5 3.5 0 0 0 3.5-3.5V8A3.5 3.5 0 0 0 16 4.5Zm4 2.75a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5Zm0 1.75a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5-2.5a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
  ),
  facebook: (
    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.63A22 22 0 0 0 14.3 3.5c-2.4 0-4.05 1.47-4.05 4.17V9.9H7.5V13h2.75v8Z" />
  ),
} as const;

export type IconName = keyof typeof OUTLINE | keyof typeof FILLED;

type IconProps = Omit<SVGProps<SVGSVGElement>, "name"> & {
  name: IconName;
  /** Rendered size in px. The stroke is scaled so weight reads the same at any size. */
  size?: number;
  /** Accessible label. Omit for decorative icons — they are hidden from AT. */
  title?: string;
};

export function Icon({ name, size = 20, title, className = "", ...rest }: IconProps) {
  const filled = name in FILLED;
  const glyph = filled
    ? FILLED[name as keyof typeof FILLED]
    : OUTLINE[name as keyof typeof OUTLINE];

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`inline-block shrink-0 ${className}`}
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      // stroke-width is in viewBox units, so it must be scaled to hold a constant
      // 1.5px rendered weight — that is what keeps icons matching the hairline
      // rules and the body stroke rather than fattening up at larger sizes.
      strokeWidth={filled ? undefined : (1.5 * 24) / size}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {glyph}
    </svg>
  );
}
