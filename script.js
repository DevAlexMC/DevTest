(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll('.hero h1,.hero .intro,.hero .actions,.hero-art,main section > h2,main section > p,.products > article,.features > div,.projects > article,.contact > a');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const el = entry.target;
      if (entry.isIntersecting) el.classList.add('motion-visible');
      else if (entry.boundingClientRect.bottom <= 0 || entry.boundingClientRect.top >= innerHeight) el.classList.remove('motion-visible');
    }
  }, {threshold: [0, .12]});
  targets.forEach(el => {
    const card = el.matches('article,.features > div');
    const index = card ? Array.from(el.parentElement.children).indexOf(el) % 3 : 0;
    el.style.setProperty('--motion-delay', `${card ? 100 + index * 145 : el.matches('p,.actions') ? 100 : 0}ms`);
    el.classList.add('motion-item');
    observer.observe(el);
  });
})();
