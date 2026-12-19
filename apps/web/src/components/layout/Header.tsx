"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import type { Locale } from "@/lib/i18n/config";
import type { NavMenuLink } from "@/lib/i18n/nav-menus";
import { localePath, stripLocale } from "@/lib/i18n/path";
import { LanguageToggle } from "./LanguageToggle";
import { Logo } from "./Logo";

type NavItem = { label: string; href: string; menuId?: "about" | "insights" };
type AreaLink = { slug: string; name: string; category: string };

type OpenMenu = "about" | "practice" | "insights" | null;

export function Header({
  lang,
  phone,
  phoneHref,
  email,
  city,
  nav,
  navMenus,
  labels,
  wordmark,
  practiceAreas,
}: {
  lang: Locale;
  phone: string;
  phoneHref: string;
  email: string;
  city: string;
  nav: NavItem[];
  navMenus: { about: NavMenuLink[]; insights: NavMenuLink[] };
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
    pagesInSection: string;
  };
  wordmark: string;
  practiceAreas: AreaLink[];
}) {
  const pathname = usePathname() || "/";
  const barePath = stripLocale(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const panelId = useId();
  const shellRef = useRef<HTMLDivElement>(null);

  const [renderedPath, setRenderedPath] = useState(pathname);
  if (pathname !== renderedPath) {
    setRenderedPath(pathname);
    setMobileOpen(false);
    setOpenMenu(null);
  }

  useEffect(() => {
    if (!openMenu && !mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenMenu(null);
      setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openMenu, mobileOpen]);

  useEffect(() => {
    if (!openMenu) return;
    const onDown = (event: MouseEvent) => {
      if (shellRef.current?.contains(event.target as Node)) return;
      setOpenMenu(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [openMenu]);

  const isActive = (href: string) => {
    const bare = stripLocale(href);
    return barePath === bare || barePath.startsWith(`${bare}/`);
  };

  const sectionActive = (links: NavMenuLink[]) =>
    links.some((link) => isActive(link.href));

  const corporate = practiceAreas.filter((a) => a.category !== "Disputes & Regulatory");
  const disputes = practiceAreas.filter((a) => a.category === "Disputes & Regulatory");

  const navLinkClass = (active: boolean) =>
    `relative whitespace-nowrap py-xs text-xs uppercase tracking-[0.08em] md:text-sm transition-colors duration-[120ms] ease-out ` +
    `focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus ` +
    (active ? "text-accent-deep font-semibold" : "text-ink-2 hover:text-ink");

  return (
    <header className="sticky top-0 z-sticky border-b border-rule bg-paper shadow-subtle">
      <div className="bg-ground py-2 text-xs text-on-ground-2">
        <Container className="flex flex-wrap items-center justify-between gap-sm">
          <div className="flex flex-wrap items-center gap-md font-outlier uppercase tracking-[0.12em]">
            <span>{city}</span>
            <span className="hidden text-on-ground-rule sm:inline">·</span>
            <span className="hidden sm:inline">{labels.established}</span>
          </div>

          <div className="flex flex-wrap items-center gap-md md:gap-lg">
            <a
              href={`tel:${phoneHref}`}
              className="inline-flex items-center gap-xs transition-colors hover:text-accent-lift focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            >
              <Icon name="phone" size={12} />
              <span className="tnum">{phone}</span>
            </a>
            <a
              href={`mailto:${email}`}
              className="hidden items-center gap-xs transition-colors hover:text-accent-lift focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus sm:inline-flex"
            >
              <Icon name="mail" size={12} />
              <span className="max-w-[14rem] truncate">{email}</span>
            </a>
            <span className="hidden h-3 w-px bg-on-ground-rule md:inline" />
            <LanguageToggle labels={labels} invert />
          </div>
        </Container>
      </div>

      <div ref={shellRef} onMouseLeave={() => setOpenMenu(null)}>
        <Container className="relative flex h-16 min-w-0 items-center justify-between gap-md lg:gap-xl py-xs">
          <div className="min-w-0 shrink">
            <Logo lang={lang} wordmark={wordmark} size="default" />
          </div>

          <nav className="hidden min-w-0 items-center gap-sm md:gap-md lg:gap-lg md:flex">
            {nav.map((item) => {
              const bare = stripLocale(item.href);
              const isPractice = bare === "/practice-areas";

              if (isPractice) {
                const active = isActive(item.href) || barePath.startsWith("/practice-areas");
                return (
                  <PracticeNavTrigger
                    key={item.href}
                    open={openMenu === "practice"}
                    onOpen={() => setOpenMenu("practice")}
                    label={item.label}
                    active={active}
                    navLinkClass={navLinkClass}
                    onClick={() => setOpenMenu((m) => (m === "practice" ? null : "practice"))}
                    ariaExpanded={openMenu === "practice"}
                    ariaControls={panelId}
                  />
                );
              }

              if (item.menuId === "about" || item.menuId === "insights") {
                const links = navMenus[item.menuId];
                const active = sectionActive(links);
                const id = item.menuId;
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setOpenMenu(id)}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenMenu((m) => (m === id ? null : id))}
                      className={`${navLinkClass(active || openMenu === id)} inline-flex items-center gap-2xs`}
                      aria-expanded={openMenu === id}
                    >
                      {item.label}
                      <Icon
                        name="chevron-down"
                        size={14}
                        className={`transition-transform duration-150 ${
                          openMenu === id ? "rotate-180" : ""
                        }`}
                      />
                      <Underline active={active} />
                    </button>

                    {openMenu === id ? (
                      <PagesDropdown links={links} onNavigate={() => setOpenMenu(null)} />
                    ) : null}
                  </div>
                );
              }

              return (
                <Link key={item.href} href={item.href} className={navLinkClass(isActive(item.href))}>
                  {item.label}
                  <Underline active={isActive(item.href)} />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-sm md:gap-md">
            <Link
              href={localePath(lang, "/contact")}
              className="hidden min-h-[44px] items-center gap-xs rounded-card bg-accent px-lg py-xs text-xs font-semibold uppercase tracking-wide text-accent-ink shadow-raised transition-all duration-200 hover:bg-accent-hover hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:inline-flex"
            >
              <span>{labels.getInTouch}</span>
              <Icon name="arrow-right" size={14} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="site-menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-card text-ink transition-colors hover:bg-paper-2 focus-visible:outline-2 focus-visible:outline-focus md:hidden"
            >
              <Icon name={mobileOpen ? "close" : "menu"} size={20} />
              <span className="sr-only">{mobileOpen ? labels.close : labels.menu}</span>
            </button>
          </div>
        </Container>

        {/* Practice-areas mega panel */}
        <div
          id={panelId}
          hidden={openMenu !== "practice"}
          className="absolute inset-x-0 top-full border-b border-rule bg-paper-3/95 backdrop-blur-md shadow-raised"
          onMouseEnter={() => setOpenMenu("practice")}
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
                className="mt-md inline-flex items-center gap-xs text-sm font-medium text-accent-deep hover:underline"
                onClick={() => setOpenMenu(null)}
              >
                {labels.practiceAreas}
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
          </Container>
        </div>
      </div>

      {/* Mobile menu with section previews */}
      <div
        id="site-menu"
        hidden={!mobileOpen}
        className="border-t border-rule bg-paper-3 md:hidden"
      >
        <Container className="py-md">
          <MobileSection
            title={nav.find((n) => n.menuId === "about")?.label ?? "About"}
            open={mobileSection === "about"}
            onToggle={() => setMobileSection((s) => (s === "about" ? null : "about"))}
            links={navMenus.about}
            isActive={isActive}
          />
          <MobileSection
            title={labels.practiceAreas}
            open={mobileSection === "practice"}
            onToggle={() => setMobileSection((s) => (s === "practice" ? null : "practice"))}
            links={practiceAreas.map((a) => ({
              label: a.name,
              href: localePath(lang, `/practice-areas/${a.slug}`),
            }))}
            isActive={isActive}
            footerHref={localePath(lang, "/practice-areas")}
            footerLabel={labels.viewAllPracticeAreas}
          />
          <MobileSection
            title={nav.find((n) => n.menuId === "insights")?.label ?? "Insights"}
            open={mobileSection === "insights"}
            onToggle={() => setMobileSection((s) => (s === "insights" ? null : "insights"))}
            links={navMenus.insights}
            isActive={isActive}
          />
          <Link
            href={localePath(lang, "/contact")}
            className="mt-md flex min-h-[48px] items-center justify-between border-t border-rule pt-md text-sm font-medium"
          >
            {nav.find((n) => stripLocale(n.href) === "/contact")?.label}
            <Icon name="arrow-right" size={14} />
          </Link>
          <Link
            href={localePath(lang, "/contact")}
            className="mt-md inline-flex min-h-[44px] w-full items-center justify-center gap-xs rounded-card bg-accent px-lg text-sm font-medium text-accent-ink"
          >
            {labels.getInTouch}
            <Icon name="arrow-right" size={16} />
          </Link>
        </Container>
      </div>
    </header>
  );
}

function PracticeNavTrigger({
  open,
  onOpen,
  onClick,
  label,
  active,
  navLinkClass,
  ariaExpanded,
  ariaControls,
}: {
  open: boolean;
  onOpen: () => void;
  onClick: () => void;
  label: string;
  active: boolean;
  navLinkClass: (active: boolean) => string;
  ariaExpanded: boolean;
  ariaControls: string;
}) {
  return (
    <div className="relative" onMouseEnter={onOpen}>
      <button
        type="button"
        onClick={onClick}
        aria-expanded={ariaExpanded}
        aria-controls={ariaControls}
        className={`${navLinkClass(active || open)} inline-flex items-center gap-2xs`}
      >
        {label}
        <Icon
          name="chevron-down"
          size={14}
          className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        />
        <Underline active={active} />
      </button>
    </div>
  );
}

/** Attorna-style dark list of pages in a section. */
function PagesDropdown({
  links,
  onNavigate,
}: {
  links: NavMenuLink[];
  onNavigate: () => void;
}) {
  return (
    <div className="absolute left-0 top-full z-dropdown pt-xs">
      <div className="min-w-[17rem] max-w-[20rem] border border-on-ground-rule bg-ground py-sm shadow-raised sm:min-w-[18rem]">
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onNavigate}
                className="group flex items-center justify-between gap-md px-md py-sm text-sm text-on-ground transition-colors hover:bg-ground-2 hover:text-accent-lift focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus"
              >
                <span>
                  <span className="font-medium">{link.label}</span>
                  {link.description ? (
                    <span className="mt-2xs block text-xs leading-snug text-on-ground-2 group-hover:text-on-ground">
                      {link.description}
                    </span>
                  ) : null}
                </span>
                <Icon name="chevron-right" size={14} className="shrink-0 text-on-ground-2" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MobileSection({
  title,
  links,
  open,
  onToggle,
  isActive,
  footerHref,
  footerLabel,
}: {
  title: string;
  links: NavMenuLink[];
  open: boolean;
  onToggle: () => void;
  isActive: (href: string) => boolean;
  footerHref?: string;
  footerLabel?: string;
}) {
  return (
    <div className="border-b border-rule">
      <button
        type="button"
        onClick={onToggle}
        className="flex min-h-[48px] w-full items-center justify-between text-sm font-medium text-ink"
        aria-expanded={open}
      >
        {title}
        <Icon name="chevron-down" size={16} className={open ? "rotate-180" : ""} />
      </button>
      {open ? (
        <ul className="pb-md pl-sm">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`flex min-h-[44px] flex-col justify-center py-2xs text-sm ${
                  isActive(link.href) ? "font-medium text-accent-deep" : "text-ink-2"
                }`}
              >
                {link.label}
                {link.description ? (
                  <span className="text-xs text-ink-3">{link.description}</span>
                ) : null}
              </Link>
            </li>
          ))}
          {footerHref && footerLabel ? (
            <li className="mt-2xs">
              <Link href={footerHref} className="text-sm font-medium text-accent-deep">
                {footerLabel}
              </Link>
            </li>
          ) : null}
        </ul>
      ) : null}
    </div>
  );
}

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