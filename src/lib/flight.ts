/**
 * Flight time calculation — departure wall time + duration → arrival wall time
 * in a destination timezone, with day-shift and daylight-saving awareness.
 * Reuses the shared timezone converter; pure date math, no network.
 */

import { convertWallTime, formatOffsetLabel, getOffsetMinutes, getZonedParts, type ZonedParts } from "./timezone.ts";

export type FlightResult = {
  arrivalDate: Date;
  arrival: ZonedParts;
  arrivalOffsetMinutes: number;
  /** Calendar days gained (+1 = next day) or lost. */
  dayShift: number;
  arrivalOffsetLabel: string;
};

/**
 * Computes arrival wall time. `departure` is a wall time in the origin zone;
 * `durationMinutes` includes any layover. Returns null when either timezone
 * is invalid or the input is incomplete.
 */
export function computeArrival(
  departure: { year: number; month: number; day: number; hour: number; minute: number },
  originZone: string,
  destinationZone: string,
  durationMinutes: number,
): FlightResult | null {
  if (!originZone || !destinationZone || !Number.isFinite(durationMinutes)) return null;
  if (durationMinutes < 0 || durationMinutes > 60 * 48) return null;

  const resolution = convertWallTime(
    { year: departure.year, month: departure.month, day: departure.day, hour: departure.hour, minute: departure.minute, second: 0 },
    originZone,
    originZone,
  );
  if (resolution.status === "nonexistent" || resolution.status === "ambiguous") return null;
  const instant = resolution.instant;

  // Arrival is an instant; render it in the destination zone.
  const arrivalDate = new Date(instant.getTime() + durationMinutes * 60_000);
  const arrival = getZonedParts(arrivalDate, destinationZone);
  const arrivalOffsetMinutes = getOffsetMinutes(arrivalDate, destinationZone);

  const departureDay = Date.UTC(departure.year, departure.month - 1, departure.day);
  const arrivalDay = Date.UTC(arrival.year, arrival.month - 1, arrival.day);
  const dayShift = Math.round((arrivalDay - departureDay) / 86_400_000);

  return {
    arrivalDate,
    arrival,
    arrivalOffsetMinutes,
    dayShift,
    arrivalOffsetLabel: formatOffsetLabel(arrivalOffsetMinutes),
  };
}

/** Formats a duration as "8h 30m" or "21h 5m". */
export function formatFlightDuration(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = Math.round(totalMinutes % 60);
  const parts: string[] = [];
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0 || hours === 0) parts.push(`${minutes}m`);
  return parts.join(" ");
}
