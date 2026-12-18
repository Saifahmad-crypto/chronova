/**
 * Bell / period schedule generation — builds a class timetable from a start
 * time, period length, breaks, and lunch. Pure helpers.
 */

export type BellPeriod = {
  name: string;
  /** Minutes since midnight. */
  startMin: number;
  endMin: number;
  kind: "period" | "break" | "lunch";
};

export type BellConfig = {
  /** First period start, minutes since midnight (e.g. 8 * 60 = 480). */
  dayStartMin: number;
  periods: number;
  periodMin: number;
  breakMin: number;
  /** Lunch break placed after this many periods (0 = no lunch). */
  lunchAfterPeriods?: number;
  lunchMin?: number;
  /** Custom period names, e.g. ["Math", "English", …]. */
  names?: string[];
};

const DEFAULT_NAMES = [
  "Period 1",
  "Period 2",
  "Period 3",
  "Period 4",
  "Period 5",
  "Period 6",
  "Period 7",
  "Period 8",
  "Period 9",
  "Period 10",
];

function formatClock(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export const clockLabel = formatClock;

/** Builds the ordered list of periods and breaks for a day. */
export function buildBellSchedule(config: BellConfig): BellPeriod[] {
  const { dayStartMin, periods, periodMin, breakMin, lunchAfterPeriods = 0, lunchMin = 40, names = [] } = config;
  const schedule: BellPeriod[] = [];
  let cursor = dayStartMin;

  for (let i = 1; i <= periods; i += 1) {
    schedule.push({
      name: names[i - 1] || DEFAULT_NAMES[i - 1] || `Period ${i}`,
      startMin: cursor,
      endMin: cursor + periodMin,
      kind: "period",
    });
    cursor += periodMin;

    const isLast = i === periods;
    if (!isLast) {
      if (lunchAfterPeriods > 0 && i === lunchAfterPeriods) {
        schedule.push({ name: "Lunch", startMin: cursor, endMin: cursor + lunchMin, kind: "lunch" });
        cursor += lunchMin;
      } else if (breakMin > 0) {
        schedule.push({ name: "Break", startMin: cursor, endMin: cursor + breakMin, kind: "break" });
        cursor += breakMin;
      }
    }
  }
  return schedule;
}

export type BellSummary = {
  totalMinutes: number;
  teachingMinutes: number;
  breakMinutes: number;
  dayEndMin: number;
};

/** Totals for a generated schedule. */
export function bellSummary(schedule: BellPeriod[]): BellSummary {
  let teachingMinutes = 0;
  let breakMinutes = 0;
  let dayEndMin = 0;
  for (const item of schedule) {
    const duration = item.endMin - item.startMin;
    if (item.kind === "period") teachingMinutes += duration;
    else breakMinutes += duration;
    dayEndMin = Math.max(dayEndMin, item.endMin);
  }
  return { totalMinutes: teachingMinutes + breakMinutes, teachingMinutes, breakMinutes, dayEndMin };
}
