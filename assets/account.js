// سوبر بابا: حساب الجهاز + القائمة الجانبية + تفضيلات الإشعارات.
// كل التفضيلات في مكان واحد: localStorage['sb-acct.v1'].
// مفيش حسابات على السيرفر لحد دلوقتي، فالحساب هنا محفوظ على الجهاز بس (اسم + موبايل) وبيستخدم في تعبئة الأوردر.
(function () {
  var KEY = 'sb-acct.v1';
  var DEF = {
    id: '',
    profile: { name: '', phone: '' },
    prefs: {
      lang: 'ar',
      notify_order: true,   // تحديثات حالة الطلب: شغالة افتراضيًا
      offers_push: false,   // عروض: مقفولة لحد ما العميل يوافق
      offers_email: false,
      offers_sms: false,
      email: '',
      phone: ''
    },
    consent: { marketing: false, accepted_at: '' },
    updated: ''
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function newId() {
    var n = '';
    for (var i = 0; i < 6; i++) n += Math.floor(Math.random() * 10);
    return 'SB-' + n;
  }
  function load() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) {}
    var d = clone(DEF);
    if (raw) {
      try {
        var s = JSON.parse(raw);
        if (s && typeof s === 'object') {
          d.id = s.id || '';
          d.profile = Object.assign(d.profile, s.profile || {});
          d.prefs = Object.assign(d.prefs, s.prefs || {});
          d.consent = Object.assign(d.consent, s.consent || {});
          d.updated = s.updated || '';
        }
      } catch (e) {}
    }
    if (!d.id) { d.id = newId(); save(d); }
    return d;
  }
  function save(d) {
    d.updated = new Date().toISOString();
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
    return d;
  }

  var state = load();
  var subs = [];

  window.SB_ACCT = {
    get: function () { return clone(state); },
    prefs: function () { return clone(state.prefs); },
    setPref: function (k, v) {
      state.prefs[k] = v;
      save(state);
      subs.forEach(function (fn) { try { fn(state); } catch (e) {} });
      return state.prefs[k];
    },
    setProfile: function (p) {
      state.profile = Object.assign({ name: '', phone: '' }, state.profile, p || {});
      save(state);
      subs.forEach(function (fn) { try { fn(state); } catch (e) {} });
    },
    logout: function () {
      state.profile = { name: '', phone: '' };
      save(state);
      subs.forEach(function (fn) { try { fn(state); } catch (e) {} });
    },
    setConsent: function (v) {
      state.consent.marketing = !!v;
      state.consent.accepted_at = v ? new Date().toISOString() : '';
      save(state);
      subs.forEach(function (fn) { try { fn(state); } catch (e) {} });
    },
    onChange: function (fn) { subs.push(fn); }
  };

  /* ---------- لغة الواجهة الجديدة ---------- */
  var T = {
    ar: {
      menu: 'القائمة', close: 'إغلاق', login: 'تسجيل الدخول', logout: 'تسجيل الخروج',
      settings: 'الإعدادات', notifs: 'الإشعارات', support: 'الدعم',
      wa: 'كلّمنا على واتساب', call: 'اتصل بالمحل · 01102707994',
      uid: 'معرّف المستخدم', copied: 'اتنسخ', version: 'الإصدار',
      loginTitle: 'تسجيل الدخول', loginNote: 'من غير باسورد: اسمك وموبايلك بيتحفظوا على الجهاز ده وبنسرّع بيهم طلبك. مفيش حساب على السيرفر.',
      name: 'الاسم', phone: 'رقم الموبايل', saveBtn: 'حفظ', cancel: 'إلغاء',
      hello: 'أهلاً', localNote: 'الحساب محفوظ على الجهاز ده.',
      lang: 'اللغة', arabic: 'العربية', english: 'English',
      legal: 'الموافقات القانونية', notifPage: 'الإشعارات'
    },
    en: {
      menu: 'Menu', close: 'Close', login: 'Sign in', logout: 'Sign out',
      settings: 'Settings', notifs: 'Notifications', support: 'Support',
      wa: 'Chat on WhatsApp', call: 'Call the shop · 01102707994',
      uid: 'User ID', copied: 'Copied', version: 'Version',
      loginTitle: 'Sign in', loginNote: 'No password: your name and phone stay on this device and speed up your next order. No server account.',
      name: 'Name', phone: 'Mobile number', saveBtn: 'Save', cancel: 'Cancel',
      hello: 'Hello', localNote: 'This account is stored on this device only.',
      lang: 'Language', arabic: 'العربية', english: 'English',
      legal: 'Legal consents', notifPage: 'Notifications'
    }
  };
  window.SB_T = function (k) {
    var l = (state.prefs.lang === 'en') ? 'en' : 'ar';
    return (T[l] && T[l][k]) || (T.ar[k] || k);
  };
  // يترجم أي عنصر فيه data-en (والأصل في data-ar أو النص الحالي)
  window.SB_I18N = function () {
    var l = (state.prefs.lang === 'en') ? 'en' : 'ar';
    document.documentElement.lang = l;
    var nodes = document.querySelectorAll('[data-en]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.dataset.ar) el.dataset.ar = el.innerHTML;
      el.innerHTML = (l === 'en') ? el.dataset.en : el.dataset.ar;
    }
    var ph = document.querySelectorAll('[data-en-ph]');
    for (var j = 0; j < ph.length; j++) {
      var p = ph[j];
      if (!p.dataset.arPh) p.dataset.arPh = p.getAttribute('placeholder') || '';
      p.setAttribute('placeholder', (l === 'en') ? p.dataset.enPh : p.dataset.arPh);
    }
    document.dispatchEvent(new CustomEvent('sb-lang', { detail: { lang: l } }));
  };

  /* ---------- القائمة الجانبية ---------- */
  var root = '';
  try { root = new URL('../', document.currentScript.src).href; } catch (e) { root = '/'; }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  var CSS = ''
    + '#sb-mbtn{background:none;border:0;color:#fff;font:inherit;font-size:22px;line-height:1;padding:0 6px;min-height:44px;min-width:44px;cursor:pointer}'
    + '#sb-mbtn-fix{position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);right:10px;z-index:9998;background:rgba(16,61,59,.92);color:#fff;border:0;border-radius:50%;width:46px;height:46px;font-size:20px;line-height:1;box-shadow:0 3px 12px rgba(0,0,0,.25);cursor:pointer}'
    + '.sb-dw-ov{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:10000;display:none}'
    + '.sb-dw-ov.on{display:block}'
    + '.sb-dw{position:absolute;top:0;right:0;bottom:0;width:min(86vw,340px);background:var(--sand,#f6f1e7);box-shadow:-4px 0 24px rgba(0,0,0,.25);display:flex;flex-direction:column;overflow:auto;transform:translateX(100%);transition:transform .22s ease}'
    + '.sb-dw-ov.on .sb-dw{transform:translateX(0)}'
    + '.sb-dw-top{padding:16px 14px 10px;display:flex;align-items:flex-start;gap:8px}'
    + '.sb-dw-top h3{margin:0;font-size:17px;flex:1;color:var(--green,#103d3b)}'
    + '.sb-dw-x{background:none;border:0;font-size:22px;line-height:1;color:var(--green,#103d3b);cursor:pointer;min-height:40px;min-width:40px}'
    + '.sb-dw-in{padding:0 12px 18px;display:flex;flex-direction:column;gap:8px}'
    + '.sb-dw-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;background:var(--green,#103d3b);color:#fff;border:0;border-radius:12px;padding:13px 14px;font:inherit;font-weight:700;font-size:15px;min-height:50px;cursor:pointer;text-decoration:none;text-align:center}'
    + '.sb-dw-btn.sec{background:#fff;color:var(--green,#103d3b);border:1px solid var(--hair,#e3dccd)}'
    + '.sb-dw-row{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--hair,#e3dccd);border-radius:12px;padding:13px 14px;color:var(--ink,#2b2b2b);text-decoration:none;font:inherit;font-size:15px;font-weight:600;min-height:50px;cursor:pointer;width:100%;text-align:right}'
    + '.sb-dw-row .chev{margin-inline-start:auto;color:var(--muted,#6b6358);font-size:18px}'
    + '.sb-dw-lab{margin:10px 4px 0;font-size:12.5px;color:var(--muted,#6b6358);font-weight:700}'
    + '.sb-dw-uid{display:flex;align-items:center;gap:8px;background:#fff;border:1px dashed #c9bfa9;border-radius:12px;padding:12px 14px;font-size:14px;color:var(--muted,#6b6358)}'
    + '.sb-dw-uid b{color:var(--ink,#2b2b2b);font-variant-numeric:tabular-nums;letter-spacing:.5px}'
    + '.sb-dw-uid button{margin-inline-start:auto;background:none;border:0;color:var(--green,#103d3b);font:inherit;font-weight:700;cursor:pointer;min-height:36px}'
    + '.sb-dw-me{background:#fff;border:1px solid var(--hair,#e3dccd);border-radius:12px;padding:12px 14px;font-size:14px}'
    + '.sb-dw-me b{display:block;font-size:15px}'
    + '.sb-dw-me span{color:var(--muted,#6b6358);font-size:12.5px}'
    + '.sb-dw-ver{margin-top:auto;padding:14px;text-align:center;color:var(--muted,#6b6358);font-size:12px}'
    + '.sb-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:80px;background:#222;color:#fff;border-radius:20px;padding:8px 16px;font-size:14px;z-index:10001;display:none}';

  function style() {
    if (document.getElementById('sb-acct-css')) return;
    var st = document.createElement('style');
    st.id = 'sb-acct-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function toast(msg) {
    var t = document.getElementById('sb-toast');
    if (!t) { t = document.createElement('div'); t.id = 'sb-toast'; t.className = 'sb-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.style.display = 'block';
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.style.display = 'none'; }, 1600);
  }

  function drawerHtml() {
    var s = state;
    var logged = !!(s.profile && s.profile.phone);
    var h = '';
    h += '<div class="sb-dw-top"><h3 data-en="' + esc(window.SB_T('menu')) + '">' + window.SB_T('menu') + '</h3>'
      + '<button type="button" class="sb-dw-x" id="sb-dw-x" aria-label="' + window.SB_T('close') + '">×</button></div>';
    h += '<div class="sb-dw-in">';
    if (logged) {
      h += '<div class="sb-dw-me"><b>' + esc(s.profile.name || window.SB_T('hello')) + '</b><span>' + esc(s.profile.phone) + '</span></div>';
      h += '<button type="button" class="sb-dw-btn" id="sb-dw-logout">' + window.SB_T('logout') + '</button>';
    } else {
      h += '<button type="button" class="sb-dw-btn" id="sb-dw-login">' + window.SB_T('login') + '</button>';
    }
    h += '<a class="sb-dw-row" href="' + root + 'settings/">' + window.SB_T('settings') + '<span class="chev">‹</span></a>';
    h += '<a class="sb-dw-row" href="' + root + 'settings/notifications/">' + window.SB_T('notifs') + '<span class="chev">‹</span></a>';
    h += '<div class="sb-dw-lab">' + window.SB_T('support') + '</div>';
    h += '<a class="sb-dw-row" href="https://wa.me/201102707994" target="_blank" rel="noopener noreferrer">' + window.SB_T('wa') + '</a>';
    h += '<a class="sb-dw-row" href="tel:+201102707994">' + window.SB_T('call') + '</a>';
    h += '<div class="sb-dw-uid"><span>' + window.SB_T('uid') + '</span> <b id="sb-uid">' + esc(s.id) + '</b><button type="button" id="sb-uid-cp">' + (state.prefs.lang === 'en' ? 'Copy' : 'نسخ') + '</button></div>';
    h += '<div class="sb-dw-ver">' + window.SB_T('version') + ' 41</div>';
    h += '</div>';
    return h;
  }

  function openDrawer() {
    style();
    var ov = document.getElementById('sb-dw-ov');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'sb-dw-ov'; ov.className = 'sb-dw-ov';
      ov.innerHTML = '<div class="sb-dw" role="dialog" aria-modal="true" aria-label="' + window.SB_T('menu') + '"></div>';
      document.body.appendChild(ov);
      ov.addEventListener('click', function (e) { if (e.target === ov) closeDrawer(); });
    }
    var panel = ov.querySelector('.sb-dw');
    panel.innerHTML = drawerHtml();
    ov.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
    bindDrawer(panel);
  }
  function closeDrawer() {
    var ov = document.getElementById('sb-dw-ov');
    if (ov) ov.classList.remove('on');
    document.documentElement.style.overflow = '';
  }

  function bindDrawer(panel) {
    var x = panel.querySelector('#sb-dw-x'); if (x) x.addEventListener('click', closeDrawer);
    var lo = panel.querySelector('#sb-dw-logout');
    if (lo) lo.addEventListener('click', function () {
      window.SB_ACCT.logout(); closeDrawer(); toast(state.prefs.lang === 'en' ? 'Signed out' : 'خرجت');
    });
    var li = panel.querySelector('#sb-dw-login');
    if (li) li.addEventListener('click', openLogin);
    var cp = panel.querySelector('#sb-uid-cp');
    if (cp) cp.addEventListener('click', function () {
      var t = state.id;
      var done = function () { toast(window.SB_T('copied')); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, done);
      else { try { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); } catch (e) {} done(); }
    });
  }

  function openLogin() {
    style();
    var ov = document.createElement('div');
    ov.className = 'sb-dw-ov on';
    ov.id = 'sb-login-ov';
    ov.innerHTML = '<div class="sb-dw" role="dialog" aria-modal="true" style="transform:none;top:auto;bottom:0;left:0;right:0;width:auto;max-height:88vh;border-radius:18px 18px 0 0">'
      + '<div class="sb-dw-top"><h3>' + window.SB_T('loginTitle') + '</h3><button type="button" class="sb-dw-x" id="sb-lg-x" aria-label="' + window.SB_T('close') + '">×</button></div>'
      + '<div class="sb-dw-in">'
      + '<p style="margin:0 0 6px;font-size:13px;color:#6b6358;line-height:1.7">' + window.SB_T('loginNote') + '</p>'
      + '<label style="display:grid;gap:4px;font-size:14px;color:#103d3b">' + window.SB_T('name')
      + '<input id="sb-lg-n" type="text" autocomplete="name" value="' + esc(state.profile.name) + '" style="font:inherit;padding:10px 12px;border:1px solid #d9cdb8;border-radius:10px"></label>'
      + '<label style="display:grid;gap:4px;font-size:14px;color:#103d3b">' + window.SB_T('phone')
      + '<input id="sb-lg-p" type="tel" inputmode="tel" autocomplete="tel" value="' + esc(state.profile.phone) + '" style="font:inherit;padding:10px 12px;border:1px solid #d9cdb8;border-radius:10px"></label>'
      + '<button type="button" class="sb-dw-btn" id="sb-lg-save" style="margin-top:10px">' + window.SB_T('saveBtn') + '</button>'
      + '<button type="button" class="sb-dw-btn sec" id="sb-lg-cancel">' + window.SB_T('cancel') + '</button>'
      + '</div></div>';
    document.body.appendChild(ov);
    var close = function () { ov.remove(); };
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('#sb-lg-x').addEventListener('click', close);
    ov.querySelector('#sb-lg-cancel').addEventListener('click', close);
    ov.querySelector('#sb-lg-save').addEventListener('click', function () {
      var n = (ov.querySelector('#sb-lg-n').value || '').trim();
      var p = (ov.querySelector('#sb-lg-p').value || '').replace(/\s+/g, '');
      if (p.length < 8) { toast(state.prefs.lang === 'en' ? 'Enter a valid mobile number' : 'اكتب رقم موبايل صح'); return; }
      window.SB_ACCT.setProfile({ name: n, phone: p });
      close(); openDrawer();
    });
    setTimeout(function () { var i = ov.querySelector('#sb-lg-n'); if (i) i.focus(); }, 80);
  }

  /* ---------- زرار القائمة ---------- */
  function mountButton() {
    if (document.getElementById('sb-mbtn') || document.getElementById('sb-mbtn-fix')) return;
    if (document.querySelector('.sb-hd')) return; // صفحات فيها هيدر بزرار رجوع
    style();
    var bar = document.getElementById('sb-install-bar');
    if (bar) {
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'sb-mbtn';
      b.setAttribute('aria-label', window.SB_T('menu'));
      b.innerHTML = '☰';
      bar.appendChild(b);
      b.addEventListener('click', openDrawer);
      return;
    }
    var f = document.createElement('button');
    f.type = 'button'; f.id = 'sb-mbtn-fix';
    f.setAttribute('aria-label', window.SB_T('menu'));
    f.innerHTML = '☰';
    document.body.appendChild(f);
    f.addEventListener('click', openDrawer);
  }

  function boot() {
    mountButton();
    window.SB_I18N();
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });
    window.SB_ACCT.onChange(function () {
      window.SB_I18N();
      var ov = document.getElementById('sb-dw-ov');
      if (ov && ov.classList.contains('on')) { ov.querySelector('.sb-dw').innerHTML = drawerHtml(); bindDrawer(ov.querySelector('.sb-dw')); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
