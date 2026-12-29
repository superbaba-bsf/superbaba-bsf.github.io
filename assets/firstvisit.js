// First-visit message: one time per device on the home page only.
// Skipped when the app-offers prompt is still due this visit, so the two never stack.
(function () {
  var K = 'sb-first.v1';
  var OPTIN = 'sb-offers-optin.v1';
  try { if (localStorage.getItem(K)) return; } catch (e) {}
  var p = location.pathname;
  if (p !== '/' && p !== '/index.html') return;
  // App-offers prompt answers into OPTIN; while it is unanswered it will show on this visit.
  var optinAnswered = false;
  try { optinAnswered = !!localStorage.getItem(OPTIN); } catch (e) {}
  if (!optinAnswered) return;

  var css = ''
    + '.sbfv{position:fixed;left:12px;right:12px;bottom:16px;z-index:8500;display:flex;justify-content:center;pointer-events:none}'
    + '.sbfv-card{pointer-events:auto;position:relative;background:#fff;border:1px solid var(--hair,#e6e0d4);border-radius:18px;box-shadow:0 12px 34px rgba(16,61,59,.22);max-width:420px;width:100%;padding:16px 18px 14px;direction:rtl;text-align:right;font-family:inherit;transform:translateY(14px);opacity:0;transition:transform .28s ease,opacity .28s ease}'
    + '.sbfv.on .sbfv-card{transform:translateY(0);opacity:1}'
    + '.sbfv-x{position:absolute;top:8px;left:8px;border:0;background:#f2efe8;color:#555;width:32px;height:32px;border-radius:50%;font:inherit;font-size:15px;line-height:1;cursor:pointer}'
    + '.sbfv-t{font-weight:800;font-size:16px;color:#103d3b;margin:0 0 4px;padding-left:34px}'
    + '.sbfv-b{margin:0;font-size:14px;line-height:1.8;color:#3a3a3a}'
    + '.sbfv-b b{color:#b45309}';

  function show() {
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
    var box = document.createElement('div');
    box.className = 'sbfv';
    box.setAttribute('role', 'status');
    box.innerHTML = '<div class="sbfv-card">'
      + '<button type="button" class="sbfv-x" aria-label="إغلاق">&#10005;</button>'
      + '<p class="sbfv-t">أهلاً بيك في سوبر بابا.</p>'
      + '<p class="sbfv-b">اطلب من المنيو دلوقتي، وأول أوردر في اليوم عليه <b>خصم ٢٥٪ لحد ١٠٠ جنيه</b>.</p>'
      + '</div>';
    document.body.appendChild(box);
    requestAnimationFrame(function () { box.classList.add('on'); });
    try { localStorage.setItem(K, '1'); } catch (e) {}
    function close() {
      box.classList.remove('on');
      setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 300);
    }
    box.querySelector('.sbfv-x').addEventListener('click', close);
    setTimeout(close, 12000);
  }

  setTimeout(show, 3000);
})();
