/** Batch timestamp parsing: seconds, milliseconds and ISO/date strings. */

export type ConvertedTimestamp = {
  input: string;
  seconds: number;
  milliseconds: number;
  iso: string;
};

export type BatchLineResult =
  | { ok: true; row: ConvertedTimestamp }
  | { ok: false; input: string };

const MIN_MS = -8.64e15;
const MAX_MS = 8.64e15;

export function convertTimestampLine(raw: string): BatchLineResult {
  const input = raw.trim();
  if (!input) return { ok: false, input };
  const numeric = /^[+-]?\d+(\.\d+)?$/.test(input);
  let ms: number;
  if (numeric) {
    const value = Number(input);
    if (!Number.isFinite(value)) return { ok: false, input };
    // Treat magnitudes above 1e11 as milliseconds, otherwise seconds.
    ms = Math.abs(value) >= 1e11 ? value : value * 1000;
  } else {
    const parsed = Date.parse(input);
    if (Number.isNaN(parsed)) return { ok: false, input };
    ms = parsed;
  }
  if (!Number.isFinite(ms) || ms < MIN_MS || ms > MAX_MS) return { ok: false, input };
  const date = new Date(ms);
  if (Number.isNaN(date.getTime())) return { ok: false, input };
  return {
    ok: true,
    row: {
      input,
      seconds: Math.floor(ms / 1000),
      milliseconds: Math.round(ms),
      iso: date.toISOString(),
    },
  };
}

export function parseBatchTimestamps(text: string): {
  rows: ConvertedTimestamp[];
  invalid: string[];
} {
  const rows: ConvertedTimestamp[] = [];
  const invalid: string[] = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const result = convertTimestampLine(line);
    if (result.ok) rows.push(result.row);
    else if (invalid.length < 50) invalid.push(line.trim());
  }
  return { rows, invalid };
}
