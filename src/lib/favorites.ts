/**
 * Pinned / favourite tools stored only in this browser (localStorage).
 * No network, no account — same storage model as recents and preferences.
 */

const FAVORITES_KEY = "chronova-favorite-tools";
export const FAVORITES_EVENT = "chronova:favorites";
const MAX_FAVORITES = 12;

export function normalizeFavoritePath(path: string): string {
  let clean = (path || "/").split("?")[0].split("#")[0];
  if (!clean.startsWith("/")) clean = `/${clean}`;
  if (!clean.endsWith("/")) clean = `${clean}/`;
  return clean;
}

export function getFavoriteHrefs(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is string => typeof item === "string")
      .map(normalizeFavoritePath);
  } catch {
    return [];
  }
}

export function isFavoriteHref(href: string): boolean {
  const target = normalizeFavoritePath(href);
  return getFavoriteHrefs().includes(target);
}

function persist(list: string[]): void {
  try {
    if (list.length === 0) window.localStorage.removeItem(FAVORITES_KEY);
    else window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new CustomEvent(FAVORITES_EVENT, { detail: list }));
}

export function setFavoriteHref(href: string, favorite: boolean): boolean {
  const target = normalizeFavoritePath(href);
  const list = getFavoriteHrefs();
  const has = list.includes(target);
  if (favorite && !has) {
    persist([target, ...list].slice(0, MAX_FAVORITES));
    return true;
  }
  if (!favorite && has) {
    persist(list.filter((item) => item !== target));
    return false;
  }
  return has;
}

export function toggleFavoriteHref(href: string): boolean {
  return setFavoriteHref(href, !isFavoriteHref(href));
}

export function clearFavoriteHrefs(): void {
  persist([]);
}
