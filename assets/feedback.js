// Super Baba: complaints and suggestions. Shown only on a device that has an order.
(function () {
  var BASE = 'https://oyrebngeqxfkiczsltru.supabase.co';
  var KEY = 'sb_publishable_v3P9xTwwPuwTeAWlkPAsAA_9q-b1mR4';
  var TK = 'sb-order-token.v1', SNAP = 'sb-last-order.v1', DEV = 'sb-device.v1';
  function token() { try { return localStorage.getItem(TK) || ''; } catch (e) { return ''; } }
  function device() {
    try {
      var d = localStorage.getItem(DEV);
      if (!d) { d = 'd' + Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem(DEV, d); }
      return d;
    } catch (e) { return ''; }
  }
  function code() { try { var s = JSON.parse(localStorage.getItem(SNAP) || 'null'); return s && s.code ? s.code : ''; } catch (e) { return ''; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function send(kind, msg) {
    return fetch(BASE + '/rest/v1/rpc/feedback_submit', {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_token: token(), p_kind: kind, p_message: msg, p_device: device() })
    }).then(function (r) { return r.text().then(function (t) { if (!r.ok) throw new Error(t.slice(0, 200)); return t; }); });
  }
  function errText(e) {
    var m = String((e && e.message) || e);
    if (/too many/.test(m)) return 'بعتّ رسائل كتير في وقت قصير. جرّب بعد شوية.';
    if (/too long/.test(m)) return 'الرسالة طويلة. اختصرها لحد 600 حرف.';
    if (/empty/.test(m)) return 'اكتب رسالتك الأول.';
    if (/not allowed/.test(m)) return 'مش قادرين نلاقي طلبك على الجهاز ده.';
    return 'حصلت مشكلة. جرّب تاني.';
  }
  var box;
  function close() { if (box) { box.remove(); box = null; } document.body.style.overflow = ''; }
  function open() {
    if (box) return;
    box = document.createElement('div');
    box.setAttribute('style', 'position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.45);overflow:auto;padding:76px 12px 24px');
    var c = code();
    box.innerHTML = '<div class="card" style="max-width:480px;margin:0 auto" dir="rtl"><h3 style="margin-top:0">شكوى أو اقتراح</h3>'
      + (c ? '<p class="muted" style="margin:0 0 8px">على طلبك <bdi dir="ltr" style="unicode-bidi:isolate">' + esc(c) + '</bdi></p>' : '')
      + '<div class="sbo-form" id="fb-form"><div class="sbo-actions" style="gap:8px"><label class="sbo-chip on" id="fb-l1"><input type="radio" name="fbk" value="complaint" checked> شكوى</label><label class="sbo-chip" id="fb-l2"><input type="radio" name="fbk" value="suggestion"> اقتراح</label></div>'
      + '<label>رسالتك<textarea id="fb-msg" rows="5" maxlength="600" placeholder="اكتب هنا"></textarea></label>'
      + '<p class="muted" id="fb-cnt" style="margin:0">0 / 600</p>'
      + '<p class="muted" style="margin:0">اسمك ورقمك ورقم طلبك بيوصلوا للمطبخ والإدارة تلقائي. محدش غيرهم بيشوف رسالتك.</p>'
      + '<div class="sbo-actions"><button type="button" class="btn" id="fb-send" disabled>إرسال</button><button type="button" class="btn ghost" id="fb-x">إلغاء</button></div>'
      + '<p class="err" id="fb-err" role="alert" style="display:none"></p></div>'
      + '<div id="fb-done" style="display:none"><div class="callout"><b>وصلتنا رسالتك</b>شكرًا ليك. المطبخ هيشوفها.</div><div class="sbo-actions"><button type="button" class="btn" id="fb-ok">تمام</button></div></div></div>';
    document.body.appendChild(box);
    document.body.style.overflow = 'hidden';
    var $ = function (i) { return box.querySelector('#' + i); };
    var msg = $('fb-msg'), btn = $('fb-send'), err = $('fb-err');
    function chk() { $('fb-cnt').textContent = msg.value.length + ' / 600'; btn.disabled = !msg.value.trim().length; }
    msg.addEventListener('input', chk);
    [].forEach.call(box.querySelectorAll('input[name=fbk]'), function (r) {
      r.addEventListener('change', function () { $('fb-l1').classList.toggle('on', r.value === 'complaint' && r.checked); $('fb-l2').classList.toggle('on', r.value === 'suggestion' && r.checked); });
    });
    $('fb-x').addEventListener('click', close);
    $('fb-ok').addEventListener('click', close);
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    btn.addEventListener('click', function () {
      err.style.display = 'none'; btn.disabled = true;
      var kind = box.querySelector('input[name=fbk]:checked').value;
      send(kind, msg.value.trim()).then(function () {
        $('fb-form').style.display = 'none'; $('fb-done').style.display = '';
      }).catch(function (e) { err.textContent = errText(e); err.style.display = ''; chk(); });
    });
    try{msg.focus({preventScroll:true});}catch(e){}
  }
  function init() {
    if (!token()) return;
    var nav = document.querySelector('nav.nav');
    if (!nav || nav.querySelector('[data-fb]')) return;
    var a = document.createElement('a');
    a.href = '#'; a.setAttribute('data-fb', '1'); a.textContent = 'شكوى واقتراح';
    a.addEventListener('click', function (e) { e.preventDefault(); open(); });
    var tr = [].filter.call(nav.querySelectorAll('a'), function (x) { return /track\/?$/.test(x.getAttribute('href') || ''); })[0];
    if (tr && tr.nextSibling) nav.insertBefore(a, tr.nextSibling); else nav.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.SB_FEEDBACK = { refresh: init };
})();
