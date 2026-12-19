// Scales each full-size board (1920 px and up) to the width of its frame.
(function () {
  const boards = [...document.querySelectorAll('.board')];
  function fit() {
    // chapter titles line up with the left edge of the boards
    const mainW = document.querySelector('main').clientWidth - 2 * parseFloat(getComputedStyle(document.querySelector('main')).paddingLeft);
    const baseW = Math.min(mainW, (window.innerHeight - 60 - 32) * 1920 / 1080);
    document.querySelectorAll('.chapter-head').forEach(h => { h.style.width = baseW + 'px'; });
    for (const b of boards) {
      const w = +b.dataset.w, h = +b.dataset.h;
      // every board gets the same width: as wide as the page allows, but a 1920 x 1080 board
      // (like the cover) never taller than the window, so the cover always fits the first screen
      // wider boards (the storyboard, screen 1, the same day) use the full page width so their text stays readable
      const base = Math.min(b.parentElement.clientWidth, (window.innerHeight - 60 - 32) * 1920 / 1080);
      b.style.width = (w > 1920 ? b.parentElement.clientWidth : base) + 'px';
      const s = b.clientWidth / w;
      const inner = b.firstElementChild;
      inner.style.transform = 'scale(' + s + ')';
      b.style.height = (h * s) + 'px';
    }
  }
  new ResizeObserver(fit).observe(document.querySelector('main'));
  window.addEventListener('resize', fit);
  fit();
  // highlight the chapter in view
  const links = [...document.querySelectorAll('.top nav a')];
  const io = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) {
      links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('.chapter').forEach(c => io.observe(c));
})();
