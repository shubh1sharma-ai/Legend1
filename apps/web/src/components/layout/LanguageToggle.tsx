"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { localeFromPathname, switchLocalePath } from "@/lib/i18n/path";

/**
 * EN / हिं, set as a single ruled pair rather than two loose buttons.
 *
 * The inactive locale is a real link to the equivalent page, not a client-side
 * state toggle — so it is crawlable, `hrefLang` is honest, and the choice
 * survives a hard refresh via the locale cookie that proxy.ts reads.
 */
export function LanguageToggle({
  labels,
  invert = false,
}: {
  labels: { english: string; hindi: string };
  invert?: boolean;
}) {
  const pathname = usePathname() || "/en";
  const active = localeFromPathname(pathname);

  return (
    <div
      className={`inline-flex items-center rounded-card border ${
        invert ? "border-on-ground-rule" : "border-rule"
      }`}
      role="group"
      aria-label="Language"
    >
      {locales.map((locale) => {
        const isActive = active === locale;
        return (
          <Link
            key={locale}
            href={switchLocalePath(pathname, locale as Locale)}
            hrefLang={locale}
            aria-current={isActive ? "true" : undefined}
            className={`px-xs py-[3px] font-outlier text-xs tracking-[0.1em] transition-colors duration-[120ms] ease-out first:rounded-l-card last:rounded-r-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${
              isActive
                ? "bg-ink text-paper"
                : invert
                  ? "text-on-ground-2 hover:text-on-ground"
                  : "text-ink-3 hover:text-ink"
            }`}
          >
            {locale === "hi" ? "हिं" : "EN"}
            <span className="sr-only">
              {locale === "hi" ? labels.hindi : labels.english}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
