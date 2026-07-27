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
  size?: "default" | "mast";
}) {
  return (
    <Link
      href={localePath(lang)}
      aria-label={`${wordmark} — home`}
      className="group inline-flex items-center gap-sm md:gap-md rounded-[1px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
    >
      <Image
        src={inverted ? "/logo-on-dark.png" : "/logo.png"}
        alt=""
        width={40}
        height={43}
        priority
        className="h-8 w-auto md:h-9 transition-transform duration-200 group-hover:scale-[1.03]"
      />
      {showWordmark ? (
        <span
          className={`font-display font-medium leading-none tracking-[-0.02em] text-lg sm:text-xl md:text-2xl ${
            inverted ? "text-on-ground" : "text-ink"
          }`}
        >
          {wordmark}
        </span>
      ) : null}
    </Link>
  );
}
