export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Path with its locale prefix: localePath("es", "/projects") → "/es/projects". */
export function localePath(locale: Locale, path = "/") {
  return `/${locale}${path === "/" ? "" : path}`;
}

/** Cookie that remembers the language the visitor picked. */
export const LOCALE_COOKIE = "lang";
