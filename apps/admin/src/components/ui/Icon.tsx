import type { SVGProps } from "react";

/**
 * The site's only icon source. Hand-drawn on a 24px grid, 1.5px stroke,
 * `currentColor`, round caps and joins — see design.md § Iconography.
 *
 * No emoji anywhere in the admin — not in nav labels, not in toasts, not in
 * empty states — and no icon library. Same 24px grid and 1.5px rendered stroke
 * as the public site so the two products share one drawing hand.
 *
 * This set carries CRUD and table affordances instead of the public site's
 * social marks, which is why the two files are not identical.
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
  "chevron-up": <path d="m6 14.5 6-6 6 6" />,
  "chevron-left": <path d="m14.5 6-6 6 6 6" />,
  "arrow-left": <path d="M20 12H4.5M10.5 5.5 4 12l6.5 6.5" />,
  "arrow-up": <path d="M12 20V4.5M5.5 11 12 4.5l6.5 6.5" />,
  "arrow-down": <path d="M12 4v15.5M18.5 13 12 19.5 5.5 13" />,
  pencil: (
    <>
      <path d="M4 20h4L19 9a2.5 2.5 0 0 0-3.5-3.5L4.5 16.5Z" />
      <path d="m14.5 6.5 3.5 3.5" />
    </>
  ),
  trash: (
    <>
      <path d="M4.5 6.5h15M9.5 6.5V4.75h5V6.5" />
      <path d="M6.5 6.5 7.5 20h9l1-13.5" />
      <path d="M10.5 10v6M13.5 10v6" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="1" />
      <circle cx="8.5" cy="9.5" r="1.6" />
      <path d="m3.5 17 5-5 4.5 4.5 3-3 4.5 4.5" />
    </>
  ),
  upload: <path d="M12 16V4.5M7.5 9 12 4.5 16.5 9M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16" />,
  eye: (
    <>
      <path d="M2.5 12S6 5.75 12 5.75 21.5 12 21.5 12 18 18.25 12 18.25 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  "eye-off": (
    <>
      <path d="M4 4.5 20 19.5" />
      <path d="M9.9 6.2A9.6 9.6 0 0 1 12 5.75c6 0 9.5 6.25 9.5 6.25a17 17 0 0 1-3.2 3.9M6.6 8.2A16.7 16.7 0 0 0 2.5 12S6 18.25 12 18.25c1.2 0 2.3-.2 3.3-.6" />
      <path d="M9.9 10.1a3 3 0 0 0 4.1 4.2" />
    </>
  ),
  "external-link": (
    <>
      <path d="M14 4.5h5.5V10" />
      <path d="M19.5 4.5 11 13" />
      <path d="M18 14.5v4A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6h4" />
    </>
  ),
  logout: (
    <>
      <path d="M9.5 20H5.5A1.5 1.5 0 0 1 4 18.5v-13A1.5 1.5 0 0 1 5.5 4h4" />
      <path d="M15.5 8 19.5 12l-4 4M19 12H9" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.75" />
      <path d="M4.75 20a7.25 7.25 0 0 1 14.5 0" />
    </>
  ),
  users: (
    <>
      <circle cx="9.5" cy="8" r="3.5" />
      <path d="M3 19.5a6.5 6.5 0 0 1 13 0" />
      <path d="M16 5a3.5 3.5 0 0 1 0 6.9M17.5 14.4A6.5 6.5 0 0 1 21 19.5" />
    </>
  ),
  gauge: (
    <>
      <path d="M4 17.5a9 9 0 1 1 16 0" />
      <path d="M12 13.5 15.5 10" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="2.75" />
      <path d="M12 3.5v2.2M12 18.3v2.2M20.5 12h-2.2M5.7 12H3.5M18.01 5.99l-1.56 1.56M7.55 16.45l-1.56 1.56M18.01 18.01l-1.56-1.56M7.55 7.55 5.99 5.99" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7.5" width="18" height="12" rx="1" />
      <path d="M8.5 7.5V5.75A1.25 1.25 0 0 1 9.75 4.5h4.5a1.25 1.25 0 0 1 1.25 1.25V7.5" />
      <path d="M3 12.5h18" />
    </>
  ),
  building: (
    <>
      <path d="M4 20V5.5A1.5 1.5 0 0 1 5.5 4h7A1.5 1.5 0 0 1 14 5.5V20" />
      <path d="M14 10h4.5A1.5 1.5 0 0 1 20 11.5V20M2.5 20h19" />
      <path d="M7 8h4M7 12h4M7 16h4" />
    </>
  ),
  "alert-triangle": (
    <>
      <path d="M12 4.5 21 19.5H3Z" />
      <path d="M12 10v4M12 16.75v.01" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5M12 7.75v.01" />
    </>
  ),
  filter: <path d="M4 6h16l-6.2 7.3V19L10.2 20v-6.7Z" />,
  "grip-vertical": (
    <>
      <path d="M9.5 6.5v.01M9.5 12v.01M9.5 17.5v.01M14.5 6.5v.01M14.5 12v.01M14.5 17.5v.01" />
    </>
  ),
  quote: <path d="M9.5 6c-2.7 1.6-4 3.9-4 7v5h5v-5h-2.5c0-2 .8-3.6 2.4-4.7Zm9 0c-2.7 1.6-4 3.9-4 7v5h5v-5H17c0-2 .8-3.6 2.4-4.7Z" />,
} as const;

export type IconName = keyof typeof OUTLINE;

type IconProps = Omit<SVGProps<SVGSVGElement>, "name"> & {
  name: IconName;
  /** Rendered size in px. The stroke is scaled so weight reads the same at any size. */
  size?: number;
  /** Accessible label. Omit for decorative icons — they are hidden from AT. */
  title?: string;
};

export function Icon({ name, size = 20, title, className = "", ...rest }: IconProps) {
  const glyph = OUTLINE[name];

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`inline-block shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      // stroke-width is in viewBox units, so it must be scaled to hold a constant
      // 1.5px rendered weight — that is what keeps icons matching the hairline
      // rules and the body stroke rather than fattening up at larger sizes.
      strokeWidth={(1.5 * 24) / size}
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
