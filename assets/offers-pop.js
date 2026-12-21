// App offers opt-in: one-time prompt on the home page (like the big chains do).
// Yes -> subscribe to push and register in the offers list. No -> never ask again.
(function () {
  var K = 'sb-offers-optin.v1';
  try { if (localStorage.getItem(K)) return; } catch (e) {}
  var p = location.pathname;
  if (p !== '/' && p !== '/index.html') return;

  var VAPID = 'BNZNVDJ-I031D4oyFYUmN388MmWbIzLa1uOg2iuWibC-N7mBXMkycymHCaQPXefqrkZ8qFD_P38KV7Cwt9rL53s';

  function b64u(s) {
    var pad = '='.repeat((4 - (s.length % 4)) % 4);
    var raw = atob((s + pad).replace(/-/g, '+').replace(/_/g, '/'));
    var out = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }
  function remember(v) { try { localStorage.setItem(K, v); } catch (e) {} }

  var css = ''
    + '.sbop-ov{position:fixed;inset:0;z-index:9000;background:rgba(6,32,30,.62);display:flex;align-items:center;justify-content:center;padding:18px;opacity:0;transition:opacity .25s ease}'
    + '.sbop-ov.on{opacity:1}'
    + '.sbop-card{position:relative;background:#fff;border-radius:20px;max-width:420px;width:100%;padding:22px 18px 16px;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.35);direction:rtl;font-family:inherit;transform:translateY(10px);transition:transform .25s ease}'
    + '.sbop-ov.on .sbop-card{transform:translateY(0)}'
    + '.sbop-x{position:absolute;top:8px;left:8px;border:0;background:#f2efe8;color:#555;width:34px;height:34px;border-radius:50%;font-size:15px;cursor:pointer;line-height:1}'
    + '.sbop-emoji{font-size:40px;line-height:1;margin:2px 0 6px}'
    + '.sbop-card h3{margin:0 0 6px;font-size:20px;color:#103d3b}'
    + '.sbop-card p{margin:0 0 14px;font-size:13.5px;line-height:1.8;color:#6b6257}'
    + '.sbop-yes{width:100%;border:0;border-radius:14px;background:#f28c28;color:#fff;font:inherit;font-weight:800;font-size:17px;min-height:54px;cursor:pointer;margin:0 0 8px}'
    + '.sbop-yes[disabled]{opacity:.7}'
    + '.sbop-no{width:100%;border:1px solid #ddd5c6;border-radius:14px;background:#fff;color:#7a7167;font:inherit;font-weight:600;font-size:14px;min-height:48px;cursor:pointer}'
    + '.sbop-fine{margin:10px 0 0 !important;font-size:11.5px !important;color:#9a9186 !important}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var box = document.createElement('div');
  box.className = 'sbop-ov';
  box.innerHTML = '<div class="sbop-card" role="dialog" aria-modal="true" aria-labelledby="sbop-t">'
    + '<button type="button" class="sbop-x" aria-label="إغلاق">✕</button>'
    + '<div class="sbop-emoji" aria-hidden="true">🎁</div>'
    + '<h3 id="sbop-t">هل تريد عروض التطبيق الحصرية؟</h3>'
    + '<p>عروض وخصومات بنزّلها في التطبيق بس، مش على الموقع. لو موافق نديك خبر أول ما تنزل.</p>'
    + '<button type="button" class="sbop-yes">نعم، أريد العروض!</button>'
    + '<button type="button" class="sbop-no">لا شكراً</button>'
    + '<p class="sbop-fine">رسايل قليلة بس، وتقدر توقفها في أي وقت.</p>'
    + '</div>';
  document.body.appendChild(box);

  function close() {
    box.classList.remove('on');
    setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 300);
  }
  var shown = false;
  function show() {
    if (shown) return;
    shown = true;
    clearTimeout(idle);
    window.removeEventListener('scroll', show);
    document.removeEventListener('click', show);
    document.removeEventListener('touchstart', show);
    box.classList.add('on');
  }
  var idle = setTimeout(show, 15000);
  window.addEventListener('scroll', show, { passive: true });
  document.addEventListener('click', show);
  document.addEventListener('touchstart', show, { passive: true });

  box.querySelector('.sbop-x').addEventListener('click', function () { remember('closed'); close(); });
  box.querySelector('.sbop-no').addEventListener('click', function () { remember('no'); close(); });

  box.querySelector('.sbop-yes').addEventListener('click', function () {
    var btn = this;
    btn.disabled = true;
    btn.textContent = 'بنسجلك…';
    var subscribed = false;
    var step = Promise.resolve();
    if ('Notification' in window && 'serviceWorker' in navigator && window.SB_API) {
      step = step
        .then(function () {
          if (Notification.permission === 'default') return Notification.requestPermission();
        })
        .then(function () {
          if (Notification.permission !== 'granted') return;
          return navigator.serviceWorker.ready.then(function (reg) {
            return reg.pushManager.getSubscription().then(function (sub) {
              if (sub) return sub;
              return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(VAPID) });
            });
          }).then(function (sub) {
            var j = sub.toJSON();
            var keys = j.keys || {};
            return window.SB_API.offerSubscribe(j.endpoint, keys.p256dh || '', keys.auth || '', String(navigator.userAgent || '').slice(0, 200))
              .then(function () { subscribed = true; });
          });
        });
    }
    step.catch(function () {}).then(function () {
      remember('yes');
      btn.textContent = subscribed ? 'تم ✓ هتلاقي أول عرض عندك' : 'تمام، هتلاقي العروض على الموقع';
      setTimeout(close, 1500);
    });
  });
})();
