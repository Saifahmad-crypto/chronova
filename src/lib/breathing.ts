/** Guided breathing patterns for the breathing timer. */

export type BreathPhaseName = "in" | "hold" | "out";

export type BreathPhase = { name: BreathPhaseName; seconds: number };

export type BreathingPattern = {
  id: string;
  label: string;
  description: string;
  phases: BreathPhase[];
};

export const BREATHING_PATTERNS: BreathingPattern[] = [
  {
    id: "box",
    label: "Box breathing (4-4-4-4)",
    description: "Equal inhale, hold, exhale, hold — steady and calming.",
    phases: [
      { name: "in", seconds: 4 },
      { name: "hold", seconds: 4 },
      { name: "out", seconds: 4 },
      { name: "hold", seconds: 4 },
    ],
  },
  {
    id: "478",
    label: "4-7-8 relaxing breath",
    description: "Inhale 4, hold 7, exhale 8 — a longer exhale to unwind.",
    phases: [
      { name: "in", seconds: 4 },
      { name: "hold", seconds: 7 },
      { name: "out", seconds: 8 },
    ],
  },
  {
    id: "calm",
    label: "Calm 4-6 breathing",
    description: "Inhale 4, exhale 6 — a simple slower-breath pattern.",
    phases: [
      { name: "in", seconds: 4 },
      { name: "out", seconds: 6 },
    ],
  },
  {
    id: "coherent",
    label: "Coherent 5-5 breathing",
    description: "Five seconds in, five seconds out — about six breaths a minute.",
    phases: [
      { name: "in", seconds: 5 },
      { name: "out", seconds: 5 },
    ],
  },
];

export function getBreathingPattern(id: string): BreathingPattern {
  return BREATHING_PATTERNS.find((pattern) => pattern.id === id) ?? BREATHING_PATTERNS[0];
}

export function patternCycleSeconds(pattern: BreathingPattern): number {
  return pattern.phases.reduce((sum, phase) => sum + phase.seconds, 0);
}

export type BreathingPosition = {
  phase: BreathPhase;
  phaseIndex: number;
  elapsedInPhase: number;
  remainingInPhase: number;
  cycle: number;
};

/** Position inside a pattern after `elapsedSeconds` (>= 0). */
export function breathingPosition(pattern: BreathingPattern, elapsedSeconds: number): BreathingPosition {
  const cycleLength = patternCycleSeconds(pattern);
  const safe = Math.max(0, elapsedSeconds);
  const cycle = Math.floor(safe / cycleLength);
  let offset = safe - cycle * cycleLength;
  for (let i = 0; i < pattern.phases.length; i += 1) {
    const phase = pattern.phases[i];
    if (offset < phase.seconds) {
      return {
        phase,
        phaseIndex: i,
        elapsedInPhase: offset,
        remainingInPhase: phase.seconds - offset,
        cycle,
      };
    }
    offset -= phase.seconds;
  }
  const last = pattern.phases.length - 1;
  return {
    phase: pattern.phases[last],
    phaseIndex: last,
    elapsedInPhase: 0,
    remainingInPhase: 0,
    cycle,
  };
}
