/**
 * Work-hours conversions — weekly hours to daily/monthly/yearly equivalents,
 * FTE percentages, and decimal ↔ hours:minutes formatting.
 */

export const STANDARD_WEEK_HOURS = 40;
export const STANDARD_YEAR_WEEKS = 52;
export const MONTHS_PER_YEAR = 12;

export type WorkHoursInput = {
  weeklyHours: number;
  weeksPerYear?: number;
  /** Standard full-time week used for the FTE percentage (default 40). */
  standardWeekHours?: number;
  /** Optional hourly rate for pay estimates. */
  hourlyRate?: number;
};

export type WorkHoursResult = {
  dailyHours: number;
  monthlyHours: number;
  yearlyHours: number;
  /** Full-time equivalent as a percentage (100 = one full-time week). */
  ftePercent: number;
  yearlyPay: number | null;
};

/** Converts weekly hours into the common equivalents. */
export function convertWorkHours(input: WorkHoursInput): WorkHoursResult | null {
  const { weeklyHours, weeksPerYear = STANDARD_YEAR_WEEKS, standardWeekHours = STANDARD_WEEK_HOURS, hourlyRate } = input;
  if (!Number.isFinite(weeklyHours) || weeklyHours < 0 || weeklyHours > 168) return null;
  if (weeksPerYear <= 0 || weeksPerYear > 53) return null;

  const yearlyHours = weeklyHours * weeksPerYear;
  return {
    dailyHours: weeklyHours / 5,
    monthlyHours: yearlyHours / MONTHS_PER_YEAR,
    yearlyHours,
    ftePercent: standardWeekHours > 0 ? (weeklyHours / standardWeekHours) * 100 : 0,
    yearlyPay: hourlyRate && hourlyRate > 0 ? yearlyHours * hourlyRate : null,
  };
}

/** Formats decimal hours as H:MM (e.g. 7.5 → "7:30"). */
export function decimalToHhMm(hours: number): string {
  if (!Number.isFinite(hours)) return "0:00";
  const negative = hours < 0;
  const abs = Math.abs(hours);
  const whole = Math.floor(abs);
  const minutes = Math.round((abs - whole) * 60);
  const h = minutes === 60 ? whole + 1 : whole;
  const m = minutes === 60 ? 0 : minutes;
  return `${negative ? "-" : ""}${h}:${String(m).padStart(2, "0")}`;
}

/** Parses H:MM (or plain hours) into decimal hours. */
export function hhMmToDecimal(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (/^\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed);
  const match = /^(-?\d+):([0-5]?\d)$/.exec(trimmed);
  if (!match) return null;
  const sign = match[1].startsWith("-") ? -1 : 1;
  return sign * (Math.abs(Number(match[1])) + Number(match[2]) / 60);
}
