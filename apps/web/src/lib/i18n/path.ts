import { defaultLocale, isLocale, type Locale } from "./config";

/** Prefix a site-relative path with the active locale. */
export function localePath(lang: Locale, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (clean === "/") return `/${lang}`;
  return `/${lang}${clean}`;
}

/** Strip a leading /en or /hi segment from a pathname. */
export function stripLocale(pathname: string): string {
  const parts = pathname.split("/");
  if (parts.length > 1 && isLocale(parts[1])) {
    const rest = "/" + parts.slice(2).join("/");
    return rest === "/" ? "/" : rest.replace(/\/$/, "") || "/";
  }
  return pathname;
}

/** Swap the locale segment of the current pathname. */
export function switchLocalePath(pathname: string, next: Locale): string {
  const bare = stripLocale(pathname);
  return localePath(next, bare === "/" ? "/" : bare);
}

export function localeFromPathname(pathname: string): Locale {
  const segment = pathname.split("/")[1];
  return isLocale(segment) ? segment : defaultLocale;
}
