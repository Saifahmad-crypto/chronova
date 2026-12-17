/**
 * Calendar-date mathematics.
 *
 * All calculations operate on "civil dates" (`DateParts`) and UTC-based day
 * numbers. This keeps results independent of the visitor's local timezone.
 */
import { applyDatePrefOptions, dateLocalePref, getPrefs } from "./prefs.ts";

export type DateParts = {
  /** Full year, 1–9999. */
  year: number;
  /** 1–12. */
  month: number;
  /** 1–31. */
  day: number;
};

export const MIN_YEAR = 1;
export const MAX_YEAR = 9999;
export const DAY_MS = 86_400_000;

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function isLeapYear(year: number): boolean {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

export function daysInMonth(year: number, month: number): number {
  if (!Number.isInteger(month) || month < 1 || month > 12) return 0;
  const lengths = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return lengths[month - 1];
}

export function daysInYear(year: number): number {
  return isLeapYear(year) ? 366 : 365;
}

export function isValidDateParts(parts: DateParts): boolean {
  return (
    Number.isInteger(parts.year) &&
    parts.year >= MIN_YEAR &&
    parts.year <= MAX_YEAR &&
    Number.isInteger(parts.month) &&
    parts.month >= 1 &&
    parts.month <= 12 &&
    Number.isInteger(parts.day) &&
    parts.day >= 1 &&
    parts.day <= daysInMonth(parts.year, parts.month)
  );
}

/** Strictly parses a `YYYY-MM-DD` value, rejecting impossible dates. */
export function parseISODate(value: string): DateParts | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const parts: DateParts = {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
  };
  return isValidDateParts(parts) ? parts : null;
}

/** Converts civil date parts to a UTC midnight Date. Avoids the 0–99 year quirk. */
export function toUTCDate(parts: DateParts): Date {
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(parts.year, parts.month - 1, parts.day);
  return date;
}

export function fromUTCDate(date: Date): DateParts {
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  };
}

export function toISO(parts: DateParts): string {
  return `${String(parts.year).padStart(4, "0")}-${String(parts.month).padStart(2, "0")}-${String(parts.day).padStart(2, "0")}`;
}

export function compareDates(a: DateParts, b: DateParts): number {
  return toUTCDate(a).getTime() - toUTCDate(b).getTime();
}

export function addDays(parts: DateParts, days: number): DateParts {
  const date = toUTCDate(parts);
  date.setUTCDate(date.getUTCDate() + days);
  return fromUTCDate(date);
}

/**
 * Adds calendar months, clamping the day to the target month's length
 * (e.g. 31 January + 1 month → 28/29 February).
 */
export function addMonths(parts: DateParts, months: number): DateParts {
  const total = parts.year * 12 + (parts.month - 1) + months;
  const year = Math.floor(total / 12);
  const month = total - year * 12 + 1;
  const day = Math.min(parts.day, daysInMonth(year, month));
  return { year, month, day };
}

/** Adds calendar years with the same month-end clamping as addMonths. */
export function addYears(parts: DateParts, years: number): DateParts {
  return addMonths(parts, years * 12);
}

/** Whole calendar days from `a` to `b` (negative when `b` is before `a`). */
export function diffDays(a: DateParts, b: DateParts): number {
  return Math.round((toUTCDate(b).getTime() - toUTCDate(a).getTime()) / DAY_MS);
}

export function weekdayIndex(parts: DateParts): number {
  return toUTCDate(parts).getUTCDay();
}

export function weekdayName(parts: DateParts): string {
  return WEEKDAY_NAMES[weekdayIndex(parts)];
}

export function monthName(month: number): string {
  return MONTH_NAMES[month - 1] ?? "";
}

export type CalendarSpan = {
  years: number;
  months: number;
  days: number;
  totalDays: number;
};

/**
 * Human-readable calendar distance from `from` to `to`.
 * Returns null when `to` is before `from` (use diffDays for signed values).
 */
export function calendarSpan(from: DateParts, to: DateParts): CalendarSpan | null {
  if (compareDates(from, to) > 0) return null;

  let years = to.year - from.year;
  let months = to.month - from.month;
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  // Anchor on the clamped anniversary date so month-end / leap-day births are
  // handled consistently with addMonths (e.g. 31 Jan + 1 month → 28/29 Feb).
  let anchor = addMonths(from, years * 12 + months);
  if (compareDates(anchor, to) > 0) {
    months -= 1;
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    anchor = addMonths(from, years * 12 + months);
  }

  return { years, months, days: diffDays(anchor, to), totalDays: diffDays(from, to) };
}

export type AgeResult = {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  nextBirthday: DateParts;
  daysToNextBirthday: number;
};

/**
 * Completed years/months/days between a birth date and a reference date.
 * 29 February anniversaries fall on 28 February in non-leap years.
 */
export function calculateAge(birthDate: DateParts, referenceDate: DateParts): AgeResult | null {
  if (compareDates(birthDate, referenceDate) > 0) return null;
  const span = calendarSpan(birthDate, referenceDate);
  if (!span) return null;

  let nextYear = referenceDate.year;
  const birthdayThisYear: DateParts = {
    year: nextYear,
    month: birthDate.month,
    day: Math.min(birthDate.day, daysInMonth(nextYear, birthDate.month)),
  };
  if (compareDates(birthdayThisYear, referenceDate) <= 0) {
    nextYear += 1;
  }
  const nextBirthday: DateParts = {
    year: nextYear,
    month: birthDate.month,
    day: Math.min(birthDate.day, daysInMonth(nextYear, birthDate.month)),
  };

  return {
    years: span.years,
    months: span.months,
    days: span.days,
    totalDays: span.totalDays,
    totalWeeks: Math.floor(span.totalDays / 7),
    nextBirthday,
    daysToNextBirthday: Math.max(0, diffDays(referenceDate, nextBirthday)),
  };
}

/** ISO-8601 week number and week-based year. */
export function isoWeek(parts: DateParts): { week: number; year: number } {
  const date = toUTCDate(parts);
  const dayIndex = (date.getUTCDay() + 6) % 7; // Monday = 0
  const thursday = new Date(date);
  thursday.setUTCDate(date.getUTCDate() - dayIndex + 3);
  const weekYear = thursday.getUTCFullYear();

  const jan4 = toUTCDate({ year: weekYear, month: 1, day: 4 });
  const jan4Index = (jan4.getUTCDay() + 6) % 7;
  const week1Monday = new Date(jan4);
  week1Monday.setUTCDate(jan4.getUTCDate() - jan4Index);

  const week = Math.floor((date.getTime() - week1Monday.getTime()) / DAY_MS / 7) + 1;
  return { week, year: weekYear };
}

/** Monday–Sunday range of the ISO week containing `parts`. */
export function isoWeekRange(parts: DateParts): { start: DateParts; end: DateParts } {
  const mondayOffset = (weekdayIndex(parts) + 6) % 7;
  const start = addDays(parts, -mondayOffset);
  const end = addDays(start, 6);
  return { start, end };
}

export function dayOfYear(parts: DateParts): number {
  return diffDays({ year: parts.year, month: 1, day: 1 }, parts) + 1;
}

/** Next leap year strictly after `year` (searches the standard 8-year cycle). */
export function nextLeapYear(year: number): number {
  for (let candidate = year + 1; candidate <= year + 8; candidate += 1) {
    if (isLeapYear(candidate)) return candidate;
  }
  return year + 4;
}

export function previousLeapYear(year: number): number {
  for (let candidate = year - 1; candidate >= year - 8; candidate -= 1) {
    if (isLeapYear(candidate)) return candidate;
  }
  return year - 4;
}

export type PlaceDateOptions = Intl.DateTimeFormatOptions;

/** Formats civil date parts without applying a timezone shift. */
export function formatCivilDate(parts: DateParts, options: PlaceDateOptions = {}): string {
  const locale = dateLocalePref(getPrefs().dateFormat);
  const merged: Intl.DateTimeFormatOptions = {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
    ...options,
  };
  return new Intl.DateTimeFormat(locale, applyDatePrefOptions(merged)).format(toUTCDate(parts));
}

export function formatCivilDateShort(parts: DateParts): string {
  return formatCivilDate(parts, { weekday: "short", year: "numeric", month: "short", day: "numeric" });
}

/** Parses a free-form list of ISO dates (comma/space/newline separated). */
export function parseDateList(value: string): { dates: DateParts[]; invalid: string[] } {
  const tokens = value
    .split(/[\s,;]+/)
    .map((token) => token.trim())
    .filter(Boolean);

  const dates: DateParts[] = [];
  const invalid: string[] = [];
  const seen = new Set<string>();

  for (const token of tokens) {
    const parts = parseISODate(token);
    if (!parts) {
      invalid.push(token);
      continue;
    }
    const key = toISO(parts);
    if (!seen.has(key)) {
      seen.add(key);
      dates.push(parts);
    }
  }

  return { dates, invalid };
}

export type BusinessDaysOptions = {
  /** Count the start date itself as part of the range. Default false. */
  includeStart?: boolean;
  /** Exclude Saturdays and Sundays. Default true. */
  excludeWeekends?: boolean;
  /** Extra non-working dates. */
  holidays?: DateParts[];
};

export type BusinessDaysResult = {
  businessDays: number;
  calendarDays: number;
  weekendDays: number;
  holidayDays: number;
};

export function businessDaysBetween(
  start: DateParts,
  end: DateParts,
  options: BusinessDaysOptions = {},
): BusinessDaysResult | null {
  const { includeStart = false, excludeWeekends = true, holidays = [] } = options;
  if (compareDates(start, end) > 0) return null;

  const first = includeStart ? start : addDays(start, 1);
  const totalIterations = diffDays(first, end) + 1;
  if (totalIterations <= 0) {
    return { businessDays: 0, calendarDays: 0, weekendDays: 0, holidayDays: 0 };
  }
  // Safety valve for absurd ranges (roughly 2,700 years).
  if (totalIterations > 1_000_000) return null;

  const holidayKeys = new Set(
    holidays
      .filter((holiday) => compareDates(holiday, start) >= 0 && compareDates(holiday, end) <= 0)
      .map(toISO),
  );

  let businessDays = 0;
  let weekendDays = 0;
  let holidayDays = 0;

  for (let offset = 0; offset < totalIterations; offset += 1) {
    const date = addDays(first, offset);
    const weekday = weekdayIndex(date);
    const isWeekend = weekday === 0 || weekday === 6;
    const isHoliday = holidayKeys.has(toISO(date));

    if (isWeekend && excludeWeekends) {
      weekendDays += 1;
      continue;
    }

    if (isHoliday) {
      holidayDays += 1;
      continue;
    }

    businessDays += 1;
  }

  return {
    businessDays,
    calendarDays: totalIterations,
    weekendDays,
    holidayDays,
  };
}
