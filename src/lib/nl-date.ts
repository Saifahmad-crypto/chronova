/**
 * Natural-language date phrase parser for the Date Calculator.
 *
 * Pure calendar math on civil dates — no timezone or clock dependency. The
 * caller supplies "today" so the parser stays unit-testable and deterministic.
 * Supports English plus common Hindi (romanised + Devanagari) and Spanish
 * relative phrases, weekday targets, and business-day shifts.
 */
import {
  addDays,
  addMonths,
  addYears,
  diffDays,
  isValidDateParts,
  parseISODate,
  weekdayIndex,
  type DateParts,
} from "./date-math.ts";

export type NlDateError = "empty" | "unrecognized" | "range";

export type NlDateResult =
  | {
      ok: true;
      start: DateParts;
      op: "add" | "subtract";
      years: number;
      months: number;
      weeks: number;
      days: number;
    }
  | { ok: false; error: NlDateError };

type Shift = {
  op: "add" | "subtract";
  years: number;
  months: number;
  weeks: number;
  days: number;
  business?: boolean;
};

const WORD_NUMBERS: Record<string, number> = {
  a: 1,
  an: 1,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12,
  thirteen: 13,
  fourteen: 14,
  fifteen: 15,
  sixteen: 16,
  seventeen: 17,
  eighteen: 18,
  nineteen: 19,
  twenty: 20,
  thirty: 30,
  couple: 2,
};

const WEEKDAYS: Record<string, number> = {
  sunday: 0,
  sun: 0,
  monday: 1,
  mon: 1,
  tuesday: 2,
  tue: 2,
  tues: 2,
  wednesday: 3,
  wed: 3,
  thursday: 4,
  thu: 4,
  thur: 4,
  thurs: 4,
  friday: 5,
  fri: 5,
  saturday: 6,
  sat: 6,
};

type Unit = "day" | "week" | "month" | "year";

const EN_UNITS: Record<string, Unit> = {
  day: "day",
  days: "day",
  week: "week",
  weeks: "week",
  month: "month",
  months: "month",
  year: "year",
  years: "year",
};

const HI_UNITS: Record<string, Unit> = {
  din: "day",
  hafte: "week",
  hafta: "week",
  hafton: "week",
  mahine: "month",
  mahina: "month",
  mahinon: "month",
  saal: "year",
  sal: "year",
  varsh: "year",
  "दिन": "day",
  "हफ़्ते": "week",
  "हफ्ते": "week",
  "महीने": "month",
  "महीना": "month",
  "साल": "year",
  "वर्ष": "year",
};

const ES_UNITS: Record<string, Unit> = {
  dia: "day",
  dias: "day",
  "día": "day",
  "días": "day",
  semana: "week",
  semanas: "week",
  mes: "month",
  meses: "month",
  ano: "year",
  anos: "year",
  "año": "year",
  "años": "year",
};

const AMOUNT_TOKEN = "([a-z0-9]+)";

function parseAmount(token: string): number | null {
  if (/^\d+$/.test(token)) {
    const value = Number(token);
    return Number.isSafeInteger(value) && value >= 0 ? value : null;
  }
  return token in WORD_NUMBERS ? WORD_NUMBERS[token] : null;
}

function normalize(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[?!.,;]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function fromUnit(amount: number, unit: Unit, op: "add" | "subtract"): Shift {
  if (unit === "day") return { op, years: 0, months: 0, weeks: 0, days: amount };
  if (unit === "week") return { op, years: 0, months: 0, weeks: amount, days: 0 };
  if (unit === "month") return { op, years: 0, months: amount, weeks: 0, days: 0 };
  return { op, years: amount, months: 0, weeks: 0, days: 0 };
}

/** Adds (or subtracts) business days, skipping Saturdays and Sundays. */
function applyBusinessDays(start: DateParts, amount: number, op: "add" | "subtract"): DateParts {
  const step = op === "add" ? 1 : -1;
  let current = start;
  let remaining = amount;
  let guard = 0;
  while (remaining > 0 && guard < 1_000_000) {
    current = addDays(current, step);
    const dow = weekdayIndex(current);
    if (dow !== 0 && dow !== 6) remaining -= 1;
    guard += 1;
  }
  return current;
}

/** Signed day offset to reach `target` weekday according to the mode. */
function weekdayShift(today: DateParts, target: number, mode: "next" | "last" | "this"): number {
  const current = weekdayIndex(today);
  if (mode === "next") {
    const diff = (target - current + 7) % 7;
    return diff === 0 ? 7 : diff;
  }
  if (mode === "last") {
    const diff = (current - target + 7) % 7;
    return -(diff === 0 ? 7 : diff);
  }
  return (target - current + 7) % 7;
}

type Parsed = Shift | { error: NlDateError } | null;

function parseShift(phrase: string, today: DateParts): Parsed {
  if (phrase === "today" || phrase === "now" || phrase === "आज" || phrase === "hoy") {
    return { op: "add", years: 0, months: 0, weeks: 0, days: 0 };
  }
  if (phrase === "tomorrow" || phrase === "mañana" || phrase === "कल") {
    // "कल" can mean tomorrow or yesterday; treat it as tomorrow.
    return { op: "add", years: 0, months: 0, weeks: 0, days: 1 };
  }
  if (phrase === "yesterday" || phrase === "ayer") {
    return { op: "subtract", years: 0, months: 0, weeks: 0, days: 1 };
  }
  if (phrase === "day after tomorrow" || phrase === "pasado mañana") {
    return { op: "add", years: 0, months: 0, weeks: 0, days: 2 };
  }

  // next / last / this + calendar unit
  const relUnit = /^(next|last|this) (week|month|year)$/.exec(phrase);
  if (relUnit) {
    const op = relUnit[1] === "last" ? "subtract" : "add";
    const amount = relUnit[1] === "this" ? 0 : 1;
    return fromUnit(amount, relUnit[2] as Unit, op);
  }

  // next / last / this + weekday
  const weekday = /^(next|coming|last|previous|this) ([a-z]+)$/.exec(phrase);
  if (weekday) {
    const target = WEEKDAYS[weekday[2]];
    if (target === undefined) return null;
    const mode =
      weekday[1] === "next" || weekday[1] === "coming"
        ? "next"
        : weekday[1] === "this"
          ? "this"
          : "last";
    const delta = weekdayShift(today, target, mode);
    return {
      op: delta < 0 ? "subtract" : "add",
      years: 0,
      months: 0,
      weeks: 0,
      days: Math.abs(delta),
    };
  }

  // Business days: "in 3 business days", "2 working days from today", "5 business days ago"
  const biz = new RegExp(
    `^(?:in |after )?${AMOUNT_TOKEN} (?:business|working) (?:day|days)(?: (from (?:now|today)|ago|later|from now))?$`,
  ).exec(phrase);
  if (biz) {
    const amount = parseAmount(biz[1]);
    if (amount === null) return { error: "unrecognized" };
    const op: "add" | "subtract" = biz[2] === "ago" ? "subtract" : "add";
    return { op, years: 0, months: 0, weeks: 0, days: amount, business: true };
  }

  // English additions: "in 30 days", "after 2 weeks", "3 days from now", "2 months later"
  const enAdd =
    new RegExp(`^(?:in|after) ${AMOUNT_TOKEN} ([a-z]+)(?: (?:from (?:now|today)|later))?$`).exec(phrase) ??
    new RegExp(`^${AMOUNT_TOKEN} ([a-z]+) (?:from (?:now|today)|later)$`).exec(phrase);
  if (enAdd) {
    const amount = parseAmount(enAdd[1]);
    const raw = enAdd[2];
    const unit = raw === "fortnight" || raw === "fortnights" ? "day" : EN_UNITS[raw];
    if (amount === null || !unit) return null;
    return fromUnit(raw.startsWith("fortnight") ? amount * 14 : amount, unit, "add");
  }

  // English subtractions: "30 days ago"
  const enAgo = new RegExp(`^${AMOUNT_TOKEN} ([a-z]+) ago$`).exec(phrase);
  if (enAgo) {
    const amount = parseAmount(enAgo[1]);
    const raw = enAgo[2];
    const unit = raw === "fortnight" || raw === "fortnights" ? "day" : EN_UNITS[raw];
    if (amount === null || !unit) return null;
    return fromUnit(raw.startsWith("fortnight") ? amount * 14 : amount, unit, "subtract");
  }

  // Hindi (romanised + Devanagari): "30 din baad", "2 hafte pehle", "3 mahine mein"
  const hi = new RegExp(
    `^${AMOUNT_TOKEN} (\\S+) (baad|mein|me|pehle|pahle|पहले|बाद|में)$`,
  ).exec(phrase);
  if (hi) {
    const amount = parseAmount(hi[1]);
    const unit = HI_UNITS[hi[2]];
    if (amount === null || !unit) return null;
    const op = /^(pehle|pahle|पहले)$/.test(hi[3]) ? "subtract" : "add";
    return fromUnit(amount, unit, op);
  }

  // Spanish: "en 30 días", "hace 2 semanas", "dentro de 3 meses"
  const es = new RegExp(`^(?:(?:en|dentro de) ${AMOUNT_TOKEN}|hace ${AMOUNT_TOKEN}) (\\S+)$`).exec(phrase);
  if (es) {
    const op: "add" | "subtract" = es[2] ? "subtract" : "add";
    const token = es[2] ?? es[1];
    const unit = ES_UNITS[es[3]];
    const amount = parseAmount(token);
    if (amount === null || !unit) return null;
    return fromUnit(amount, unit, op);
  }

  return null;
}

function finalize(shift: Shift, start: DateParts): NlDateResult {
  if (shift.business) {
    const target = applyBusinessDays(start, shift.days, shift.op);
    if (!isValidDateParts(target)) return { ok: false, error: "range" };
    const moved = diffDays(start, target);
    return {
      ok: true,
      start,
      op: moved < 0 ? "subtract" : "add",
      years: 0,
      months: 0,
      weeks: 0,
      days: Math.abs(moved),
    };
  }

  const sign = shift.op === "add" ? 1 : -1;
  let cursor = addYears(start, sign * shift.years);
  if (!isValidDateParts(cursor)) return { ok: false, error: "range" };
  cursor = addMonths(cursor, sign * shift.months);
  if (!isValidDateParts(cursor)) return { ok: false, error: "range" };
  const totalDays = shift.weeks * 7 + shift.days;
  if (totalDays > 0) {
    cursor = addDays(cursor, sign * totalDays);
    if (!isValidDateParts(cursor)) return { ok: false, error: "range" };
  }
  return {
    ok: true,
    start,
    op: shift.op,
    years: shift.years,
    months: shift.months,
    weeks: shift.weeks,
    days: shift.days,
  };
}

/**
 * Parses an English/Hindi/Spanish date phrase relative to `today`.
 * Returns the starting date and shift so the calculator form can reflect it.
 */
export function parseDatePhrase(input: string, today: DateParts): NlDateResult {
  if (!isValidDateParts(today)) return { ok: false, error: "range" };
  const phrase = normalize(input);
  if (!phrase) return { ok: false, error: "empty" };

  // Explicit ISO date ("2026-01-15")
  if (/^\d{4}-\d{2}-\d{2}$/.test(phrase)) {
    const parsed = parseISODate(phrase);
    if (!parsed) return { ok: false, error: "unrecognized" };
    return finalize({ op: "add", years: 0, months: 0, weeks: 0, days: 0 }, parsed);
  }

  const shift = parseShift(phrase, today);
  if (shift && "error" in shift) return { ok: false, error: shift.error };
  if (!shift) return { ok: false, error: "unrecognized" };
  return finalize(shift, today);
}
