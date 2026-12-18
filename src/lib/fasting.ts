/**
 * Intermittent fasting tracker logic.
 * Pure calculation helpers — state is stored in localStorage by the page.
 */

export type FastingMethod = "16:8" | "18:6" | "20:4" | "omad" | "custom";

export const FASTING_METHODS: Record<FastingMethod, { label: string; fastHours: number; eatHours: number }> = {
  "16:8": { label: "16:8", fastHours: 16, eatHours: 8 },
  "18:6": { label: "18:6", fastHours: 18, eatHours: 6 },
  "20:4": { label: "20:4", fastHours: 20, eatHours: 4 },
  omad: { label: "OMAD (23:1)", fastHours: 23, eatHours: 1 },
  custom: { label: "Custom", fastHours: 16, eatHours: 8 },
};

export type FastingSession = {
  id: string;
  startedAt: string; // ISO string
  endedAt: string | null; // ISO string
  method: FastingMethod;
  customFastHours?: number;
};

export type FastingLog = {
  date: string; // YYYY-MM-DD
  fastHours: number;
  completed: boolean;
};

export const FASTING_STORAGE_KEY = "chronova-fasting-sessions";
export const FASTING_LOG_KEY = "chronova-fasting-log";

function isoDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function nowIso(): string {
  return new Date().toISOString();
}

export function createSession(method: FastingMethod, customFastHours?: number): FastingSession {
  return {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    startedAt: nowIso(),
    endedAt: null,
    method,
    customFastHours,
  };
}

export function getTargetHours(session: FastingSession): number {
  if (session.method === "custom" && session.customFastHours) {
    return session.customFastHours;
  }
  return FASTING_METHODS[session.method].fastHours;
}

export function elapsedHours(startedAt: string, now: Date = new Date()): number {
  return (now.getTime() - new Date(startedAt).getTime()) / 3600_000;
}

export function remainingHours(session: FastingSession, now: Date = new Date()): number {
  const target = getTargetHours(session);
  const elapsed = elapsedHours(session.startedAt, now);
  return Math.max(0, target - elapsed);
}

export function progressPercent(session: FastingSession, now: Date = new Date()): number {
  const target = getTargetHours(session);
  const elapsed = elapsedHours(session.startedAt, now);
  return Math.min(100, Math.max(0, (elapsed / target) * 100));
}

export function isCompleted(session: FastingSession, now: Date = new Date()): boolean {
  return remainingHours(session, now) <= 0;
}

export function formatHours(hours: number): string {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  if (h > 0 && m > 0) return `${h}h ${m}m`;
  if (h > 0) return `${h}h`;
  return `${m}m`;
}

export function loadSessions(): FastingSession[] {
  if (typeof localStorage === "undefined") return [];
  try {
    const raw = localStorage.getItem(FASTING_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is FastingSession =>
        typeof item === "object" && item !== null && typeof item.id === "string" && typeof item.startedAt === "string",
    );
  } catch {
    return [];
  }
}

export function saveSessions(sessions: FastingSession[]): void {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(FASTING_STORAGE_KEY, JSON.stringify(sessions.slice(-500)));
  } catch {
    /* ignore */
  }
}

export function endSession(sessions: FastingSession[], id: string, endedAt: string = nowIso()): FastingSession[] {
  return sessions.map((session) => {
    if (session.id === id && session.endedAt === null) {
      return { ...session, endedAt };
    }
    return session;
  });
}

export function loadLog(): FastingLog[] {
  if (typeof localStorage === "undefined") return [];
  try {
    const raw = localStorage.getItem(FASTING_LOG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is FastingLog =>
        typeof item === "object" && item !== null && typeof item.date === "string" && typeof item.fastHours === "number",
    );
  } catch {
    return [];
  }
}

export function saveLog(log: FastingLog[]): void {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(FASTING_LOG_KEY, JSON.stringify(log.slice(-365)));
  } catch {
    /* ignore */
  }
}

/** Compute weekly summary from completed sessions. */
export function weeklySummary(sessions: FastingSession[]): { days: number; totalHours: number; averageHours: number } {
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 3600_000);
  const completed = sessions.filter((s) => s.endedAt && new Date(s.endedAt!) >= weekAgo);
  const dates = new Set(completed.map((s) => new Date(s.endedAt!).toDateString()));
  const totalHours = completed.reduce((sum, s) => sum + elapsedHours(s.startedAt, new Date(s.endedAt!)), 0);
  return {
    days: dates.size,
    totalHours: Math.round(totalHours * 10) / 10,
    averageHours: completed.length > 0 ? Math.round((totalHours / completed.length) * 10) / 10 : 0,
  };
}