"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { localeFromPathname, switchLocalePath } from "@/lib/i18n/path";

export function LanguageToggle({
  labels,
}: {
  labels: { english: string; hindi: string };
}) {
  const pathname = usePathname() || "/en";
  const active = localeFromPathname(pathname);

  return (
    <div
      className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wide"
      role="navigation"
      aria-label="Language"
    >
      {locales.map((locale) => {
        const label = locale === "en" ? labels.english : labels.hindi;
        const href = switchLocalePath(pathname, locale as Locale);
        const isActive = active === locale;
        return (
          <Link
            key={locale}
            href={href}
            hrefLang={locale}
            className={`rounded-sm px-2 py-1 transition-colors ${
              isActive
                ? "bg-navy-950 text-white"
                : "text-ink/60 hover:text-navy-950"
            }`}
            aria-current={isActive ? "true" : undefined}
          >
            {locale === "hi" ? "हिं" : "EN"}
            <span className="sr-only">{label}</span>
          </Link>
        );
      })}
    </div>
  );
}
