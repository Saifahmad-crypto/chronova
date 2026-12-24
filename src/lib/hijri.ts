/**
 * Hijri (Islamic) calendar converter using the tabular civil calendar.
 * Arithmetic is deterministic and works offline. Local moon-sighting
 * calendars (e.g. Umm al-Qura) can differ by a day, which the UI notes.
 */
import type { DateParts } from "./date-math.ts";
import { gregorianToJdn, jdnToGregorian } from "./julian.ts";

export type HijriDate = { year: number; month: number; day: number };

export const HIJRI_MONTHS = [
  "Muharram",
  "Safar",
  "Rabi al-Awwal",
  "Rabi al-Thani",
  "Jumada al-Awwal",
  "Jumada al-Akhirah",
  "Rajab",
  "Shaban",
  "Ramadan",
  "Shawwal",
  "Dhu al-Qadah",
  "Dhu al-Hijjah",
];

const HIJRI_EPOCH_JDN = 1948440; // 1 Muharram 1 AH (civil epoch)

/** True for the 11 leap years in a 30-year tabular Hijri cycle. */
export function isHijriLeapYear(year: number): boolean {
  return ((11 * year + 14) % 30) < 11;
}

/** Number of days in a Hijri month: 30 for odd months and month 12 in leap years. */
export function hijriMonthDays(year: number, month: number): number {
  if (month === 12) return isHijriLeapYear(year) ? 30 : 29;
  return month % 2 === 1 ? 30 : 29;
}

export function isValidHijriDate(date: HijriDate): boolean {
  return (
    Number.isInteger(date.year) &&
    date.year >= 1 &&
    date.year <= 9666 &&
    Number.isInteger(date.month) &&
    date.month >= 1 &&
    date.month <= 12 &&
    Number.isInteger(date.day) &&
    date.day >= 1 &&
    date.day <= hijriMonthDays(date.year, date.month)
  );
}

/** Integer Julian Day Number for a Hijri date. */
export function hijriToJdn(date: HijriDate): number {
  return (
    date.day +
    Math.ceil(29.5 * (date.month - 1)) +
    (date.year - 1) * 354 +
    Math.floor((3 + 11 * date.year) / 30) +
    HIJRI_EPOCH_JDN -
    1
  );
}

/** Hijri date for an integer Julian Day Number. */
export function jdnToHijri(jdn: number): HijriDate {
  const year = Math.floor((30 * (jdn - HIJRI_EPOCH_JDN) + 10646) / 10631);
  for (let month = 1; month <= 12; month += 1) {
    const start = hijriToJdn({ year, month, day: 1 });
    const next =
      month === 12
        ? hijriToJdn({ year: year + 1, month: 1, day: 1 })
        : hijriToJdn({ year, month: month + 1, day: 1 });
    if (jdn >= start && jdn < next) {
      return { year, month, day: jdn - start + 1 };
    }
  }
  return { year, month: 12, day: hijriMonthDays(year, 12) };
}

export function gregorianToHijri(parts: DateParts): HijriDate {
  return jdnToHijri(gregorianToJdn(parts));
}

export function hijriToGregorian(date: HijriDate): DateParts {
  return jdnToGregorian(hijriToJdn(date));
}

export function hijriMonthName(month: number): string {
  return HIJRI_MONTHS[month - 1] ?? "";
}
