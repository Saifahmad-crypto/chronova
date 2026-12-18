/**
 * Clock arithmetic — add, subtract and diff times of day, plus duration
 * parsing/formatting. All values are minutes since midnight unless noted;
 * results can wrap past 24h and carry a day shift.
 */

export type ParsedTime = {
  /** Minutes since midnight, 0–1439. */
  minutes: number;
};

/**
 * Parses "14:30", "2:30 PM", "2.5" (hours) or "90" (minutes → treated as
 * hours when `plainIsHours`). Returns null for garbage.
 */
export function parseTimeOfDay(value: string, plainIsHours = true): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const ampm = /^(.*?)\s*(am|pm|a\.m\.|p\.m\.)$/i.exec(trimmed);
  const body = ampm ? ampm[1].trim() : trimmed;
  const suffix = ampm ? ampm[2].toLowerCase().replace(/\./g, "") : null;

  const match = /^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/.exec(body);
  if (match) {
    const hours = Number(match[1]);
    const minutes = Number(match[2]);
    const seconds = match[3] ? Number(match[3]) : 0;
    if (hours > 23 || minutes > 59 || seconds > 59) return null;
    let hour24 = hours;
    if (suffix === "pm" && hours < 12) hour24 += 12;
    if (suffix === "am" && hours === 12) hour24 = 0;
    if (suffix && !["am", "pm"].includes(suffix)) return null;
    return hour24 * 60 + minutes + (seconds > 0 ? 0 : 0);
  }

  // Plain numbers: hours by default ("7.5"), minutes when asked ("90").
  if (/^\d+(\.\d+)?$/.test(body)) {
    const numeric = Number(body);
    if (suffix) {
      // "5 pm" style without minutes.
      const hours = numeric;
      if (hours > 12 && suffix === "pm") return null;
      let hour24 = hours;
      if (suffix === "pm" && hours < 12) hour24 += 12;
      if (suffix === "am" && hours === 12) hour24 = 0;
      if (hour24 > 23) return null;
      return hour24 * 60;
    }
    const minutes = plainIsHours ? Math.round(numeric * 60) : Math.round(numeric);
    if (minutes > 1439) return null;
    return minutes;
  }
  return null;
}

/** Parses a duration: "1:30" (h:mm), "90" (minutes), "2.5" (hours). */
export function parseDuration(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const clock = /^(-?\d{1,3}):([0-5]\d)$/.exec(trimmed);
  if (clock) {
    const sign = clock[1].startsWith("-") ? -1 : 1;
    return sign * (Math.abs(Number(clock[1])) * 60 + Number(clock[2]));
  }
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return Math.round(Number(trimmed) * 60);
  }
  return null;
}

/** Formats minutes (can exceed a day) as H:MM or H:MM:SS-style clock. */
export function formatMinutes(total: number, padHours = false): string {
  const sign = total < 0 ? "-" : "";
  const abs = Math.abs(Math.round(total));
  const hours = Math.floor(abs / 60);
  const minutes = abs % 60;
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${sign}${padHours ? pad(hours) : hours}:${pad(minutes)}`;
}

/** Formats minutes as "1d 2h 30m" for large spans. */
export function formatDurationLong(total: number): string {
  const sign = total < 0 ? "-" : "";
  const abs = Math.abs(Math.round(total));
  const days = Math.floor(abs / 1440);
  const hours = Math.floor((abs % 1440) / 60);
  const minutes = abs % 60;
  const parts: string[] = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0 || parts.length === 0) parts.push(`${minutes}m`);
  return sign + parts.join(" ");
}

export type TimeResult = {
  /** Result minutes since midnight (wrapped into 0–1439). */
  minutes: number;
  /** How many whole days the result rolled over (0 = same day, 1 = next…). */
  dayShift: number;
  /** "2:30 PM" style label for the wrapped time. */
  label: string;
};

function label(minutes: number): string {
  const wrapped = ((minutes % 1440) + 1440) % 1440;
  const hours = Math.floor(wrapped / 60);
  const mins = wrapped % 60;
  const suffix = hours >= 12 ? "PM" : "AM";
  const h12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${h12}:${String(mins).padStart(2, "0")} ${suffix}`;
}

/** start + duration (minutes); wraps past midnight with a day shift. */
export function addTime(startMinutes: number, durationMinutes: number): TimeResult {
  const raw = startMinutes + durationMinutes;
  const dayShift = Math.floor(raw / 1440);
  const minutes = ((raw % 1440) + 1440) % 1440;
  return { minutes, dayShift, label: label(minutes) };
}

/** start − duration; dayShift is negative when it rolls back a day. */
export function subtractTime(startMinutes: number, durationMinutes: number): TimeResult {
  return addTime(startMinutes, -durationMinutes);
}

export type TimeDiffResult = {
  /** Signed difference in minutes (b − a). */
  minutes: number;
  /** Absolute difference in minutes. */
  absMinutes: number;
  /** True when b is on the "next day" side of a (e.g. 23:00 → 01:00). */
  crossesMidnight: boolean;
};

/** Difference between two times of day (b − a), shortest direction off by default. */
export function diffTimes(a: number, b: number): TimeDiffResult {
  const raw = b - a;
  // Treat 23:00 → 01:00 as +2h rather than −22h.
  const normalized = raw > 720 ? raw - 1440 : raw < -720 ? raw + 1440 : raw;
  return {
    minutes: normalized,
    absMinutes: Math.abs(normalized),
    crossesMidnight: Math.abs(raw) > 720,
  };
}
