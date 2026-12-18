/**
 * CSV export helpers — turn rows into a spreadsheet-friendly CSV file
 * and download it locally. No network involved.
 */

export type CsvCell = string | number | boolean | null | undefined;
export type CsvRow = CsvCell[];

/** Escapes a single CSV field per RFC 4180. */
export function escapeCsvField(value: CsvCell): string {
  if (value === null || value === undefined) return "";
  const text = typeof value === "boolean" ? (value ? "true" : "false") : String(value);
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

/** Serializes rows (first row = header) into CSV text with CRLF line endings. */
export function toCsv(rows: CsvRow[]): string {
  return rows.map((row) => row.map(escapeCsvField).join(",")).join("\r\n");
}

/**
 * Builds a CSV blob URL and triggers a local download.
 * Returns the filename used (useful for toasts/tests).
 */
export function downloadCsv(filename: string, rows: CsvRow[]): string {
  const csv = toCsv(rows);
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename.endsWith(".csv") ? filename : `${filename}.csv`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  return anchor.download;
}
