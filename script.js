(() => {
  const items = [...document.querySelectorAll('.hero > div, main section > h2, main section > p, .products > article, .features > div, .projects > article, .contact > a')];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const active = new WeakSet();
  items.forEach(el => {
    el.classList.add('scroll-wait');
    if (el.matches('article, .features > div')) el.style.setProperty('--reveal-delay', `${[...el.parentElement.children].indexOf(el)%3*110}ms`);
  });
  function update() {
    const height = window.innerHeight;
    items.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.bottom <= 0 || r.top >= height) {
        active.delete(el);
        el.classList.remove('scroll-enter');
        el.classList.add('scroll-wait');
      } else if (!active.has(el)) {
        active.add(el);
        el.classList.remove('scroll-wait');
        el.classList.add('scroll-enter');
      }
    });
  }
  let pending = false;
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(() => { pending = false; update(); }); } }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  update();
})();
