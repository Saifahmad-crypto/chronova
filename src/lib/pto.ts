/**
 * PTO / time-off accrual math — how much leave you've earned, what's
 * available to take, and a suggested plan. Pure arithmetic on civil dates.
 */

import { addPeriod, type PeriodUnit } from "./expiry.ts";

export type PtoInput = {
  /** Annual entitlement in days. */
  annualDays: number;
  /** Days already taken this year. */
  takenDays: number;
  /** Days already carried over from last year. */
  carriedDays: number;
  /** Accrual method. */
  method: "monthly" | "biweekly" | "weekly" | "annual";
  /** Workdays per week (affects the weekly accrual). */
  workdaysPerWeek: number;
};

export type PtoResult = {
  /** Days earned so far this year (accrued). */
  accruedDays: number;
  /** Accrued + carried over. */
  balanceDays: number;
  /** Balance minus taken. */
  availableDays: number;
  /** Days still to be earned for the rest of the year. */
  remainingAccrualDays: number;
  /** Projected year-end balance if accrual continues. */
  projectedYearEndDays: number;
  /** Full days off you could take back-to-back (rounded down). */
  suggestedBlockDays: number;
};

/** Fraction of the year elapsed at `today` (0–1), from day-of-year. */
function yearFraction(today: { year: number; month: number; day: number }): number {
  const start = Date.UTC(today.year, 0, 1);
  const now = Date.UTC(today.year, today.month - 1, today.day);
  const yearMs = Date.UTC(today.year + 1, 0, 1) - start;
  return Math.min(1, Math.max(0, (now - start) / yearMs));
}

/** Days accrued so far under the chosen method. */
export function accruedDays(input: PtoInput, today: { year: number; month: number; day: number }): number {
  const fraction = yearFraction(today);
  switch (input.method) {
    case "monthly":
      // Earn a twelfth per completed month, plus a pro-rata slice of the current month.
      return (input.annualDays / 12) * ((today.month - 1) + fraction);
    case "biweekly":
    case "weekly":
      return input.annualDays * fraction;
    case "annual":
      // Whole-year entitlement available from day one.
      return input.annualDays;
  }
}

/** Computes the full PTO picture. */
export function computePto(input: PtoInput, today: { year: number; month: number; day: number }): PtoResult {
  const earned = Math.max(0, accruedDays(input, today));
  const balance = earned + input.carriedDays;
  const available = balance - input.takenDays;
  const remainingAccrual = Math.max(0, input.annualDays - earned);
  const projectedYearEnd = balance + remainingAccrual - input.takenDays;

  // Suggest a block: at most what's available, capped at 10 working days.
  const usable = Math.max(0, available);
  const suggestedBlockDays = Math.min(10, Math.floor(usable));

  return {
    accruedDays: earned,
    balanceDays: balance,
    availableDays: available,
    remainingAccrualDays: remainingAccrual,
    projectedYearEndDays: projectedYearEnd,
    suggestedBlockDays,
  };
}

/** Plans a leave block of `days` starting from `start`, skipping weekends. */
export function planLeave(
  start: { year: number; month: number; day: number },
  days: number,
): { end: { year: number; month: number; day: number }; workingDays: number; calendarDays: number } {
  let cursor = { ...start };
  let workingDays = 0;
  let calendarDays = 0;
  let guard = 0;
  while (workingDays < days && guard < 365) {
    const weekday = new Date(Date.UTC(cursor.year, cursor.month - 1, cursor.day)).getUTCDay();
    calendarDays += 1;
    if (weekday !== 0 && weekday !== 6) workingDays += 1;
    if (workingDays >= days) break;
    cursor = addPeriod(cursor, 1, "days" as PeriodUnit);
    guard += 1;
  }
  return { end: cursor, workingDays, calendarDays };
}
