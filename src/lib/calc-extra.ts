/**
 * Pure calculation helpers for health, payroll and sleep tools.
 * Kept framework-free so they can be unit-tested under Node.
 */
import { addDays, diffDays, type DateParts } from "./date-math.ts";

// ---------------------------------------------------------------- sleep
export const SLEEP_CYCLES = [6, 5, 4] as const;
export const FALL_ASLEEP_MIN = 15;
export const SLEEP_CYCLE_MIN = 90;

export type SleepAgeGroup = "child" | "teen" | "adult" | "senior";

export const SLEEP_AGE_GUIDE: Record<
  SleepAgeGroup,
  { label: string; minHours: number; maxHours: number; recommendedHours: number }
> = {
  child: { label: "Child (6–12 years)", minHours: 9, maxHours: 12, recommendedHours: 10 },
  teen: { label: "Teenager (13–17 years)", minHours: 8, maxHours: 10, recommendedHours: 9 },
  adult: { label: "Adult (18–64 years)", minHours: 7, maxHours: 9, recommendedHours: 8 },
  senior: { label: "Older adult (65+)", minHours: 7, maxHours: 8, recommendedHours: 7.5 },
};

export function parseClockMinutes(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})/.exec(value.trim());
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  return hour * 60 + minute;
}

export function normalizeMinutes(minutes: number): number {
  return ((Math.round(minutes) % 1440) + 1440) % 1440;
}

export function formatClockMinutes(total: number): string {
  const mins = normalizeMinutes(total);
  const hour = Math.floor(mins / 60);
  const minute = mins % 60;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function formatSleepDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h${mins ? ` ${mins}m` : ""}`;
}

export function suggestBedtimes(wakeMinutes: number): number[] {
  return SLEEP_CYCLES.map((cycles) => wakeMinutes - (cycles * SLEEP_CYCLE_MIN + FALL_ASLEEP_MIN));
}

export function suggestWaketimes(bedMinutes: number): number[] {
  return SLEEP_CYCLES.map((cycles) => bedMinutes + FALL_ASLEEP_MIN + cycles * SLEEP_CYCLE_MIN);
}

/** Index into SLEEP_CYCLES closest to the age group's recommended sleep duration. */
export function recommendedCycleIndex(group: SleepAgeGroup): number {
  const target = SLEEP_AGE_GUIDE[group].recommendedHours * 60;
  let best = 1;
  let bestDiff = Infinity;
  SLEEP_CYCLES.forEach((cycles, index) => {
    const diff = Math.abs(cycles * SLEEP_CYCLE_MIN - target);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = index;
    }
  });
  return best;
}

/** Sleep debt over a list of logged nights (hours). Positive means rested target met. */
export function sleepDebtSummary(
  hours: number[],
  targetHours: number,
): { nights: number; average: number; deficit: number } {
  if (hours.length === 0) return { nights: 0, average: 0, deficit: 0 };
  const total = hours.reduce((sum, value) => sum + value, 0);
  const average = total / hours.length;
  const deficit = hours.reduce((sum, value) => sum + Math.max(0, targetHours - value), 0);
  return { nights: hours.length, average, deficit };
}

// ---------------------------------------------------------------- caffeine
export function caffeineRemaining(mg: number, elapsedHours: number, halfLifeHours: number): number {
  if (mg <= 0 || halfLifeHours <= 0) return 0;
  return mg * Math.pow(0.5, Math.max(0, elapsedHours) / halfLifeHours);
}

export function hoursUntilBelow(
  currentMg: number,
  targetMg: number,
  halfLifeHours: number,
): number | null {
  if (currentMg <= targetMg) return 0;
  if (halfLifeHours <= 0 || currentMg <= 0 || targetMg <= 0) return null;
  return halfLifeHours * Math.log2(currentMg / targetMg);
}

// ---------------------------------------------------------------- pregnancy
export function estimatePregnancy(lmp: DateParts, today: DateParts, cycleLength = 28) {
  const cycle = Math.round(cycleLength);
  const pregnancyDays = 280 + (cycle - 28);
  const due = addDays(lmp, pregnancyDays);
  const conception = addDays(lmp, cycle - 14);
  const elapsed = diffDays(lmp, today);
  const weeks = Math.floor(elapsed / 7);
  const days = ((elapsed % 7) + 7) % 7;
  const trimester = weeks < 14 ? "First trimester" : weeks < 28 ? "Second trimester" : "Third trimester";
  const daysRemaining = diffDays(today, due);
  const progress = Math.min(100, Math.max(0, (elapsed / pregnancyDays) * 100));
  return { pregnancyDays, due, conception, elapsed, weeks, days, trimester, daysRemaining, progress };
}

export function lmpWithinLimit(lmp: DateParts, today: DateParts): boolean {
  const elapsed = diffDays(lmp, today);
  return elapsed >= 0 && elapsed <= 400;
}

// ---------------------------------------------------------------- timesheet / pay
export function shiftMinutes(startMin: number, endMin: number, breakMin = 0): number {
  let end = endMin;
  if (end === startMin) return 0;
  if (end < startMin) end += 1440;
  return Math.max(0, end - startMin - Math.max(0, breakMin));
}

export type TimesheetRowInput = { startMinutes: number; endMinutes: number; breakMinutes: number };

export function timesheetTotals(rows: TimesheetRowInput[]): {
  totalMinutes: number;
  totalBreakMinutes: number;
  daysWorked: number;
  validDays: number;
} {
  let totalMinutes = 0;
  let totalBreakMinutes = 0;
  let daysWorked = 0;
  let validDays = 0;
  for (const row of rows) {
    if (row.startMinutes === row.endMinutes) continue;
    let end = row.endMinutes;
    if (end < row.startMinutes) end += 1440;
    const span = end - row.startMinutes;
    const breakMin = Math.max(0, Math.round(row.breakMinutes));
    const worked = Math.max(0, span - breakMin);
    validDays += 1;
    totalMinutes += worked;
    totalBreakMinutes += Math.min(breakMin, span);
    if (worked > 0) daysWorked += 1;
  }
  return { totalMinutes, totalBreakMinutes, daysWorked, validDays };
}

export function grossPay(totalMinutes: number, hourlyRate: number): number {
  return (Math.max(0, totalMinutes) / 60) * hourlyRate;
}

export function overtimeSplit(workedMinutes: number, thresholdHours: number): {
  regularMinutes: number;
  overtimeMinutes: number;
} {
  const threshold = Math.max(0, thresholdHours * 60);
  const regularMinutes = Math.min(Math.max(0, workedMinutes), threshold);
  return { regularMinutes, overtimeMinutes: Math.max(0, workedMinutes - regularMinutes) };
}

export function timeCardPay(workedMinutes: number, thresholdHours: number, rate: number, multiplier = 1.5): number {
  const { regularMinutes, overtimeMinutes } = overtimeSplit(workedMinutes, thresholdHours);
  return (regularMinutes / 60) * rate + (overtimeMinutes / 60) * rate * multiplier;
}
