/**
 * Period / menstrual cycle predictions from a last period start date.
 * Pure date math, estimates only (not medical advice).
 */
import { addDays, diffDays, type DateParts } from "./date-math.ts";

export type PeriodInput = {
  lastStart: DateParts;
  today: DateParts;
  cycleLength: number;
  periodLength: number;
};

export type PeriodPrediction = {
  cycleLength: number;
  periodLength: number;
  nextPeriod: DateParts;
  daysUntil: number;
  currentCycleDay: number;
  ovulation: DateParts;
  fertileStart: DateParts;
  fertileEnd: DateParts;
  upcomingPeriods: DateParts[];
};

export const MIN_CYCLE = 21;
export const MAX_CYCLE = 45;

export function predictPeriods(input: PeriodInput): PeriodPrediction | null {
  const { lastStart, today, cycleLength, periodLength } = input;
  if (!Number.isInteger(cycleLength) || cycleLength < MIN_CYCLE || cycleLength > MAX_CYCLE) {
    return null;
  }
  if (!Number.isInteger(periodLength) || periodLength < 1 || periodLength > cycleLength) {
    return null;
  }
  const elapsed = diffDays(lastStart, today);
  if (elapsed < 0) return null;

  const cyclesPassed = Math.floor(elapsed / cycleLength);
  const nextPeriod = addDays(lastStart, (cyclesPassed + 1) * cycleLength);
  const ovulation = addDays(nextPeriod, -14);
  return {
    cycleLength,
    periodLength,
    nextPeriod,
    daysUntil: diffDays(today, nextPeriod),
    currentCycleDay: (elapsed % cycleLength) + 1,
    ovulation,
    fertileStart: addDays(ovulation, -5),
    fertileEnd: addDays(ovulation, 1),
    upcomingPeriods: Array.from({ length: 6 }, (_, i) =>
      addDays(lastStart, (cyclesPassed + i + 1) * cycleLength),
    ),
  };
}
