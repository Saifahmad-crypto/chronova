/**
 * Local-only calculation history shared by every tool page.
 * Stores recent input snapshots per tool path in localStorage, so a visitor
 * can restore an earlier calculation without any account or network call.
 */

export type HistoryEntry = {
  /** Bare tool path, e.g. "/world-clock/". */
  path: string;
  /** Epoch milliseconds when the snapshot was taken. */
  at: number;
  /** Short preview of the inputs / result for the list row. */
  summary: string;
  /** Form control values keyed by element id. */
  fields: Record<string, string>;
};

const HISTORY_KEY = "chronova-calc-history";
const MAX_PER_PATH = 6;
const MAX_TOTAL = 120;

function isEntry(value: unknown): value is HistoryEntry {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<HistoryEntry>;
  return (
    typeof item.path === "string" &&
    typeof item.at === "number" &&
    typeof item.summary === "string" &&
    Boolean(item.fields) &&
    typeof item.fields === "object"
  );
}

export function readHistory(): HistoryEntry[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isEntry).sort((a, b) => b.at - a.at);
  } catch {
    return [];
  }
}

function writeHistory(entries: HistoryEntry[]): void {
  try {
    if (entries.length === 0) window.localStorage.removeItem(HISTORY_KEY);
    else window.localStorage.setItem(HISTORY_KEY, JSON.stringify(entries.slice(0, MAX_TOTAL)));
  } catch {
    /* storage unavailable */
  }
}

export function getHistoryForPath(path: string): HistoryEntry[] {
  return readHistory().filter((entry) => entry.path === path).slice(0, MAX_PER_PATH);
}

/** Adds a snapshot, collapsing consecutive duplicates for the same path. */
export function addHistoryEntry(entry: HistoryEntry): void {
  const all = readHistory();
  const existing = all.filter((item) => item.path === entry.path).slice(0, MAX_PER_PATH);
  const rest = all.filter((item) => item.path !== entry.path);
  const last = existing[0];
  const fieldsKey = JSON.stringify(entry.fields);
  const nextForPath =
    last && JSON.stringify(last.fields) === fieldsKey
      ? [{ ...entry, at: last.at }, ...existing.slice(1)]
      : [entry, ...existing];
  writeHistory([...nextForPath.slice(0, MAX_PER_PATH), ...rest].sort((a, b) => b.at - a.at));
}

export function clearHistoryForPath(path: string): void {
  writeHistory(readHistory().filter((entry) => entry.path !== path));
}

/** Removes every saved calculation snapshot (all tools). */
export function clearHistory(): void {
  writeHistory([]);
}
