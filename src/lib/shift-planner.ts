/**
 * Shift planner logic — weekly rotation patterns for teams.
 * Pure calculation helpers, no framework dependency.
 */

export type ShiftType = "morning" | "evening" | "night" | "off";

export const SHIFT_TYPES: Record<ShiftType, { label: string; start: number; end: number; color: string }> = {
  morning: { label: "Morning", start: 6, end: 14, color: "#2563eb" },
  evening: { label: "Evening", start: 14, end: 22, color: "#7c3aed" },
  night: { label: "Night", start: 22, end: 6, color: "#0b0d12" },
  off: { label: "Off", start: 0, end: 0, color: "#9ca3af" },
};

export type ShiftAssignment = {
  employeeId: string;
  date: string; // YYYY-MM-DD
  shift: ShiftType;
};

export type Employee = {
  id: string;
  name: string;
  color: string;
};

export const DEFAULT_EMPLOYEES: Employee[] = [
  { id: "emp-1", name: "Alice", color: "#2563eb" },
  { id: "emp-2", name: "Bob", color: "#7c3aed" },
  { id: "emp-3", name: "Carol", color: "#059669" },
  { id: "emp-4", name: "David", color: "#d97706" },
];

/** Day of week constants matching Date.getDay(). */
export const MON = 1;
export const TUE = 2;
export const WED = 3;
export const THU = 4;
export const FRI = 5;
export const SAT = 6;
export const SUN = 0;

/** Common weekly rotation patterns. */
export const ROTATION_PATTERNS: Record<string, ShiftType[]> = {
  "4-on-3-off": ["morning", "morning", "morning", "morning", "off", "off", "off"],
  "5-on-2-off": ["morning", "morning", "morning", "morning", "morning", "off", "off"],
  "panama": ["morning", "morning", "off", "night", "night", "off", "off"],
  "dupanto": ["morning", "evening", "night", "off", "off", "off", "off"],
  "custom": [],
};

function isoDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date.getTime());
  result.setDate(result.getDate() + days);
  return result;
}

/** Generate shift assignments for a date range using a repeating pattern. */
export function generateShifts(
  startDate: Date,
  days: number,
  pattern: ShiftType[],
  employeeOffsets: Record<string, number> = {},
): ShiftAssignment[] {
  const assignments: ShiftAssignment[] = [];
  const employeeIds = Object.keys(employeeOffsets);

  for (let day = 0; day < days; day += 1) {
    const current = addDays(startDate, day);
    const dateStr = isoDate(current);

    for (const empId of employeeIds) {
      const offset = employeeOffsets[empId] ?? 0;
      const patternIndex = (day + offset) % pattern.length;
      const shift = pattern[patternIndex];
      assignments.push({ employeeId: empId, date: dateStr, shift });
    }
  }

  return assignments;
}

/** Group assignments by date for calendar rendering. */
export function groupByDate(assignments: ShiftAssignment[]): Record<string, ShiftAssignment[]> {
  const grouped: Record<string, ShiftAssignment[]> = {};
  for (const assignment of assignments) {
    if (!grouped[assignment.date]) grouped[assignment.date] = [];
    grouped[assignment.date].push(assignment);
  }
  return grouped;
}

/** Group assignments by employee for roster view. */
export function groupByEmployee(assignments: ShiftAssignment[], employees: Employee[]): Record<string, ShiftAssignment[]> {
  const grouped: Record<string, ShiftAssignment[]> = {};
  for (const emp of employees) grouped[emp.id] = [];
  for (const assignment of assignments) {
    if (!grouped[assignment.employeeId]) grouped[assignment.employeeId] = [];
    grouped[assignment.employeeId].push(assignment);
  }
  return grouped;
}

/** Count shifts per type for an employee. */
export function shiftCounts(assignments: ShiftAssignment[]): Record<ShiftType, number> {
  const counts: Record<ShiftType, number> = { morning: 0, evening: 0, night: 0, off: 0 };
  for (const assignment of assignments) {
    counts[assignment.shift] += 1;
  }
  return counts;
}