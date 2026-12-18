/**
 * Payment due date logic — net terms (Net 15/30/60…) with optional
 * weekend and holiday skipping. Pure date math.
 */
import { addDays, diffDays, toISO, weekdayIndex, type DateParts } from "./date-math.ts";

export type DueDateOptions = {
  /** Skip Saturdays and Sundays when landing on the due date. */
  skipWeekends?: boolean;
  /** ISO dates (YYYY-MM-DD) treated as holidays and skipped. */
  holidays?: string[];
  /** Move the due date to the next business day when it falls on a weekend/holiday. */
  rollForward?: boolean;
};

/** Adds `terms` calendar days to the invoice date. */
export function addTerms(invoiceDate: DateParts, terms: number): DateParts {
  return addDays(invoiceDate, terms);
}

function isWeekend(parts: DateParts): boolean {
  const day = weekdayIndex(parts);
  return day === 0 || day === 6;
}

function isHoliday(parts: DateParts, holidays: string[]): boolean {
  return holidays.includes(toISO(parts));
}

/** True when the date is a business day under the given options. */
export function isBusinessDay(parts: DateParts, options: DueDateOptions = {}): boolean {
  if (options.skipWeekends && isWeekend(parts)) return false;
  if (options.holidays && isHoliday(parts, options.holidays)) return false;
  return true;
}

/** Rolls a date forward to the next business day (max 30 steps, safety cap). */
export function nextBusinessDay(parts: DateParts, options: DueDateOptions = {}): DateParts {
  let cursor = parts;
  for (let i = 0; i < 30 && !isBusinessDay(cursor, options); i += 1) {
    cursor = addDays(cursor, 1);
  }
  return cursor;
}

export type DueDateResult = {
  /** Raw due date (invoice + terms). */
  due: DateParts;
  /** Due date after weekend/holiday rolling, if requested. */
  effective: DateParts;
  calendarDays: number;
  rolled: boolean;
};

/** Computes the due date for an invoice. */
export function computeDueDate(
  invoiceDate: DateParts,
  terms: number,
  options: DueDateOptions = {},
): DueDateResult {
  const due = addTerms(invoiceDate, terms);
  const effective =
    options.rollForward && !isBusinessDay(due, options) ? nextBusinessDay(due, options) : due;
  return {
    due,
    effective,
    calendarDays: diffDays(invoiceDate, effective),
    rolled: toISO(effective) !== toISO(due),
  };
}

/** Common net terms offered by the UI. */
export const NET_TERMS = [10, 15, 30, 45, 60, 90] as const;
