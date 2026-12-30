/**
 * Row that moves by itself in a loop and can be swiped ([data-marquee], PartnerRow.astro).
 *
 * It's a normal horizontal scroller with the same list three times. The position is kept around the middle copy, by
 * jumping exactly one list back or forward, so there is always content on both sides.
 * It stops following the rules of auto-motion.ts, and while a finger moves it, until the scroll settles.
 * Does nothing while the copies are hidden (the row fits).
 */
import { watchAutoMotion } from './auto-motion';

/** Pixels per second. Not in Figma. */
const SPEED = 40;
/** Without scroll events for this long (ms), a swipe has ended. */
const SETTLE = 150;

document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((root) => {
  const [first, second] = root.children as unknown as HTMLElement[];
  if (!first || !second) return;

  let length = 0; // one list and its gap; 0 = the row fits
  let position = 0; // own copy: browsers may round scrollLeft
  let running = false;
  let fingerDown = false;
  let swiping = false;
  let settleTimer: number | undefined;
  let frame = 0;
  let last = 0;

  /** Same view, between half a list and a list and a half from the start. */
  function recenter() {
    position = root.scrollLeft;
    if (!length) return;
    while (position < length * 0.5) position += length;
    while (position >= length * 1.5) position -= length;
    if (Math.abs(position - root.scrollLeft) > 1) root.scrollLeft = position;
  }

  function tick(now: number) {
    // Long gaps (a busy page) don't make it jump.
    position += (SPEED * Math.min(now - last, 100)) / 1000;
    last = now;
    if (position >= length * 1.5) position -= length;
    root.scrollLeft = position;
    frame = requestAnimationFrame(tick);
  }

  function update() {
    cancelAnimationFrame(frame);
    if (!running || swiping || !length) return;
    recenter();
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function settle() {
    clearTimeout(settleTimer);
    if (fingerDown) return;
    settleTimer = window.setTimeout(() => {
      swiping = false;
      recenter();
      update();
    }, SETTLE);
  }

  root.addEventListener(
    'touchstart',
    () => {
      fingerDown = true;
      swiping = true;
      clearTimeout(settleTimer);
      update();
    },
    { passive: true },
  );
  for (const type of ['touchend', 'touchcancel']) {
    root.addEventListener(type, () => {
      fingerDown = false;
      settle();
    });
  }
  // Momentum after a swipe, or a trackpad or the keyboard while it's stopped.
  root.addEventListener('scroll', () => {
    if (swiping || !running) settle();
  });

  new ResizeObserver(() => {
    const before = length;
    length = second.offsetParent ? second.offsetLeft - first.offsetLeft : 0;
    if (length === before) return;
    if (length && !before) root.scrollLeft = length;
    update();
  }).observe(root);

  watchAutoMotion(root, (value) => {
    running = value;
    update();
  });
});
