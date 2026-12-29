/**
 * Carousels ([data-carousel], see ui/Carousel.astro). The track scrolls and snaps natively; this
 * adds the arrows and the counter, always read from the scroll position.
 *
 * - The counter shows the first whole card. At the end of the track several cards are in view and
 *   the last one can't be the first: it shows the total there ("5 / 5").
 * - The arrows stop at both ends (no loop). When one is disabled, focus goes to the other.
 * - The position is announced once the scroll settles, not on page load.
 * - Without anything to scroll, the counter and arrows are hidden.
 */

const SETTLE_MS = 150; // for browsers without `scrollend`
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function initCarousel(root: HTMLElement) {
  const find = <T extends HTMLElement>(name: string) => root.querySelector<T>(`[data-carousel-${name}]`)!;
  const track = find('track');
  const nav = find('nav');
  const counter = find('current');
  const status = find('status');
  const previous = find<HTMLButtonElement>('previous');
  const next = find<HTMLButtonElement>('next');
  const cards = [...track.children] as HTMLElement[];
  if (cards.length === 0) return;

  /** Scroll positions where the track can rest; the last one is the end of the track. */
  let stops: number[] = [0];
  /** Stop an arrow is scrolling to, so that quick clicks add up. */
  let target: number | undefined;
  let announced = 1;

  function measure() {
    const end = track.scrollWidth - track.clientWidth;
    const offsets = cards.map((card) => card.offsetLeft - cards[0].offsetLeft);
    // 1px of tolerance: these measures are rounded.
    stops = end > 1 ? [...offsets.filter((offset) => offset < end - 1), end] : [0];
  }

  function currentStop(): number {
    if (target !== undefined) return target;
    const distances = stops.map((stop) => Math.abs(stop - track.scrollLeft));
    return distances.indexOf(Math.min(...distances));
  }

  const position = (stop: number) => (stop > 0 && stop === stops.length - 1 ? cards.length : stop + 1);

  function render() {
    const stop = currentStop();
    nav.hidden = stops.length === 1;
    counter.textContent = String(position(stop));

    const focused = document.activeElement;
    previous.disabled = stop === 0;
    next.disabled = stop === stops.length - 1;
    if (focused === previous && previous.disabled) next.focus({ preventScroll: true });
    if (focused === next && next.disabled) previous.focus({ preventScroll: true });
  }

  function move(step: 1 | -1) {
    target = Math.min(Math.max(currentStop() + step, 0), stops.length - 1);
    track.scrollTo({ left: stops[target], behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    render();
  }

  function settle() {
    // Ignore the end of a scroll that a newer click has replaced.
    if (target !== undefined && Math.abs(track.scrollLeft - stops[target]) > 2) return;
    target = undefined;
    render();
    const current = position(currentStop());
    if (current === announced) return;
    announced = current;
    status.textContent = (status.dataset.template ?? '')
      .replace('{current}', String(current))
      .replace('{total}', String(cards.length));
  }

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));

  // The user takes over an arrow's scroll.
  for (const type of ['pointerdown', 'wheel', 'keydown'] as const) {
    track.addEventListener(type, () => (target = undefined), { passive: true });
  }

  let frame = 0;
  let timer: number | undefined;
  const hasScrollEnd = 'onscrollend' in window;
  track.addEventListener(
    'scroll',
    () => {
      if (!hasScrollEnd) {
        clearTimeout(timer);
        timer = window.setTimeout(settle, SETTLE_MS);
      }
      if (target !== undefined) return; // the arrow already rendered its destination
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    },
    { passive: true },
  );
  if (hasScrollEnd) track.addEventListener('scrollend', settle);

  // Also runs on load, and when the carousel goes from hidden to visible.
  new ResizeObserver(() => {
    target = undefined;
    measure();
    render();
    announced = position(currentStop());
  }).observe(track);
}

for (const root of document.querySelectorAll<HTMLElement>('[data-carousel]')) initCarousel(root);
