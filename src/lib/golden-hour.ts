/**
 * Golden hour and blue hour windows derived from the offline sun times.
 * Approximate: golden hour is the first/last hour of daylight, blue hour
 * the 30 minutes around sunrise/sunset (times in UTC minutes of the date).
 */
import { dayLengthMinutes, getSunTimesUtc } from "./sun.ts";

export type GoldenHourResult = {
  kind: "normal" | "polar-day" | "polar-night";
  sunrise: number | null;
  sunset: number | null;
  goldenMorningStart: number | null;
  goldenMorningEnd: number | null;
  goldenEveningStart: number | null;
  goldenEveningEnd: number | null;
  blueMorningStart: number | null;
  blueMorningEnd: number | null;
  blueEveningStart: number | null;
  blueEveningEnd: number | null;
  dayLength: number | null;
};

const EMPTY: GoldenHourResult = {
  kind: "normal",
  sunrise: null,
  sunset: null,
  goldenMorningStart: null,
  goldenMorningEnd: null,
  goldenEveningStart: null,
  goldenEveningEnd: null,
  blueMorningStart: null,
  blueMorningEnd: null,
  blueEveningStart: null,
  blueEveningEnd: null,
  dayLength: null,
};

export function getGoldenHours(
  year: number,
  month: number,
  day: number,
  lat: number,
  lon: number,
): GoldenHourResult {
  const times = getSunTimesUtc(year, month, day, lat, lon);
  if (
    times.kind !== "normal" ||
    times.sunriseUtcMinutes === null ||
    times.sunsetUtcMinutes === null
  ) {
    return { ...EMPTY, kind: times.kind };
  }
  const sunrise = times.sunriseUtcMinutes;
  const sunset = times.sunsetUtcMinutes;
  return {
    kind: "normal",
    sunrise,
    sunset,
    goldenMorningStart: sunrise,
    goldenMorningEnd: sunrise + 60,
    goldenEveningStart: sunset - 60,
    goldenEveningEnd: sunset,
    blueMorningStart: sunrise - 30,
    blueMorningEnd: sunrise,
    blueEveningStart: sunset,
    blueEveningEnd: sunset + 30,
    dayLength: dayLengthMinutes(times),
  };
}
