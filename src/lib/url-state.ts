/**
 * Lightweight opt-in form state <-> URL query synchronisation.
 * Keeps tool inputs shareable without any server: non-default form values are
 * written to the query string with history.replaceState and restored on load.
 */

const SKIP_SELECTOR = "[data-url-skip], [data-tool-history], [type='password'], [type='file'], [type='hidden']";

function controls(root: HTMLElement): Array<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement> {
  return Array.from(
    root.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      "input[id], select[id], textarea[id]",
    ),
  ).filter((control) => !control.matches(SKIP_SELECTOR) && !control.disabled);
}

function defaultValue(control: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): string {
  if (control instanceof HTMLInputElement) {
    if (control.type === "checkbox" || control.type === "radio") {
      return control.defaultChecked ? "1" : "";
    }
    return control.defaultValue ?? "";
  }
  if (control instanceof HTMLTextAreaElement) return control.defaultValue ?? "";
  const option = Array.from(control.options).find((item) => item.defaultSelected);
  return option?.value ?? control.options[0]?.value ?? "";
}

function readValue(control: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): string {
  if (control instanceof HTMLInputElement) {
    if (control.type === "checkbox") return control.checked ? "1" : "";
    if (control.type === "radio") return control.checked ? control.value : "";
    return control.value;
  }
  return control.value;
}

function writeValue(control: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement, value: string): void {
  if (control instanceof HTMLInputElement) {
    if (control.type === "checkbox") control.checked = value === "1";
    else if (control.type === "radio") control.checked = control.value === value;
    else control.value = value;
  } else {
    control.value = value;
  }
}

export interface UrlFieldSnapshot {
  key: string;
  value: string;
  fallback: string;
  radio?: boolean;
  checked?: boolean;
}

/** Computes the shareable URL for the current form snapshot (pure, testable). */
export function buildSyncedUrl(currentHref: string, snapshots: UrlFieldSnapshot[]): string {
  const url = new URL(currentHref);
  const params = url.searchParams;
  for (const snapshot of snapshots) {
    const { key, value, fallback } = snapshot;
    if (snapshot.radio) {
      if (snapshot.checked && value !== fallback) params.set(key, value);
      else if (snapshot.checked && params.has(key)) params.delete(key);
      continue;
    }
    if (value === fallback || value === "") params.delete(key);
    else params.set(key, value);
  }
  return `${url.pathname}${params.toString() ? `?${params}` : ""}${url.hash}`;
}

/** Initializes URL sync for the first `[data-url-sync]` container on the page. */
export function initUrlState(root: HTMLElement | null): void {
  if (!root || root.dataset.urlBound === "1") return;
  root.dataset.urlBound = "1";
  if (typeof window === "undefined") return;

  const fields = controls(root);
  if (fields.length === 0) return;
  const managedIds = new Set(fields.map((field) => field.id));
  let suppress = false;
  let writeTimer = 0;

  const writeUrl = () => {
    if (suppress) return;
    const snapshots: UrlFieldSnapshot[] = fields.map((field) => {
      const radio = field instanceof HTMLInputElement && field.type === "radio";
      return {
        key: field.id,
        value: readValue(field),
        fallback: defaultValue(field),
        radio,
        checked: radio ? (field as HTMLInputElement).checked : undefined,
      };
    });
    const next = buildSyncedUrl(window.location.href, snapshots);
    if (next !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(window.history.state, "", next);
    }
  };

  const scheduleWrite = () => {
    if (suppress) return;
    window.clearTimeout(writeTimer);
    writeTimer = window.setTimeout(writeUrl, 280);
  };

  root.addEventListener(
    "input",
    (event) => {
      const target = event.target as HTMLElement | null;
      if (target?.matches("input[id], select[id], textarea[id]")) scheduleWrite();
    },
  );
  root.addEventListener(
    "change",
    (event) => {
      const target = event.target as HTMLElement | null;
      if (target?.matches("input[id], select[id], textarea[id]")) scheduleWrite();
    },
  );

  const params = new URLSearchParams(window.location.search);
  const relevant = [...params.keys()].filter((key) => managedIds.has(key));
  if (relevant.length === 0) return;

  // Apply shared values after the page's own module script has initialised
  // its defaults (e.g. "now" buttons), otherwise those defaults overwrite us.
  window.setTimeout(() => {
    suppress = true;
    for (const field of fields) {
      if (!params.has(field.id)) continue;
      if (field instanceof HTMLInputElement && field.type === "radio") {
        if (field.value === params.get(field.id)) writeValue(field, params.get(field.id) ?? "");
      } else {
        writeValue(field, params.get(field.id) ?? "");
      }
    }
    window.setTimeout(() => {
      for (const field of fields) {
        if (!params.has(field.id)) continue;
        field.dispatchEvent(new Event("input", { bubbles: true }));
        field.dispatchEvent(new Event("change", { bubbles: true }));
      }
      window.setTimeout(() => {
        suppress = false;
      }, 120);
    }, 60);
  }, 0);
}
