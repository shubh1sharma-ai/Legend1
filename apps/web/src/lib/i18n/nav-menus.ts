import type { Dictionary } from "./dictionary-types";
import type { Locale } from "./config";
import { localePath } from "./path";

export type NavMenuLink = {
  label: string;
  href: string;
  description?: string;
};

export type PrimaryNavEntry = {
  label: string;
  href: string;
  /** When set, desktop nav shows a preview list on hover / focus. */
  menuId?: "about" | "insights";
};

export function getPrimaryNav(lang: Locale, dict: Dictionary): PrimaryNavEntry[] {
  return [
    { label: dict.nav.about, href: localePath(lang, "/about"), menuId: "about" },
    { label: dict.nav.practiceAreas, href: localePath(lang, "/practice-areas"), menuId: undefined },
    { label: dict.nav.insights, href: localePath(lang, "/insights"), menuId: "insights" },
    { label: dict.nav.contact, href: localePath(lang, "/contact") },
  ];
}

export function getNavMenuLinks(
  lang: Locale,
  dict: Dictionary,
  menuId: "about" | "insights"
): NavMenuLink[] {
  const p = dict.navMenu;
  if (menuId === "about") {
    return [
      { label: dict.nav.about, href: localePath(lang, "/about"), description: p.about },
      { label: dict.nav.people, href: localePath(lang, "/people"), description: p.people },
      { label: dict.nav.clients, href: localePath(lang, "/clients"), description: p.clients },
      {
        label: dict.nav.testimonials,
        href: localePath(lang, "/testimonials"),
        description: p.testimonials,
      },
      {
        label: dict.nav.notableMatters,
        href: localePath(lang, "/notable-matters"),
        description: p.notableMatters,
      },
      { label: dict.nav.gallery, href: localePath(lang, "/gallery"), description: p.gallery },
    ];
  }
  return [
    { label: dict.nav.insights, href: localePath(lang, "/insights"), description: p.insights },
    { label: dict.nav.careers, href: localePath(lang, "/careers"), description: p.careers },
  ];
}

/** Full site map for mobile drawer (flat + grouped). */
export function getMobileNavGroups(lang: Locale, dict: Dictionary) {
  return [
    { title: dict.nav.about, links: getNavMenuLinks(lang, dict, "about") },
    {
      title: dict.nav.practiceAreas,
      href: localePath(lang, "/practice-areas"),
      links: [],
    },
    { title: dict.nav.insights, links: getNavMenuLinks(lang, dict, "insights") },
    {
      title: dict.nav.contact,
      links: [{ label: dict.nav.contact, href: localePath(lang, "/contact") }],
    },
  ];
}