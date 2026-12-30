/**
 * Videos that load on click ([data-video-embed], see sections/ServiceVideo.astro). The button inside replaces the
 * cover with the YouTube player, so nothing is requested from YouTube before that (decision 0019).
 */
function play(root: HTMLElement) {
  const player = document.createElement('iframe');
  player.src = `https://www.youtube-nocookie.com/embed/${root.dataset.videoEmbed}?autoplay=1&rel=0`;
  player.title = root.dataset.videoTitle ?? '';
  player.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  player.referrerPolicy = 'strict-origin-when-cross-origin'; // YouTube refuses to play without a referrer
  player.className = 'absolute inset-0 size-full bg-bg-inverse';
  root.replaceChildren(player);
  player.focus();
}

document.querySelectorAll<HTMLElement>('[data-video-embed]').forEach((root) => {
  root.querySelector('button')?.addEventListener('click', () => play(root));
});
