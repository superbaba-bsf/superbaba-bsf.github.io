// Super Baba: public rating summary and recent reviews on the home page.
(() => {
  const box = document.getElementById('reviews');
  const body = document.getElementById('rv-body');
  if (!box || !body || !window.SB_API) return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const stars = n => '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n);
  const fmt = t => {
    if (!t) return '';
    try { return new Date(t).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; }
  };
  // Per-star counts only when the API really returns them (dist as [5,4,3,2,1] or {"5":n,...}).
  const distOf = r => {
    const src = r && r.dist;
    if (!src) return null;
    const get = k => Number((Array.isArray(src) ? src[5 - k] : src[k]) || 0);
    const counts = [5, 4, 3, 2, 1].map(get);
    return counts.some(n => n > 0) ? counts : null;
  };
  window.SB_API.reviewsPublic().then(r => {
    const count = Number(r && r.count) || 0;
    const avg = Number(r && r.avg) || 0;
    const rate = document.getElementById('sb-rate');
    if (!count) {
      if (rate && rate.parentNode) rate.parentNode.removeChild(rate);
      body.innerHTML = '<p class="muted" style="margin:0">لسه مفيش تقييمات. كل تقييم هنا بييجي من أوردر حقيقي: بعد ما الأوردر يوصلك، افتح صفحة تتبّع الطلب وهتلاقي مكان تقيّم فيه الأكل والمندوب.</p>';
      return;
    }
    const head = '<div class="rv-top"><div class="rv-big">' + avg.toFixed(1) + '</div>' +
      '<div><div class="rv-static" style="font-size:20px">' + stars(Math.round(avg)) + '</div>' +
      '<div class="muted" style="font-size:13px">من ' + count + ' تقييم</div></div></div>';
    const dist = distOf(r);
    const bars = dist ? '<div class="rv-bars">' + dist.map((n, i) => {
      const st = 5 - i;
      const pct = count ? Math.round((n / count) * 100) : 0;
      return '<div class="rv-bar"><span class="rv-n">' + st + ' ★</span><span class="track"><span class="fill" style="width:' + pct + '%"></span></span><span class="rv-n">' + n + '</span></div>';
    }).join('') + '</div>' : '';
    const items = (r.recent || []).map(x => {
      const when = fmt(x.at);
      return '<div class="rv-item"><div><b>' + esc(x.name) + '</b> <span class="rv-static">' + stars(Number(x.stars) || 0) + '</span>' +
        (when ? ' <span class="muted" style="font-size:13px">' + esc(when) + '</span>' : '') + '</div>' +
        (x.comment ? '<p style="margin:6px 0 0">' + esc(x.comment) + '</p>' : '') + '</div>';
    }).join('');
    body.innerHTML = head + bars + items;
    if (rate) {
      rate.innerHTML = '<span class="rv-static" style="font-size:17px">' + stars(Math.round(avg)) + '</span> <b>' + avg.toFixed(1) + '</b> <span class="muted" style="font-size:13px">· ' + count + ' تقييم</span>';
    }
  }).catch(() => {
    body.innerHTML = '<p class="muted" style="margin:0">مش قادرين نحمّل التقييمات دلوقتي.</p>';
  });
})();
