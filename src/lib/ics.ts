/**
 * Local, dependency-free iCalendar (.ics) generation.
 * Everything runs in the browser — no network request is made.
 */

export type IcsEvent = {
  /** Stable identifier; generated when omitted. */
  uid?: string;
  title: string;
  description?: string;
  location?: string;
  /** Event start/end as absolute instants (UTC). */
  start: Date;
  end: Date;
  /** When set (YYYY-MM-DD), the event is rendered as an all-day event. */
  allDayDate?: string;
  /** Optional all-day end date (exclusive), YYYY-MM-DD. Defaults to the day after allDayDate. */
  allDayEndDate?: string;
  /** Recurrence rule without the "RRULE:" prefix, e.g. "FREQ=WEEKLY;BYDAY=MO". */
  rrule?: string;
  /** Minutes before the start for a display alarm. */
  alarmMinutesBefore?: number;
  url?: string;
  stamp?: Date;
};

function pad(value: number, length = 2): string {
  return String(value).padStart(length, "0");
}

/** Escapes text per RFC 5545 section 3.3.11. */
export function escapeIcsText(value: string): string {
  return value
    .replaceAll("\\", "\\\\")
    .replaceAll(";", "\\;")
    .replaceAll(",", "\\,")
    .replace(/\r?\n/g, "\\n");
}

/** UTC timestamp in iCalendar basic format: YYYYMMDDTHHMMSSZ. */
export function formatIcsDateTime(date: Date): string {
  return (
    `${pad(date.getUTCFullYear(), 4)}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}` +
    `T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`
  );
}

/** Date-only value: YYYYMMDD. */
export function formatIcsDate(isoDate: string): string {
  return isoDate.replaceAll("-", "");
}

/** Adds days to a YYYY-MM-DD calendar date (timezone-neutral). */
export function addIsoDays(isoDate: string, days: number): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, (month || 1) - 1, (day || 1) + days));
  return `${pad(date.getUTCFullYear(), 4)}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
}

/** Folds a content line at 75 octets per RFC 5545 (simple whitespace-safe fold). */
export function foldIcsLine(line: string): string {
  const encoder = new TextEncoder();
  if (encoder.encode(line).length <= 75) return line;
  const parts: string[] = [];
  let current = "";
  for (const char of line) {
    if (encoder.encode(current + char).length > 73) {
      parts.push(current);
      current = char;
    } else {
      current += char;
    }
  }
  if (current) parts.push(current);
  return parts.join("\r\n ");
}

function randomUid(): string {
  const cryptoObj = typeof crypto !== "undefined" ? crypto : null;
  if (cryptoObj && "randomUUID" in cryptoObj) {
    try {
      return `${(cryptoObj as Crypto).randomUUID()}@chronova`;
    } catch {
      /* fall through */
    }
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}@chronova`;
}

/** Builds a complete VCALENDAR containing the given events. */
export function buildIcs(events: IcsEvent[]): string {
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Chronova//Time Toolkit//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
  ];
  const stamp = events[0]?.stamp ?? new Date();
  for (const event of events) {
    lines.push("BEGIN:VEVENT");
    lines.push(`UID:${event.uid ?? randomUid()}`);
    lines.push(`DTSTAMP:${formatIcsDateTime(event.stamp ?? stamp)}`);
    if (event.allDayDate) {
      lines.push(`DTSTART;VALUE=DATE:${formatIcsDate(event.allDayDate)}`);
      lines.push(
        `DTEND;VALUE=DATE:${formatIcsDate(event.allDayEndDate ?? addIsoDays(event.allDayDate, 1))}`,
      );
    } else {
      lines.push(`DTSTART:${formatIcsDateTime(event.start)}`);
      lines.push(`DTEND:${formatIcsDateTime(event.end)}`);
    }
    lines.push(`SUMMARY:${escapeIcsText(event.title)}`);
    if (event.description) lines.push(`DESCRIPTION:${escapeIcsText(event.description)}`);
    if (event.location) lines.push(`LOCATION:${escapeIcsText(event.location)}`);
    if (event.url) lines.push(`URL:${event.url}`);
    if (event.rrule) lines.push(`RRULE:${event.rrule}`);
    if (event.alarmMinutesBefore && event.alarmMinutesBefore > 0) {
      lines.push("BEGIN:VALARM");
      lines.push("ACTION:DISPLAY");
      lines.push(`DESCRIPTION:${escapeIcsText(event.title)}`);
      lines.push(`TRIGGER:-PT${Math.round(event.alarmMinutesBefore)}M`);
      lines.push("END:VALARM");
    }
    lines.push("END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return `${lines.map(foldIcsLine).join("\r\n")}\r\n`;
}

/** Triggers a local file download for the given text content. */
export function downloadTextFile(filename: string, content: string, mime = "text/calendar;charset=utf-8"): void {
  try {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.rel = "noopener";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  } catch {
    /* Download is progressive enhancement. */
  }
}

/** Builds and downloads an .ics file. Returns the generated content. */
export function downloadIcs(filename: string, events: IcsEvent[]): string {
  const content = buildIcs(events);
  downloadTextFile(filename, content);
  return content;
}

/** Creates a safe file-name fragment from an event title. */
export function slugifyFilename(value: string, fallback = "chronova-event"): string {
  const slug = value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return slug || fallback;
}
