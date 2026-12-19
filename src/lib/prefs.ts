/**
 * Site-wide preferences stored in localStorage (no network, no accounts).
 * Shared by the header settings popover and tool pages.
 */

import { defaultLocale, localeFromPath, localeTag, type Locale } from "../i18n/config.ts";

export type TimeFormatPref = "24" | "12";
export type WeekStartPref = "mon" | "sun";
export type DateFormatPref = "mdy" | "dmy" | "ymd";
export type AccentPref = "blue" | "violet" | "emerald" | "rose" | "amber" | "default";
export type FontSizePref = "sm" | "md" | "lg";

export type SitePrefs = {
  timeFormat: TimeFormatPref;
  weekStart: WeekStartPref;
  dateFormat: DateFormatPref;
  accent: AccentPref;
  fontSize: FontSizePref;
  highContrast: boolean;
  reduceMotion: boolean;
};

export const PREFS_KEY = "chronova-prefs";
export const PREFS_EVENT = "chronova:prefs";

export const DEFAULT_PREFS: SitePrefs = {
  timeFormat: "24",
  weekStart: "mon",
  dateFormat: "mdy",
  accent: "default",
  fontSize: "md",
  highContrast: false,
  reduceMotion: false,
};

/** Accent presets → light/dark token overrides applied via `html[data-accent]`. */
export const ACCENT_PRESETS: Record<AccentPref, { label: string; swatch: string }> = {
  default: { label: "Blue", swatch: "#2563eb" },
  violet: { label: "Violet", swatch: "#7c3aed" },
  emerald: { label: "Emerald", swatch: "#059669" },
  rose: { label: "Rose", swatch: "#e11d48" },
  amber: { label: "Amber", swatch: "#d97706" },
  blue: { label: "Indigo", swatch: "#4f46e5" },
};

function sanitize(raw: unknown): SitePrefs {
  const value = (raw && typeof raw === "object" ? raw : {}) as Partial<SitePrefs>;
  return {
    timeFormat: value.timeFormat === "12" ? "12" : "24",
    weekStart: value.weekStart === "sun" ? "sun" : "mon",
    dateFormat: value.dateFormat === "dmy" || value.dateFormat === "ymd" ? value.dateFormat : "mdy",
    accent: typeof value.accent === "string" && value.accent in ACCENT_PRESETS ? (value.accent as AccentPref) : "default",
    fontSize: value.fontSize === "sm" || value.fontSize === "lg" ? value.fontSize : "md",
    highContrast: value.highContrast === true,
    reduceMotion: value.reduceMotion === true,
  };
}

/**
 * Applies appearance prefs to <html> (accent, font size, contrast, motion).
 * Safe to call repeatedly; idempotent.
 */
export function applyAppearance(prefs: SitePrefs = getPrefs()): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.accent = prefs.accent;
  root.dataset.fontSize = prefs.fontSize;
  root.classList.toggle("contrast-high", prefs.highContrast);
  root.classList.toggle("reduce-motion", prefs.reduceMotion);
}

/** Persists a tool-specific state snippet (localStorage only, never leaves the device). */
export function saveToolState(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}

/** Loads a tool-specific state snippet, returning null if missing or malformed. */
export function loadToolState<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function clearToolState(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

export function getPrefs(): SitePrefs {
  try {
    if (typeof localStorage === "undefined") return { ...DEFAULT_PREFS };
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    return sanitize(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function savePrefs(patch: Partial<SitePrefs>): SitePrefs {
  const next = sanitize({ ...getPrefs(), ...patch });
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem(PREFS_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent<SitePrefs>(PREFS_EVENT, { detail: next }));
  }
  return next;
}

/** Subscribe to preference changes; auto-removes with the given AbortSignal. */
export function onPrefsChange(handler: (prefs: SitePrefs) => void, signal?: AbortSignal): void {
  window.addEventListener(
    PREFS_EVENT,
    (event) => {
      const detail = (event as CustomEvent<SitePrefs>).detail;
      handler(detail ? sanitize(detail) : getPrefs());
    },
    signal ? { signal } : undefined,
  );
}

export function weekStartsOnPref(): 0 | 1 {
  return getPrefs().weekStart === "sun" ? 0 : 1;
}

/** Locale of the current page URL (client-side; tests/SSR fall back to English). */
function siteLocale(): Locale {
  if (typeof location === "undefined") return defaultLocale;
  return localeFromPath(location.pathname);
}

/** BCP-47 tag for Intl APIs that must follow the current page's locale. */
export function siteLocaleTag(): string {
  const locale = typeof document !== "undefined" ? document.body?.dataset.locale : undefined;
  return localeTag[locale as Locale] ?? localeTag[defaultLocale];
}

/** Locale used for date formatting according to the date-format preference. */
export function dateLocalePref(pref: DateFormatPref = getPrefs().dateFormat): string {
  const site = siteLocale();
  if (site !== defaultLocale) {
    // The site language wins; the ISO (ymd) preference keeps its canonical order.
    return pref === "ymd" ? "en-CA" : localeTag[site];
  }
  if (pref === "dmy") return "en-GB";
  if (pref === "ymd") return "en-CA";
  return "en-US";
}

/** Normalises date options so the ISO preference renders numeric YYYY-MM-DD. */
export function applyDatePrefOptions(options: Intl.DateTimeFormatOptions): Intl.DateTimeFormatOptions {
  const pref = getPrefs().dateFormat;
  if (pref !== "ymd") return options;
  const next: Intl.DateTimeFormatOptions = { ...options };
  if (next.month) next.month = "2-digit";
  if (next.day) next.day = "2-digit";
  return next;
}

/** Formats an instant with the site date-format preference applied. */
export function formatSiteDate(
  date: Date | number,
  options: Intl.DateTimeFormatOptions,
): string {
  const pref = getPrefs().dateFormat;
  return new Intl.DateTimeFormat(dateLocalePref(pref), applyDatePrefOptions(options)).format(date);
}
