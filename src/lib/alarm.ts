/**
 * Alarm scheduling helpers — pure date math for "next time the clock hits
 * HH:MM", snooze offsets and countdown formatting. No timers here; the page
 * owns the interval.
 */

/** Next occurrence of a wall-clock time, strictly after `now`. */
export function nextOccurrence(now: Date, hour: number, minute: number): Date {
  const target = new Date(now);
  target.setSeconds(0, 0);
  target.setHours(hour, minute, 0, 0);
  if (target.getTime() <= now.getTime()) {
    target.setDate(target.getDate() + 1);
  }
  return target;
}

/** Milliseconds until `target` (never negative). */
export function msUntil(now: Date, target: Date): number {
  return Math.max(0, target.getTime() - now.getTime());
}

/** Snooze: `minutes` after `now` (default 9, the classic snooze length). */
export function snoozeFrom(now: Date, minutes = 9): Date {
  return new Date(now.getTime() + Math.max(1, minutes) * 60_000);
}

/** Formats a millisecond duration as H:MM:SS (hours can exceed 24). */
export function formatHms(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${hours}:${pad(minutes)}:${pad(seconds)}`;
}

/** True when `now` is within `windowMs` of the alarm (for the fire check). */
export function isDue(now: Date, target: Date, windowMs = 1000): boolean {
  const diff = target.getTime() - now.getTime();
  return diff <= 0 && diff > -windowMs;
}

export type AlarmSound = "chime" | "beep" | "radar";

export const ALARM_SOUNDS: { id: AlarmSound; label: string }[] = [
  { id: "chime", label: "Chime" },
  { id: "beep", label: "Beep" },
  { id: "radar", label: "Radar" },
];

/** Human label for an alarm time, e.g. "07:30" → "7:30 AM". */
export function formatAlarmTime(hour: number, minute: number, hour12 = true): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  if (!hour12) return `${pad(hour)}:${pad(minute)}`;
  const suffix = hour >= 12 ? "PM" : "AM";
  const h = hour % 12 === 0 ? 12 : hour % 12;
  return `${h}:${pad(minute)} ${suffix}`;
}
