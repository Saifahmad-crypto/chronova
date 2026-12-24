/**
 * Calculation test-suite for Chronova's shared date/time libraries.
 * Run with: npm test
 */
import assert from "node:assert/strict";
import {
  addDays,
  addMonths,
  addYears,
  businessDaysBetween,
  calculateAge,
  calendarSpan,
  dayOfYear,
  daysInMonth,
  daysInYear,
  diffDays,
  formatCivilDate,
  isLeapYear,
  isoWeek,
  isoWeekRange,
  nextLeapYear,
  parseDateList,
  parseISODate,
  previousLeapYear,
  toISO,
  weekdayIndex,
  type DateParts,
} from "../src/lib/date-math.ts";
import { parseDatePhrase } from "../src/lib/nl-date.ts";
import {
  convertWallTime,
  formatMinutesDuration,
  formatOffsetLabel,
  getOffsetMinutes,
  getZonedParts,
  resolveWallTime,
} from "../src/lib/timezone.ts";
import {
  parseCron,
  describeSummary,
  findNextRuns,
  SPECS,
} from "../src/lib/cron.ts";
import {
  suggestBedtimes,
  suggestWaketimes,
  recommendedCycleIndex,
  sleepDebtSummary,
  SLEEP_AGE_GUIDE,
  type SleepAgeGroup,
  caffeineRemaining,
  hoursUntilBelow,
  estimatePregnancy,
} from "../src/lib/calc-extra.ts";
import { getSunTimesUtc, utcMinutesToDate, dayLengthMinutes } from "../src/lib/sun.ts";
import {
  collectBackup,
  parseBackup,
  applyBackup,
  serializeBackup,
  countLocalEntries,
  BACKUP_APP,
  type BackupPayload,
} from "../src/lib/backup.ts";
import {
  buildIcs,
  formatIcsDateTime,
  escapeIcsText,
  slugifyFilename,
  addIsoDays,
} from "../src/lib/ics.ts";
import {
  addHistoryEntry,
  clearHistory,
  clearHistoryForPath,
  getHistoryForPath,
  readHistory,
} from "../src/lib/history.ts";
import { buildSyncedUrl } from "../src/lib/url-state.ts";
import {
  formatJdDateTime,
  gregorianToJdn,
  jdToDateTime,
  jdnToGregorian,
  julianDateMidnight,
  julianDayOfYear,
  modifiedJulianDate,
} from "../src/lib/julian.ts";
import {
  gregorianToHijri,
  hijriMonthDays,
  hijriToGregorian,
  hijriToJdn,
  isHijriLeapYear,
  jdnToHijri,
} from "../src/lib/hijri.ts";
import { getGoldenHours } from "../src/lib/golden-hour.ts";
import { predictPeriods } from "../src/lib/period.ts";
import { calculateOvertime } from "../src/lib/overtime.ts";
import { generatePaydays } from "../src/lib/pay-period.ts";
import { buildCronExpression, validateBuiltCron } from "../src/lib/cron-builder.ts";
import {
  BREATHING_PATTERNS,
  breathingPosition,
  getBreathingPattern,
  patternCycleSeconds,
} from "../src/lib/breathing.ts";
import { convertTimestampLine, parseBatchTimestamps } from "../src/lib/batch-timestamps.ts";

let passed = 0;
function check(name: string, fn: () => void) {
  try {
    fn();
    passed += 1;
  } catch (error) {
    console.error(`FAIL: ${name}`);
    throw error;
  }
}

// ---------------------------------------------------------------- date basis
check("leap year rules", () => {
  assert.equal(isLeapYear(2024), true);
  assert.equal(isLeapYear(2023), false);
  assert.equal(isLeapYear(2000), true);
  assert.equal(isLeapYear(1900), false);
  assert.equal(isLeapYear(2100), false);
  assert.equal(isLeapYear(2400), true);
});

check("days in month / year", () => {
  assert.equal(daysInMonth(2024, 2), 29);
  assert.equal(daysInMonth(2023, 2), 28);
  assert.equal(daysInMonth(1900, 2), 28);
  assert.equal(daysInMonth(2000, 2), 29);
  assert.equal(daysInMonth(2026, 12), 31);
  assert.equal(daysInYear(2024), 366);
  assert.equal(daysInYear(2026), 365);
});

check("ISO date parsing rejects impossible dates", () => {
  assert.equal(parseISODate("2024-02-29")?.day, 29);
  assert.equal(parseISODate("2023-02-29"), null);
  assert.equal(parseISODate("2026-04-31"), null);
  assert.equal(parseISODate("2026-13-01"), null);
  assert.equal(parseISODate("2026-00-10"), null);
  assert.equal(parseISODate("2026-1-5"), null);
  assert.equal(parseISODate(""), null);
  assert.equal(parseISODate("not-a-date"), null);
  assert.equal(toISO({ year: 2024, month: 2, day: 9 }), "2024-02-09");
});

// ---------------------------------------------------------------- arithmetic
check("addDays across leap day and year boundaries", () => {
  assert.deepEqual(addDays({ year: 2024, month: 2, day: 28 }, 1), { year: 2024, month: 2, day: 29 });
  assert.deepEqual(addDays({ year: 2024, month: 2, day: 28 }, 2), { year: 2024, month: 3, day: 1 });
  assert.deepEqual(addDays({ year: 2023, month: 12, day: 31 }, 1), { year: 2024, month: 1, day: 1 });
  assert.deepEqual(addDays({ year: 2024, month: 1, day: 1 }, -1), { year: 2023, month: 12, day: 31 });
  assert.deepEqual(addDays({ year: 2024, month: 3, day: 1 }, -1), { year: 2024, month: 2, day: 29 });
});

check("addMonths clamps month-end and handles negative offsets", () => {
  assert.deepEqual(addMonths({ year: 2024, month: 1, day: 31 }, 1), { year: 2024, month: 2, day: 29 });
  assert.deepEqual(addMonths({ year: 2023, month: 1, day: 31 }, 1), { year: 2023, month: 2, day: 28 });
  assert.deepEqual(addMonths({ year: 2024, month: 3, day: 31 }, -1), { year: 2024, month: 2, day: 29 });
  assert.deepEqual(addMonths({ year: 2024, month: 1, day: 15 }, -2), { year: 2023, month: 11, day: 15 });
  assert.deepEqual(addMonths({ year: 2024, month: 12, day: 15 }, 1), { year: 2025, month: 1, day: 15 });
  assert.deepEqual(addMonths({ year: 2024, month: 1, day: 15 }, -13), { year: 2022, month: 12, day: 15 });
  assert.deepEqual(addMonths({ year: 2024, month: 5, day: 31 }, 1), { year: 2024, month: 6, day: 30 });
});

check("addYears handles leap day", () => {
  assert.deepEqual(addYears({ year: 2024, month: 2, day: 29 }, 1), { year: 2025, month: 2, day: 28 });
  assert.deepEqual(addYears({ year: 2024, month: 2, day: 29 }, 4), { year: 2028, month: 2, day: 29 });
  assert.deepEqual(addYears({ year: 2024, month: 2, day: 29 }, -1), { year: 2023, month: 2, day: 28 });
});

check("diffDays direction and leap-year lengths", () => {
  assert.equal(diffDays({ year: 2024, month: 2, day: 28 }, { year: 2024, month: 3, day: 1 }), 2);
  assert.equal(diffDays({ year: 2023, month: 2, day: 28 }, { year: 2023, month: 3, day: 1 }), 1);
  assert.equal(diffDays({ year: 2026, month: 1, day: 1 }, { year: 2027, month: 1, day: 1 }), 365);
  assert.equal(diffDays({ year: 2024, month: 1, day: 1 }, { year: 2025, month: 1, day: 1 }), 366);
  assert.equal(diffDays({ year: 2024, month: 3, day: 1 }, { year: 2024, month: 2, day: 28 }), -2);
  assert.equal(diffDays({ year: 2026, month: 12, day: 16 }, { year: 2026, month: 12, day: 16 }), 0);
});

check("calendarSpan across month ends", () => {
  assert.deepEqual(calendarSpan({ year: 2020, month: 1, day: 31 }, { year: 2020, month: 3, day: 1 }), {
    years: 0,
    months: 1,
    days: 1,
    totalDays: 30,
  });
  assert.deepEqual(calendarSpan({ year: 2024, month: 1, day: 31 }, { year: 2024, month: 2, day: 29 }), {
    years: 0,
    months: 1,
    days: 0,
    totalDays: 29,
  });
  assert.deepEqual(calendarSpan({ year: 2023, month: 12, day: 15 }, { year: 2024, month: 1, day: 15 }), {
    years: 0,
    months: 1,
    days: 0,
    totalDays: 31,
  });
  assert.equal(calendarSpan({ year: 2024, month: 3, day: 1 }, { year: 2024, month: 2, day: 28 }), null);
});

check("age calculator incl. leap-day births", () => {
  const age = calculateAge({ year: 2000, month: 1, day: 15 }, { year: 2026, month: 3, day: 10 });
  assert.ok(age);
  assert.deepEqual([age.years, age.months, age.days], [26, 1, 23]);
  assert.deepEqual(age.nextBirthday, { year: 2027, month: 1, day: 15 });

  const leap = calculateAge({ year: 2000, month: 2, day: 29 }, { year: 2026, month: 2, day: 28 });
  assert.ok(leap);
  assert.deepEqual([leap.years, leap.months, leap.days], [26, 0, 0]);
  assert.deepEqual(leap.nextBirthday, { year: 2027, month: 2, day: 28 });
  assert.equal(leap.daysToNextBirthday, 365);

  const onBirthday = calculateAge({ year: 2000, month: 12, day: 16 }, { year: 2026, month: 12, day: 16 });
  assert.ok(onBirthday);
  assert.deepEqual([onBirthday.years, onBirthday.months, onBirthday.days], [26, 0, 0]);
  assert.deepEqual(onBirthday.nextBirthday, { year: 2027, month: 12, day: 16 });

  const beforeBirth = calculateAge({ year: 2027, month: 1, day: 1 }, { year: 2026, month: 12, day: 16 });
  assert.equal(beforeBirth, null);

  const nextLeapBirthday = calculateAge({ year: 2000, month: 2, day: 29 }, { year: 2027, month: 3, day: 1 });
  assert.ok(nextLeapBirthday);
  assert.deepEqual(nextLeapBirthday.nextBirthday, { year: 2028, month: 2, day: 29 });
});

// ---------------------------------------------------------------- ISO weeks
check("ISO week numbers at year boundaries", () => {
  assert.deepEqual(isoWeek({ year: 2021, month: 1, day: 1 }), { week: 53, year: 2020 });
  assert.deepEqual(isoWeek({ year: 2020, month: 12, day: 31 }), { week: 53, year: 2020 });
  assert.deepEqual(isoWeek({ year: 2021, month: 1, day: 4 }), { week: 1, year: 2021 });
  assert.deepEqual(isoWeek({ year: 2024, month: 12, day: 30 }), { week: 1, year: 2025 });
  assert.deepEqual(isoWeek({ year: 2024, month: 12, day: 29 }), { week: 52, year: 2024 });
  assert.deepEqual(isoWeek({ year: 2016, month: 1, day: 1 }), { week: 53, year: 2015 });
  assert.deepEqual(isoWeek({ year: 2019, month: 12, day: 30 }), { week: 1, year: 2020 });
  assert.deepEqual(isoWeek({ year: 2026, month: 12, day: 16 }), { week: 51, year: 2026 });
  assert.deepEqual(isoWeek({ year: 2026, month: 12, day: 31 }), { week: 53, year: 2026 });
  assert.deepEqual(isoWeek({ year: 2000, month: 1, day: 1 }), { week: 52, year: 1999 });
});

check("ISO week range and day of year", () => {
  assert.deepEqual(isoWeekRange({ year: 2021, month: 1, day: 1 }), {
    start: { year: 2020, month: 12, day: 28 },
    end: { year: 2021, month: 1, day: 3 },
  });
  assert.deepEqual(isoWeekRange({ year: 2026, month: 12, day: 16 }), {
    start: { year: 2026, month: 12, day: 14 },
    end: { year: 2026, month: 12, day: 20 },
  });
  assert.equal(dayOfYear({ year: 2024, month: 12, day: 31 }), 366);
  assert.equal(dayOfYear({ year: 2026, month: 12, day: 31 }), 365);
  assert.equal(dayOfYear({ year: 2024, month: 3, day: 1 }), 61);
});

check("leap year helpers", () => {
  assert.equal(nextLeapYear(2023), 2024);
  assert.equal(nextLeapYear(2024), 2028);
  assert.equal(nextLeapYear(2096), 2104);
  assert.equal(nextLeapYear(1896), 1904);
  assert.equal(previousLeapYear(2024), 2020);
  assert.equal(previousLeapYear(2100), 2096);
});

check("date list parsing", () => {
  const parsed = parseDateList("2026-01-01, 2026-01-01\n2026-12-25 bad-date 2026-02-30");
  assert.equal(parsed.dates.length, 2);
  assert.deepEqual(parsed.dates.map(toISO), ["2026-01-01", "2026-12-25"]);
  assert.deepEqual(parsed.invalid, ["bad-date", "2026-02-30"]);
});

// ---------------------------------------------------------------- business days
check("business days: weekdays, weekends, holidays", () => {
  const start = { year: 2024, month: 12, day: 23 };
  const end = { year: 2024, month: 12, day: 31 };
  const base = businessDaysBetween(start, end);
  assert.ok(base);
  assert.equal(base.businessDays, 6);
  assert.equal(base.weekendDays, 2);
  assert.equal(base.calendarDays, 8);

  const withStart = businessDaysBetween(start, end, { includeStart: true });
  assert.equal(withStart?.businessDays, 7);

  const withHolidays = businessDaysBetween(start, end, {
    holidays: [
      { year: 2024, month: 12, day: 25 },
      { year: 2024, month: 12, day: 25 },
      { year: 2024, month: 12, day: 28 },
    ],
  });
  assert.equal(withHolidays?.businessDays, 5);
  assert.equal(withHolidays?.holidayDays, 1);

  const allDays = businessDaysBetween(start, end, { excludeWeekends: false });
  assert.equal(allDays?.businessDays, 8);
  assert.equal(allDays?.weekendDays, 0);

  assert.equal(businessDaysBetween(end, start), null);

  const sameDay = { year: 2026, month: 12, day: 16 };
  assert.equal(businessDaysBetween(sameDay, sameDay)?.businessDays, 0);
  assert.equal(businessDaysBetween(sameDay, sameDay, { includeStart: true })?.businessDays, 1);
});

// ---------------------------------------------------------------- timezones
check("offsets are DST-aware", () => {
  const jan = new Date("2026-01-15T12:00:00Z");
  const jul = new Date("2026-07-15T12:00:00Z");
  assert.equal(getOffsetMinutes(jan, "Asia/Kolkata"), 330);
  assert.equal(getOffsetMinutes(jan, "America/New_York"), -300);
  assert.equal(getOffsetMinutes(jul, "America/New_York"), -240);
  assert.equal(getOffsetMinutes(jan, "Europe/London"), 0);
  assert.equal(getOffsetMinutes(jul, "Europe/London"), 60);
  assert.equal(getOffsetMinutes(jan, "Australia/Sydney"), 660);
  assert.equal(getOffsetMinutes(jul, "Australia/Sydney"), 600);
  assert.equal(getOffsetMinutes(jan, "Asia/Kathmandu"), 345);
  assert.equal(getOffsetMinutes(jan, "UTC"), 0);
  assert.equal(formatOffsetLabel(330), "UTC+05:30");
  assert.equal(formatOffsetLabel(-240), "UTC-04:00");
  assert.equal(formatOffsetLabel(345), "UTC+05:45");
  assert.equal(formatOffsetLabel(0), "UTC");
  assert.equal(formatMinutesDuration(330), "5 hours 30 minutes");
  assert.equal(formatMinutesDuration(60), "1 hour");
  assert.equal(formatMinutesDuration(0), "0 minutes");
});

check("zone offsets at exact DST transitions", () => {
  assert.equal(getOffsetMinutes(new Date("2026-03-08T06:59:59Z"), "America/New_York"), -300);
  assert.equal(getOffsetMinutes(new Date("2026-03-08T07:00:00Z"), "America/New_York"), -240);
  assert.equal(getOffsetMinutes(new Date("2026-11-01T05:59:59Z"), "America/New_York"), -240);
  assert.equal(getOffsetMinutes(new Date("2026-11-01T06:00:00Z"), "America/New_York"), -300);
  assert.equal(getOffsetMinutes(new Date("2026-03-29T00:59:59Z"), "Europe/London"), 0);
  assert.equal(getOffsetMinutes(new Date("2026-03-29T01:00:00Z"), "Europe/London"), 60);
});

check("zoned parts use h23 midnight", () => {
  const p = getZonedParts(new Date("2026-01-15T18:30:00Z"), "Asia/Kolkata");
  assert.deepEqual([p.year, p.month, p.day, p.hour, p.minute, p.second, p.weekday], [2026, 1, 16, 0, 0, 0, 5]);
});

check("resolveWallTime: valid time", () => {
  const r = resolveWallTime({ year: 2026, month: 1, day: 15, hour: 12, minute: 0 }, "Asia/Kolkata");
  assert.equal(r.status, "valid");
  if (r.status === "valid") {
    assert.equal(r.date.toISOString(), "2026-01-15T06:30:00.000Z");
    assert.equal(r.offsetMinutes, 330);
  }
});

check("resolveWallTime: nonexistent spring-forward time", () => {
  const r = resolveWallTime({ year: 2026, month: 3, day: 8, hour: 2, minute: 30 }, "America/New_York");
  assert.equal(r.status, "nonexistent");
  if (r.status === "nonexistent") {
    const before = getZonedParts(r.before, "America/New_York");
    const after = getZonedParts(r.after, "America/New_York");
    assert.deepEqual([before.hour, before.minute], [1, 30]);
    assert.deepEqual([after.hour, after.minute], [3, 30]);
  }
  const london = resolveWallTime({ year: 2026, month: 3, day: 29, hour: 1, minute: 30 }, "Europe/London");
  assert.equal(london.status, "nonexistent");
});

check("resolveWallTime: ambiguous fall-back time", () => {
  const r = resolveWallTime({ year: 2026, month: 11, day: 1, hour: 1, minute: 30 }, "America/New_York");
  assert.equal(r.status, "ambiguous");
  if (r.status === "ambiguous") {
    assert.equal(r.candidates.length, 2);
    assert.equal(r.candidates[0].date.toISOString(), "2026-11-01T05:30:00.000Z");
    assert.equal(r.candidates[0].offsetMinutes, -240);
    assert.equal(r.candidates[1].date.toISOString(), "2026-11-01T06:30:00.000Z");
    assert.equal(r.candidates[1].offsetMinutes, -300);
  }
  const london = resolveWallTime({ year: 2026, month: 10, day: 25, hour: 1, minute: 30 }, "Europe/London");
  assert.equal(london.status, "ambiguous");
});

check("convertWallTime: across zones and date lines", () => {
  const a = convertWallTime({ year: 2026, month: 1, day: 15, hour: 12, minute: 0 }, "Asia/Kolkata", "America/New_York");
  assert.equal(a.status, "valid");
  if (a.status === "valid") {
    assert.deepEqual([a.target.year, a.target.month, a.target.day, a.target.hour, a.target.minute], [2026, 1, 15, 1, 30]);
    assert.equal(a.targetOffsetMinutes, -300);
    assert.equal(a.dayShift, 0);
  }

  const b = convertWallTime({ year: 2026, month: 1, day: 15, hour: 23, minute: 0 }, "Asia/Kolkata", "Pacific/Auckland");
  assert.equal(b.status, "valid");
  if (b.status === "valid") {
    assert.deepEqual([b.target.day, b.target.hour, b.target.minute], [16, 6, 30]);
    assert.equal(b.dayShift, 1);
  }

  const c = convertWallTime({ year: 2026, month: 6, day: 15, hour: 12, minute: 0 }, "Europe/London", "America/Los_Angeles");
  assert.equal(c.status, "valid");
  if (c.status === "valid") {
    assert.deepEqual([c.target.hour, c.target.minute], [4, 0]);
    assert.equal(c.targetOffsetMinutes, -420);
  }

  const nonexistent = convertWallTime({ year: 2026, month: 3, day: 8, hour: 2, minute: 30 }, "America/New_York", "Europe/London");
  assert.equal(nonexistent.status, "nonexistent");

  const ambiguous = convertWallTime({ year: 2026, month: 11, day: 1, hour: 1, minute: 30 }, "America/New_York", "UTC");
  assert.equal(ambiguous.status, "ambiguous");
  if (ambiguous.status === "ambiguous") {
    assert.equal(ambiguous.candidates.length, 2);
    assert.deepEqual([ambiguous.candidates[0].target.hour, ambiguous.candidates[1].target.hour], [5, 6]);
  }
});

check("civil date formatting is timezone-neutral", () => {
  assert.equal(formatCivilDate({ year: 2024, month: 2, day: 29 }, { weekday: "long" }), "Thursday, February 29, 2024");
  assert.equal(formatCivilDate({ year: 2026, month: 12, day: 16 }), "December 16, 2026");
});

// ---------------------------------------------------------------- cron

check("cron parse valid expression", () => {
  const result = parseCron("*/15 9-17 * * 1-5");
  assert.equal(result.ok, true);
  assert.equal(result.cron.fields.length, 5);
});

check("cron parse rejects wrong field count", () => {
  const result = parseCron("0 9 * *");
  assert.equal(result.ok, false);
  assert.ok(typeof result.error === "string" && result.error.includes("5"));
});

check("cron describe summary", () => {
  const result = parseCron("0 9 * * 1-5");
  assert.ok(result.ok);
  if (result.ok) {
    const summary = describeSummary(result.cron);
    assert.ok(summary.includes("At hour 9"));
    assert.ok(summary.includes("At minute 0"));
    assert.ok(summary.includes("Every day of the month"));
    assert.ok(summary.includes("Every month"));
    assert.ok(summary.includes("on Mon"));
  }
});

check("cron find next runs count", () => {
  const result = parseCron("0 9 * * *");
  assert.ok(result.ok);
  if (result.ok) {
    const runs = findNextRuns(result.cron.fields, 5, false);
    assert.equal(runs.length, 5);
    for (const run of runs) {
      assert.equal(run.getHours(), 9);
      assert.equal(run.getMinutes(), 0);
    }
  }
});

check("cron find next runs in UTC", () => {
  const result = parseCron("0 9 * * *");
  assert.ok(result.ok);
  if (result.ok) {
    const runs = findNextRuns(result.cron.fields, 3, true);
    assert.equal(runs.length, 3);
  }
});

// ---------------------------------------------------------------- sleep / calc-extra

check("sleep suggest bedtimes returns 3 options", () => {
  const bedtimes = suggestBedtimes(7 * 60); // 07:00 wake
  assert.equal(bedtimes.length, 3);
  // 6 cycles earliest, 4 cycles latest
  assert.ok(bedtimes[0] < bedtimes[1] && bedtimes[1] < bedtimes[2]);
});

check("sleep recommended cycle index adult", () => {
  assert.equal(recommendedCycleIndex("adult"), 1); // 5 cycles ~ 7.5h closest to 8h
});

check("sleep debt summary empty", () => {
  const summary = sleepDebtSummary([], 8);
  assert.equal(summary.nights, 0);
  assert.equal(summary.average, 0);
  assert.equal(summary.deficit, 0);
});

check("sleep debt summary with nights", () => {
  const summary = sleepDebtSummary([6, 7, 8], 8);
  assert.equal(summary.nights, 3);
  assert.equal(summary.average, 7);
  assert.equal(summary.deficit, 2 + 1 + 0);
});

check("caffeine remaining halves each half-life", () => {
  assert.equal(caffeineRemaining(100, 0, 5), 100);
  assert.equal(caffeineRemaining(100, 5, 5), 50);
  assert.equal(caffeineRemaining(100, 10, 5), 25);
});

check("pregnancy estimate standard cycle", () => {
  const lmp: DateParts = { year: 2026, month: 1, day: 1 };
  const today: DateParts = { year: 2026, month: 1, day: 15 };
  const result = estimatePregnancy(lmp, today, 28);
  assert.equal(result.pregnancyDays, 280);
  assert.equal(result.weeks, 2);
  assert.equal(result.days, 0);
  assert.equal(result.trimester, "First trimester");
});

// ---------------------------------------------------------------- sun

check("sun normal day returns times", () => {
  const times = getSunTimesUtc(2026, 6, 21, 51.5074, -0.1278); // London
  assert.equal(times.kind, "normal");
  assert.ok(times.sunriseUtcMinutes !== null);
  assert.ok(times.sunsetUtcMinutes !== null);
  assert.ok(times.sunsetUtcMinutes! > times.sunriseUtcMinutes!);
});

check("sun day length", () => {
  const times = getSunTimesUtc(2026, 6, 21, 51.5074, -0.1278);
  const length = dayLengthMinutes(times);
  assert.ok(length !== null);
  assert.ok(length! > 600); // summer day in London > 10 hours
});

check("sun polar day", () => {
  const times = getSunTimesUtc(2026, 6, 21, 78.0, 15.0); // Svalbard
  assert.equal(times.kind, "polar-day");
});

// ---------------------------------------------------------------- backup

check("backup collect returns chronova keys only", () => {
  const payload = collectBackup();
  assert.equal(payload.app, BACKUP_APP);
  assert.equal(payload.version, 1);
  for (const key of Object.keys(payload.data)) {
    assert.ok(key.toLowerCase().startsWith("chronova"));
  }
});

check("backup serialize round trip", () => {
  const payload: BackupPayload = {
    app: BACKUP_APP,
    version: 1,
    exportedAt: new Date().toISOString(),
    data: { "chronova-test-key": "test-value", "chronova-prefs": "{}" },
  };
  const text = serializeBackup(payload);
  const result = parseBackup(text);
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.payload.app, BACKUP_APP);
    assert.equal(result.entryCount, 2);
  }
});

check("backup parse rejects invalid JSON", () => {
  const result = parseBackup("{not json");
  assert.equal(result.ok, false);
  if (!result.ok) assert.equal(result.code, "invalidJson");
});

check("backup parse rejects wrong app", () => {
  const result = parseBackup(JSON.stringify({ app: "not-chronova", version: 1, data: { "chronova-x": "1" } }));
  assert.equal(result.ok, false);
  if (!result.ok) assert.equal(result.code, "notChronova");
});

check("backup apply writes entries", () => {
  const payload: BackupPayload = {
    app: BACKUP_APP,
    version: 1,
    exportedAt: new Date().toISOString(),
    data: { "chronova-test-key": "test-value" },
  };
  const applied = applyBackup(payload, { storage: undefined as unknown as Storage });
  assert.equal(applied, 0); // no storage in Node
});

check("countLocalEntries returns number", () => {
  const count = countLocalEntries();
  assert.ok(Number.isInteger(count));
  assert.ok(count >= 0);
});

// ---------------------------------------------------------------- ics

check("ics escape text", () => {
  assert.equal(escapeIcsText("a;b,c"), "a\\;b\\,c");
  assert.equal(escapeIcsText("line1\nline2"), "line1\\nline2");
});

check("ics format datetime", () => {
  const d = new Date(Date.UTC(2026, 0, 15, 9, 30, 0));
  assert.equal(formatIcsDateTime(d), "20260115T093000Z");
});

check("ics add iso days", () => {
  assert.equal(addIsoDays("2026-01-15", 1), "2026-01-16");
  assert.equal(addIsoDays("2026-12-31", 1), "2027-01-01");
});

check("ics slugify filename", () => {
  assert.equal(slugifyFilename("My Meeting!"), "my-meeting");
  assert.equal(slugifyFilename("   "), "chronova-event");
});

check("ics build returns VCALENDAR", () => {
  const content = buildIcs([{ title: "Test", start: new Date(), end: new Date() }]);
  assert.ok(content.includes("BEGIN:VCALENDAR"));
  assert.ok(content.includes("END:VCALENDAR"));
  assert.ok(content.includes("SUMMARY:Test"));
});

// ---------------------------------------------------------------- custom holidays
import {
  addCustomHoliday,
  removeCustomHoliday,
  customHolidaysForYear,
  type CustomHoliday,
} from "../src/lib/custom-holidays.ts";

check("custom holidays functions do not throw", () => {
  // localStorage is unavailable in Node, so these are no-ops but must not crash.
  const added = addCustomHoliday("2026-12-25", "Test Holiday");
  assert.ok(added !== null && typeof added.id === "string");
  const forYear = customHolidaysForYear(2026);
  assert.ok(Array.isArray(forYear));
  removeCustomHoliday(added.id);
  const stillArray = customHolidaysForYear(2026);
  assert.ok(Array.isArray(stillArray));
});

// ---------------------------------------------------------------- cities
import { getCityCoords, labelForZone, getCity } from "../src/lib/cities.ts";

check("cities getCityCoords returns known city coords", () => {
  const ny = getCityCoords("America/New_York");
  assert.ok(ny !== null);
  if (ny) {
    assert.ok(Math.abs(ny.lat - 40.7128) < 0.001);
    assert.ok(Math.abs(ny.lon - (-74.006)) < 0.001);
  }
});

check("cities getCityCoords returns null for UTC", () => {
  assert.equal(getCityCoords("UTC"), null);
});

check("cities labelForZone returns title and subtitle", () => {
  const label = labelForZone("Asia/Kolkata");
  assert.equal(label.title, "New Delhi");
  assert.ok(typeof label.subtitle === "string");
});

check("cities getCity returns city by id", () => {
  const city = getCity("tokyo");
  assert.ok(city !== undefined);
  if (city) assert.equal(city.city, "Tokyo");
});

// ---------------------------------------------------------------- calc-extra timesheet / pay
import {
  shiftMinutes,
  timesheetTotals,
  grossPay,
  timeCardPay,
} from "../src/lib/calc-extra.ts";


check("calc-extra shiftMinutes handles overnight", () => {
  assert.equal(shiftMinutes(22 * 60, 6 * 60), 8 * 60); // 22:00 to 06:00 next day = 8h
  assert.equal(shiftMinutes(9 * 60, 17 * 60, 60), 7 * 60); // 9-17 minus 60 min break = 7h
});

check("calc-extra timesheetTotals", () => {
  const rows = [
    { startMinutes: 9 * 60, endMinutes: 17 * 60, breakMinutes: 60 },
    { startMinutes: 9 * 60, endMinutes: 17 * 60, breakMinutes: 60 },
  ];
  const totals = timesheetTotals(rows);
  assert.equal(totals.totalMinutes, 14 * 60);
  assert.equal(totals.totalBreakMinutes, 120);
  assert.equal(totals.daysWorked, 2);
  assert.equal(totals.validDays, 2);
});

check("calc-extra grossPay and timeCardPay", () => {
  assert.equal(grossPay(120, 50), 100); // 2 hours * 50
  const withOt = timeCardPay(10 * 60, 8, 50, 1.5);
  assert.ok(Math.abs(withOt - (8 * 50 + 2 * 50 * 1.5)) < 0.01);
});

check("calc-extra hoursUntilBelow returns null below target", () => {
  assert.equal(hoursUntilBelow(50, 25, 5), 5); // one half-life
  assert.equal(hoursUntilBelow(25, 50, 5), 0); // already below
  assert.equal(hoursUntilBelow(100, 0, 5), null); // target 0 invalid
});

// ---------------------------------------------------------------- cron Hindi description
import { describeCronHindi } from "../src/lib/cron.ts";

check("cron Hindi description", () => {
  const result = parseCron("0 9 * * 1-5");
  assert.ok(result.ok);
  if (result.ok) {
    const hindi = describeCronHindi(result.cron);
    assert.ok(hindi.includes("घंटा 9"));
    assert.ok(hindi.includes("मिनट 0"));
  }
});

// ---------------------------------------------------------------- shift planner
import {
  generateShifts,
  groupByDate,
  SHIFT_TYPES,
  DEFAULT_EMPLOYEES,
} from "../src/lib/shift-planner.ts";

check("shift-planner 4-on-3-off pattern length", () => {
  const start = new Date(Date.UTC(2026, 0, 5)); // Monday
  const offsets = { "emp-1": 0, "emp-2": 1, "emp-3": 2, "emp-4": 3 };
  const assignments = generateShifts(
    start,
    7,
    ["morning", "morning", "morning", "morning", "off", "off", "off"],
    offsets,
  );
  assert.equal(assignments.length, DEFAULT_EMPLOYEES.length * 7);

  const emp1 = assignments.filter((a) => a.employeeId === "emp-1");
  assert.equal(emp1[0].shift, "morning");
  assert.equal(emp1[4].shift, "off"); // day 5 = Sunday off

  // Offsets rotate the pattern: emp-2 starts one day later.
  const emp2 = assignments.filter((a) => a.employeeId === "emp-2");
  assert.equal(emp2[1].shift, "morning");
});

check("shift-planner groupByDate buckets every assignment", () => {
  const start = new Date(Date.UTC(2026, 0, 5));
  const offsets = { "emp-1": 0, "emp-2": 0, "emp-3": 0, "emp-4": 0 };
  const assignments = generateShifts(start, 14, ["morning", "off", "off", "off", "off", "off", "off"], offsets);
  const grouped = groupByDate(assignments);
  const total = Object.values(grouped).reduce((sum, list) => sum + list.length, 0);
  assert.equal(total, assignments.length);
  assert.equal(Object.keys(grouped).length, 14);
});

check("shift-planner shift types have hours", () => {
  for (const info of Object.values(SHIFT_TYPES)) {
    assert.ok(typeof info.label === "string" && info.label.length > 0);
    assert.ok(typeof info.start === "number");
    assert.ok(typeof info.end === "number");
  }
});

// ---------------------------------------------------------------- fasting tracker
import {
  createSession,
  endSession,
  elapsedHours,
  FASTING_METHODS,
  getTargetHours,
  isCompleted,
  progressPercent,
  remainingHours,
  weeklySummary,
} from "../src/lib/fasting.ts";

check("fasting methods cover common protocols", () => {
  assert.equal(FASTING_METHODS["16:8"].fastHours, 16);
  assert.equal(FASTING_METHODS["18:6"].fastHours, 18);
  assert.equal(FASTING_METHODS["20:4"].fastHours, 20);
  assert.equal(FASTING_METHODS.omad.fastHours, 23);
});

check("fasting session lifecycle and progress", () => {
  const session = createSession("16:8");
  assert.equal(getTargetHours(session), 16);
  assert.equal(session.endedAt, null);

  const started = new Date(session.startedAt);
  const fourHoursLater = new Date(started.getTime() + 4 * 3600 * 1000);
  assert.ok(Math.abs(elapsedHours(session.startedAt, fourHoursLater) - 4) < 0.01);
  assert.ok(Math.abs(remainingHours(session, fourHoursLater) - 12) < 0.01);
  assert.ok(Math.abs(progressPercent(session, fourHoursLater) - 25) < 0.01);
  assert.equal(isCompleted(session, fourHoursLater), false);

  const sixteenLater = new Date(started.getTime() + 16 * 3600 * 1000);
  assert.equal(isCompleted(session, sixteenLater), true);
  assert.ok(Math.abs(remainingHours(session, sixteenLater)) < 0.01);
});

check("fasting endSession and weekly summary", () => {
  const session = createSession("16:8");
  const ended = new Date(session.startedAt).getTime() + 16 * 3600 * 1000;
  const updated = endSession([session], session.id, new Date(ended).toISOString());
  const done = updated.find((s) => s.id === session.id);
  assert.ok(done?.endedAt);
  assert.ok(Math.abs(elapsedHours(done!.startedAt, new Date(done!.endedAt!)) - 16) < 0.01);

  const summary = weeklySummary(updated);
  assert.equal(summary.days, 1);
  assert.ok(Math.abs(summary.totalHours - 16) < 0.01);
  assert.ok(Math.abs(summary.averageHours - 16) < 0.01);
});

// ---------------------------------------------------------------- CSV export
import { escapeCsvField, toCsv } from "../src/lib/export.ts";

check("CSV field escaping (RFC 4180)", () => {
  assert.equal(escapeCsvField("plain"), "plain");
  assert.equal(escapeCsvField("has,comma"), "\"has,comma\"");
  assert.equal(escapeCsvField("has \"quote\""), "\"has \"\"quote\"\"\"");
  assert.equal(escapeCsvField("line\nbreak"), "\"line\nbreak\"");
  assert.equal(escapeCsvField(null), "");
  assert.equal(escapeCsvField(undefined), "");
  assert.equal(escapeCsvField(true), "true");
  assert.equal(escapeCsvField(42), "42");
});

check("toCsv joins rows with CRLF", () => {
  const csv = toCsv([
    ["Name", "Hours"],
    ["Alice, Dev", 16],
  ]);
  assert.equal(csv, "Name,Hours\r\n\"Alice, Dev\",16");
});

// ---------------------------------------------------------------- prefs appearance
import { DEFAULT_PREFS, applyAppearance, getPrefs } from "../src/lib/prefs.ts";

check("prefs defaults include appearance fields", () => {
  assert.equal(DEFAULT_PREFS.accent, "default");
  assert.equal(DEFAULT_PREFS.fontSize, "md");
  assert.equal(DEFAULT_PREFS.highContrast, false);
  assert.equal(DEFAULT_PREFS.reduceMotion, false);
});

check("prefs getPrefs returns defaults without storage", () => {
  const prefs = getPrefs();
  assert.equal(prefs.timeFormat, DEFAULT_PREFS.timeFormat);
  assert.equal(prefs.accent, DEFAULT_PREFS.accent);
});

check("applyAppearance is safe outside the browser", () => {
  // Node has no document — must be a no-op, not a crash.
  applyAppearance();
  assert.ok(true);
});

// ---------------------------------------------------------------- tool usage
import { clearToolUsage, getToolUsage, recordToolVisit } from "../src/lib/usage.ts";

check("tool usage recording and ordering", () => {
  clearToolUsage();

  // localStorage is experimental in Node — skip when unavailable.
  const storageAvailable = ((): boolean => {
    try {
      recordToolVisit("probe", "Probe");
      const ok = getToolUsage().length === 1;
      clearToolUsage();
      return ok;
    } catch {
      return false;
    }
  })();
  if (!storageAvailable) return;

  recordToolVisit("timer", "Timer");
  recordToolVisit("world-clock", "World Clock");
  recordToolVisit("timer", "Timer");

  const usage = getToolUsage();
  assert.equal(usage.length, 2);
  assert.equal(usage[0].slug, "timer");
  assert.equal(usage[0].count, 2);
  assert.equal(usage[1].count, 1);

  clearToolUsage();
  assert.equal(getToolUsage().length, 0);
});

// ---------------------------------------------------------------- interval timer
import {
  INTERVAL_PRESETS,
  buildSegments,
  roundOfSegment,
  segmentAt,
  totalSeconds,
} from "../src/lib/interval-timer.ts";

check("interval-timer builds work/rest segments", () => {
  const segments = buildSegments({ workSec: 30, restSec: 30, rounds: 4, prepSec: 10 });
  // prep + 4 work + 3 rest
  assert.equal(segments.length, 8);
  assert.equal(segments[0].kind, "prep");
  assert.equal(segments[1].kind, "work");
  assert.equal(totalSeconds(segments), 10 + 4 * 30 + 3 * 30);
});

check("interval-timer segmentAt and round tracking", () => {
  const segments = buildSegments({ workSec: 20, restSec: 10, rounds: 2 });
  assert.equal(segmentAt(segments, 0)?.kind, "work");
  assert.equal(segmentAt(segments, 19)?.kind, "work");
  assert.equal(segmentAt(segments, 25)?.kind, "rest");
  assert.equal(segmentAt(segments, 40)?.kind, "work"); // round 2 (20+10+20=50s total)
  assert.equal(segmentAt(segments, 50), null); // finished
  assert.equal(roundOfSegment(segments, 0), 1);
  assert.equal(roundOfSegment(segments, 2), 2);
});

check("interval-timer presets all produce segments", () => {
  for (const preset of INTERVAL_PRESETS) {
    const segments = buildSegments(preset.config);
    assert.ok(segments.length >= preset.config.rounds);
    assert.ok(totalSeconds(segments) > 0);
  }
});

// ---------------------------------------------------------------- retirement
import { retirementDate } from "../src/lib/retirement.ts";

check("retirement date reaches target age", () => {
  const result = retirementDate({ year: 1990, month: 6, day: 15 }, 65, { year: 2026, month: 1, day: 1 });
  assert.ok(result);
  assert.equal(result!.date.year, 2055);
  assert.equal(result!.date.month, 6);
  assert.equal(result!.date.day, 15);
  assert.equal(result!.ageNow, 35);
  assert.equal(result!.yearsRemaining, 30);
  assert.ok(result!.daysRemaining > 10000);
});

check("retirement returns null when already past target age", () => {
  const result = retirementDate({ year: 1950, month: 1, day: 1 }, 65, { year: 2026, month: 1, day: 1 });
  assert.equal(result, null);
  assert.equal(retirementDate({ year: 1990, month: 1, day: 1 }, 0, { year: 2026, month: 1, day: 1 }), null);
});

// ---------------------------------------------------------------- due dates
import { computeDueDate, isBusinessDay, nextBusinessDay } from "../src/lib/due-date.ts";

check("due date Net 30 lands 30 days later", () => {
  const result = computeDueDate({ year: 2026, month: 1, day: 15 }, 30, {});
  assert.equal(result.due.year, 2026);
  assert.equal(result.due.month, 2);
  assert.equal(result.due.day, 14);
  assert.equal(result.rolled, false);
  assert.equal(result.calendarDays, 30);
});

check("due date rolls off weekends when asked", () => {
  // 2026-01-15 + 1 day = Friday 16 Jan; + 4 days = Sunday 18 Jan? Use a Sunday target:
  const result = computeDueDate({ year: 2026, month: 1, day: 18 }, 7, { skipWeekends: true, rollForward: true });
  // 18 Jan 2026 is a Sunday; +7 = Sunday 25 Jan → rolls to Monday 26 Jan.
  assert.equal(result.rolled, true);
  assert.equal(result.effective.month, 1);
  assert.equal(result.effective.day, 26);
});

check("due date skips listed holidays", () => {
  const holidays = ["2026-02-16"]; // Monday holiday
  const result = computeDueDate({ year: 2026, month: 1, day: 31 }, 16, {
    skipWeekends: true,
    rollForward: true,
    holidays,
  });
  assert.equal(isBusinessDay({ year: 2026, month: 2, day: 16 }, { holidays }), false);
  const rolled = nextBusinessDay({ year: 2026, month: 2, day: 16 }, { holidays, skipWeekends: true });
  assert.equal(rolled.day, 17);
  assert.ok(result.effective.day >= 17);
});

// ---------------------------------------------------------------- random dates
import { combineDateTime, randomDateBetween, randomInt, randomTimeOfDay } from "../src/lib/random-date.ts";

check("random date stays inside the range (seeded)", () => {
  let seed = 42;
  const rng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = 0; i < 50; i += 1) {
    const date = randomDateBetween("2026-01-01", "2026-12-31", rng);
    assert.ok(date);
    assert.equal(date!.year, 2026);
    assert.ok(date!.month >= 1 && date!.month <= 12);
    assert.ok(date!.day >= 1 && date!.day <= 31);
  }
});

check("random date rejects inverted ranges", () => {
  assert.equal(randomDateBetween("2026-12-31", "2026-01-01"), null);
  assert.equal(randomDateBetween("not-a-date", "2026-01-01"), null);
  assert.equal(randomInt(5, 5, () => 0.99), 5);
  const time = randomTimeOfDay(() => 0);
  assert.equal(time.hour, 0);
  assert.equal(time.minute, 0);
  assert.equal(
    combineDateTime({ year: 2026, month: 3, day: 5 }, { hour: 9, minute: 7, second: 0 }),
    "2026-03-05T09:07:00",
  );
});

// ---------------------------------------------------------------- work hours
import { convertWorkHours, decimalToHhMm, hhMmToDecimal } from "../src/lib/work-hours.ts";

check("work hours conversion", () => {
  const result = convertWorkHours({ weeklyHours: 40, weeksPerYear: 52, standardWeekHours: 40, hourlyRate: 25 });
  assert.ok(result);
  assert.equal(result!.dailyHours, 8);
  assert.equal(result!.yearlyHours, 2080);
  assert.ok(Math.abs(result!.monthlyHours - 2080 / 12) < 0.001);
  assert.equal(result!.ftePercent, 100);
  assert.equal(result!.yearlyPay, 52000);

  const partTime = convertWorkHours({ weeklyHours: 20, standardWeekHours: 40 });
  assert.equal(partTime!.ftePercent, 50);

  assert.equal(convertWorkHours({ weeklyHours: -5 }), null);
});

check("decimal hours ↔ H:MM", () => {
  assert.equal(decimalToHhMm(7.5), "7:30");
  assert.equal(decimalToHhMm(7.99), "7:59");
  assert.equal(decimalToHhMm(0), "0:00");
  assert.equal(hhMmToDecimal("7:30"), 7.5);
  assert.equal(hhMmToDecimal("1:05"), 1 + 5 / 60);
  assert.equal(hhMmToDecimal("8"), 8);
  assert.equal(hhMmToDecimal("bogus"), null);
});

// ---------------------------------------------------------------- bell schedule
import { bellSummary, buildBellSchedule, clockLabel } from "../src/lib/bell-schedule.ts";

check("bell schedule builds periods with breaks and lunch", () => {
  const schedule = buildBellSchedule({
    dayStartMin: 8 * 60,
    periods: 4,
    periodMin: 45,
    breakMin: 10,
    lunchAfterPeriods: 2,
    lunchMin: 40,
  });
  // 4 periods + 2 breaks (after 1 and after lunch) + lunch = 4 + 1 lunch + 2 breaks? Let's assert kinds:
  const kinds = schedule.map((s) => s.kind);
  assert.equal(kinds.filter((k) => k === "period").length, 4);
  assert.equal(kinds.filter((k) => k === "lunch").length, 1);
  assert.ok(kinds.filter((k) => k === "break").length >= 1);

  const summary = bellSummary(schedule);
  assert.equal(summary.teachingMinutes, 4 * 45);
  assert.equal(summary.dayEndMin, schedule[schedule.length - 1].endMin);
  assert.ok(summary.breakMinutes >= 50);
});

check("clockLabel formats minutes", () => {
  assert.equal(clockLabel(8 * 60), "08:00");
  assert.equal(clockLabel(13 * 60 + 5), "13:05");
  assert.equal(clockLabel(0), "00:00");
});

// ---------------------------------------------------------------- recurring dates
import { nthWeekdayOfMonth, occurrencesInRange, weekdaysInRange } from "../src/lib/recurring-date.ts";

check("nth weekday of month", () => {
  // 2nd Tuesday of January 2026: 13 Jan 2026.
  assert.deepEqual(nthWeekdayOfMonth(2026, 1, 2, "second"), { year: 2026, month: 1, day: 13 });
  // First Monday of March 2026: 2 Mar 2026.
  assert.deepEqual(nthWeekdayOfMonth(2026, 3, 1, "first"), { year: 2026, month: 3, day: 2 });
  // Last Friday of February 2026: 27 Feb 2026.
  assert.deepEqual(nthWeekdayOfMonth(2026, 2, 5, "last"), { year: 2026, month: 2, day: 27 });
  // 4th Monday of Feb 2026: 2, 9, 16, 23 Feb.
  assert.deepEqual(nthWeekdayOfMonth(2026, 2, 1, "fourth"), { year: 2026, month: 2, day: 23 });
});

check("occurrences in range", () => {
  const found = occurrencesInRange({ year: 2026, month: 1, day: 1 }, { year: 2026, month: 6, day: 30 }, 2, "second");
  assert.equal(found.length, 6);
  assert.equal(found[0].month, 1);
  assert.equal(found[5].month, 6);

  const mondays = weekdaysInRange({ year: 2026, month: 1, day: 1 }, { year: 2026, month: 1, day: 31 }, 1);
  assert.equal(mondays.length, 4); // Jan 2026 starts Thursday → 4 Mondays
});

// ---------------------------------------------------------------- time blocks
import { blocksOverlap, coveredMinutes, findOverlaps, formatMinuteClock, parseClock } from "../src/lib/time-blocks.ts";

check("time block overlap detection", () => {
  const a = { id: "1", title: "A", startMin: 540, endMin: 630 };
  const b = { id: "2", title: "B", startMin: 600, endMin: 690 };
  const c = { id: "3", title: "C", startMin: 690, endMin: 780 };
  assert.equal(blocksOverlap(a, b), true);
  assert.equal(blocksOverlap(a, c), false);
  assert.equal(blocksOverlap(b, c), false); // touching, not overlapping
  assert.equal(findOverlaps([a, b, c]).length, 1);
});

check("covered minutes merges overlaps", () => {
  const a = { id: "1", title: "A", startMin: 540, endMin: 630 };
  const b = { id: "2", title: "B", startMin: 600, endMin: 690 };
  assert.equal(coveredMinutes([a, b]), 150); // 540–690, not 180
  assert.equal(coveredMinutes([]), 0);
});

check("clock parse and format", () => {
  assert.equal(parseClock("09:30"), 570);
  assert.equal(parseClock("23:59"), 1439);
  assert.equal(parseClock("24:00"), null);
  assert.equal(parseClock("9:5"), null);
  assert.equal(formatMinuteClock(570), "09:30");
  assert.equal(formatMinuteClock(0), "00:00");
});

// ---------------------------------------------------------------- decimal hours
import { payForHours, sumDecimalHours, toDecimal, toHhMm } from "../src/lib/decimal-hours.ts";

check("decimal hours conversions and totals", () => {
  assert.equal(toHhMm(7.5), "7:30");
  assert.equal(toHhMm(7.99), "7:59");
  assert.equal(toDecimal("4:15"), 4.25);
  assert.equal(toDecimal("8.5"), 8.5);
  assert.equal(toDecimal(""), null);
  assert.equal(sumDecimalHours(["7:30", "8:15", "bad", "6:45"]), 7.5 + 8.25 + 6.75);
  assert.equal(payForHours(7.5, 20), 150);
  assert.equal(payForHours(7.555, 20), 151.1);
});

// ---------------------------------------------------------------- alarm
import { formatAlarmTime, formatHms, isDue, msUntil, nextOccurrence, snoozeFrom } from "../src/lib/alarm.ts";

check("alarm next occurrence and snooze", () => {
  const now = new Date(2026, 5, 15, 22, 30, 0); // 10:30 PM
  const next = nextOccurrence(now, 7, 30);
  assert.equal(next.getDate(), 16);
  assert.equal(next.getHours(), 7);
  assert.equal(next.getMinutes(), 30);
  // Already-past time rolls to tomorrow; future time stays today.
  const later = new Date(2026, 5, 15, 6, 0, 0);
  assert.equal(nextOccurrence(later, 7, 30).getDate(), 15);
  assert.equal(msUntil(now, next), 9 * 3600_000);
  const snooze = snoozeFrom(now, 9);
  assert.equal(snooze.getTime() - now.getTime(), 9 * 60_000);
  assert.equal(isDue(now, now), true);
  assert.equal(isDue(now, new Date(now.getTime() + 5000)), false);
  assert.equal(isDue(now, new Date(now.getTime() - 500)), true);
  assert.equal(isDue(now, new Date(now.getTime() - 5000)), false);
});

check("alarm formatting", () => {
  assert.equal(formatHms(3723000), "1:02:03");
  assert.equal(formatHms(0), "0:00:00");
  assert.equal(formatAlarmTime(7, 5), "7:05 AM");
  assert.equal(formatAlarmTime(0, 0), "12:00 AM");
  assert.equal(formatAlarmTime(12, 45), "12:45 PM");
  assert.equal(formatAlarmTime(18, 0), "6:00 PM");
  assert.equal(formatAlarmTime(7, 5, false), "07:05");
});

// ---------------------------------------------------------------- moon
import { getMoonPhase, illuminationPercent, phaseName, SYNODIC_MONTH } from "../src/lib/moon.ts";

check("moon phase reference new moon", () => {
  const ref = getMoonPhase(new Date(Date.UTC(2000, 0, 6, 18, 14)));
  assert.equal(Math.round(ref.ageDays * 10) / 10, 0);
  assert.equal(ref.name, "New moon");
  assert.equal(illuminationPercent(ref), 0);
});

check("moon phase full moon ±1 day", () => {
  // Exactly half a synodic month after the reference new moon ≈ full moon.
  const half = SYNODIC_MONTH / 2 * 86_400_000;
  const full = getMoonPhase(new Date(Date.UTC(2000, 0, 6, 18, 14) + half));
  assert.equal(full.name, "Full moon");
  assert.equal(illuminationPercent(full), 100);
  assert.ok(full.daysToNewMoon > 13 && full.daysToNewMoon < 16);
  assert.ok(full.daysToFullMoon < 2);
});

check("moon phase names cover the cycle", () => {
  assert.equal(phaseName(0), "New moon");
  assert.equal(phaseName(0.25), "First quarter");
  assert.equal(phaseName(0.5), "Full moon");
  assert.equal(phaseName(0.75), "Last quarter");
  assert.equal(phaseName(0.999), "New moon");
  const anyDay = getMoonPhase(new Date(2026, 11, 18));
  assert.ok(anyDay.illumination >= 0 && anyDay.illumination <= 1);
  assert.ok(anyDay.ageDays >= 0 && anyDay.ageDays < SYNODIC_MONTH);
});

// ---------------------------------------------------------------- seasons
import { getEquinoxSolstices, getSeason, seasonOrder } from "../src/lib/seasons.ts";

check("equinox and solstice dates for 2026", () => {
  const b = getEquinoxSolstices(2026);
  assert.equal(b.length, 4);
  // March equinox lands on 19–21 March; June solstice 20–22 June.
  assert.equal(b[0].date.getUTCMonth(), 2);
  assert.ok(b[0].date.getUTCDate() >= 19 && b[0].date.getUTCDate() <= 21);
  assert.equal(b[1].date.getUTCMonth(), 5);
  assert.ok(b[1].date.getUTCDate() >= 20 && b[1].date.getUTCDate() <= 22);
  assert.equal(b[3].date.getUTCMonth(), 11);
  assert.ok(b[3].date.getUTCDate() >= 20 && b[3].date.getUTCDate() <= 22);
});

check("season by date, both hemispheres", () => {
  const july = new Date(Date.UTC(2026, 6, 15));
  assert.equal(getSeason(july, "north").season, "summer");
  assert.equal(getSeason(july, "south").season, "winter");
  const january = new Date(Date.UTC(2026, 0, 15));
  assert.equal(getSeason(january, "north").season, "winter");
  assert.equal(getSeason(january, "south").season, "summer");
  assert.deepEqual(seasonOrder("north"), ["spring", "summer", "autumn", "winter"]);
  assert.deepEqual(seasonOrder("south"), ["autumn", "winter", "spring", "summer"]);
  const info = getSeason(july, "north");
  assert.ok(info.daysRemaining > 0 && info.daysRemaining <= 100);
});

// ---------------------------------------------------------------- time calc
import { addTime, diffTimes, formatDurationLong, formatMinutes, parseDuration, parseTimeOfDay, subtractTime } from "../src/lib/time-calc.ts";

check("parse time of day", () => {
  assert.equal(parseTimeOfDay("14:30"), 870);
  assert.equal(parseTimeOfDay("2:30 PM"), 870);
  assert.equal(parseTimeOfDay("2:30 pm"), 870);
  assert.equal(parseTimeOfDay("12:00 AM"), 0);
  assert.equal(parseTimeOfDay("12:00 PM"), 720);
  assert.equal(parseTimeOfDay("7.5"), 450);
  assert.equal(parseTimeOfDay("9:60"), null);
  assert.equal(parseTimeOfDay("abc"), null);
  assert.equal(parseTimeOfDay(""), null);
});

check("parse duration", () => {
  assert.equal(parseDuration("1:30"), 90);
  assert.equal(parseDuration("90"), 90 * 60);
  assert.equal(parseDuration("2.5"), 150);
  assert.equal(parseDuration("bad"), null);
});

check("add and subtract time with day shift", () => {
  const sum = addTime(870, 45); // 2:30 PM + 45m
  assert.equal(sum.minutes, 915);
  assert.equal(sum.dayShift, 0);
  assert.equal(sum.label, "3:15 PM");
  const overnight = addTime(23 * 60, 120); // 11 PM + 2h
  assert.equal(overnight.minutes, 60);
  assert.equal(overnight.dayShift, 1);
  assert.equal(overnight.label, "1:00 AM");
  const back = subtractTime(60, 120); // 1 AM − 2h
  assert.equal(back.minutes, 1380);
  assert.equal(back.dayShift, -1);
});

check("diff times across midnight", () => {
  assert.equal(diffTimes(540, 630).minutes, 90); // 9:00 → 10:30
  const cross = diffTimes(23 * 60, 60); // 23:00 → 01:00
  assert.equal(cross.minutes, 120);
  assert.equal(cross.crossesMidnight, true);
  assert.equal(diffTimes(60, 23 * 60).minutes, -120);
  assert.equal(formatMinutes(90), "1:30");
  assert.equal(formatMinutes(90, true), "01:30");
  assert.equal(formatDurationLong(1500), "1d 1h");
  assert.equal(formatDurationLong(45), "45m");
});

// ---------------------------------------------------------------- flight
import { computeArrival, formatFlightDuration } from "../src/lib/flight.ts";

check("flight arrival with time zone change", () => {
  // 22:00 Delhi (UTC+5:30) = 16:30 UTC; +8h30 = 01:00 UTC next day → London 01:00.
  const result = computeArrival(
    { year: 2026, month: 1, day: 15, hour: 22, minute: 0 },
    "Asia/Kolkata",
    "Europe/London",
    510,
  );
  assert.ok(result);
  assert.equal(result!.arrival.hour, 1);
  assert.equal(result!.arrival.minute, 0);
  assert.equal(result!.dayShift, 1);
});

check("flight same-zone arrival", () => {
  const result = computeArrival(
    { year: 2026, month: 6, day: 10, hour: 9, minute: 30 },
    "America/New_York",
    "America/New_York",
    300,
  );
  assert.ok(result);
  assert.equal(result!.arrival.hour, 14);
  assert.equal(result!.arrival.minute, 30);
  assert.equal(result!.dayShift, 0);
  assert.equal(formatFlightDuration(510), "8h 30m");
  assert.equal(formatFlightDuration(45), "45m");
});

// ---------------------------------------------------------------- expiry
import { addMonthsClamped, addPeriod, computeExpiry, formatDaysRemaining } from "../src/lib/expiry.ts";

check("add months with end-of-month clamp", () => {
  assert.deepEqual(addMonthsClamped({ year: 2026, month: 1, day: 31 }, 1), { year: 2026, month: 2, day: 28 });
  assert.deepEqual(addMonthsClamped({ year: 2024, month: 1, day: 31 }, 1), { year: 2024, month: 2, day: 29 });
  assert.deepEqual(addMonthsClamped({ year: 2026, month: 12, day: 15 }, 1), { year: 2027, month: 1, day: 15 });
  assert.deepEqual(addPeriod({ year: 2026, month: 3, day: 1 }, 10, "days"), { year: 2026, month: 3, day: 11 });
  assert.deepEqual(addPeriod({ year: 2026, month: 1, day: 1 }, 2, "weeks"), { year: 2026, month: 1, day: 15 });
  assert.deepEqual(addPeriod({ year: 2026, month: 6, day: 1 }, 1, "years"), { year: 2027, month: 6, day: 1 });
});

check("expiry days remaining", () => {
  const r = computeExpiry({ year: 2026, month: 1, day: 1 }, 1, "years", { year: 2026, month: 6, day: 15 });
  assert.equal(r.active, true);
  assert.equal(r.totalDays, 365);
  assert.equal(r.daysRemaining, 200);
  assert.ok(r.elapsedFraction > 0.4 && r.elapsedFraction < 0.5);
  const past = computeExpiry({ year: 2026, month: 1, day: 1 }, 30, "days", { year: 2026, month: 3, day: 1 });
  assert.equal(past.active, false);
  assert.ok(past.daysRemaining < 0);
  assert.equal(formatDaysRemaining(0), "expires today");
  assert.equal(formatDaysRemaining(5), "in 5 days");
  assert.equal(formatDaysRemaining(-3), "3 days ago");
});

// ---------------------------------------------------------------- pto
import { computePto, planLeave } from "../src/lib/pto.ts";

check("pto accrual and balance", () => {
  const r = computePto(
    { annualDays: 20, takenDays: 5, carriedDays: 3, method: "annual", workdaysPerWeek: 5 },
    { year: 2026, month: 7, day: 1 },
  );
  assert.equal(r.accruedDays, 20);
  assert.equal(r.balanceDays, 23);
  assert.equal(r.availableDays, 18);
  assert.equal(r.remainingAccrualDays, 0);
  assert.equal(r.projectedYearEndDays, 18);
  assert.equal(r.suggestedBlockDays, 10);
});

check("pto monthly accrual grows through the year", () => {
  const input = { annualDays: 12, takenDays: 0, carriedDays: 0, method: "monthly" as const, workdaysPerWeek: 5 };
  const january = computePto(input, { year: 2026, month: 1, day: 15 });
  const july = computePto(input, { year: 2026, month: 7, day: 15 });
  assert.ok(january.accruedDays > 0 && january.accruedDays < 2);
  assert.ok(july.accruedDays > 5.5 && july.accruedDays < 7);
  assert.ok(july.accruedDays > january.accruedDays);
});

check("plan leave skips weekends", () => {
  // 2026-04-03 is a Friday: Fri, Mon, Tue, Wed, Thu = 5 working days.
  const plan = planLeave({ year: 2026, month: 4, day: 3 }, 5);
  assert.equal(plan.workingDays, 5);
  assert.equal(plan.end.day, 9);
  assert.equal(plan.calendarDays, 7); // 2 weekend days skipped
  assert.ok(plan.calendarDays > plan.workingDays);
});

// ---------------------------------------------------------------- habit streak
import { computeStreak, monthGrid, normalizeDates, toggleToday } from "../src/lib/habit-streak.ts";

check("streak current, best and at-risk", () => {
  const now = new Date(2026, 5, 15, 20, 0); // 15 Jun 2026
  const done = ["2026-06-13", "2026-06-14", "2026-06-15"];
  const s = computeStreak(done, now);
  assert.equal(s.current, 3);
  assert.equal(s.best, 3);
  assert.equal(s.doneToday, true);
  assert.equal(s.atRisk, false);

  const missedToday = computeStreak(["2026-06-13", "2026-06-14"], now);
  assert.equal(missedToday.current, 2);
  assert.equal(missedToday.atRisk, true);
  assert.equal(missedToday.doneToday, false);

  const broken = computeStreak(["2026-06-10", "2026-06-11", "2026-06-14"], now);
  assert.equal(broken.current, 1); // only yesterday counts; the gap broke the run
  assert.equal(broken.atRisk, true);
  assert.equal(broken.best, 2);
  assert.equal(broken.totalDays, 3);

  assert.equal(computeStreak([], now).current, 0);
});

check("streak normalize, toggle and month grid", () => {
  assert.deepEqual(normalizeDates(["2026-06-15", "2026-06-15", "bad", "2026-6-1"]), ["2026-06-15"]);
  const now = new Date(2026, 5, 15);
  const added = toggleToday(["2026-06-14"], now);
  assert.deepEqual(added, ["2026-06-14", "2026-06-15"]);
  const removed = toggleToday(added, now);
  assert.deepEqual(removed, ["2026-06-14"]);
  const grid = monthGrid(2026, 6, ["2026-06-15"]);
  assert.equal(grid.length, 30);
  assert.equal(grid[14].done, true);
  assert.equal(grid[0].done, false);
});

check("history: validation, ordering, dedupe, limits and clearing", () => {
  const store = new Map<string, string>();
  const fakeWindow = {
    localStorage: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => void store.set(key, value),
      removeItem: (key: string) => void store.delete(key),
    },
  };
  const g = globalThis as unknown as { window?: unknown };
  const previous = g.window;
  g.window = fakeWindow;
  try {
    assert.deepEqual(readHistory(), []);

    store.set("chronova-calc-history", "{not json");
    assert.deepEqual(readHistory(), []);
    store.set("chronova-calc-history", JSON.stringify({ nope: true }));
    assert.deepEqual(readHistory(), []);
    store.set(
      "chronova-calc-history",
      JSON.stringify([
        { path: "/a/", at: 1, summary: "ok", fields: { x: "1" } },
        { path: "/b/", at: "bad", summary: "no", fields: {} },
        null,
      ]),
    );
    assert.equal(readHistory().length, 1);

    store.delete("chronova-calc-history");
    for (let i = 0; i < 8; i += 1) {
      addHistoryEntry({ path: "/a/", at: 1000 + i, summary: `s${i}`, fields: { x: String(i) } });
    }
    const forA = getHistoryForPath("/a/");
    assert.equal(forA.length, 6);
    assert.equal(forA[0].summary, "s7");
    assert.equal(forA[5].summary, "s2");

    // Consecutive duplicate collapses instead of adding a new row.
    addHistoryEntry({ path: "/a/", at: 9999, summary: "dup", fields: { x: "7" } });
    const deduped = getHistoryForPath("/a/");
    assert.equal(deduped.length, 6);
    assert.equal(deduped[0].summary, "dup");
    assert.equal(deduped[0].at, 1007);

    addHistoryEntry({ path: "/b/", at: 5000, summary: "b", fields: { y: "2" } });
    assert.equal(readHistory().length, 7);
    clearHistoryForPath("/a/");
    assert.equal(getHistoryForPath("/a/").length, 0);
    assert.equal(getHistoryForPath("/b/").length, 1);
    clearHistoryForPath("/b/");
    assert.equal(store.has("chronova-calc-history"), false);

    addHistoryEntry({ path: "/c/", at: 6000, summary: "c1", fields: { z: "1" } });
    addHistoryEntry({ path: "/d/", at: 7000, summary: "d1", fields: { z: "2" } });
    assert.equal(readHistory().length, 2);
    clearHistory();
    assert.equal(readHistory().length, 0);
    assert.equal(store.has("chronova-calc-history"), false);
  } finally {
    g.window = previous;
  }
});

check("url state: buildSyncedUrl adds, removes and preserves unrelated params", () => {
  const base = "https://chronova.tools/date-calculator/?utm=1#result";
  const next = buildSyncedUrl(base, [
    { key: "start", value: "2026-01-02", fallback: "" },
    { key: "days", value: "10", fallback: "0" },
    { key: "mode", value: "add", fallback: "add" },
    { key: "empty", value: "", fallback: "" },
    { key: "keep", value: "same", fallback: "same" },
  ]);
  const parsed = new URL(next, "https://chronova.tools");
  assert.equal(parsed.searchParams.get("start"), "2026-01-02");
  assert.equal(parsed.searchParams.get("days"), "10");
  assert.equal(parsed.searchParams.has("mode"), false);
  assert.equal(parsed.searchParams.has("empty"), false);
  assert.equal(parsed.searchParams.get("utm"), "1");
  assert.equal(parsed.hash, "#result");

  // Radio: checked non-default writes, then clears when it returns to default.
  const radioOn = buildSyncedUrl("https://chronova.tools/t/", [
    { key: "unit", value: "hours", fallback: "minutes", radio: true, checked: true },
  ]);
  assert.equal(new URL(radioOn, "https://chronova.tools").searchParams.get("unit"), "hours");
  const radioOff = buildSyncedUrl("https://chronova.tools/t/?unit=hours", [
    { key: "unit", value: "minutes", fallback: "minutes", radio: true, checked: true },
  ]);
  assert.equal(radioOff, "/t/");

  // All defaults removes the query string entirely.
  const clean = buildSyncedUrl("https://chronova.tools/t/?a=1&b=2", [
    { key: "a", value: "x", fallback: "x" },
    { key: "b", value: "y", fallback: "y" },
  ]);
  assert.equal(clean, "/t/");
});

check("natural-language date phrases: English relative expressions", () => {
  const today: DateParts = { year: 2026, month: 12, day: 20 };

  const in30 = parseDatePhrase("in 30 days", today);
  assert.ok(in30.ok);
  assert.equal(in30.op, "add");
  assert.equal(in30.days, 30);
  assert.deepEqual(in30.start, today);

  const ago = parseDatePhrase("30 days ago", today);
  assert.ok(ago.ok);
  assert.equal(ago.op, "subtract");
  assert.equal(ago.days, 30);

  const fromNow = parseDatePhrase("2 weeks from today", today);
  assert.ok(fromNow.ok);
  assert.equal(fromNow.op, "add");
  assert.equal(fromNow.weeks, 2);

  const month = parseDatePhrase("next month", today);
  assert.ok(month.ok);
  assert.equal(month.months, 1);
  assert.equal(month.op, "add");

  const word = parseDatePhrase("a fortnight later", today);
  assert.ok(word.ok);
  assert.equal(word.days, 14);
});

check("natural-language date phrases: weekdays, business days and ISO dates", () => {
  const sunday: DateParts = { year: 2026, month: 12, day: 20 };
  const nextFri = parseDatePhrase("next Friday", sunday);
  assert.ok(nextFri.ok);
  assert.equal(nextFri.days, 5);
  assert.equal(weekdayIndex(addDays(sunday, nextFri.days)) === 5, true);

  const friday: DateParts = { year: 2026, month: 12, day: 18 };
  assert.equal(weekdayIndex(friday), 5);
  const thisFri = parseDatePhrase("this friday", friday);
  assert.ok(thisFri.ok);
  assert.equal(thisFri.days, 0);
  const nextFromFri = parseDatePhrase("next friday", friday);
  assert.ok(nextFromFri.ok);
  assert.equal(nextFromFri.days, 7);
  const lastFromFri = parseDatePhrase("last friday", friday);
  assert.ok(lastFromFri.ok);
  assert.equal(lastFromFri.op, "subtract");
  assert.equal(lastFromFri.days, 7);

  // Friday + 3 business days skips the weekend → Wednesday (5 calendar days).
  const business = parseDatePhrase("in 3 business days", friday);
  assert.ok(business.ok);
  assert.equal(business.op, "add");
  assert.equal(business.days, 5);
  assert.deepEqual(addDays(friday, business.days), { year: 2026, month: 12, day: 23 });

  const businessAgo = parseDatePhrase("2 business days ago", friday);
  assert.ok(businessAgo.ok);
  assert.equal(businessAgo.op, "subtract");
  assert.equal(businessAgo.days, 2);
  assert.deepEqual(addDays(friday, -businessAgo.days), { year: 2026, month: 12, day: 16 });

  const iso = parseDatePhrase("2026-01-15", sunday);
  assert.ok(iso.ok);
  assert.deepEqual(iso.start, { year: 2026, month: 1, day: 15 });
  assert.equal(iso.days, 0);
});

check("natural-language date phrases: Hindi, Spanish and error handling", () => {
  const today: DateParts = { year: 2026, month: 12, day: 20 };

  const hi = parseDatePhrase("30 din baad", today);
  assert.ok(hi.ok);
  assert.equal(hi.days, 30);
  assert.equal(hi.op, "add");

  const hiAgo = parseDatePhrase("2 hafte pehle", today);
  assert.ok(hiAgo.ok);
  assert.equal(hiAgo.weeks, 2);
  assert.equal(hiAgo.op, "subtract");

  const hiDev = parseDatePhrase("3 महीने बाद", today);
  assert.ok(hiDev.ok);
  assert.equal(hiDev.months, 3);
  assert.equal(hiDev.op, "add");

  const es = parseDatePhrase("en 30 días", today);
  assert.ok(es.ok);
  assert.equal(es.days, 30);
  assert.equal(es.op, "add");

  const esAgo = parseDatePhrase("hace 2 semanas", today);
  assert.ok(esAgo.ok);
  assert.equal(esAgo.weeks, 2);
  assert.equal(esAgo.op, "subtract");

  const empty = parseDatePhrase("   ", today);
  assert.ok(!empty.ok && empty.error === "empty");
  const junk = parseDatePhrase("someday maybe", today);
  assert.ok(!junk.ok && junk.error === "unrecognized");
  const badIso = parseDatePhrase("2026-02-30", today);
  assert.ok(!badIso.ok && badIso.error === "unrecognized");
  const overflow = parseDatePhrase("50000 years from now", today);
  assert.ok(!overflow.ok && overflow.error === "range");
});

check("natural-language date phrases: Devanagari, romanised Hindi and Spanish variants", () => {
  const today: DateParts = { year: 2026, month: 12, day: 20 };

  const dev: Array<[string, "days" | "weeks" | "months" | "years", number, "add" | "subtract"]> = [
    ["3 दिन बाद", "days", 3, "add"],
    ["2 हफ़्ते पहले", "weeks", 2, "subtract"],
    ["5 महीने में", "months", 5, "add"],
    ["1 साल बाद", "years", 1, "add"],
    ["4 वर्ष पहले", "years", 4, "subtract"],
    ["कल", "days", 1, "add"],
    ["आज", "days", 0, "add"],
  ];
  for (const [phrase, field, amount, op] of dev) {
    const res = parseDatePhrase(phrase, today);
    assert.ok(res.ok, phrase);
    assert.equal(res[field], amount, phrase);
    assert.equal(res.op, op, phrase);
  }

  const rom: Array<[string, "days" | "weeks" | "months" | "years", number, "add" | "subtract"]> = [
    ["3 mahine baad", "months", 3, "add"],
    ["2 saal pehle", "years", 2, "subtract"],
    ["4 din mein", "days", 4, "add"],
    ["1 varsh pehle", "years", 1, "subtract"],
  ];
  for (const [phrase, field, amount, op] of rom) {
    const res = parseDatePhrase(phrase, today);
    assert.ok(res.ok, phrase);
    assert.equal(res[field], amount, phrase);
    assert.equal(res.op, op, phrase);
  }

  const es: Array<[string, "days" | "weeks" | "months" | "years", number, "add" | "subtract"]> = [
    ["dentro de 3 meses", "months", 3, "add"],
    ["hace 1 año", "years", 1, "subtract"],
    ["hace 15 días", "days", 15, "subtract"],
    ["hace 2 años", "years", 2, "subtract"],
    ["mañana", "days", 1, "add"],
    ["ayer", "days", 1, "subtract"],
    ["pasado mañana", "days", 2, "add"],
    ["hoy", "days", 0, "add"],
  ];
  for (const [phrase, field, amount, op] of es) {
    const res = parseDatePhrase(phrase, today);
    assert.ok(res.ok, phrase);
    assert.equal(res[field], amount, phrase);
    assert.equal(res.op, op, phrase);
  }
});

check("natural-language date phrases: English words, relative calendar units and casing", () => {
  const sunday: DateParts = { year: 2026, month: 12, day: 20 };

  const tomorrow = parseDatePhrase("tomorrow", sunday);
  assert.ok(tomorrow.ok && tomorrow.days === 1);
  const yesterday = parseDatePhrase("yesterday", sunday);
  assert.ok(yesterday.ok && yesterday.op === "subtract" && yesterday.days === 1);
  const dayAfter = parseDatePhrase("day after tomorrow", sunday);
  assert.ok(dayAfter.ok && dayAfter.days === 2);

  const threeWeeks = parseDatePhrase("three weeks from now", sunday);
  assert.ok(threeWeeks.ok);
  assert.equal(threeWeeks.weeks, 3);
  assert.equal(threeWeeks.op, "add");

  const nextWeek = parseDatePhrase("next week", sunday);
  assert.ok(nextWeek.ok);
  assert.equal(nextWeek.weeks, 1);

  const lastMonth = parseDatePhrase("last month", sunday);
  assert.ok(lastMonth.ok);
  assert.equal(lastMonth.op, "subtract");
  assert.equal(lastMonth.months, 1);

  const thisYear = parseDatePhrase("this year", sunday);
  assert.ok(thisYear.ok);
  assert.equal(thisYear.years, 0);

  const comingMon = parseDatePhrase("coming Monday", sunday);
  assert.ok(comingMon.ok);
  assert.equal(comingMon.days, 1);

  const prevFri = parseDatePhrase("previous Friday", sunday);
  assert.ok(prevFri.ok);
  assert.equal(prevFri.op, "subtract");
  assert.equal(prevFri.days, 2);

  const thisSun = parseDatePhrase("this Sunday", sunday);
  assert.ok(thisSun.ok);
  assert.equal(thisSun.days, 0);

  const noisy = parseDatePhrase("  IN 30 DAYS?  ", sunday);
  assert.ok(noisy.ok);
  assert.equal(noisy.days, 30);
  assert.equal(noisy.op, "add");
});

check("natural-language date phrases: business and working day edges", () => {
  const monday: DateParts = { year: 2026, month: 1, day: 5 };
  const saturday: DateParts = { year: 2026, month: 12, day: 19 };
  const friday: DateParts = { year: 2026, month: 12, day: 18 };
  const wednesday: DateParts = { year: 2026, month: 12, day: 16 };

  // Mon + 5 business days → next Mon (7 calendar days).
  const week = parseDatePhrase("in 5 business days", monday);
  assert.ok(week.ok);
  assert.equal(week.days, 7);
  assert.equal(weekdayIndex(addDays(monday, week.days)), 1);

  // Sat + 1 business day → Mon (2 calendar days).
  const fromSat = parseDatePhrase("1 business day from today", saturday);
  assert.ok(fromSat.ok);
  assert.equal(fromSat.days, 2);
  assert.deepEqual(addDays(saturday, fromSat.days), { year: 2026, month: 12, day: 21 });

  // Fri + 2 working days → Tue (4 calendar days).
  const working = parseDatePhrase("in 2 working days", friday);
  assert.ok(working.ok);
  assert.equal(working.days, 4);
  assert.deepEqual(addDays(friday, working.days), { year: 2026, month: 12, day: 22 });

  const later = parseDatePhrase("3 business days later", wednesday);
  assert.ok(later.ok);
  assert.equal(later.days, 5);
  assert.deepEqual(addDays(wednesday, later.days), { year: 2026, month: 12, day: 21 });

  // Mon − 5 business days → previous Mon (7 calendar days).
  const ago = parseDatePhrase("5 business days ago", { year: 2026, month: 12, day: 21 });
  assert.ok(ago.ok);
  assert.equal(ago.op, "subtract");
  assert.equal(ago.days, 7);
  assert.deepEqual(addDays({ year: 2026, month: 12, day: 21 }, -ago.days), { year: 2026, month: 12, day: 14 });
});

check("natural-language date phrases: month-end clamping and leap days", () => {
  const nextMonth = parseDatePhrase("next month", { year: 2026, month: 1, day: 31 });
  assert.ok(nextMonth.ok);
  assert.deepEqual(addMonths(nextMonth.start, nextMonth.months), { year: 2026, month: 2, day: 28 });

  const leapNextMonth = parseDatePhrase("next month", { year: 2028, month: 1, day: 31 });
  assert.ok(leapNextMonth.ok);
  assert.deepEqual(addMonths(leapNextMonth.start, leapNextMonth.months), { year: 2028, month: 2, day: 29 });

  const nextYear = parseDatePhrase("next year", { year: 2024, month: 2, day: 29 });
  assert.ok(nextYear.ok);
  assert.deepEqual(addYears(nextYear.start, 1), { year: 2025, month: 2, day: 28 });

  const monthAgo = parseDatePhrase("1 month ago", { year: 2024, month: 3, day: 31 });
  assert.ok(monthAgo.ok);
  assert.equal(monthAgo.op, "subtract");
  assert.deepEqual(addMonths(monthAgo.start, -monthAgo.months), { year: 2024, month: 2, day: 29 });

  const wrap = parseDatePhrase("next month", { year: 2026, month: 12, day: 31 });
  assert.ok(wrap.ok);
  assert.deepEqual(addMonths(wrap.start, wrap.months), { year: 2027, month: 1, day: 31 });
});

check("natural-language date phrases: invalid ranges and malformed input", () => {
  const today: DateParts = { year: 2026, month: 12, day: 20 };

  for (const phrase of ["in 100000 years", "50000 years from now", "50000 years ago", "in 99999 months"]) {
    const res = parseDatePhrase(phrase, today);
    assert.ok(!res.ok && res.error === "range", phrase);
  }

  const badToday = parseDatePhrase("in 3 days", { year: 2026, month: 2, day: 30 });
  assert.ok(!badToday.ok && badToday.error === "range");

  for (const phrase of [
    "99999999999999999999 days ago",
    "2026-02-29",
    "2026-13-01",
    "-5 days ago",
    "in -5 days",
    "2026-00-10",
  ]) {
    const res = parseDatePhrase(phrase, today);
    assert.ok(!res.ok && res.error === "unrecognized", phrase);
  }

  const leapIso = parseDatePhrase("2024-02-29", today);
  assert.ok(leapIso.ok);
  assert.deepEqual(leapIso.start, { year: 2024, month: 2, day: 29 });
});

// ---------------------------------------------------------------- new tools (10)
check("julian date converter round-trips Gregorian dates", () => {
  assert.equal(gregorianToJdn({ year: 2000, month: 1, day: 1 }), 2451545);
  assert.equal(gregorianToJdn({ year: 2024, month: 2, day: 29 }), 2460370);
  assert.equal(julianDateMidnight({ year: 2000, month: 1, day: 1 }), 2451544.5);
  assert.equal(modifiedJulianDate({ year: 2000, month: 1, day: 1 }), 51544);
  assert.deepEqual(jdnToGregorian(2460370), { year: 2024, month: 2, day: 29 });
  assert.equal(julianDayOfYear({ year: 2024, month: 12, day: 31 }), 366);
  assert.equal(julianDayOfYear({ year: 2023, month: 12, day: 31 }), 365);

  assert.deepEqual(jdToDateTime(2451545), { parts: { year: 2000, month: 1, day: 1 }, hour: 12, minute: 0, second: 0 });
  assert.deepEqual(jdToDateTime(2451544.5), { parts: { year: 2000, month: 1, day: 1 }, hour: 0, minute: 0, second: 0 });
  assert.equal(formatJdDateTime(jdToDateTime(2460000.5)), "2023-02-25 00:00:00 UTC");
  assert.deepEqual(jdnToGregorian(gregorianToJdn({ year: 1, month: 1, day: 1 })), { year: 1, month: 1, day: 1 });
  assert.deepEqual(jdnToGregorian(gregorianToJdn({ year: 9999, month: 12, day: 31 })), { year: 9999, month: 12, day: 31 });
});

check("hijri converter uses the tabular civil calendar", () => {
  assert.equal(hijriToJdn({ year: 1, month: 1, day: 1 }), 1948440);
  assert.deepEqual(gregorianToHijri({ year: 622, month: 7, day: 19 }), { year: 1, month: 1, day: 1 });
  assert.equal(isHijriLeapYear(2), true);
  assert.equal(isHijriLeapYear(1), false);
  assert.equal(isHijriLeapYear(5), true);
  assert.equal(hijriMonthDays(2, 12), 30);
  assert.equal(hijriMonthDays(1, 12), 29);
  assert.equal(hijriMonthDays(1, 1), 30);
  assert.equal(hijriMonthDays(1, 2), 29);

  for (const parts of [
    { year: 2000, month: 1, day: 1 },
    { year: 2024, month: 3, day: 11 },
    { year: 2026, month: 12, day: 24 },
    { year: 2030, month: 6, day: 15 },
  ]) {
    const hijri = gregorianToHijri(parts);
    assert.deepEqual(hijriToGregorian(hijri), parts);
    assert.deepEqual(jdnToHijri(hijriToJdn(hijri)), hijri);
    assert.ok(hijri.month >= 1 && hijri.month <= 12);
    assert.ok(hijri.day >= 1 && hijri.day <= hijriMonthDays(hijri.year, hijri.month));
  }
});

check("golden hour windows derive from offline sun times", () => {
  const normal = getGoldenHours(2024, 6, 21, 51.5074, -0.1278);
  assert.equal(normal.kind, "normal");
  assert.ok(normal.sunrise !== null && normal.sunset !== null);
  assert.equal(normal.goldenMorningStart, normal.sunrise);
  assert.equal(normal.goldenMorningEnd, (normal.sunrise as number) + 60);
  assert.equal(normal.goldenEveningStart, (normal.sunset as number) - 60);
  assert.equal(normal.goldenEveningEnd, normal.sunset);
  assert.equal(normal.blueMorningStart, (normal.sunrise as number) - 30);
  assert.equal(normal.blueEveningEnd, (normal.sunset as number) + 30);
  assert.ok((normal.dayLength as number) > 900);

  const polarDay = getGoldenHours(2024, 6, 21, 80, 0);
  assert.equal(polarDay.kind, "polar-day");
  assert.equal(polarDay.sunrise, null);
  assert.equal(polarDay.goldenMorningStart, null);

  const polarNight = getGoldenHours(2024, 12, 21, 80, 0);
  assert.equal(polarNight.kind, "polar-night");
  assert.equal(polarNight.sunset, null);
});

check("period predictions roll cycles forward", () => {
  const result = predictPeriods({
    lastStart: { year: 2024, month: 1, day: 1 },
    today: { year: 2024, month: 1, day: 10 },
    cycleLength: 28,
    periodLength: 5,
  });
  assert.ok(result);
  assert.deepEqual(result?.nextPeriod, { year: 2024, month: 1, day: 29 });
  assert.equal(result?.daysUntil, 19);
  assert.equal(result?.currentCycleDay, 10);
  assert.deepEqual(result?.ovulation, { year: 2024, month: 1, day: 15 });
  assert.deepEqual(result?.fertileStart, { year: 2024, month: 1, day: 10 });
  assert.deepEqual(result?.fertileEnd, { year: 2024, month: 1, day: 16 });
  assert.deepEqual(result?.upcomingPeriods[0], { year: 2024, month: 1, day: 29 });
  assert.deepEqual(result?.upcomingPeriods[1], { year: 2024, month: 2, day: 26 });

  const rolled = predictPeriods({
    lastStart: { year: 2024, month: 1, day: 1 },
    today: { year: 2024, month: 3, day: 1 },
    cycleLength: 28,
    periodLength: 5,
  });
  assert.ok(rolled);
  assert.deepEqual(rolled?.nextPeriod, { year: 2024, month: 3, day: 25 });
  assert.equal(rolled?.daysUntil, 24);

  assert.equal(predictPeriods({ lastStart: { year: 2024, month: 1, day: 1 }, today: { year: 2024, month: 1, day: 10 }, cycleLength: 20, periodLength: 5 }), null);
  assert.equal(predictPeriods({ lastStart: { year: 2024, month: 1, day: 1 }, today: { year: 2024, month: 1, day: 10 }, cycleLength: 46, periodLength: 5 }), null);
  assert.equal(predictPeriods({ lastStart: { year: 2024, month: 1, day: 1 }, today: { year: 2024, month: 1, day: 10 }, cycleLength: 28, periodLength: 0 }), null);
  assert.equal(predictPeriods({ lastStart: { year: 2024, month: 1, day: 10 }, today: { year: 2024, month: 1, day: 1 }, cycleLength: 28, periodLength: 5 }), null);
});

check("overtime pay splits regular and overtime hours", () => {
  const result = calculateOvertime({ hourlyRate: 20, hoursWorked: 45, standardHours: 40, overtimeMultiplier: 1.5 });
  assert.ok(result);
  assert.equal(result?.regularHours, 40);
  assert.equal(result?.overtimeHours, 5);
  assert.equal(result?.regularPay, 800);
  assert.equal(result?.overtimePay, 150);
  assert.equal(result?.totalPay, 950);
  assert.ok(Math.abs((result?.effectiveRate ?? 0) - 950 / 45) < 1e-9);
  assert.equal(result?.overtimePremium, 50);

  const noOvertime = calculateOvertime({ hourlyRate: 30, hoursWorked: 35, standardHours: 40, overtimeMultiplier: 2 });
  assert.ok(noOvertime);
  assert.equal(noOvertime?.overtimeHours, 0);
  assert.equal(noOvertime?.totalPay, 1050);
  assert.equal(noOvertime?.overtimePay, 0);

  assert.equal(calculateOvertime({ hourlyRate: -1, hoursWorked: 40, standardHours: 40, overtimeMultiplier: 1.5 }), null);
  assert.equal(calculateOvertime({ hourlyRate: 20, hoursWorked: 0, standardHours: 40, overtimeMultiplier: 1.5 }), null);
  assert.equal(calculateOvertime({ hourlyRate: 20, hoursWorked: 45, standardHours: 0, overtimeMultiplier: 1.5 }), null);
  assert.equal(calculateOvertime({ hourlyRate: 20, hoursWorked: 45, standardHours: 40, overtimeMultiplier: 0.9 }), null);
});

check("pay period generator covers common schedules", () => {
  const iso = (parts: { year: number; month: number; day: number }[]) => parts.map((p) => toISO(p));
  assert.deepEqual(iso(generatePaydays({ year: 2024, month: 1, day: 1 }, "weekly", 3)), ["2024-01-01", "2024-01-08", "2024-01-15"]);
  assert.deepEqual(iso(generatePaydays({ year: 2024, month: 1, day: 1 }, "biweekly", 3)), ["2024-01-01", "2024-01-15", "2024-01-29"]);
  assert.deepEqual(iso(generatePaydays({ year: 2024, month: 1, day: 10 }, "semimonthly", 3)), ["2024-01-15", "2024-02-01", "2024-02-15"]);
  assert.deepEqual(iso(generatePaydays({ year: 2024, month: 1, day: 20 }, "semimonthly", 3)), ["2024-01-31", "2024-02-15", "2024-02-29"]);
  assert.deepEqual(iso(generatePaydays({ year: 2024, month: 1, day: 31 }, "monthly", 4)), ["2024-01-31", "2024-02-29", "2024-03-31", "2024-04-30"]);
  assert.equal(generatePaydays({ year: 2024, month: 1, day: 1 }, "weekly", 0).length, 0);
  assert.equal(generatePaydays({ year: 2024, month: 1, day: 1 }, "monthly", 12).length, 12);
});

check("cron builder assembles and validates fields", () => {
  assert.equal(buildCronExpression({ minute: "0", hour: "9", dom: "*", month: "*", dow: "1-5" }), "0 9 * * 1-5");
  assert.equal(buildCronExpression({ minute: " ", hour: "", dom: "", month: "", dow: "" }), "* * * * *");
  assert.equal(validateBuiltCron({ minute: "0", hour: "9", dom: "*", month: "*", dow: "1-5" }).ok, true);
  assert.equal(validateBuiltCron({ minute: "60", hour: "9", dom: "*", month: "*", dow: "1-5" }).ok, false);
  assert.equal(validateBuiltCron({ minute: "*/15", hour: "*", dom: "*", month: "*", dow: "*" }).ok, true);
  assert.equal(validateBuiltCron({ minute: "0", hour: "25", dom: "*", month: "*", dow: "*" }).ok, false);
});

check("breathing patterns compute phase positions", () => {
  assert.equal(BREATHING_PATTERNS.length, 4);
  const box = getBreathingPattern("box");
  assert.equal(patternCycleSeconds(box), 16);
  assert.equal(patternCycleSeconds(getBreathingPattern("478")), 19);

  const atFive = breathingPosition(box, 5);
  assert.equal(atFive.phase.name, "hold");
  assert.equal(atFive.phaseIndex, 1);
  assert.equal(atFive.elapsedInPhase, 1);
  assert.equal(atFive.remainingInPhase, 3);
  assert.equal(atFive.cycle, 0);

  const wrapped = breathingPosition(box, 16.5);
  assert.equal(wrapped.phase.name, "in");
  assert.equal(wrapped.cycle, 1);
  assert.equal(wrapped.remainingInPhase, 3.5);

  const end = breathingPosition(box, 12);
  assert.equal(end.phase.name, "hold");
  assert.equal(end.remainingInPhase, 4);
  assert.equal(getBreathingPattern("unknown").id, "box");
  assert.equal(breathingPosition(box, -5).phase.name, "in");
});

check("batch timestamp parsing handles seconds, milliseconds and ISO", () => {
  const fromSeconds = convertTimestampLine("1710000000");
  assert.ok(fromSeconds.ok);
  assert.equal(fromSeconds.row.seconds, 1710000000);
  assert.equal(fromSeconds.row.milliseconds, 1710000000000);
  assert.equal(fromSeconds.row.iso, "2024-03-09T16:00:00.000Z");

  const fromMs = convertTimestampLine("1710003600000");
  assert.ok(fromMs.ok);
  assert.equal(fromMs.row.seconds, 1710003600);
  assert.equal(fromMs.row.iso, "2024-03-09T17:00:00.000Z");

  const fromIso = convertTimestampLine("2024-03-09T16:00:00Z");
  assert.ok(fromIso.ok);
  assert.equal(fromIso.row.seconds, 1710000000);

  const negative = convertTimestampLine("-86400");
  assert.ok(negative.ok);
  assert.equal(negative.row.iso, "1969-12-31T00:00:00.000Z");

  assert.equal(convertTimestampLine("not a date").ok, false);
  assert.equal(convertTimestampLine("").ok, false);
  assert.equal(convertTimestampLine("   ").ok, false);
  assert.equal(convertTimestampLine("1e400").ok, false);

  const parsed = parseBatchTimestamps("1710000000\n\nbad line\n2024-03-09T16:00:00Z\n1710003600000");
  assert.equal(parsed.rows.length, 3);
  assert.deepEqual(parsed.invalid, ["bad line"]);
});

console.log(`All ${passed} calculation checks passed.`);
