/**
 * Time-block helpers for the daily planner — overlap detection and totals.
 */

export type TimeBlock = {
  id: string;
  title: string;
  /** Minutes since midnight. */
  startMin: number;
  endMin: number;
  color?: string;
};

/** True when two blocks share any minute. */
export function blocksOverlap(a: TimeBlock, b: TimeBlock): boolean {
  return a.startMin < b.endMin && b.startMin < a.endMin;
}

/** All overlapping pairs in a list. */
export function findOverlaps(blocks: TimeBlock[]): [TimeBlock, TimeBlock][] {
  const pairs: [TimeBlock, TimeBlock][] = [];
  for (let i = 0; i < blocks.length; i += 1) {
    for (let j = i + 1; j < blocks.length; j += 1) {
      if (blocksOverlap(blocks[i], blocks[j])) pairs.push([blocks[i], blocks[j]]);
    }
  }
  return pairs;
}

/** Minutes covered by blocks (overlaps counted once). */
export function coveredMinutes(blocks: TimeBlock[]): number {
  if (blocks.length === 0) return 0;
  const sorted = [...blocks].sort((a, b) => a.startMin - b.startMin);
  let total = 0;
  let [start, end] = [sorted[0].startMin, sorted[0].endMin];
  for (let i = 1; i < sorted.length; i += 1) {
    const block = sorted[i];
    if (block.startMin <= end) {
      end = Math.max(end, block.endMin);
    } else {
      total += end - start;
      start = block.startMin;
      end = block.endMin;
    }
  }
  return total + (end - start);
}

/** Formats minutes since midnight as HH:MM (24h). */
export function formatMinuteClock(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** Parses "HH:MM" into minutes since midnight; null on bad input. */
export function parseClock(value: string): number | null {
  const match = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(value.trim());
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

/** Sorts blocks by start time. */
export function sortBlocks(blocks: TimeBlock[]): TimeBlock[] {
  return [...blocks].sort((a, b) => a.startMin - b.startMin || a.endMin - b.endMin);
}
