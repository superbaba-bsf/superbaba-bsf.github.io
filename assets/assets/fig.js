// Super Baba hero: three light WebP figures of the new mascot, swapped on each spin.
(() => {
  const fig = document.querySelector('.sbm-hero .sb-fig');
  if (!fig) return;
  const imgs = fig.querySelectorAll('img');
  const names = ['burger', 'pizza', 'crispy'];
  const urls = names.map(n => 'assets/assets/hero-v2-' + n + '.webp');
  urls.forEach(u => { const p = new Image(); p.src = u; });
  const show = i => imgs.forEach(im => { im.src = urls[i]; });
  show(0);
  let cur = 0;
  const schedule = e => {
    if (e.animationName !== 'sb-act' && e.animationName !== 'sb-step') return;
    setTimeout(() => { cur = (cur + 1) % names.length; show(cur); }, 2340);
  };
  fig.addEventListener('animationstart', schedule);
  fig.addEventListener('animationiteration', schedule);
})();
