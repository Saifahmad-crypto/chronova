/**
 * Timezone helpers built on `Intl.DateTimeFormat` with IANA timezone IDs.
 * Offsets are always resolved at a concrete instant, so daylight saving
 * transitions are respected.
 */
import { isValidDateParts, type DateParts } from "./date-math.ts";

export type ZonedParts = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  /** 0 = Sunday … 6 = Saturday */
  weekday: number;
};

export type WallTimeInput = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second?: number;
};

export type WallTimeCandidate = {
  date: Date;
  offsetMinutes: number;
};

export type WallTimeResolution =
  | { status: "valid"; date: Date; offsetMinutes: number }
  | { status: "ambiguous"; candidates: WallTimeCandidate[] }
  | {
      status: "nonexistent";
      /** The same wall clock immediately before the spring-forward gap. */
      before: Date;
      /** The same wall clock immediately after the spring-forward gap. */
      after: Date;
    };

const formatterCache = new Map<string, Intl.DateTimeFormat>();

function getPartsFormatter(timeZone: string): Intl.DateTimeFormat {
  const key = `parts|${timeZone}`;
  let formatter = formatterCache.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    formatterCache.set(key, formatter);
  }
  return formatter;
}

export function isValidTimeZone(timeZone: string): boolean {
  if (!timeZone) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return true;
  } catch {
    return false;
  }
}

/** IANA zones known to the runtime, sorted alphabetically. */
export function getTimeZones(): string[] {
  try {
    const supported = Intl.supportedValuesOf("timeZone");
    if (supported.length > 0) return supported;
  } catch {
    /* fall through */
  }
  return [
    "UTC",
    "America/Los_Angeles",
    "America/New_York",
    "Europe/London",
    "Europe/Berlin",
    "Asia/Kolkata",
    "Asia/Singapore",
    "Asia/Tokyo",
    "Australia/Sydney",
  ];
}

export function formatZoneLabel(timeZone: string): string {
  return timeZone.replaceAll("_", " ").replace("UTC", "UTC");
}

/** Wall-clock components of an instant in a given IANA timezone. */
export function getZonedParts(date: Date, timeZone: string): ZonedParts {
  const parts = getPartsFormatter(timeZone).formatToParts(date);
  const values: Record<string, number> = {};
  for (const part of parts) {
    if (part.type !== "literal") values[part.type] = Number(part.value);
  }
  // Some engines emit hour "24" at midnight even with h23; normalise it.
  const hour = values.hour === 24 ? 0 : values.hour;
  const civilUtc = new Date(0);
  civilUtc.setUTCHours(0, 0, 0, 0);
  civilUtc.setUTCFullYear(values.year, values.month - 1, values.day);

  return {
    year: values.year,
    month: values.month,
    day: values.day,
    hour,
    minute: values.minute,
    second: values.second,
    weekday: civilUtc.getUTCDay(),
  };
}

/** Offset of `timeZone` from UTC at an instant, in minutes east of UTC. */
export function getOffsetMinutes(date: Date, timeZone: string): number {
  const p = getZonedParts(date, timeZone);
  const asUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  const instantSeconds = Math.floor(date.getTime() / 1000) * 1000;
  return Math.round((asUTC - instantSeconds) / 60000);
}

/** "UTC+05:30", "UTC-04:00", or "UTC" for zero. */
export function formatOffsetLabel(offsetMinutes: number): string {
  if (offsetMinutes === 0) return "UTC";
  const sign = offsetMinutes > 0 ? "+" : "-";
  const abs = Math.abs(offsetMinutes);
  const hours = Math.floor(abs / 60);
  const minutes = abs % 60;
  return `UTC${sign}${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

/** "UTC+5:30" style short label using the live offset of a zone. */
export function getZoneOffsetLabel(date: Date, timeZone: string): string {
  return formatOffsetLabel(getOffsetMinutes(date, timeZone));
}

/** "5 hours 30 minutes" for a positive duration in minutes. */
export function formatMinutesDuration(totalMinutes: number): string {
  const abs = Math.abs(Math.round(totalMinutes));
  const hours = Math.floor(abs / 60);
  const minutes = abs % 60;
  const parts: string[] = [];
  if (hours > 0) parts.push(`${hours} ${hours === 1 ? "hour" : "hours"}`);
  if (minutes > 0) parts.push(`${minutes} ${minutes === 1 ? "minute" : "minutes"}`);
  if (parts.length === 0) return "0 minutes";
  return parts.join(" ");
}

const formatCache = new Map<string, Intl.DateTimeFormat>();

/** Cached Intl formatter for a timezone + option set. */
export function formatInZone(
  date: Date,
  timeZone: string,
  options: Intl.DateTimeFormatOptions,
  locale = "en-US",
): string {
  const key = `${locale}|${timeZone}|${JSON.stringify(options)}`;
  let formatter = formatCache.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, { timeZone, ...options });
    formatCache.set(key, formatter);
  }
  return formatter.format(date);
}

/** The timezone the browser is currently using (falls back to UTC). */
export function getLocalTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

/** Today's civil date in a specific timezone. */
export function todayInZone(timeZone: string, now: Date = new Date()): DateParts {
  const p = getZonedParts(now, timeZone);
  return { year: p.year, month: p.month, day: p.day };
}

/** Current wall time in a timezone, in the shape resolveWallTime accepts. */
export function nowInZone(timeZone: string, now: Date = new Date()): WallTimeInput {
  const p = getZonedParts(now, timeZone);
  return { year: p.year, month: p.month, day: p.day, hour: p.hour, minute: p.minute };
}

function isWallTimeValid(parts: WallTimeInput): boolean {
  return (
    isValidDateParts(parts) &&
    Number.isInteger(parts.hour) &&
    parts.hour >= 0 &&
    parts.hour <= 23 &&
    Number.isInteger(parts.minute) &&
    parts.minute >= 0 &&
    parts.minute <= 59
  );
}

function matchesWallTime(instant: Date, input: WallTimeInput, timeZone: string): boolean {
  const p = getZonedParts(instant, timeZone);
  return (
    p.year === input.year &&
    p.month === input.month &&
    p.day === input.day &&
    p.hour === input.hour &&
    p.minute === input.minute &&
    p.second === (input.second ?? 0)
  );
}

/**
 * Resolves a wall-clock time in an IANA timezone to an exact instant.
 *
 * - Returns `valid` for unambiguous times.
 * - Returns `ambiguous` with both instants during a fall-back overlap.
 * - Returns `nonexistent` (with the surrounding valid instants) for times
 *   skipped by a spring-forward transition.
 */
export function resolveWallTime(input: WallTimeInput, timeZone: string): WallTimeResolution {
  if (!isWallTimeValid(input)) {
    throw new Error("Invalid wall-clock time");
  }

  const second = input.second ?? 0;
  const base = Date.UTC(input.year, input.month - 1, input.day, input.hour, input.minute, second);

  // Collect every offset that could apply around this wall time (covers DST changes).
  const sampleInstants = [base - 48 * 3600_000, base - 24 * 3600_000, base, base + 24 * 3600_000, base + 48 * 3600_000];
  const offsets = new Set<number>();
  for (const sample of sampleInstants) {
    if (Number.isFinite(sample)) offsets.add(getOffsetMinutes(new Date(sample), timeZone));
  }

  const validInstants = new Map<number, WallTimeCandidate>();
  for (const offsetMinutes of offsets) {
    const instant = new Date(base - offsetMinutes * 60_000);
    if (matchesWallTime(instant, input, timeZone)) {
      validInstants.set(instant.getTime(), { date: instant, offsetMinutes });
    }
  }

  const candidates = [...validInstants.values()].sort((a, b) => a.date.getTime() - b.date.getTime());

  if (candidates.length === 1) {
    return { status: "valid", date: candidates[0].date, offsetMinutes: candidates[0].offsetMinutes };
  }
  if (candidates.length > 1) {
    return { status: "ambiguous", candidates };
  }

  // No matching instant: the wall time falls in a DST gap. Report the local
  // wall times immediately before and after the jump.
  const probeOffsets = [...offsets].sort((a, b) => a - b);
  let before: Date | null = null;
  let after: Date | null = null;
  for (const offsetMinutes of probeOffsets) {
    const instant = new Date(base - offsetMinutes * 60_000);
    const p = getZonedParts(instant, timeZone);
    const localMinutes = p.hour * 60 + p.minute;
    const requestedMinutes = input.hour * 60 + input.minute;
    if (localMinutes < requestedMinutes && (!before || instant > before)) before = instant;
    if (localMinutes > requestedMinutes && (!after || instant < after)) after = instant;
  }

  return {
    status: "nonexistent",
    before: before ?? new Date(base - 3600_000),
    after: after ?? new Date(base + 3600_000),
  };
}

export type ConvertedWallTime =
  | {
      status: "valid";
      instant: Date;
      sourceOffsetMinutes: number;
      target: ZonedParts;
      targetOffsetMinutes: number;
      dayShift: number;
    }
  | {
      status: "ambiguous";
      candidates: Array<{
        instant: Date;
        sourceOffsetMinutes: number;
        target: ZonedParts;
        targetOffsetMinutes: number;
        dayShift: number;
      }>;
    }
  | { status: "nonexistent"; before: Date; after: Date };

function civilDayNumber(p: { year: number; month: number; day: number }): number {
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(p.year, p.month - 1, p.day);
  return Math.round(date.getTime() / 86_400_000);
}

/** Converts a wall-clock time in one IANA timezone to another. */
export function convertWallTime(input: WallTimeInput, fromZone: string, toZone: string): ConvertedWallTime {
  const resolution = resolveWallTime(input, fromZone);
  const build = (instant: Date, sourceOffsetMinutes: number) => {
    const target = getZonedParts(instant, toZone);
    return {
      instant,
      sourceOffsetMinutes,
      target,
      targetOffsetMinutes: getOffsetMinutes(instant, toZone),
      dayShift: civilDayNumber(target) - civilDayNumber(input),
    };
  };

  if (resolution.status === "valid") {
    return { status: "valid", ...build(resolution.date, resolution.offsetMinutes) };
  }
  if (resolution.status === "ambiguous") {
    return {
      status: "ambiguous",
      candidates: resolution.candidates.map((candidate) => build(candidate.date, candidate.offsetMinutes)),
    };
  }
  return resolution;
}

/** Formats civil time parts like "14:05" / "2:05 PM". */
export function formatClock(hour: number, minute: number, hour12 = false): string {
  if (hour12) {
    const suffix = hour >= 12 ? "PM" : "AM";
    const h = hour % 12 === 0 ? 12 : hour % 12;
    return `${h}:${String(minute).padStart(2, "0")} ${suffix}`;
  }
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}
