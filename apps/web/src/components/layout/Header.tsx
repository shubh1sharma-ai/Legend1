"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { LanguageToggle } from "./LanguageToggle";
import { Logo } from "./Logo";
import type { Locale } from "@/lib/i18n/config";
import { localePath, stripLocale } from "@/lib/i18n/path";

type NavItem = { label: string; href: string };

export function Header({
  lang,
  phone,
  phoneHref,
  nav,
  labels,
  wordmark,
}: {
  lang: Locale;
  phone: string;
  phoneHref: string;
  nav: NavItem[];
  labels: {
    getInTouch: string;
    english: string;
    hindi: string;
  };
  wordmark: string;
}) {
  const pathname = usePathname();
  const barePath = stripLocale(pathname || "/");
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/95 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <Logo lang={lang} wordmark={wordmark} />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const itemBare = stripLocale(item.href);
            const active =
              barePath === itemBare || barePath.startsWith(`${itemBare}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  active ? "text-navy-950" : "text-ink/70 hover:text-navy-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <LanguageToggle labels={labels} />
          <a
            href={`tel:${phoneHref}`}
            className="text-sm font-medium text-ink/70 hover:text-navy-950"
          >
            {phone}
          </a>
          <Link
            href={localePath(lang, "/contact")}
            className="rounded-sm bg-brass-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brass-400"
          >
            {labels.getInTouch}
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageToggle labels={labels} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center text-navy-950"
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            <span className="relative block h-4 w-6">
              <span
                className={`absolute left-0 top-0 block h-px w-6 bg-current transition-transform ${
                  open ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 block h-px w-6 -translate-y-1/2 bg-current transition-opacity ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 block h-px w-6 bg-current transition-transform ${
                  open ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </Container>

      {open ? (
        <div className="border-t border-line/70 bg-paper lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-sm px-2 py-3 text-base font-medium text-ink/80 hover:bg-navy-950/5 hover:text-navy-950"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`tel:${phoneHref}`}
              onClick={() => setOpen(false)}
              className="mt-2 px-2 py-2 text-sm font-medium text-ink/70"
            >
              {phone}
            </a>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
