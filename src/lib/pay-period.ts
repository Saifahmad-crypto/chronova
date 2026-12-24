/** Payday schedule generation for common pay frequencies. */
import { addDays, addMonths, daysInMonth, compareDates, type DateParts } from "./date-math.ts";

export type PayFrequency = "weekly" | "biweekly" | "semimonthly" | "monthly";

export const PAY_FREQUENCIES: PayFrequency[] = ["weekly", "biweekly", "semimonthly", "monthly"];

function dateAt(year: number, month: number, day: number): DateParts {
  return { year, month, day };
}

/**
 * Generates the next `count` paydays on or after `anchor` (anchor included).
 * Semimonthly uses the 1st & 15th when the anchor is on/before the 15th,
 * otherwise the 15th and the last day of each month.
 */
export function generatePaydays(
  anchor: DateParts,
  frequency: PayFrequency,
  count = 12,
): DateParts[] {
  const out: DateParts[] = [];
  if (count <= 0) return out;

  if (frequency === "weekly" || frequency === "biweekly") {
    const step = frequency === "weekly" ? 7 : 14;
    for (let i = 0; i < count; i += 1) out.push(addDays(anchor, i * step));
    return out;
  }

  let year = anchor.year;
  let month = anchor.month;
  let guard = 0;
  while (out.length < count && guard < 240) {
    guard += 1;
    const candidates: DateParts[] =
      frequency === "monthly"
        ? [dateAt(year, month, Math.min(anchor.day, daysInMonth(year, month)))]
        : anchor.day <= 15
          ? [dateAt(year, month, 1), dateAt(year, month, 15)]
          : [dateAt(year, month, 15), dateAt(year, month, daysInMonth(year, month))];
    for (const candidate of candidates) {
      if (compareDates(candidate, anchor) >= 0 && out.length < count) out.push(candidate);
    }
    const next = addMonths(dateAt(year, month, 1), 1);
    year = next.year;
    month = next.month;
  }
  return out;
}
