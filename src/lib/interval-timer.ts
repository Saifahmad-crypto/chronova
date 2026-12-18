/**
 * Interval / HIIT timer logic — builds work/rest round schedules.
 * Pure functions, no framework dependency.
 */

export type IntervalSegment = {
  label: string;
  kind: "prep" | "work" | "rest" | "cooldown";
  durationSec: number;
};

export type IntervalConfig = {
  workSec: number;
  restSec: number;
  rounds: number;
  prepSec?: number;
  cooldownSec?: number;
};

/** Builds the full segment list for a session. */
export function buildSegments(config: IntervalConfig): IntervalSegment[] {
  const { workSec, restSec, rounds, prepSec = 0, cooldownSec = 0 } = config;
  const segments: IntervalSegment[] = [];
  if (prepSec > 0) segments.push({ label: "Get ready", kind: "prep", durationSec: prepSec });
  for (let round = 1; round <= rounds; round += 1) {
    segments.push({ label: `Round ${round} — work`, kind: "work", durationSec: workSec });
    if (round < rounds && restSec > 0) {
      segments.push({ label: `Round ${round} — rest`, kind: "rest", durationSec: restSec });
    }
  }
  if (cooldownSec > 0) segments.push({ label: "Cool down", kind: "cooldown", durationSec: cooldownSec });
  return segments;
}

/** Total session length in seconds. */
export function totalSeconds(segments: IntervalSegment[]): number {
  return segments.reduce((sum, segment) => sum + segment.durationSec, 0);
}

/** Segment active at the given elapsed second (0-based), or null when finished. */
export function segmentAt(segments: IntervalSegment[], elapsedSec: number): IntervalSegment | null {
  let cursor = 0;
  for (const segment of segments) {
    cursor += segment.durationSec;
    if (elapsedSec < cursor) return segment;
  }
  return null;
}

/** 1-based round number for a segment, or 0 for prep/cooldown. */
export function roundOfSegment(segments: IntervalSegment[], index: number): number {
  let round = 0;
  for (let i = 0; i <= index && i < segments.length; i += 1) {
    if (segments[i].kind === "work") round += 1;
  }
  return round;
}

/** Common HIIT presets used by the UI. */
export const INTERVAL_PRESETS: { name: string; config: IntervalConfig }[] = [
  { name: "Classic HIIT (30/30 × 8)", config: { workSec: 30, restSec: 30, rounds: 8, prepSec: 10 } },
  { name: "Tabata (20/10 × 8)", config: { workSec: 20, restSec: 10, rounds: 8, prepSec: 10 } },
  { name: "EMOM (1 min × 10)", config: { workSec: 50, restSec: 10, rounds: 10, prepSec: 10 } },
  { name: "Beginner (40/20 × 6)", config: { workSec: 40, restSec: 20, rounds: 6, prepSec: 10, cooldownSec: 30 } },
];
