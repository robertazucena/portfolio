/* Aztec core: the ONE preloader, shared by the website and the platform.
   The logo builds itself, large, in the middle of the screen. */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // inline the logo where it animates: Z appears, flips, then the A and "tec" slide out from behind it
  const sym = document.getElementById('i-logo');
  if (sym) document.querySelectorAll('.loader__logo').forEach(svg => {
    const u = svg.querySelector('use'); if (!u) return;
    svg.classList.add('lgo'); svg.style.overflow = 'visible';
    [...sym.children].forEach(c => svg.insertBefore(c.cloneNode(true), u)); u.remove();
  });
  const loader = document.querySelector('.loader');
  const run = () => {
    if (!loader) return;
    loader.classList.remove('is-done', 'is-run'); void loader.offsetWidth; loader.classList.add('is-run');
  };
  window.AztecLoader = { run, LOAD_MS: reduced ? 0 : 1400, SWAP_MS: reduced ? 0 : 1050 };
})();
