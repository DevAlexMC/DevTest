(() => {
  const items = [...document.querySelectorAll('.hero h1,.hero .intro,.hero .actions,.hero-art,main section > h2,main section > p,.products > article,.features > div,.projects > article,.contact > a')];
  const css = getComputedStyle(document.documentElement);
  const distance = parseFloat(css.getPropertyValue('--reveal-distance')) || 48;
  const duration = parseFloat(css.getPropertyValue('--reveal-duration')) || 950;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const states = items.map(el => ({el, shown:false, animation:null}));
  function update() {
    for (const state of states) {
      const {el} = state;
      const r = el.getBoundingClientRect();
      const offset = Math.min(100, r.height * .22, innerHeight * .12);
      const inside = r.top < innerHeight - offset && r.bottom > offset;
      const outside = r.bottom < 0 || r.top > innerHeight;
      if (inside && !state.shown) {
        state.shown = true;
        state.animation?.cancel();
        el.style.opacity = '1';
        const delay = el.matches('article,.features > div') ? [...el.parentElement.children].indexOf(el)%3*110 : 0;
        state.animation = el.animate([{opacity:0,translate:`0 ${distance}px`},{opacity:1,translate:'0 0'}],{duration:reduced?180:duration,delay:reduced?0:delay,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
      } else if (outside && state.shown) {
        state.shown = false;
        state.animation?.cancel();
        el.style.opacity = '0';
      }
    }
  }
  items.forEach(el => el.style.opacity = '0');
  let pending=false;
  function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;update();});}}
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  update();
})();
