/**
 * Julian Day Number / Julian Date helpers (Gregorian calendar proleptic).
 * A Julian Day Number (JDN) is an integer that starts at noon UTC; the
 * astronomical Julian Date (JD) starts at noon and has a .5 fraction at 00:00.
 */
import { dayOfYear, type DateParts } from "./date-math.ts";

export const UNIX_EPOCH_JDN = 2440588;

/** Integer Julian Day Number for a Gregorian civil date (valid at noon UTC). */
export function gregorianToJdn(parts: DateParts): number {
  const { year, month, day } = parts;
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

/** Gregorian civil date for an integer Julian Day Number. */
export function jdnToGregorian(jdn: number): DateParts {
  const a = jdn + 32044;
  const b = Math.floor((4 * a + 3) / 146097);
  const c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461);
  const e = c - Math.floor((1461 * d) / 4);
  const m = Math.floor((5 * e + 2) / 153);
  return {
    day: e - Math.floor((153 * m + 2) / 5) + 1,
    month: m + 3 - 12 * Math.floor(m / 10),
    year: 100 * b + d - 4800 + Math.floor(m / 10),
  };
}

/** Astronomical Julian Date at 00:00 UTC on a Gregorian date (ends in .5). */
export function julianDateMidnight(parts: DateParts): number {
  return gregorianToJdn(parts) - 0.5;
}

/** Modified Julian Date at 00:00 UTC (MJD = JD - 2400000.5). */
export function modifiedJulianDate(parts: DateParts): number {
  return julianDateMidnight(parts) - 2400000.5;
}

export type JulianDateTime = {
  parts: DateParts;
  /** Hours, minutes, seconds (may include fractional seconds in `second`). */
  hour: number;
  minute: number;
  second: number;
};

/** Converts an astronomical Julian Date to a UTC Gregorian date and time. */
export function jdToDateTime(jd: number): JulianDateTime {
  const jdn = Math.floor(jd + 0.5);
  const fraction = jd + 0.5 - jdn;
  const totalSeconds = Math.round(fraction * 86400);
  const parts = jdnToGregorian(jdn);
  if (totalSeconds >= 86400) {
    return { parts: jdnToGregorian(jdn + 1), hour: 0, minute: 0, second: 0 };
  }
  const hour = Math.floor(totalSeconds / 3600);
  const minute = Math.floor((totalSeconds % 3600) / 60);
  const second = totalSeconds % 60;
  return { parts, hour, minute, second };
}

/** ISO-like UTC string for a Julian Date. */
export function formatJdDateTime(result: JulianDateTime): string {
  const { parts, hour, minute, second } = result;
  const date = `${String(parts.year).padStart(4, "0")}-${String(parts.month).padStart(2, "0")}-${String(parts.day).padStart(2, "0")}`;
  const hh = String(hour).padStart(2, "0");
  const mm = String(minute).padStart(2, "0");
  const ss = String(Math.floor(second)).padStart(2, "0");
  return `${date} ${hh}:${mm}:${ss} UTC`;
}

/** Day of year (1–366) for a Gregorian date. */
export function julianDayOfYear(parts: DateParts): number {
  return dayOfYear(parts);
}
