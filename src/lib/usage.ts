/**
 * Tool usage stats — counts how often each tool page is opened.
 * Local browser storage only; never leaves the device.
 */

export const TOOL_USAGE_KEY = "chronova-tool-usage";

export type ToolUsageEntry = {
  slug: string;
  name: string;
  count: number;
  lastVisitedAt: string;
};

function readAll(): Record<string, ToolUsageEntry> {
  try {
    if (typeof localStorage === "undefined") return {};
    const raw = localStorage.getItem(TOOL_USAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const result: Record<string, ToolUsageEntry> = {};
    for (const [slug, value] of Object.entries(parsed as Record<string, unknown>)) {
      const entry = value as Partial<ToolUsageEntry>;
      if (entry && typeof entry.count === "number") {
        result[slug] = {
          slug,
          name: typeof entry.name === "string" && entry.name ? entry.name : slug,
          count: entry.count,
          lastVisitedAt:
            typeof entry.lastVisitedAt === "string" ? entry.lastVisitedAt : new Date().toISOString(),
        };
      }
    }
    return result;
  } catch {
    return {};
  }
}

function writeAll(data: Record<string, ToolUsageEntry>): void {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(TOOL_USAGE_KEY, JSON.stringify(data));
  } catch {
    /* storage unavailable */
  }
}

/** Records one visit for a tool. Returns the updated stats. */
export function recordToolVisit(slug: string, name: string): ToolUsageEntry[] {
  const data = readAll();
  const existing = data[slug];
  data[slug] = {
    slug,
    name,
    count: (existing?.count ?? 0) + 1,
    lastVisitedAt: new Date().toISOString(),
  };
  writeAll(data);
  return getToolUsage();
}

/** Returns usage sorted by count (desc), most-used first. */
export function getToolUsage(): ToolUsageEntry[] {
  return Object.values(readAll()).sort((a, b) => b.count - a.count);
}

/** Clears all usage stats. */
export function clearToolUsage(): void {
  try {
    if (typeof localStorage !== "undefined") localStorage.removeItem(TOOL_USAGE_KEY);
  } catch {
    /* ignore */
  }
}

/** Restores a previously captured stats list (used by undo). */
export function restoreToolUsage(entries: ToolUsageEntry[]): void {
  const data: Record<string, ToolUsageEntry> = {};
  for (const entry of entries) {
    if (entry && typeof entry.slug === "string" && typeof entry.count === "number") {
      data[entry.slug] = entry;
    }
  }
  writeAll(data);
}
