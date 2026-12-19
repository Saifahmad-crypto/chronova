/**
 * Privacy-friendly backup & restore for Chronova's local data.
 * Only keys owned by Chronova (prefixed "chronova") are exported or imported.
 */

export const BACKUP_APP = "chronova-backup";
export const BACKUP_VERSION = 1;
export const BACKUP_PREFIX = "chronova";

export type BackupPayload = {
  app: typeof BACKUP_APP;
  version: number;
  exportedAt: string;
  data: Record<string, string>;
};

/** Stable error codes — callers map them to localized copy. */
export type BackupErrorCode =
  | "invalidJson"
  | "unknownFormat"
  | "notChronova"
  | "newerVersion"
  | "noData"
  | "noSettings";

export type BackupParseResult =
  | { ok: true; payload: BackupPayload; entryCount: number }
  | { ok: false; code: BackupErrorCode };

/** Collects all Chronova-owned localStorage entries. */
export function collectBackup(storage: Storage | null = safeStorage()): BackupPayload {
  const data: Record<string, string> = {};
  if (storage) {
    for (let index = 0; index < storage.length; index += 1) {
      const key = storage.key(index);
      if (!key || !key.toLowerCase().startsWith(BACKUP_PREFIX)) continue;
      const value = storage.getItem(key);
      if (value !== null) data[key] = value;
    }
  }
  const sorted = Object.fromEntries(Object.entries(data).sort(([a], [b]) => a.localeCompare(b)));
  return {
    app: BACKUP_APP,
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    data: sorted,
  };
}

export function serializeBackup(payload: BackupPayload): string {
  return `${JSON.stringify(payload, null, 2)}\n`;
}

/** Validates a backup JSON string before anything is written. */
export function parseBackup(text: string): BackupParseResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, code: "invalidJson" };
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return { ok: false, code: "unknownFormat" };
  }
  const candidate = parsed as Partial<BackupPayload>;
  if (candidate.app !== BACKUP_APP) {
    return { ok: false, code: "notChronova" };
  }
  if (typeof candidate.version !== "number" || candidate.version > BACKUP_VERSION) {
    return { ok: false, code: "newerVersion" };
  }
  if (!candidate.data || typeof candidate.data !== "object" || Array.isArray(candidate.data)) {
    return { ok: false, code: "noData" };
  }
  const data: Record<string, string> = {};
  for (const [key, value] of Object.entries(candidate.data as Record<string, unknown>)) {
    if (!key.toLowerCase().startsWith(BACKUP_PREFIX)) continue;
    if (typeof value !== "string") continue;
    data[key] = value;
  }
  const entryCount = Object.keys(data).length;
  if (entryCount === 0) {
    return { ok: false, code: "noSettings" };
  }
  return {
    ok: true,
    payload: {
      app: BACKUP_APP,
      version: candidate.version,
      exportedAt: typeof candidate.exportedAt === "string" ? candidate.exportedAt : new Date().toISOString(),
      data,
    },
    entryCount,
  };
}

/**
 * Writes backup entries back into localStorage. Only Chronova keys are touched;
 * existing Chronova keys not present in the backup are left alone unless
 * `replace` is true.
 */
export function applyBackup(
  payload: BackupPayload,
  options: { replace?: boolean; storage?: Storage | null } = {},
): number {
  const storage = options.storage ?? safeStorage();
  if (!storage) return 0;
  if (options.replace) {
    const existing: string[] = [];
    for (let index = 0; index < storage.length; index += 1) {
      const key = storage.key(index);
      if (key && key.toLowerCase().startsWith(BACKUP_PREFIX)) existing.push(key);
    }
    for (const key of existing) storage.removeItem(key);
  }
  let count = 0;
  for (const [key, value] of Object.entries(payload.data)) {
    if (!key.toLowerCase().startsWith(BACKUP_PREFIX)) continue;
    try {
      storage.setItem(key, value);
      count += 1;
    } catch {
      /* quota or unavailable storage */
    }
  }
  return count;
}

/** Summarises the number of stored Chronova entries (for UI status). */
export function countLocalEntries(): number {
  const storage = safeStorage();
  if (!storage) return 0;
  let count = 0;
  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index);
    if (key && key.toLowerCase().startsWith(BACKUP_PREFIX)) count += 1;
  }
  return count;
}

function safeStorage(): Storage | null {
  try {
    return typeof localStorage !== "undefined" ? localStorage : null;
  } catch {
    return null;
  }
}
