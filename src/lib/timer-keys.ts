/**
 * Shared keyboard shortcuts for timer-style tools:
 *   Space — start / pause / resume
 *   R     — reset (or clear, where no reset exists)
 *   L     — record a lap (only when a lap handler is given)
 *
 * Ignored while the user is typing in an input, textarea or select, or while
 * a modal dialog is open.
 */

export type TimerKeyHandlers = {
  /** Space key: start/pause/resume. */
  toggle?: () => void;
  /** R key: reset to zero. */
  reset?: () => void;
  /** L key: record a lap (stopwatch / interval rounds). */
  lap?: () => void;
};

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  return target.isContentEditable;
}

function dialogOpen(): boolean {
  const root = document.querySelector("[data-shortcuts-root]");
  if (root && !root.hasAttribute("hidden")) return true;
  return Boolean(document.querySelector('dialog[open]'));
}

/** Binds the shortcuts for the lifetime of `signal`. */
export function bindTimerKeys(handlers: TimerKeyHandlers, signal?: AbortSignal): void {
  const listener = (event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (isTypingTarget(event.target) || dialogOpen()) return;

    const key = event.key;
    if (key === " " || key === "Spacebar") {
      if (!handlers.toggle) return;
      event.preventDefault();
      handlers.toggle();
    } else if (key === "r" || key === "R") {
      if (!handlers.reset) return;
      event.preventDefault();
      handlers.reset();
    } else if (key === "l" || key === "L") {
      if (!handlers.lap) return;
      event.preventDefault();
      handlers.lap();
    }
  };
  document.addEventListener("keydown", listener, { signal });
}
