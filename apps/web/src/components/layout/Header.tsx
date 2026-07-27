"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import type { Locale } from "@/lib/i18n/config";
import { localePath, stripLocale } from "@/lib/i18n/path";
import { LanguageToggle } from "./LanguageToggle";
import { Logo } from "./Logo";

type NavItem = { label: string; href: string };
type AreaLink = { slug: string; name: string; category: string };

/**
 * N6 · Newspaper masthead.
 *
 * Three stacked rows — issue line, wordmark, nav — closed by a double rule. Only
 * the nav row is sticky, so the wordmark scrolls away and the link row becomes a
 * running head. That is how a broadsheet behaves, and it avoids the morphing
 * sticky bar (N10) that every other site now ships.
 *
 * Practice Areas gets a disclosure panel rather than a link: twelve practice
 * groups cannot live in a flat row, and burying them one level down costs the
 * firm its most navigated content.
 */
export function Header({
  lang,
  phone,
  phoneHref,
  city,
  nav,
  labels,
  wordmark,
  practiceAreas,
}: {
  lang: Locale;
  phone: string;
  phoneHref: string;
  city: string;
  nav: NavItem[];
  labels: {
    getInTouch: string;
    english: string;
    hindi: string;
    menu: string;
    close: string;
    practiceAreas: string;
    viewAllPracticeAreas: string;
    corporate: string;
    disputes: string;
    established: string;
  };
  wordmark: string;
  practiceAreas: AreaLink[];
}) {
  const pathname = usePathname() || "/";
  const barePath = stripLocale(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Any navigation closes both surfaces — without this the disclosure panel
  // survives a client-side route change and hangs over the new page.
  //
  // Adjusted during render rather than in an effect: React re-runs this
  // component immediately with the corrected state and never commits the stale
  // open menu to the DOM, so there is no flash and no cascading render.
  const [renderedPath, setRenderedPath] = useState(pathname);
  if (pathname !== renderedPath) {
    setRenderedPath(pathname);
    setMobileOpen(false);
    setPanelOpen(false);
  }

  // Escape closes the panel and returns focus to its trigger.
  useEffect(() => {
    if (!panelOpen && !mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (panelOpen) {
        setPanelOpen(false);
        triggerRef.current?.focus();
      }
      setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [panelOpen, mobileOpen]);

  // Click-away for the disclosure panel.
  useEffect(() => {
    if (!panelOpen) return;
    const onDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
      setPanelOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [panelOpen]);

  const isActive = (href: string) => {
    const bare = stripLocale(href);
    return barePath === bare || barePath.startsWith(`${bare}/`);
  };

  const corporate = practiceAreas.filter((a) => a.category !== "Disputes & Regulatory");
  const disputes = practiceAreas.filter((a) => a.category === "Disputes & Regulatory");

  const navLinkClass = (active: boolean) =>
    `relative whitespace-nowrap py-xs text-sm transition-colors duration-[120ms] ease-out ` +
    `focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus ` +
    (active ? "text-ink" : "text-ink-2 hover:text-ink");

  return (
    <header className="relative bg-paper">
      {/* ── Issue line ─────────────────────────────────────────────────── */}
      <div className="border-b border-rule">
        <Container className="flex h-9 items-center justify-between gap-md">
          <p className="hidden font-outlier text-xs uppercase tracking-[0.14em] text-ink-3 sm:block">
            {city}
            <span className="mx-xs text-rule-strong">·</span>
            {labels.established}
          </p>
          <div className="flex items-center gap-md">
            <a
              href={`tel:${phoneHref}`}
              className="inline-flex items-center gap-2xs font-outlier text-xs tracking-[0.06em] text-ink-2 transition-colors hover:text-accent-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            >
              <Icon name="phone" size={13} />
              <span className="tnum">{phone}</span>
            </a>
            <span className="hidden h-3 w-px bg-rule sm:block" />
            <LanguageToggle labels={labels} />
          </div>
        </Container>
      </div>

      {/* ── Wordmark ───────────────────────────────────────────────────── */}
      <Container className="flex items-center justify-between gap-md py-lg lg:justify-center lg:py-xl">
        <Logo lang={lang} wordmark={wordmark} size="mast" />

        {/* Mobile menu trigger — the wordmark row is the only row on small screens */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="site-menu"
          className="-mr-xs inline-flex h-11 min-w-11 items-center justify-center gap-2xs rounded-card px-xs text-ink transition-colors hover:bg-paper-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus lg:hidden"
        >
          <Icon name={mobileOpen ? "close" : "menu"} size={22} />
          <span className="font-outlier text-xs uppercase tracking-[0.14em]">
            {mobileOpen ? labels.close : labels.menu}
          </span>
        </button>
      </Container>

      {/* ── Nav row — sticks as a running head ─────────────────────────── */}
      <div className="sticky top-0 z-sticky hidden border-y border-rule bg-paper/95 backdrop-blur-sm lg:block">
        {/* the second line of the double rule */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[3px] h-px bg-rule" />
        <Container className="flex items-center justify-center gap-xl">
          {nav.map((item) => {
            const isPractice = stripLocale(item.href) === "/practice-areas";
            if (!isPractice) {
              return (
                <Link key={item.href} href={item.href} className={navLinkClass(isActive(item.href))}>
                  {item.label}
                  <Underline active={isActive(item.href)} />
                </Link>
              );
            }
            return (
              <button
                key={item.href}
                ref={triggerRef}
                type="button"
                onClick={() => setPanelOpen((open) => !open)}
                aria-expanded={panelOpen}
                aria-controls={panelId}
                className={`${navLinkClass(isActive(item.href))} inline-flex items-center gap-2xs`}
              >
                {item.label}
                <Icon
                  name="chevron-down"
                  size={14}
                  className={`transition-transform duration-[120ms] ease-out ${
                    panelOpen ? "rotate-180" : ""
                  }`}
                />
                <Underline active={isActive(item.href)} />
              </button>
            );
          })}
          <span className="h-3.5 w-px bg-rule" />
          <Link
            href={localePath(lang, "/contact")}
            className="whitespace-nowrap py-xs text-sm font-medium text-accent-deep underline decoration-1 underline-offset-[0.35em] transition-[text-decoration-thickness] duration-[120ms] ease-out hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          >
            {labels.getInTouch}
          </Link>
        </Container>

        {/* Practice-areas disclosure */}
        <div
          ref={panelRef}
          id={panelId}
          hidden={!panelOpen}
          className="absolute inset-x-0 top-full border-b border-rule bg-paper-3 shadow-raised"
        >
          <Container className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,14rem)] gap-xl py-xl">
            <PracticeColumn title={labels.corporate} lang={lang} areas={corporate} />
            <PracticeColumn title={labels.disputes} lang={lang} areas={disputes} />
            <div className="border-l border-rule pl-xl">
              <p className="font-display text-lg leading-snug text-ink opsz-display-s">
                {labels.viewAllPracticeAreas}
              </p>
              <Link
                href={localePath(lang, "/practice-areas")}
                className="mt-md inline-flex items-center gap-2xs text-sm font-medium text-accent-deep underline decoration-1 underline-offset-[0.35em] hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
              >
                {labels.practiceAreas}
                <Icon name="arrow-right" size={15} />
              </Link>
            </div>
          </Container>
        </div>
      </div>

      {/* ── Mobile menu ────────────────────────────────────────────────── */}
      <div
        id="site-menu"
        hidden={!mobileOpen}
        className="border-y border-rule bg-paper-3 lg:hidden"
      >
        <Container className="py-md">
          <ul>
            {nav.map((item) => (
              <li key={item.href} className="border-b border-rule last:border-b-0">
                <Link
                  href={item.href}
                  className={`flex min-h-[52px] items-center justify-between gap-md text-md ${
                    isActive(item.href) ? "text-ink" : "text-ink-2"
                  }`}
                >
                  {item.label}
                  <Icon name="arrow-right" size={16} className="text-ink-3" />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={localePath(lang, "/contact")}
            className="mt-lg inline-flex min-h-[44px] w-full items-center justify-center gap-xs rounded-card bg-accent px-lg text-sm font-medium text-accent-ink"
          >
            {labels.getInTouch}
            <Icon name="arrow-right" size={16} />
          </Link>
        </Container>
      </div>
    </header>
  );
}

/** The active-state marker. A drawn rule, not a colour change or a pill. */
function Underline({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute inset-x-0 -bottom-px h-[2px] origin-left bg-accent transition-transform duration-[220ms] ease-out ${
        active ? "scale-x-100" : "scale-x-0"
      }`}
    />
  );
}

function PracticeColumn({
  title,
  lang,
  areas,
}: {
  title: string;
  lang: Locale;
  areas: AreaLink[];
}) {
  return (
    <div>
      <p className="mb-md font-outlier text-xs uppercase tracking-[0.14em] text-accent-deep">
        {title}
      </p>
      <ul className="grid gap-2xs">
        {areas.map((area) => (
          <li key={area.slug}>
            <Link
              href={localePath(lang, `/practice-areas/${area.slug}`)}
              className="block py-2xs text-sm text-ink-2 transition-colors duration-[120ms] ease-out hover:text-accent-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              {area.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
