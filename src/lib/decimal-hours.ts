/**
 * Decimal hours ↔ hours:minutes conversions plus pay helpers.
 * Complements work-hours.ts with timecard-style formatting.
 */

/** Converts decimal hours to "H:MM" (7.75 → "7:45"). */
export function toHhMm(hours: number): string {
  if (!Number.isFinite(hours)) return "0:00";
  const sign = hours < 0 ? "-" : "";
  const abs = Math.abs(hours);
  let whole = Math.floor(abs);
  let minutes = Math.round((abs - whole) * 60);
  if (minutes === 60) {
    whole += 1;
    minutes = 0;
  }
  return `${sign}${whole}:${String(minutes).padStart(2, "0")}`;
}

/** Converts "H:MM" (or plain decimal) to decimal hours; null when invalid. */
export function toDecimal(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (/^\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed);
  const match = /^(-?\d+):([0-5]?\d)$/.exec(trimmed);
  if (!match) return null;
  const sign = match[1].startsWith("-") ? -1 : 1;
  return sign * (Math.abs(Number(match[1])) + Number(match[2]) / 60);
}

/** Sums several decimal-hour entries (empty/invalid entries are skipped). */
export function sumDecimalHours(entries: string[]): number {
  return entries.reduce((sum, entry) => {
    const value = toDecimal(entry);
    return value === null ? sum : sum + value;
  }, 0);
}

/** Pay for a number of decimal hours at an hourly rate. */
export function payForHours(hours: number, rate: number): number {
  if (!Number.isFinite(hours) || !Number.isFinite(rate)) return 0;
  return Math.round(hours * rate * 100) / 100;
}
