(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const selector = '.hero h1, .hero .intro, .hero .actions, .hero-art, main section > h2, main section > p, .products > article, .features > div, .projects > article, .contact > a';
  const items = [...document.querySelectorAll(selector)];
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const el = entry.target;
      if (entry.isIntersecting) el.classList.remove('motion-hidden');
      else if (entry.boundingClientRect.bottom < 0 || entry.boundingClientRect.top > innerHeight) el.classList.add('motion-hidden');
    }
  }, { threshold: 0, rootMargin: '0px 0px 0px 0px' });
  items.forEach(el => {
    let delay = 0;
    if (el.matches('article, .features > div')) delay = [...el.parentElement.children].indexOf(el) % 3 * 85;
    if (el.matches('.hero .intro')) delay = 90;
    if (el.matches('.hero .actions, .hero-art')) delay = 160;
    el.style.setProperty('--reveal-delay', `${delay}ms`);
    el.classList.add('motion-ready', 'motion-hidden');
  });
  // Commit the initial state before observing, so the first entrance transitions too.
  requestAnimationFrame(() => requestAnimationFrame(() => items.forEach(el => observer.observe(el))));
})();
