/**
 * Small browser-side helpers shared by tool pages.
 */

/**
 * Returns an AbortSignal that is aborted when the next page script initialises
 * or when the client router swaps pages — use it for document-level listeners
 * that would otherwise pile up across visits.
 */
export function pageSignal(): AbortSignal {
  const win = window as unknown as { __cvPageAbort?: AbortController };
  win.__cvPageAbort?.abort();
  const controller = new AbortController();
  win.__cvPageAbort = controller;
  return controller.signal;
}

export function byId<T extends HTMLElement = HTMLElement>(id: string): T | null {
  return document.getElementById(id) as T | null;
}

/** The current page's canonical title (kept in the og:title meta during swaps). */
export function basePageTitle(): string {
  const meta = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
  return meta?.content || document.title;
}

export function qs<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T | null {
  return root.querySelector<T>(selector);
}

export function qsa<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T[] {
  return Array.from(root.querySelectorAll<T>(selector));
}

export function setText(target: Element | null, text: string): void {
  if (target) target.textContent = text;
}

export function setHidden(target: Element | null, hidden: boolean): void {
  if (!target) return;
  if (hidden) target.setAttribute("hidden", "");
  else target.removeAttribute("hidden");
}

export function setError(target: Element | null, message: string | null): void {
  if (!target) return;
  if (message) {
    target.textContent = message;
    target.removeAttribute("hidden");
  } else {
    target.textContent = "";
    target.setAttribute("hidden", "");
  }
}

export function setInvalid(input: Element | null, invalid: boolean): void {
  if (!input) return;
  if (invalid) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
}

/** Announces a message through the shared tool live region. */
export function announce(message: string): void {
  const region = document.getElementById("tool-announcer");
  if (!region) return;
  region.textContent = "";
  // A tick later so repeated identical messages are still announced.
  window.setTimeout(() => {
    region.textContent = message;
  }, 30);
}

export function pad2(value: number): string {
  return String(Math.trunc(value)).padStart(2, "0");
}

/** Reads an integer input; returns null for empty/invalid values. */
export function readInteger(input: HTMLInputElement | null): number | null {
  if (!input || input.value.trim() === "") return null;
  const value = Number(input.value);
  if (!Number.isFinite(value) || !Number.isInteger(value)) return null;
  return value;
}

/** Parses a `HH:MM` (or `HH:MM:SS`) time input value. Returns null when invalid. */
export function parseHHMM(value: string): { hour: number; minute: number; second: number } | null {
  const match = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(value.trim());
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  const second = match[3] ? Number(match[3]) : 0;
  if (hour > 23 || minute > 59 || second > 59) return null;
  return { hour, minute, second };
}

/** Creates an element with an optional class name and text. */
export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = "",
  text = "",
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/** Selects a value on a `<select>` if the option exists; returns whether it matched. */
export function setSelectValue(select: HTMLSelectElement | null, value: string): boolean {
  if (!select) return false;
  const exists = Array.from(select.options).some((option) => option.value === value);
  if (exists) select.value = value;
  return exists;
}

/** Local browser date as YYYY-MM-DD (for prefilling date pickers only). */
export function localISODate(date: Date = new Date()): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

/** Local `datetime-local` value for a Date. */
export function localDateTimeValue(date: Date): string {
  return `${localISODate(date)}T${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

/** Formats elapsed milliseconds as `HH:MM:SS.cc` for the stopwatch. */
export function formatStopwatch(ms: number): string {
  const safe = Math.max(0, Math.floor(ms));
  const centiseconds = Math.floor((safe % 1000) / 10);
  const totalSeconds = Math.floor(safe / 1000);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);
  return `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}.${pad2(centiseconds)}`;
}

/** Formats a countdown duration as DD:HH:MM:SS parts. */
export function splitDuration(ms: number): { days: number; hours: number; minutes: number; seconds: number } {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall back below */
  }

  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

/**
 * Enables every `[data-copy-target]` / `[data-copy-value]` button on the page.
 * Safe to call multiple times.
 */
export function initCopyButtons(): void {
  const win = window as unknown as { __cvCopyBound?: boolean };
  if (win.__cvCopyBound) return;
  win.__cvCopyBound = true;

  document.addEventListener("click", async (event) => {
    const button = (event.target as Element | null)?.closest<HTMLButtonElement>("[data-copy-target], [data-copy-value]");
    if (!button) return;

    let text = button.dataset.copyValue ?? "";
    if (button.dataset.copyTarget) {
      const source = document.querySelector(button.dataset.copyTarget);
      text = source?.textContent?.trim() ?? "";
    }
    if (!text) return;

    const label = button.querySelector<HTMLElement>("[data-copy-label]");
    const original = label?.dataset.originalLabel ?? label?.textContent ?? "Copy";
    if (label) label.dataset.originalLabel = original;

    const ok = await copyText(text);
    if (label) label.textContent = ok ? "Copied" : "Press Ctrl+C";
    if (ok) button.classList.add("is-copied");
    else button.classList.add("is-copy-failed");
    announce(ok ? "Copied to clipboard" : "Copy failed — select the text manually");

    window.setTimeout(() => {
      if (label) label.textContent = original;
      button.classList.remove("is-copied", "is-copy-failed");
    }, 1600);
  });
}
