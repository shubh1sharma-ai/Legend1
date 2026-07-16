export const locales = ["en", "hi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const localeCookieName = "ils_locale";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
