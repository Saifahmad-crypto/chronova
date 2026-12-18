/**
 * Habit streak math — current/best streak over a set of completion dates
 * stored as YYYY-MM-DD strings. All calendar-day comparisons (local noon
 * anchors), no time-of-day drift.
 */

export type StreakStats = {
  /** Current consecutive-day run ending today or yesterday. */
  current: number;
  /** Longest run ever recorded. */
  best: number;
  /** Total distinct days completed. */
  totalDays: number;
  /** Whether the habit was completed today. */
  doneToday: boolean;
  /** True when today is missed and the streak can still be saved today. */
  atRisk: boolean;
};

function toAnchor(dateStr: string): number {
  // Parse as local noon to dodge DST edges.
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return Number.NaN;
  return new Date(y, m - 1, d, 12).getTime();
}

function todayKey(now = new Date()): string {
  const pad = (v: number) => String(v).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** Sorted unique completion dates (YYYY-MM-DD). */
export function normalizeDates(dates: string[]): string[] {
  return [...new Set(dates.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(toAnchor(d))))].sort();
}

/** Computes streak stats from completion dates. */
export function computeStreak(dates: string[], now = new Date()): StreakStats {
  const days = normalizeDates(dates);
  const totalDays = days.length;
  if (totalDays === 0) {
    return { current: 0, best: 0, totalDays: 0, doneToday: false, atRisk: false };
  }

  const anchors = days.map(toAnchor);
  const dayMs = 86_400_000;
  const todayAnchor = toAnchor(todayKey(now));
  const yesterdayAnchor = todayAnchor - dayMs;
  const lastAnchor = anchors[anchors.length - 1];
  const doneToday = lastAnchor === todayAnchor;
  const endsYesterday = lastAnchor === yesterdayAnchor;

  // Current run: walk back from the most recent day.
  let current = 1;
  for (let i = anchors.length - 1; i > 0; i -= 1) {
    if (anchors[i] - anchors[i - 1] === dayMs) current += 1;
    else break;
  }

  // Best run: single pass over consecutive gaps.
  let best = 1;
  let run = 1;
  for (let i = 1; i < anchors.length; i += 1) {
    if (anchors[i] - anchors[i - 1] === dayMs) {
      run += 1;
      if (run > best) best = run;
    } else {
      run = 1;
    }
  }

  // Streak counts only if it reaches today or (still saveable) yesterday.
  const activeCurrent = doneToday || endsYesterday ? current : 0;

  return {
    current: activeCurrent,
    best,
    totalDays,
    doneToday,
    atRisk: !doneToday && endsYesterday,
  };
}

/** Calendar grid for a month: marks which days are completions. */
export function monthGrid(year: number, month: number, dates: string[]): { day: number; done: boolean }[] {
  const set = new Set(normalizeDates(dates));
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const grid: { day: number; done: boolean }[] = [];
  for (let day = 1; day <= daysInMonth; day += 1) {
    const key = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    grid.push({ day, done: set.has(key) });
  }
  return grid;
}

/** Adds or removes today from the completion set; returns the new list. */
export function toggleToday(dates: string[], now = new Date()): string[] {
  const key = todayKey(now);
  const set = new Set(normalizeDates(dates));
  if (set.has(key)) set.delete(key);
  else set.add(key);
  return [...set].sort();
}
