/**
 * Random date/time generation within a range — pure helpers with an
 * injectable RNG so tests can be deterministic.
 */
import { parseISODate, toISO, type DateParts } from "./date-math.ts";

export type Rng = () => number;

/** Inclusive random integer in [min, max]. */
export function randomInt(min: number, max: number, rng: Rng = Math.random): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

/** Random date (inclusive) between two ISO dates. */
export function randomDateBetween(startISO: string, endISO: string, rng: Rng = Math.random): DateParts | null {
  const start = parseISODate(startISO);
  const end = parseISODate(endISO);
  if (!start || !end) return null;
  const startMs = Date.UTC(start.year, start.month - 1, start.day);
  const endMs = Date.UTC(end.year, end.month - 1, end.day);
  if (endMs < startMs) return null;
  const days = Math.round((endMs - startMs) / 86_400_000);
  const offset = randomInt(0, days, rng);
  const picked = new Date(startMs + offset * 86_400_000);
  return { year: picked.getUTCFullYear(), month: picked.getUTCMonth() + 1, day: picked.getUTCDate() };
}

/** Random clock time of day. */
export function randomTimeOfDay(rng: Rng = Math.random): { hour: number; minute: number; second: number } {
  return {
    hour: randomInt(0, 23, rng),
    minute: randomInt(0, 59, rng),
    second: randomInt(0, 59, rng),
  };
}

/** Combines a date + time into an ISO-like local string (YYYY-MM-DDTHH:MM:SS). */
export function combineDateTime(date: DateParts, time: { hour: number; minute: number; second: number }): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${toISO(date)}T${pad(time.hour)}:${pad(time.minute)}:${pad(time.second)}`;
}
