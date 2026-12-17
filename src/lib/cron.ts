/**
 * Dependency-free 5-field cron parser, describer and next-run calculator.
 * Shared by the Cron Expression Explainer page and the calculation test-suite.
 */

export type FieldSpec = {
  key: string;
  label: string;
  min: number;
  max: number;
  names?: Record<string, number>;
};

export type ParsedField = { raw: string; values: Set<number>; wildcard: boolean };
export type ParsedCron = { fields: ParsedField[]; parts: string[] };
export type CronParseResult = { ok: true; cron: ParsedCron } | { ok: false; error: string };

export const SPECS: FieldSpec[] = [
  { key: "minute", label: "Minute", min: 0, max: 59 },
  { key: "hour", label: "Hour", min: 0, max: 23 },
  { key: "dom", label: "Day of month", min: 1, max: 31 },
  {
    key: "month",
    label: "Month",
    min: 1,
    max: 12,
    names: {
      JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6,
      JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12,
    },
  },
  {
    key: "dow",
    label: "Day of week",
    min: 0,
    max: 7,
    names: { SUN: 0, MON: 1, TUE: 2, WED: 3, THU: 4, FRI: 5, SAT: 6 },
  },
];

export const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const DOW_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function parseValue(token: string, spec: FieldSpec): number | null {
  const upper = token.trim().toUpperCase();
  if (spec.names && upper in spec.names) return spec.names[upper];
  if (!/^\d+$/.test(upper)) return null;
  const value = Number(upper);
  if (!Number.isInteger(value) || value < spec.min || value > spec.max) return null;
  return value;
}

export function parseField(raw: string, spec: FieldSpec): ParsedField | string {
  const trimmed = raw.trim();
  if (!trimmed) return `${spec.label} field is empty.`;
  const wildcard = trimmed === "*" || trimmed.startsWith("*/");
  const values = new Set<number>();
  for (const part of trimmed.split(",")) {
    const piece = part.trim();
    if (!piece) return `${spec.label} has an empty list item.`;
    const [baseRaw, stepRaw, extra] = piece.split("/");
    if (extra !== undefined) return `${spec.label}: "${piece}" has too many "/" separators.`;
    let step = 1;
    if (stepRaw !== undefined) {
      if (!/^\d+$/.test(stepRaw) || Number(stepRaw) < 1) {
        return `${spec.label}: step "${stepRaw}" must be a positive whole number.`;
      }
      step = Number(stepRaw);
    }
    let start: number;
    let end: number;
    if (baseRaw === "*") {
      start = spec.min;
      end = spec.max;
    } else if (baseRaw.includes("-")) {
      const [aRaw, bRaw, more] = baseRaw.split("-");
      if (more !== undefined || aRaw === undefined || bRaw === undefined) {
        return `${spec.label}: range "${baseRaw}" is not valid.`;
      }
      const a = parseValue(aRaw, spec);
      const b = parseValue(bRaw, spec);
      if (a === null || b === null) return `${spec.label}: range "${baseRaw}" contains an invalid value.`;
      if (a > b) return `${spec.label}: range start ${aRaw} must not be after ${bRaw}.`;
      start = a;
      end = b;
    } else {
      const single = parseValue(baseRaw, spec);
      if (single === null) return `${spec.label}: "${baseRaw}" is not a valid value.`;
      if (stepRaw !== undefined) {
        // "5/15" means starting at 5 through the maximum in steps of 15.
        start = single;
        end = spec.max;
      } else {
        start = single;
        end = single;
      }
    }
    for (let value = start; value <= end; value += step) {
      values.add(spec.key === "dow" && value === 7 ? 0 : value);
    }
  }
  if (values.size === 0) return `${spec.label} doesn't match any valid value.`;
  return { raw: trimmed, values, wildcard };
}

export function parseCron(raw: string): CronParseResult {
  const trimmed = raw.trim();
  if (!trimmed) return { ok: false, error: "Enter a cron expression." };
  const parts = trimmed.split(/\s+/);
  if (parts.length !== 5) {
    return {
      ok: false,
      error: `Found ${parts.length} field${parts.length === 1 ? "" : "s"} — cron needs 5: minute hour day-of-month month day-of-week.`,
    };
  }
  const fields: ParsedField[] = [];
  for (let i = 0; i < SPECS.length; i += 1) {
    const result = parseField(parts[i], SPECS[i]);
    if (typeof result === "string") return { ok: false, error: result };
    fields.push(result);
  }
  return { ok: true, cron: { fields, parts } };
}

export function compressRanges(sorted: number[]): string {
  if (sorted.length === 0) return "";
  const ranges: string[] = [];
  let start = sorted[0];
  let prev = sorted[0];
  for (let i = 1; i <= sorted.length; i += 1) {
    const current = sorted[i];
    if (i < sorted.length && current === prev + 1) {
      prev = current;
      continue;
    }
    ranges.push(start === prev ? `${start}` : start + 1 === prev ? `${start}, ${prev}` : `${start}–${prev}`);
    if (i < sorted.length) {
      start = current;
      prev = current;
    }
  }
  return ranges.join(", ");
}

export function describeField(spec: FieldSpec, field: ParsedField): string {
  const values = Array.from(field.values).sort((a, b) => a - b);
  const raw = field.raw;
  if (raw === "*") {
    if (spec.key === "minute") return "Every minute";
    if (spec.key === "hour") return "Every hour";
    if (spec.key === "dom") return "Every day of the month";
    if (spec.key === "month") return "Every month";
    return "Every day of the week";
  }
  const stepOnly = /^\*\/(\d+)$/.exec(raw);
  if (stepOnly) {
    const n = Number(stepOnly[1]);
    if (spec.key === "minute") return `Every ${n} minute${n === 1 ? "" : "s"}`;
    if (spec.key === "hour") return `Every ${n} hour${n === 1 ? "" : "s"}`;
    if (spec.key === "dom") return `Every ${n} day${n === 1 ? "" : "s"} of the month`;
    if (spec.key === "month") return `Every ${n} month${n === 1 ? "" : "s"}`;
    return `Every ${n} day${n === 1 ? "" : "s"} of the week`;
  }
  if (spec.key === "month") {
    return `In ${values.map((value) => MONTH_NAMES[value - 1] ?? value).join(", ")}`;
  }
  if (spec.key === "dow") {
    return `On ${values.map((value) => DOW_NAMES[value] ?? value).join(", ")}`;
  }
  if (spec.key === "dom") {
    return `On day${values.length === 1 ? "" : "s"} ${compressRanges(values)} of the month`;
  }
  const label = spec.key === "minute" ? "minute" : "hour";
  const list = values.length > 12 ? compressRanges(values) : values.join(", ");
  return `At ${label}${values.length === 1 ? "" : "s"} ${list}`;
}

export function describeSummary(cron: ParsedCron): string {
  const descriptions = SPECS.map((spec, index) => describeField(spec, cron.fields[index]));
  const [minute, hour, dom, month, dow] = descriptions;
  const dayPart = dow === "Every day of the week" ? "" : `${dow.charAt(0).toLowerCase()}${dow.slice(1)}`;
  const clauses = [minute, hour, dom, month].filter(Boolean);
  return `${clauses.join(" · ")}${dayPart ? ` · ${dayPart}` : ""}.`;
}

/** Optional Hindi description of a parsed cron expression. */
export function describeCronHindi(cron: ParsedCron): string {
  const [minute, hour, dom, month, dow] = cron.fields.map((field, index) => {
    const spec = SPECS[index];
    const values = Array.from(field.values).sort((a, b) => a - b);
    const raw = field.raw;
    if (raw === "*") {
      return {
        minute: "हर मिनट",
        hour: "हर घंटे",
        dom: "हर दिन",
        month: "हर महीने",
        dow: "हर दिन",
      }[spec.key] as string;
    }
    const step = /^\*\/(\d+)$/.exec(raw);
    if (step) {
      const n = Number(step[1]);
      if (spec.key === "minute") return `हर ${n} मिनट`;
      if (spec.key === "hour") return `हर ${n} घंटे`;
      if (spec.key === "dom") return `हर ${n} दिन`;
      if (spec.key === "month") return `हर ${n} महीने`;
      return `हर ${n} दिन`;
    }
    if (spec.key === "month") return `${values.map((v) => MONTH_NAMES[v - 1] ?? v).join(", ")} महीनों में`;
    if (spec.key === "dow") {
      const hindiDays = ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
      return `${values.map((v) => hindiDays[v] ?? v).join(", ")} को`;
    }
    if (spec.key === "dom") return `महीने की ${compressRanges(values)} तारीख को`;
    const label = spec.key === "minute" ? "मिनट" : "घंटा";
    return `${label} ${values.length > 12 ? compressRanges(values) : values.join(", ")} पर`;
  });
  return `${minute} · ${hour} · ${dom} · ${month} · ${dow}।`;
}

export function matchSchedule(date: Date, parsed: ParsedField[], utc = false): boolean {
  const minute = utc ? date.getUTCMinutes() : date.getMinutes();
  const hour = utc ? date.getUTCHours() : date.getHours();
  const month = (utc ? date.getUTCMonth() : date.getMonth()) + 1;
  const dom = utc ? date.getUTCDate() : date.getDate();
  const dow = utc ? date.getUTCDay() : date.getDay();
  if (!parsed[0].values.has(minute)) return false;
  if (!parsed[1].values.has(hour)) return false;
  if (!parsed[3].values.has(month)) return false;
  const domOk = parsed[2].values.has(dom);
  const dowOk = parsed[4].values.has(dow);
  const domRestricted = !parsed[2].wildcard;
  const dowRestricted = !parsed[4].wildcard;
  if (domRestricted && dowRestricted) return domOk || dowOk;
  return domOk && dowOk;
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function formatRun(date: Date, utc = false): string {
  if (utc) {
    const day = date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
    return `${day}, ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())} UTC`;
  }
  const day = date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  return `${day}, ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/**
 * Finds the next matching run times starting after `from` (defaults to now).
 * When `utc` is true the schedule is evaluated and displayed in UTC.
 */
export function findNextRuns(
  parsed: ParsedField[],
  count: number,
  utc = false,
  from: Date = new Date(),
): Date[] {
  const results: Date[] = [];
  const cursor = new Date(from.getTime());
  cursor.setSeconds(0, 0);
  if (utc) {
    cursor.setUTCMinutes(cursor.getUTCMinutes() + 1);
    const maxMinutes = 366 * 24 * 60;
    for (let i = 0; i < maxMinutes && results.length < count; i += 1) {
      if (matchSchedule(cursor, parsed, true)) results.push(new Date(cursor.getTime()));
      cursor.setTime(cursor.getTime() + 60_000);
    }
    return results;
  }
  cursor.setMinutes(cursor.getMinutes() + 1);
  const maxMinutes = 366 * 24 * 60;
  for (let i = 0; i < maxMinutes && results.length < count; i += 1) {
    if (matchSchedule(cursor, parsed)) results.push(new Date(cursor.getTime()));
    cursor.setMinutes(cursor.getMinutes() + 1);
  }
  return results;
}
