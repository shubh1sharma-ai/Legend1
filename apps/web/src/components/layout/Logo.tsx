import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";

export function Logo({
  inverted = false,
  showWordmark = true,
  lang = "en",
  wordmark = "Indo Legal Services",
}: {
  inverted?: boolean;
  showWordmark?: boolean;
  lang?: Locale;
  wordmark?: string;
}) {
  return (
    <Link
      href={localePath(lang)}
      className="flex items-center gap-3"
      aria-label={`${wordmark} — Home`}
    >
      <Image
        src={inverted ? "/logo-on-dark.png" : "/logo.png"}
        alt={wordmark}
        width={48}
        height={51}
        className="h-10 w-auto md:h-11"
        priority
      />
      {showWordmark ? (
        <span
          className={`hidden font-serif text-lg font-semibold tracking-tight sm:inline md:text-xl ${
            inverted ? "text-white" : "text-navy-950"
          }`}
        >
          {wordmark}
        </span>
      ) : null}
    </Link>
  );
}
