/**
 * Moon phase calculation — offline astronomical approximation.
 *
 * Uses the mean synodic month counted from a known new moon (2000-01-06
 * 18:14 UTC). Accuracy is roughly ±30 minutes for phase times, which is more
 * than enough for a phase/illumination display.
 */

/** Mean length of the synodic month (new moon → new moon), in days. */
export const SYNODIC_MONTH = 29.530588853;

/** Reference new moon: 6 Jan 2000, 18:14 UTC. */
const REF_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14, 0);

export type MoonPhaseName =
  | "New moon"
  | "Waxing crescent"
  | "First quarter"
  | "Waxing gibbous"
  | "Full moon"
  | "Waning gibbous"
  | "Last quarter"
  | "Waning crescent";

export type MoonPhaseResult = {
  /** 0 (new) → 1 (back to new); continuous cycle position. */
  ageDays: number;
  /** 0 → 1 illuminated fraction. */
  illumination: number;
  /** 0 → 1 where 0 = new, 0.5 = full. */
  phase: number;
  name: MoonPhaseName;
  /** Days until the next full moon (0–14.8). */
  daysToFullMoon: number;
  /** Days until the next new moon (0–29.5). */
  daysToNewMoon: number;
};

const PHASE_NAMES: { until: number; name: MoonPhaseName }[] = [
  { until: 0.0625, name: "New moon" },
  { until: 0.1875, name: "Waxing crescent" },
  { until: 0.3125, name: "First quarter" },
  { until: 0.4375, name: "Waxing gibbous" },
  { until: 0.5625, name: "Full moon" },
  { until: 0.6875, name: "Waning gibbous" },
  { until: 0.8125, name: "Last quarter" },
  { until: 0.9375, name: "Waning crescent" },
  { until: 1, name: "New moon" },
];

/** Computes the moon phase for a given instant. */
export function getMoonPhase(at: Date = new Date()): MoonPhaseResult {
  const daysSince = (at.getTime() - REF_NEW_MOON_MS) / 86_400_000;
  const ageDays = ((daysSince % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const phase = ageDays / SYNODIC_MONTH;
  // Illuminated fraction of the disc: 0 at new, 1 at full.
  const illumination = (1 - Math.cos(2 * Math.PI * phase)) / 2;
  const name =
    PHASE_NAMES.find((entry) => phase < entry.until)?.name ?? "New moon";
  const daysToFullMoon = ((0.5 - phase + 1) % 1) * SYNODIC_MONTH;
  const daysToNewMoon = ((1 - phase) % 1) * SYNODIC_MONTH;
  return { ageDays, illumination, phase, name, daysToFullMoon, daysToNewMoon };
}

/** Phase name for a cycle position (0–1) — used by tests and legends. */
export function phaseName(phase: number): MoonPhaseName {
  const wrapped = ((phase % 1) + 1) % 1;
  return PHASE_NAMES.find((entry) => wrapped < entry.until)?.name ?? "New moon";
}

/** Illuminated percentage rounded for display, e.g. 62. */
export function illuminationPercent(result: MoonPhaseResult): number {
  return Math.round(result.illumination * 100);
}
