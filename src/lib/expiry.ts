/**
 * Expiry / period-end date math — warranty, lease, subscription and
 * trial dates. Adds calendar months (clamping to month end) or days to a
 * start date and reports what is left.
 */

export type PeriodUnit = "days" | "weeks" | "months" | "years";

export type ExpiryResult = {
  /** The computed end date (exclusive of the start day). */
  expiry: { year: number; month: number; day: number };
  /** Whole days from today until the expiry date (negative = past). */
  daysRemaining: number;
  /** Days between start and expiry. */
  totalDays: number;
  /** True when the expiry date is still in the future. */
  active: boolean;
  /** Progress 0–1 through the period (clamped). */
  elapsedFraction: number;
};

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** Adds whole calendar months with end-of-month clamping (Jan 31 + 1mo = Feb 28/29). */
export function addMonthsClamped(start: { year: number; month: number; day: number }, months: number): { year: number; month: number; day: number } {
  const totalMonths = (start.year * 12 + (start.month - 1)) + months;
  const year = Math.floor(totalMonths / 12);
  const month = (totalMonths % 12) + 1;
  const day = Math.min(start.day, daysInMonth(year, month));
  return { year, month, day };
}

/** Adds a period (days/weeks/months/years) to a civil start date. */
export function addPeriod(start: { year: number; month: number; day: number }, amount: number, unit: PeriodUnit): { year: number; month: number; day: number } {
  if (unit === "months" || unit === "years") {
    return addMonthsClamped(start, unit === "years" ? amount * 12 : amount);
  }
  const ms = unit === "days" ? amount : amount * 7;
  const date = new Date(Date.UTC(start.year, start.month - 1, start.day));
  date.setUTCDate(date.getUTCDate() + ms);
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() };
}

function civilToMs(p: { year: number; month: number; day: number }): number {
  return Date.UTC(p.year, p.month - 1, p.day);
}

/** Computes expiry date, days left, and elapsed fraction for a period. */
export function computeExpiry(
  start: { year: number; month: number; day: number },
  amount: number,
  unit: PeriodUnit,
  today: { year: number; month: number; day: number },
): ExpiryResult {
  const expiry = addPeriod(start, amount, unit);
  const startMs = civilToMs(start);
  const expiryMs = civilToMs(expiry);
  const todayMs = civilToMs(today);
  const totalDays = Math.round((expiryMs - startMs) / 86_400_000);
  const daysRemaining = Math.round((expiryMs - todayMs) / 86_400_000);
  const elapsed = totalDays > 0 ? (todayMs - startMs) / (expiryMs - startMs) : 1;
  return {
    expiry,
    daysRemaining,
    totalDays,
    active: daysRemaining > 0,
    elapsedFraction: Math.min(1, Math.max(0, elapsed)),
  };
}

/** "in 12 days" / "3 days ago" / "expires today" style label. */
export function formatDaysRemaining(days: number): string {
  if (days === 0) return "expires today";
  if (days > 0) return `in ${days} day${days === 1 ? "" : "s"}`;
  return `${Math.abs(days)} day${Math.abs(days) === 1 ? "" : "s"} ago`;
}
