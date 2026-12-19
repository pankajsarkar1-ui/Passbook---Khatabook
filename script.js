// Scales each full-size board (1920 px and up) to the width of its frame.
(function () {
  const boards = [...document.querySelectorAll('.board')];
  function fit() {
    // chapter titles line up with the left edge of the boards
    const mainW = document.querySelector('main').clientWidth - 2 * parseFloat(getComputedStyle(document.querySelector('main')).paddingLeft);
    const baseW = Math.min(mainW, (window.innerHeight - 60 - 32) * 1920 / 1080);
    document.querySelectorAll('.chapter-head, .proto').forEach(h => { h.style.width = baseW + 'px'; });
    for (const b of boards) {
      const w = +b.dataset.w, h = +b.dataset.h;
      // every board gets the same width: as wide as the page allows, but a 1920 x 1080 board
      // (like the cover) never taller than the window, so the cover always fits the first screen
      const base = Math.min(b.parentElement.clientWidth, (window.innerHeight - 60 - 32) * 1920 / 1080);
      b.style.width = base + 'px';
      const s = b.clientWidth / w;
      const inner = b.firstElementChild;
      inner.style.transform = 'scale(' + s + ')';
      b.style.height = (h * s) + 'px';
    }
  }
  // the prototype: the list drives the phone, and the phone reports back where it is
  const frame = document.getElementById('protoFrame');
  if (frame) {
    const btns = [...document.querySelectorAll('.pg button')];
    const keys = btns.map(b => b.dataset.s);
    let at = 0;
    const show = i => { at = i; btns.forEach((b, j) => b.classList.toggle('on', j === i)); document.querySelector('[data-plabel]').textContent = btns[i].textContent.replace(/^\d+/, ''); document.querySelector('[data-pcount]').textContent = (i + 1) + ' / ' + keys.length; };
    const goTo = i => { show(i); frame.contentWindow && frame.contentWindow.postMessage({ clearbookGo: keys[i] }, '*'); };
    btns.forEach((b, i) => b.addEventListener('click', () => goTo(i)));
    document.querySelector('.pprev').addEventListener('click', () => goTo((at + keys.length - 1) % keys.length));
    document.querySelector('.pnext').addEventListener('click', () => goTo((at + 1) % keys.length));
    window.addEventListener('message', e => { if (e.source === frame.contentWindow && e.data && e.data.clearbook) { const i = keys.indexOf(e.data.clearbook); if (i >= 0) show(i); } });
    show(0);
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
