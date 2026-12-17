/**
 * User-defined custom holidays stored locally in the browser.
 * Used by Holiday Finder, Long Weekend Finder and Business Days Calculator.
 */

export type CustomHoliday = {
  id: string;
  date: string; // YYYY-MM-DD
  name: string;
};

export const CUSTOM_HOLIDAYS_KEY = "chronova-custom-holidays";
export const CUSTOM_HOLIDAYS_EVENT = "chronova:custom-holidays";

function storage(): Storage | null {
  try {
    return typeof localStorage !== "undefined" ? localStorage : null;
  } catch {
    return null;
  }
}

export function loadCustomHolidays(): CustomHoliday[] {
  const store = storage();
  if (!store) return [];
  try {
    const raw = store.getItem(CUSTOM_HOLIDAYS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is CustomHoliday =>
          Boolean(item) &&
          typeof item === "object" &&
          typeof (item as CustomHoliday).id === "string" &&
          typeof (item as CustomHoliday).date === "string" &&
          typeof (item as CustomHoliday).name === "string",
      )
      .map((item) => ({ id: item.id, date: item.date, name: item.name.slice(0, 80) }));
  } catch {
    return [];
  }
}

function emitChange(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(CUSTOM_HOLIDAYS_EVENT));
}

export function saveCustomHolidays(list: CustomHoliday[]): void {
  const store = storage();
  if (!store) return;
  try {
    const sorted = [...list]
      .sort((a, b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name))
      .slice(0, 200);
    if (sorted.length === 0) store.removeItem(CUSTOM_HOLIDAYS_KEY);
    else store.setItem(CUSTOM_HOLIDAYS_KEY, JSON.stringify(sorted));
  } catch {
    /* storage unavailable */
  }
  emitChange();
}

export function addCustomHoliday(date: string, name: string): CustomHoliday | null {
  const trimmed = name.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !trimmed) return null;
  const list = loadCustomHolidays();
  if (list.some((item) => item.date === date && item.name.toLowerCase() === trimmed.toLowerCase())) {
    return null;
  }
  const entry: CustomHoliday = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    date,
    name: trimmed.slice(0, 80),
  };
  saveCustomHolidays([...list, entry]);
  return entry;
}

export function removeCustomHoliday(id: string): void {
  saveCustomHolidays(loadCustomHolidays().filter((item) => item.id !== id));
}

/** Custom holidays that fall in a given calendar year. */
export function customHolidaysForYear(year: number): CustomHoliday[] {
  const prefix = `${String(year).padStart(4, "0")}-`;
  return loadCustomHolidays().filter((item) => item.date.startsWith(prefix));
}
