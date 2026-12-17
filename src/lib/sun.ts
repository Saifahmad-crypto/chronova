/**
 * Offline sunrise / sunset calculation (NOAA sunrise equation approximation).
 * Accurate to roughly a minute for most populated latitudes; no network needed.
 */

export type SunTimes = {
  /** Minutes after 00:00 UTC for sunrise, or null when the sun doesn't rise. */
  sunriseUtcMinutes: number | null;
  sunsetUtcMinutes: number | null;
  /** "normal", "polar-day" (midnight sun) or "polar-night". */
  kind: "normal" | "polar-day" | "polar-night";
};

export type CityCoords = { lat: number; lon: number };

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDegrees(rad: number): number {
  return (rad * 180) / Math.PI;
}

function dayOfYear(year: number, month: number, day: number): number {
  const start = Date.UTC(year, 0, 1);
  const current = Date.UTC(year, month - 1, day);
  return Math.floor((current - start) / 86_400_000) + 1;
}

function normalizeHours(hours: number): number {
  return ((hours % 24) + 24) % 24;
}

function eventUtcMinutes(
  year: number,
  month: number,
  day: number,
  lat: number,
  lon: number,
  isSunrise: boolean,
): { minutes: number } | { kind: "polar-day" | "polar-night" } {
  const n = dayOfYear(year, month, day);
  const lngHour = lon / 15;
  const t = n + ((isSunrise ? 6 : 18) - lngHour) / 24;
  const m = 0.9856 * t - 3.289;
  let l = m + 1.916 * Math.sin(toRadians(m)) + 0.02 * Math.sin(toRadians(2 * m)) + 282.634;
  l = ((l % 360) + 360) % 360;

  let ra = toDegrees(Math.atan(0.91764 * Math.tan(toRadians(l))));
  ra = ((ra % 360) + 360) % 360;
  const lQuadrant = Math.floor(l / 90) * 90;
  const raQuadrant = Math.floor(ra / 90) * 90;
  ra = (ra + (lQuadrant - raQuadrant)) / 15;

  const sinDec = 0.39782 * Math.sin(toRadians(l));
  const cosDec = Math.cos(Math.asin(sinDec));
  const cosH =
    (Math.cos(toRadians(90.833)) - sinDec * Math.sin(toRadians(lat))) /
    (cosDec * Math.cos(toRadians(lat)));

  if (cosH > 1) return { kind: "polar-night" };
  if (cosH < -1) return { kind: "polar-day" };

  let h = toDegrees(Math.acos(cosH));
  if (isSunrise) h = 360 - h;
  h /= 15;
  const localT = h + ra - 0.06571 * t - 6.622;
  const ut = normalizeHours(localT - lngHour);
  return { minutes: ut * 60 };
}

/** Sunrise and sunset UTC minutes for a civil date at the given coordinates. */
export function getSunTimesUtc(
  year: number,
  month: number,
  day: number,
  lat: number,
  lon: number,
): SunTimes {
  const rise = eventUtcMinutes(year, month, day, lat, lon, true);
  const set = eventUtcMinutes(year, month, day, lat, lon, false);
  if ("kind" in rise || "kind" in set) {
    const kind = "kind" in rise ? rise.kind : (set as { kind: "polar-day" | "polar-night" }).kind;
    return { sunriseUtcMinutes: null, sunsetUtcMinutes: null, kind };
  }
  return {
    sunriseUtcMinutes: rise.minutes,
    sunsetUtcMinutes: set.minutes,
    kind: "normal",
  };
}

/** Formats UTC minutes for a given civil date as a Date instant. */
export function utcMinutesToDate(year: number, month: number, day: number, minutes: number): Date {
  return new Date(Date.UTC(year, month - 1, day, 0, 0, 0) + minutes * 60_000);
}

/** Day length in minutes between sunrise and sunset (handles wrap-around). */
export function dayLengthMinutes(times: SunTimes): number | null {
  if (times.sunriseUtcMinutes === null || times.sunsetUtcMinutes === null) return null;
  const diff = times.sunsetUtcMinutes - times.sunriseUtcMinutes;
  return ((diff % 1440) + 1440) % 1440;
}
