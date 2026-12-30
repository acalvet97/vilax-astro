/**
 * Marks the section being read in the article's index ([data-article-index], see blog/ArticleIndex.astro): the last
 * heading that has reached the top part of the window, or the first one before that.
 */
const index = document.querySelector<HTMLElement>('[data-article-index]');

if (index) {
  const sections = [...index.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')].flatMap((link) => {
    const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    return heading ? [{ link, heading }] : [];
  });
  let current: HTMLAnchorElement | undefined;
  let queued = false;

  function update() {
    queued = false;
    const line = window.innerHeight / 3;
    const reached = sections.filter(({ heading }) => heading.getBoundingClientRect().top <= line);
    const link = (reached.at(-1) ?? sections[0])?.link;
    if (link === current) return;
    current = link;
    for (const section of sections) {
      if (section.link === link) section.link.setAttribute('aria-current', 'location');
      else section.link.removeAttribute('aria-current');
    }
  }

  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }

  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
}
