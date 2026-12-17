/**
 * Built-in public holiday rules — no network or API required.
 *
 * Each country is computed algorithmically for any year, so the Holiday
 * Finder and Long Weekend Finder work fully offline. Fixed-date holidays,
 * nth-weekday holidays (e.g. Thanksgiving), and Easter-derived holidays
 * (Good Friday, Easter Monday) are supported.
 */

export type Holiday = {
  /** ISO date, YYYY-MM-DD. */
  date: string;
  localName: string;
  name: string;
  global?: boolean;
};

export type HolidayCountry = { code: string; name: string };

export const holidayCountries: HolidayCountry[] = [
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "IN", name: "India" },
  { code: "CA", name: "Canada" },
  { code: "AU", name: "Australia" },
  { code: "DE", name: "Germany" },
  { code: "FR", name: "France" },
  { code: "BR", name: "Brazil" },
  { code: "MX", name: "Mexico" },
  { code: "JP", name: "Japan" },
  { code: "ES", name: "Spain" },
  { code: "IT", name: "Italy" },
  { code: "NL", name: "Netherlands" },
  { code: "SE", name: "Sweden" },
  { code: "CH", name: "Switzerland" },
  { code: "SG", name: "Singapore" },
  { code: "AE", name: "United Arab Emirates" },
  { code: "ZA", name: "South Africa" },
  { code: "KR", name: "South Korea" },
  { code: "ID", name: "Indonesia" },
];

function pad(value: number, length = 2): string {
  return String(value).padStart(length, "0");
}

function iso(year: number, month: number, day: number): string {
  return `${pad(year, 4)}-${pad(month)}-${pad(day)}`;
}

/** Shifts a civil date by a number of days and returns the ISO string. */
function shift(year: number, month: number, day: number, deltaDays: number): string {
  const date = new Date(Date.UTC(year, month - 1, day + deltaDays));
  return `${pad(date.getUTCFullYear(), 4)}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
}

/** Day-of-month for the nth occurrence of a weekday in a month. */
function nthWeekday(year: number, month: number, weekday: number, n: number): number {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const offset = (weekday - first.getUTCDay() + 7) % 7;
  return 1 + offset + (n - 1) * 7;
}

/** Day-of-month for the last occurrence of a weekday in a month. */
function lastWeekday(year: number, month: number, weekday: number): number {
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const lastDow = new Date(Date.UTC(year, month - 1, lastDay)).getUTCDay();
  const offset = (lastDow - weekday + 7) % 7;
  return lastDay - offset;
}

/** Gregorian Easter Sunday (anonymous computus). Months are 3 (March) or 4 (April). */
function easterSunday(year: number): { month: number; day: number } {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { month, day };
}

function easterOffset(year: number, deltaDays: number): string {
  const easter = easterSunday(year);
  return shift(year, easter.month, easter.day, deltaDays);
}

/** Weekday constants matching Date.getUTCDay(). */
const SUN = 0;
const MON = 1;
const TUE = 2;
const WED = 3;
const THU = 4;
const FRI = 5;
const SAT = 6;

type Rule = (year: number) => Array<Holiday>;

function makeFixed(year: number) {
  return (month: number, day: number, name: string): Holiday => ({
    date: iso(year, month, day),
    localName: name,
    name,
  });
}

const rules: Record<string, Rule> = {
  US: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      f(1, nthWeekday(year, 1, MON, 3), "Martin Luther King Jr. Day"),
      f(2, nthWeekday(year, 2, MON, 3), "Washington's Birthday"),
      f(5, lastWeekday(year, 5, MON), "Memorial Day"),
      f(6, 19, "Juneteenth National Independence Day"),
      f(7, 4, "Independence Day"),
      f(9, nthWeekday(year, 9, MON, 1), "Labor Day"),
      f(10, nthWeekday(year, 10, MON, 2), "Columbus Day"),
      f(11, 11, "Veterans Day"),
      f(11, nthWeekday(year, 11, THU, 4), "Thanksgiving Day"),
      f(12, 25, "Christmas Day"),
    ];
  },
  GB: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      { date: easterOffset(year, -2), localName: "Good Friday", name: "Good Friday" },
      { date: easterOffset(year, 1), localName: "Easter Monday", name: "Easter Monday" },
      f(5, nthWeekday(year, 5, MON, 1), "Early May Bank Holiday"),
      f(5, lastWeekday(year, 5, MON), "Spring Bank Holiday"),
      f(8, lastWeekday(year, 8, MON), "Summer Bank Holiday"),
      f(12, 25, "Christmas Day"),
      f(12, 26, "Boxing Day"),
    ];
  },
  IN: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 26, "Republic Day"),
      { date: easterOffset(year, -2), localName: "Good Friday", name: "Good Friday" },
      f(8, 15, "Independence Day"),
      f(10, 2, "Gandhi Jayanti"),
      f(12, 25, "Christmas Day"),
    ];
  },
  CA: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      { date: easterOffset(year, -2), localName: "Good Friday", name: "Good Friday" },
      f(7, 1, "Canada Day"),
      f(9, nthWeekday(year, 9, MON, 1), "Labour Day"),
      f(12, 25, "Christmas Day"),
    ];
  },
  AU: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      f(1, 26, "Australia Day"),
      { date: easterOffset(year, -2), localName: "Good Friday", name: "Good Friday" },
      { date: easterOffset(year, 1), localName: "Easter Monday", name: "Easter Monday" },
      f(4, 25, "Anzac Day"),
      f(12, 25, "Christmas Day"),
      f(12, 26, "Boxing Day"),
    ];
  },
  DE: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      { date: easterOffset(year, -2), localName: "Good Friday", name: "Good Friday" },
      { date: easterOffset(year, 1), localName: "Easter Monday", name: "Easter Monday" },
      f(5, 1, "Labour Day"),
      f(10, 3, "German Unity Day"),
      f(12, 25, "Christmas Day"),
      f(12, 26, "Boxing Day"),
    ];
  },
  FR: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      { date: easterOffset(year, 1), localName: "Easter Monday", name: "Easter Monday" },
      f(5, 1, "Labour Day"),
      f(5, 8, "Victory Day"),
      f(7, 14, "Bastille Day"),
      f(8, 15, "Assumption Day"),
      f(11, 1, "All Saints' Day"),
      f(11, 11, "Armistice Day"),
      f(12, 25, "Christmas Day"),
    ];
  },
  BR: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      { date: easterOffset(year, -2), localName: "Good Friday", name: "Good Friday" },
      f(4, 21, "Tiradentes"),
      f(5, 1, "Labour Day"),
      f(9, 7, "Independence Day"),
      f(10, 12, "Our Lady of Aparecida"),
      f(11, 2, "All Souls' Day"),
      f(11, 15, "Republic Day"),
      f(12, 25, "Christmas Day"),
    ];
  },
  MX: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      f(2, nthWeekday(year, 2, MON, 1), "Constitution Day"),
      f(3, nthWeekday(year, 3, MON, 3), "Benito Juárez's Birthday"),
      f(5, 1, "Labour Day"),
      f(9, 16, "Independence Day"),
      f(11, nthWeekday(year, 11, MON, 3), "Revolution Day"),
      f(12, 25, "Christmas Day"),
    ];
  },
  JP: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      f(1, nthWeekday(year, 1, MON, 2), "Coming of Age Day"),
      f(2, 11, "National Foundation Day"),
      f(2, 23, "Emperor's Birthday"),
      f(4, 29, "Showa Day"),
      f(5, 3, "Constitution Memorial Day"),
      f(5, 4, "Greenery Day"),
      f(5, 5, "Children's Day"),
      f(7, nthWeekday(year, 7, MON, 3), "Marine Day"),
      f(8, 11, "Mountain Day"),
      f(9, nthWeekday(year, 9, MON, 3), "Respect for the Aged Day"),
      f(10, nthWeekday(year, 10, MON, 2), "Sports Day"),
      f(11, 3, "Culture Day"),
      f(11, 23, "Labour Thanksgiving Day"),
    ];
  },
  ES: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      f(1, 6, "Epiphany"),
      { date: easterOffset(year, -2), localName: "Good Friday", name: "Good Friday" },
      f(5, 1, "Labour Day"),
      f(8, 15, "Assumption of Mary"),
      f(10, 12, "National Day of Spain"),
      f(11, 1, "All Saints' Day"),
      f(12, 6, "Constitution Day"),
      f(12, 8, "Immaculate Conception"),
      f(12, 25, "Christmas Day"),
    ];
  },
  IT: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      f(1, 6, "Epiphany"),
      { date: easterOffset(year, -2), localName: "Good Friday", name: "Good Friday" },
      { date: easterOffset(year, 1), localName: "Easter Monday", name: "Easter Monday" },
      f(4, 25, "Liberation Day"),
      f(5, 1, "Labour Day"),
      f(6, 2, "Republic Day"),
      f(8, 15, "Assumption of Mary"),
      f(11, 1, "All Saints' Day"),
      f(12, 8, "Immaculate Conception"),
      f(12, 25, "Christmas Day"),
      f(12, 26, "St. Stephen's Day"),
    ];
  },
  NL: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      { date: easterOffset(year, 1), localName: "Easter Monday", name: "Easter Monday" },
      f(4, 27, "King's Day"),
      { date: easterOffset(year, 39), localName: "Ascension Day", name: "Ascension Day" },
      { date: easterOffset(year, 50), localName: "Whit Monday", name: "Whit Monday" },
      f(12, 25, "Christmas Day"),
      f(12, 26, "St. Stephen's Day"),
    ];
  },
  SE: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      { date: easterOffset(year, -2), localName: "Good Friday", name: "Good Friday" },
      { date: easterOffset(year, 1), localName: "Easter Monday", name: "Easter Monday" },
      f(5, 1, "Labour Day"),
      { date: easterOffset(year, 39), localName: "Ascension Day", name: "Ascension Day" },
      { date: easterOffset(year, 50), localName: "Whit Monday", name: "Whit Monday" },
      f(6, 6, "National Day of Sweden"),
      f(11, 1, "All Saints' Day"),
      f(12, 25, "Christmas Day"),
      f(12, 26, "St. Stephen's Day"),
    ];
  },
  CH: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      { date: easterOffset(year, -2), localName: "Good Friday", name: "Good Friday" },
      { date: easterOffset(year, 1), localName: "Easter Monday", name: "Easter Monday" },
      f(5, 1, "Labour Day"),
      f(5, 1, "Ascension Day"),
      f(12, 25, "Christmas Day"),
      f(12, 26, "St. Stephen's Day"),
    ];
  },
  SG: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      f(2, nthWeekday(year, 2, MON, 3), "Chinese New Year"),
      { date: easterOffset(year, -2), localName: "Good Friday", name: "Good Friday" },
      f(5, 1, "Labour Day"),
      f(8, 9, "National Day"),
      f(12, 25, "Christmas Day"),
    ];
  },
  AE: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      f(4, 10, "Eid al-Fitr"),
      f(6, 15, "Arafat Day"),
      f(6, 16, "Eid al-Adha"),
      f(7, 7, "Islamic New Year"),
      f(9, 15, "Prophet Muhammad's Birthday"),
      f(12, 1, "Commemoration Day"),
      f(12, 2, "UAE National Day"),
    ];
  },
  ZA: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      f(3, 21, "Human Rights Day"),
      { date: easterOffset(year, -2), localName: "Good Friday", name: "Good Friday" },
      { date: easterOffset(year, 1), localName: "Family Day", name: "Family Day" },
      f(4, 27, "Freedom Day"),
      f(5, 1, "Workers' Day"),
      f(6, 16, "Youth Day"),
      f(8, 9, "National Women's Day"),
      f(9, 24, "Heritage Day"),
      f(12, 16, "Day of Reconciliation"),
      f(12, 25, "Christmas Day"),
      f(12, 26, "Day of Goodwill"),
    ];
  },
  KR: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      f(3, 1, "Independence Movement Day"),
      f(5, 5, "Children's Day"),
      f(6, 6, "Memorial Day"),
      f(8, 15, "Liberation Day"),
      f(10, 3, "National Foundation Day"),
      f(10, 9, "Hangul Day"),
      f(12, 25, "Christmas Day"),
    ];
  },
  ID: (year) => {
    const f = makeFixed(year);
    return [
      f(1, 1, "New Year's Day"),
      f(3, 11, "Isra and Mi'raj"),
      f(4, 1, "Labour Day"),
      f(5, 29, "Ascension of Jesus Christ"),
      f(6, 1, "Pancasila Day"),
      f(8, 17, "Independence Day"),
      f(12, 25, "Christmas Day"),
    ];
  },
};

/** Supported countries that have built-in holiday rules. */
export function getHolidayCountries(): HolidayCountry[] {
  return holidayCountries;
}

import { customHolidaysForYear } from "@/lib/custom-holidays.ts";

/** Public holidays for a country and year, computed locally (no network).
 *  Includes user-defined custom holidays for that year. */
export function getHolidays(countryCode: string, year: number): Holiday[] {
  const rule = rules[countryCode.toUpperCase()];
  let holidays: Holiday[] = [];
  if (rule) {
    holidays = rule(year)
      .filter((holiday) => holiday.date !== "")
      .sort((a, b) => a.date.localeCompare(b.date));
  }
  const custom = customHolidaysForYear(year).map((item) => ({
    date: item.date,
    localName: item.name,
    name: item.name,
  }));
  return [...holidays, ...custom].sort((a, b) => a.date.localeCompare(b.date));
}
