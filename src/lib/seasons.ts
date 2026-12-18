/**
 * Astronomical seasons — season of any date (per hemisphere) and the
 * equinox/solstice dates for a year.
 *
 * Solar longitude is computed with a low-precision NOAA-style model
 * (accurate to ~0.01° ≈ 15 minutes), then refined by bisection. Pure math;
 * no network, no timezone dependence (all in UTC).
 */

const RAD = Math.PI / 180;
const J2000 = 2451545.0;

/** Apparent solar longitude (degrees, 0 = March equinox) for a Julian day. */
function solarLongitude(jd: number): number {
  const n = jd - J2000;
  const meanLongitude = (280.46 + 0.9856474 * n) % 360;
  const meanAnomaly = ((357.528 + 0.9856003 * n) % 360) * RAD;
  const lambda =
    meanLongitude + 1.915 * Math.sin(meanAnomaly) + 0.02 * Math.sin(2 * meanAnomaly);
  return ((lambda % 360) + 360) % 360;
}

/** Converts a UTC instant to a Julian day number. */
function dateToJd(date: Date): number {
  return date.getTime() / 86_400_000 + 2440587.5;
}

/** Converts a Julian day number back to a UTC instant. */
function jdToDate(jd: number): Date {
  return new Date((jd - 2440587.5) * 86_400_000);
}

/**
 * Finds the UTC instant where the sun's longitude crosses `targetDeg`,
 * starting the search near `approxDate`. Returns a Date.
 */
function crossing(targetDeg: number, approxDate: Date): Date {
  let jd = dateToJd(approxDate);
  for (let i = 0; i < 40; i += 1) {
    const diff = ((solarLongitude(jd) - targetDeg + 540) % 360) - 180;
    if (Math.abs(diff) < 1e-7) break;
    jd -= diff / 0.9856; // sun moves ~0.9856° per day
  }
  return jdToDate(jd);
}

export type Season = "spring" | "summer" | "autumn" | "winter";
export type Hemisphere = "north" | "south";

export type SeasonInfo = {
  season: Season;
  /** Start of the current astronomical season (UTC instant). */
  seasonStart: Date;
  /** Start of the next season (UTC instant). */
  nextStart: Date;
  /** Days remaining in the current season. */
  daysRemaining: number;
  label: string;
};

const SEASON_LABELS: Record<Season, string> = {
  spring: "Spring",
  summer: "Summer",
  autumn: "Autumn",
  winter: "Winter",
};

/** Season boundaries by solar longitude: 0°, 90°, 180°, 270° (northern). */
function northernSeasonOf(longitude: number): Season {
  if (longitude < 90) return "spring";
  if (longitude < 180) return "summer";
  if (longitude < 270) return "autumn";
  return "winter";
}

/** The season a date falls in, for either hemisphere. */
export function getSeason(at: Date, hemisphere: Hemisphere = "north"): SeasonInfo {
  const year = at.getUTCFullYear();
  const boundaries = getEquinoxSolstices(year);

  // Northern season index from solar longitude; southern is offset by 180°.
  const longitude = solarLongitude(dateToJd(at));
  const shifted =
    hemisphere === "north" ? longitude : (longitude + 180) % 360;
  const season = northernSeasonOf(shifted);

  // Find this season's start and the next one from the boundary list.
  const order: Season[] =
    hemisphere === "north"
      ? ["spring", "summer", "autumn", "winter"]
      : ["autumn", "winter", "spring", "summer"];
  const seasonIndex = order.indexOf(season);
  // Season i starts at boundary i and ends at boundary i+1 (wraparound).
  const startBoundary = boundaries[seasonIndex].date;
  const nextBoundary = boundaries[(seasonIndex + 1) % 4].date;
  const start =
    startBoundary.getTime() <= at.getTime() ? startBoundary : new Date(startBoundary);
  const daysRemaining = Math.max(
    0,
    Math.round((nextBoundary.getTime() - at.getTime()) / 86_400_000),
  );

  return {
    season,
    seasonStart: start,
    nextStart: nextBoundary,
    daysRemaining,
    label: SEASON_LABELS[season],
  };
}

export type EquinoxSolstices = {
  marchEquinox: Date;
  juneSolstice: Date;
  septemberEquinox: Date;
  decemberSolstice: Date;
};

/** All four equinox/solstice instants for a calendar year (UTC). */
export function getEquinoxSolstices(year: number): {
  date: Date;
  kind: "equinox" | "solstice";
  name: string;
}[] {
  const approx = (month: number, day: number) => new Date(Date.UTC(year, month - 1, day, 12));
  const march = crossing(0, approx(3, 20));
  const june = crossing(90, approx(6, 21));
  const sept = crossing(180, approx(9, 22));
  const dec = crossing(270, approx(12, 21));
  return [
    { date: march, kind: "equinox", name: "March equinox" },
    { date: june, kind: "solstice", name: "June solstice" },
    { date: sept, kind: "equinox", name: "September equinox" },
    { date: dec, kind: "solstice", name: "December solstice" },
  ];
}

/** Convenience: season names in display order for the hemisphere. */
export function seasonOrder(hemisphere: Hemisphere): Season[] {
  return hemisphere === "north"
    ? ["spring", "summer", "autumn", "winter"]
    : ["autumn", "winter", "spring", "summer"];
}
