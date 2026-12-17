/**
 * Site-wide preferences stored in localStorage (no network, no accounts).
 * Shared by the header settings popover and tool pages.
 */

export type TimeFormatPref = "24" | "12";
export type WeekStartPref = "mon" | "sun";
export type DateFormatPref = "mdy" | "dmy" | "ymd";

export type SitePrefs = {
  timeFormat: TimeFormatPref;
  weekStart: WeekStartPref;
  dateFormat: DateFormatPref;
};

export const PREFS_KEY = "chronova-prefs";
export const PREFS_EVENT = "chronova:prefs";

export const DEFAULT_PREFS: SitePrefs = {
  timeFormat: "24",
  weekStart: "mon",
  dateFormat: "mdy",
};

function sanitize(raw: unknown): SitePrefs {
  const value = (raw && typeof raw === "object" ? raw : {}) as Partial<SitePrefs>;
  return {
    timeFormat: value.timeFormat === "12" ? "12" : "24",
    weekStart: value.weekStart === "sun" ? "sun" : "mon",
    dateFormat: value.dateFormat === "dmy" || value.dateFormat === "ymd" ? value.dateFormat : "mdy",
  };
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

/** Locale used for date formatting according to the date-format preference. */
export function dateLocalePref(pref: DateFormatPref = getPrefs().dateFormat): string {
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
