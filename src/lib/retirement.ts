/**
 * Retirement date calculations — pure date math, no framework dependency.
 */
import { addYears, diffDays, type DateParts } from "./date-math.ts";

export type RetirementResult = {
  /** The date the target age is reached. */
  date: DateParts;
  daysRemaining: number;
  weeksRemaining: number;
  yearsRemaining: number;
  monthsRemaining: number;
  daysPart: number;
  /** Whole years already lived at `from`. */
  ageNow: number;
};

/**
 * Works out when someone reaches `targetAge` given their date of birth,
 * measured from `from` (defaults to nothing — caller passes today).
 */
export function retirementDate(birthDate: DateParts, targetAge: number, from: DateParts): RetirementResult | null {
  if (targetAge <= 0 || targetAge > 120) return null;
  const date = addYears(birthDate, targetAge);
  const totalDays = diffDays(from, date);
  if (totalDays < 0) return null; // already retired

  // Age now in whole years.
  let ageNow = from.year - birthDate.year;
  if (from.month < birthDate.month || (from.month === birthDate.month && from.day < birthDate.day)) ageNow -= 1;

  const yearsRemaining = targetAge - ageNow;

  // Decompose the remaining span into months + days from `from`.
  let months = 0;
  let cursor = from;
  while (months < 12) {
    const candidate = addMonthsSafe(cursor);
    if (diffDays(candidate, date) <= 0) {
      cursor = candidate;
      months += 1;
    } else break;
  }
  const daysPart = diffDays(cursor, date);

  return {
    date,
    daysRemaining: totalDays,
    weeksRemaining: Math.floor(totalDays / 7),
    yearsRemaining,
    monthsRemaining: months,
    daysPart,
    ageNow,
  };
}

/** Adds one month with month-end clamping. */
function addMonthsSafe(parts: DateParts): DateParts {
  const month = parts.month === 12 ? 1 : parts.month + 1;
  const year = parts.month === 12 ? parts.year + 1 : parts.year;
  const daysInTarget = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return { year, month, day: Math.min(parts.day, daysInTarget) };
}

/** Convenience: years of retirement savings if contributing until `date`. */
export function yearsUntil(birthDate: DateParts, targetAge: number, from: DateParts): number | null {
  const result = retirementDate(birthDate, targetAge, from);
  if (!result) return null;
  return result.daysRemaining / 365.25;
}
