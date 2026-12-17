/**
 * Shared month-calendar grid builder for the calendar pages.
 * Returns a self-contained DOM element (header + weekday row + day grid).
 */
import { daysInMonth, isoWeek, monthName, weekdayIndex } from "./date-math";

export type CalendarGridOptions = {
  /** 0 = Sunday, 1 = Monday */
  weekStartsOn?: 0 | 1;
  showWeekNumbers?: boolean;
  /** Highlight a specific day (usually today). */
  highlight?: { year: number; month: number; day: number } | null;
  /** Compact styling for multi-month views. */
  compact?: boolean;
};

const WEEKDAYS_SUN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WEEKDAYS_MON = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function buildMonthCalendar(year: number, month: number, options: CalendarGridOptions = {}): HTMLElement {
  const { weekStartsOn = 1, showWeekNumbers = false, highlight = null, compact = false } = options;
  const weekdays = weekStartsOn === 1 ? WEEKDAYS_MON : WEEKDAYS_SUN;
  const total = daysInMonth(year, month);
  const firstWeekday = weekdayIndex({ year, month, day: 1 });
  const offset = (firstWeekday - weekStartsOn + 7) % 7;
  const cells: Array<number | null> = [];
  for (let i = 0; i < offset; i += 1) cells.push(null);
  for (let d = 1; d <= total; d += 1) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const wrapper = document.createElement("div");
  wrapper.className = "rounded-control border border-line bg-surface p-3";

  const heading = document.createElement("p");
  heading.className = "mb-2 text-center text-sm font-semibold text-ink";
  heading.textContent = `${monthName(month)} ${year}`;
  wrapper.append(heading);

  const table = document.createElement("table");
  table.className = "w-full table-fixed border-collapse text-center";
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  if (showWeekNumbers) {
    const th = document.createElement("th");
    th.className = "pb-1 text-[10px] font-medium uppercase tracking-wide text-ink-muted";
    th.textContent = "Wk";
    headRow.append(th);
  }
  for (const label of weekdays) {
    const th = document.createElement("th");
    th.className = "pb-1 text-[11px] font-medium uppercase tracking-wide text-ink-muted";
    th.textContent = label.slice(0, compact ? 1 : 3);
    headRow.append(th);
  }
  thead.append(headRow);
  table.append(thead);

  const tbody = document.createElement("tbody");
  const sizeClass = compact ? "h-6 text-[11px]" : "h-9 text-xs";
  for (let row = 0; row < cells.length; row += 7) {
    const tr = document.createElement("tr");
    if (showWeekNumbers) {
      const firstDay = cells.slice(row, row + 7).find((value) => value !== null);
      const td = document.createElement("td");
      td.className = `align-middle text-[10px] text-ink-muted ${sizeClass}`;
      td.textContent = firstDay ? String(isoWeek({ year, month, day: firstDay }).week) : "";
      tr.append(td);
    }
    for (let col = 0; col < 7; col += 1) {
      const day = cells[row + col];
      const td = document.createElement("td");
      td.className = `align-middle ${sizeClass}`;
      if (day !== null) {
        const isHighlighted =
          highlight !== null &&
          highlight.year === year &&
          highlight.month === month &&
          highlight.day === day;
        const span = document.createElement("span");
        span.className = isHighlighted
          ? "inline-flex size-6 items-center justify-center rounded-full bg-accent text-[11px] font-semibold text-canvas tabular-nums"
          : "inline-flex size-6 items-center justify-center rounded-full text-ink-secondary tabular-nums";
        span.textContent = String(day);
        td.append(span);
      }
      tr.append(td);
    }
    tbody.append(tr);
  }
  table.append(tbody);
  wrapper.append(table);
  return wrapper;
}

/** Today's civil date in the browser's local timezone. */
export function localToday(): { year: number; month: number; day: number } {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}
