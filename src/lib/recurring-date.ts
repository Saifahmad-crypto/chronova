/**
 * Recurring date finder — "the 2nd Tuesday of every month", first/last
 * weekday of a month, etc. Pure date math on civil dates.
 */
import { addDays, diffDays, toISO, weekdayIndex, type DateParts } from "./date-math.ts";

export type Nth = "first" | "second" | "third" | "fourth" | "last";

const NTH_VALUE: Record<Nth, number | null> = {
  first: 1,
  second: 2,
  third: 3,
  fourth: 4,
  last: null,
};

/** Finds the Nth (or last) given weekday of a month; null if it doesn't exist. */
export function nthWeekdayOfMonth(year: number, month: number, weekday: number, nth: Nth): DateParts | null {
  if (weekday < 0 || weekday > 6) return null;
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();

  if (nth === "last") {
    for (let day = daysInMonth; day >= 1; day -= 1) {
      const parts = { year, month, day };
      if (weekdayIndex(parts) === weekday) return parts;
    }
    return null;
  }

  const target = NTH_VALUE[nth];
  if (!target) return null;
  let count = 0;
  for (let day = 1; day <= daysInMonth; day += 1) {
    const parts = { year, month, day };
    if (weekdayIndex(parts) === weekday) {
      count += 1;
      if (count === target) return parts;
    }
  }
  return null;
}

/** Lists every occurrence of the Nth weekday in an inclusive date range. */
export function occurrencesInRange(
  start: DateParts,
  end: DateParts,
  weekday: number,
  nth: Nth,
  max = 60,
): DateParts[] {
  const results: DateParts[] = [];
  let year = start.year;
  let month = start.month;
  while (year < end.year || (year === end.year && month <= end.month)) {
    const found = nthWeekdayOfMonth(year, month, weekday, nth);
    if (found && diffDays(start, found) >= 0 && diffDays(found, end) >= 0) results.push(found);
    month += 1;
    if (month > 12) {
      month = 1;
      year += 1;
    }
    if (results.length >= max) break;
  }
  return results;
}

/** All dates in the range sharing a weekday (e.g. every Monday). */
export function weekdaysInRange(start: DateParts, end: DateParts, weekday: number, max = 400): DateParts[] {
  const results: DateParts[] = [];
  let cursor = start;
  while (diffDays(cursor, end) >= 0 && results.length < max) {
    if (weekdayIndex(cursor) === weekday) results.push(cursor);
    cursor = addDays(cursor, 1);
  }
  return results;
}

export const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const NTH_OPTIONS: { label: string; value: Nth }[] = [
  { label: "1st", value: "first" },
  { label: "2nd", value: "second" },
  { label: "3rd", value: "third" },
  { label: "4th", value: "fourth" },
  { label: "Last", value: "last" },
];

export { toISO };
