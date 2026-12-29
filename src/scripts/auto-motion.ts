/**
 * Timer for anything that moves by itself (Figma Foundations → "Movimiento automático").
 *
 * Calls `step` every `interval` ms, counted from the start of the previous step, and stops while:
 *   - the mouse is over `root`, or focus is inside it;
 *   - the user has touched it, until they touch somewhere else (touch screens have no hover).
 *     Only if it has something interactive inside: touching plain logos doesn't stop them;
 *   - it is off-screen or the tab is hidden;
 *   - the user prefers reduced motion.
 */
const INTERACTIVE = 'a[href], button, input, select, textarea, summary, [tabindex]';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export function autoMotion(root: HTMLElement, step: () => void, interval: number) {
  let onScreen = false;
  let hovered = false;
  let touched = false;
  let timer: number | undefined;

  const canRun = () =>
    onScreen && !hovered && !touched && !document.hidden && !reducedMotion.matches && !root.matches(':focus-within');

  /** Starts the wait again, or stops it. */
  function update() {
    clearTimeout(timer);
    if (!canRun()) return;
    timer = window.setTimeout(() => {
      update();
      step();
    }, interval);
  }

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  }).observe(root);

  root.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch') return; // handled below
    hovered = true;
    update();
  });
  root.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'touch') return;
    hovered = false;
    update();
  });
  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch') return;
    const inside = root.contains(event.target as Node) && root.querySelector(INTERACTIVE) !== null;
    if (inside === touched) return;
    touched = inside;
    update();
  });
  root.addEventListener('focusin', update);
  // Focus is still on its way out during `focusout`.
  root.addEventListener('focusout', () => queueMicrotask(update));
  document.addEventListener('visibilitychange', update);
  reducedMotion.addEventListener('change', update);
}
