/**
 * Minimal focus trap for lightweight panels (prefs drawer, popovers).
 * The shortcuts dialog in BaseLayout keeps its own inline trap; this helper
 * covers the header prefs panel and any future non-dialog overlays.
 */

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function focusableWithin(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.getClientRects().length > 0,
  );
}

/**
 * Traps Tab / Shift+Tab inside `panel` while it is open.
 * Returns a cleanup function; safe to call on page teardown.
 */
export function trapFocus(panel: HTMLElement): () => void {
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Tab") return;
    const focusable = focusableWithin(panel);
    if (focusable.length === 0) {
      event.preventDefault();
      panel.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === panel)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    } else if (active instanceof Node && !panel.contains(active)) {
      // Focus escaped the panel (e.g. programmatic focus) — pull it back.
      event.preventDefault();
      first.focus();
    }
  };

  panel.addEventListener("keydown", onKeyDown);
  return () => panel.removeEventListener("keydown", onKeyDown);
}
