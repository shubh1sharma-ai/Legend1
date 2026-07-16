import type { Dictionary } from "./dictionary-types";
import type { Locale } from "./config";
import { localePath } from "./path";

export function getPrimaryNav(lang: Locale, dict: Dictionary) {
  return [
    { label: dict.nav.about, href: localePath(lang, "/about") },
    { label: dict.nav.practiceAreas, href: localePath(lang, "/practice-areas") },
    { label: dict.nav.people, href: localePath(lang, "/people") },
    { label: dict.nav.insights, href: localePath(lang, "/insights") },
    { label: dict.nav.careers, href: localePath(lang, "/careers") },
    { label: dict.nav.contact, href: localePath(lang, "/contact") },
  ];
}

export function getFooterNav(lang: Locale, dict: Dictionary) {
  return [
    ...getPrimaryNav(lang, dict),
    { label: dict.nav.notableMatters, href: localePath(lang, "/notable-matters") },
    { label: dict.nav.clients, href: localePath(lang, "/clients") },
    { label: dict.nav.testimonials, href: localePath(lang, "/testimonials") },
    { label: dict.nav.gallery, href: localePath(lang, "/gallery") },
  ];
}

export function getLegalNav(lang: Locale, dict: Dictionary) {
  return [
    { label: dict.nav.privacy, href: localePath(lang, "/privacy-policy") },
    { label: dict.nav.terms, href: localePath(lang, "/terms-and-conditions") },
    { label: dict.nav.disclaimer, href: localePath(lang, "/disclaimer") },
  ];
}
