import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";

/**
 * The masthead lockup: the real mark plus the firm's name set in Fraunces.
 *
 * The mark is the supplied PNG, not a hand-redrawn SVG — a subtly wrong version
 * of a firm's identity is worse than no redraw at all. The decorative 3D
 * composition in the hero is a separate, clearly abstract piece.
 */
export function Logo({
  inverted = false,
  showWordmark = true,
  lang = "en",
  wordmark = "Indo Legal Services",
  size = "default",
}: {
  inverted?: boolean;
  showWordmark?: boolean;
  lang?: Locale;
  wordmark?: string;
  /** `mast` is the centred masthead treatment; `default` is the compact bar. */
  size?: "default" | "mast";
}) {
  const mast = size === "mast";

  return (
    <Link
      href={localePath(lang)}
      aria-label={`${wordmark} — home`}
      className={`group inline-flex items-center rounded-[1px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus ${
        mast ? "flex-col gap-sm text-center" : "gap-sm"
      }`}
    >
      <Image
        src={inverted ? "/logo-on-dark.png" : "/logo.png"}
        alt=""
        width={48}
        height={51}
        priority
        className={mast ? "h-11 w-auto md:h-14" : "h-9 w-auto md:h-10"}
      />
      {showWordmark ? (
        <span
          className={`font-display font-medium leading-none tracking-[-0.02em] ${
            mast
              ? "opsz-display text-2xl md:text-3xl"
              : "opsz-display-s hidden text-lg sm:inline"
          } ${inverted ? "text-on-ground" : "text-ink"}`}
        >
          {wordmark}
        </span>
      ) : null}
    </Link>
  );
}
