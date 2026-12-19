/**
 * Locale configuration for Chronova's internationalisation.
 * Phase 1 pilot: English (default), Hindi, Spanish.
 */

export const locales = ["en", "hi", "es"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Native display names for the language switcher. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  hi: "हिन्दी",
  es: "Español",
};

/** Two-letter codes used for hreflang tags. */
export const localeHrefLang: Record<Locale, string> = {
  en: "en",
  hi: "hi",
  es: "es",
};

/** BCP-47 tags for Intl APIs that must follow the site locale. */
export const localeTag: Record<Locale, string> = {
  en: "en-US",
  hi: "hi-IN",
  es: "es-ES",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Prefix for a locale's routes; English lives at the root. */
export function localePrefix(locale: Locale): string {
  return locale === defaultLocale ? "" : `/${locale}`;
}

/**
 * Maps an app-absolute path ("/tools/") onto a locale.
 * English keeps the bare path; other locales get the prefix.
 */
export function localePath(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const bare = normalized === "/" ? "/" : normalized;
  if (locale === defaultLocale) return bare;
  return bare === "/" ? `/${locale}/` : `/${locale}${bare}`;
}

/** Detects the locale from a pathname like "/es/tools/". */
export function localeFromPath(pathname: string): Locale {
  const segment = pathname.split("/")[1];
  return isLocale(segment) ? segment : defaultLocale;
}

/** Removes a leading locale prefix ("/es/tools/" → "/tools/"). */
export function stripLocale(pathname: string): string {
  const segments = pathname.split("/");
  if (isLocale(segments[1] ?? "")) {
    const rest = segments.slice(2).join("/");
    return rest ? `/${rest}` : "/";
  }
  return pathname || "/";
}
