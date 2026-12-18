/** Recently used tools, stored locally in the browser. */

export const RECENTS_KEY = "chronova-recent-tools";
export const RECENTS_EVENT = "chronova:recents";
const MAX_RECENTS = 5;

export function normalizePath(path: string): string {
  const cleaned = path.replace(/\/+$/, "");
  return cleaned === "" ? "/" : cleaned;
}

export function getRecentHrefs(): string[] {
  try {
    const raw = localStorage.getItem(RECENTS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is string => typeof item === "string" && item.startsWith("/"))
      .slice(0, MAX_RECENTS);
  } catch {
    return [];
  }
}

export function recordRecentHref(href: string): boolean {
  const normalized = normalizePath(href);
  if (!normalized || normalized === "/") return false;
  const next = [normalized, ...getRecentHrefs().filter((item) => normalizePath(item) !== normalized)].slice(
    0,
    MAX_RECENTS,
  );
  try {
    localStorage.setItem(RECENTS_KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  window.dispatchEvent(new CustomEvent<string[]>(RECENTS_EVENT, { detail: next }));
  return true;
}

export function clearRecentHrefs(): void {
  try {
    localStorage.removeItem(RECENTS_KEY);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent<string[]>(RECENTS_EVENT, { detail: [] }));
}

/** Restores a previously captured list (used by undo). */
export function setRecentHrefs(hrefs: string[]): void {
  const next = hrefs.map(normalizePath).slice(0, MAX_RECENTS);
  try {
    localStorage.setItem(RECENTS_KEY, JSON.stringify(next));
  } catch {
    return;
  }
  window.dispatchEvent(new CustomEvent<string[]>(RECENTS_EVENT, { detail: next }));
}
