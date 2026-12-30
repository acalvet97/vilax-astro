/**
 * Sector tabs ([data-sector-tabs], see sections/HomeSectors.astro).
 *
 * The line below the selected sector ([data-sector-progress]) fills in SECTOR_MS and then the next sector is
 * selected; after the last one, the first. The line is the clock: when motion has to stop (auto-motion.ts) it
 * pauses and later goes on from there. Click or ArrowUp/ArrowDown/Home/End jump to a sector.
 */
import { watchAutoMotion } from './auto-motion';

const SECTOR_MS = 5000;

function initTabs(root: HTMLElement) {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  if (tabs.length === 0) return;

  let running = false;
  let progress: Animation | undefined;

  function select(tab: HTMLButtonElement) {
    for (const other of tabs) {
      const on = other === tab;
      other.setAttribute('aria-selected', String(on));
      other.tabIndex = on ? 0 : -1;
      document.getElementById(other.getAttribute('aria-controls') ?? '')?.toggleAttribute('data-active', on);
    }

    progress?.cancel();
    progress = tab
      .querySelector('[data-sector-progress]')!
      .animate({ scale: ['0 1', '1 1'] }, { duration: SECTOR_MS, fill: 'forwards' });
    progress.onfinish = () => select(tabs[(tabs.indexOf(tab) + 1) % tabs.length]);
    if (!running) progress.pause();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      if (tab.getAttribute('aria-selected') !== 'true') select(tab);
    });
    tab.addEventListener('keydown', (event) => {
      const next = {
        ArrowDown: tabs[(i + 1) % tabs.length],
        ArrowUp: tabs.at(i - 1),
        Home: tabs[0],
        End: tabs.at(-1),
      }[event.key];
      if (!next) return;
      event.preventDefault();
      select(next);
      next.focus();
    });
  });

  select(tabs[0]);
  watchAutoMotion(root, (canRun) => {
    running = canRun;
    if (running) progress?.play();
    else progress?.pause();
  });
}

for (const root of document.querySelectorAll<HTMLElement>('[data-sector-tabs]')) initTabs(root);
