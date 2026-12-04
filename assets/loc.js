// Super Baba: optional "حدد موقعك" map for the order form.
// Free stack: Leaflet + OpenStreetMap tiles, no API key. Leaflet loads only when the customer taps the button.
// Everything here is optional: if the map, the tiles or the permission fail, the typed address still works.
window.SB_LOC = (() => {
  const LF_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
  const LF_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
  const LF_JS_SRI = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
  const LF_CSS_SRI = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
  const KEY = 'sb-loc.v1';
  const CENTER = [29.0661, 31.0994]; // Beni Suef
  let pos = null; // {lat,lng} confirmed by the customer
  let box = null;
  try { const v = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (v && isFinite(v.lat) && isFinite(v.lng)) pos = { lat: +v.lat, lng: +v.lng }; } catch (e) {}

  function persist() { try { if (pos) sessionStorage.setItem(KEY, JSON.stringify(pos)); else sessionStorage.removeItem(KEY); } catch (e) {} }
  function fmt(p) { return p.lat.toFixed(5) + ', ' + p.lng.toFixed(5); }

  function css() {
    if (document.getElementById('sb-loc-css')) return;
    const s = document.createElement('style'); s.id = 'sb-loc-css';
    s.textContent = [
      '.sbl-box{margin:2px 0 10px;display:flex;flex-direction:column;gap:6px}',
      '.sbl-btn{font:inherit;font-weight:700;border:1.5px solid var(--green,#103d3b);background:#fff;color:var(--green,#103d3b);border-radius:12px;padding:10px 14px;cursor:pointer;text-align:center}',
      '.sbl-btn.pri{background:var(--green,#103d3b);color:#fff}',
      '.sbl-btn.gh{border-color:var(--hair,#e3dccd);color:var(--muted,#6b6358)}',
      '.sbl-btn[disabled]{opacity:.45;cursor:default}',
      '.sbl-hint{font-size:13px;color:var(--muted,#6b6358);margin:0}',
      '.sbl-ok{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;background:#e8f4ee;border:1px solid #bfe0cf;border-radius:12px;padding:8px 12px;font-weight:700;color:#14573a}',
      '.sbl-ok small{font-weight:400;color:#3b6b55;direction:ltr;unicode-bidi:embed}',
      '.sbl-ok .sbl-a{font:inherit;font-size:13px;background:none;border:0;color:var(--green,#103d3b);text-decoration:underline;cursor:pointer;padding:2px 4px}',
      '.sbl-load{display:flex;align-items:center;gap:10px;background:#fff;border:1.5px solid var(--hair,#e3dccd);border-radius:12px;padding:12px 14px;font-weight:700;color:var(--green,#103d3b)}',
      '.sbl-spin{width:18px;height:18px;border:3px solid #cfd8d6;border-top-color:var(--orange,#df642c);border-radius:50%;animation:sblspin .8s linear infinite;flex:none}@keyframes sblspin{to{transform:rotate(360deg)}}',
      '.sbl-err{font-size:13px;color:var(--red,#b3402a);margin:0}',
      '.sbl-ov{position:fixed;inset:0;z-index:100000;background:var(--sand,#f6f1e7);display:flex;flex-direction:column;font-family:inherit;direction:rtl}',
      '.sbl-top{background:var(--green,#103d3b);color:#fff;padding:12px 14px;font-weight:800;display:flex;justify-content:space-between;align-items:center}',
      '.sbl-top button{font:inherit;background:none;border:0;color:#fff;font-size:22px;cursor:pointer;line-height:1}',
      '.sbl-st{padding:8px 14px;font-size:14px;background:#fff;border-bottom:1px solid var(--hair,#e3dccd);min-height:44px}',
      '.sbl-map{flex:1;min-height:200px;direction:ltr;background:#e9e4d8}',
      '.sbl-pin{width:38px;height:46px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}',
      '.sbl-bot{padding:10px 14px calc(10px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px;background:#fff;border-top:1px solid var(--hair,#e3dccd)}',
      '.sbl-row{display:flex;gap:8px}.sbl-row .sbl-btn{flex:1}'
    ].join('\n');
    document.head.appendChild(s);
  }

  let lfP = null;
  function loadLeaflet() {
    if (window.L && window.L.map) return Promise.resolve();
    if (lfP) return lfP;
    lfP = new Promise((res, rej) => {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = LF_CSS; l.integrity = LF_CSS_SRI; l.crossOrigin = '';
      document.head.appendChild(l);
      const s = document.createElement('script'); s.src = LF_JS; s.integrity = LF_JS_SRI; s.crossOrigin = '';
      const t = setTimeout(() => { rej(new Error('timeout')); }, 12000);
      s.onload = () => { clearTimeout(t); window.L && window.L.map ? res() : rej(new Error('nolib')); };
      s.onerror = () => { clearTimeout(t); rej(new Error('load')); };
      document.head.appendChild(s);
    }).catch(e => { lfP = null; throw e; });
    return lfP;
  }

  function renderBox() {
    if (!box) return;
    if (pos) {
      box.innerHTML = '<div class="sbl-ok"><span>✓ تم تحديد موقعك على الخريطة</span><small>' + fmt(pos) + '</small>' +
        '<span><button type="button" class="sbl-a" data-sbl="open">تغيير</button><button type="button" class="sbl-a" data-sbl="clear">مسح</button></span></div>';
    } else {
      box.innerHTML = '<button type="button" class="sbl-btn" data-sbl="quick">حدد موقعك على الخريطة</button>' +
        '<p class="sbl-hint">اختياري. بيوصّل المندوب لباب بيتك أسرع. اكتب العنوان بالتفصيل برضه.</p><p class="sbl-err" data-sbl-err style="display:none"></p>';
    }
  }
  // One tap: ask the device for its location and save it. Any failure falls back to the map so he can place the pin.
  let quickTok = 0;
  function quick() {
    if (!navigator.geolocation) { openMap({ note: 'جهازك مش بيدّي الموقع. اضغط على الخريطة مكان بيتك أو اسحب الدبوس، أو اكتب العنوان بس.' }); return; }
    const tok = ++quickTok;
    box.innerHTML = '<div class="sbl-load"><span class="sbl-spin"></span><span>بنحدد موقعك... اسمح للموقع لو المتصفح سأل.</span></div>';
    let done = false;
    const fail = (note) => { if (done || tok !== quickTok) return; done = true; clearTimeout(timer); renderBox(); openMap({ note }); };
    const timer = setTimeout(() => fail('الموقع اتأخر. اضغط على الخريطة مكان بيتك أو اسحب الدبوس، أو اكتب العنوان بس.'), 15000);
    navigator.geolocation.getCurrentPosition(p => {
      if (done || tok !== quickTok) return; done = true; clearTimeout(timer);
      pos = { lat: Math.round(p.coords.latitude * 1e6) / 1e6, lng: Math.round(p.coords.longitude * 1e6) / 1e6 };
      persist(); renderBox();
    }, err => {
      fail((err && err.code === 1)
        ? 'الموقع مش مسموح. عادي: اضغط على الخريطة مكان بيتك أو اسحب الدبوس. أو اكتب العنوان بس وكمّل الطلب.'
        : 'مقدرناش نحدد موقعك. اضغط على الخريطة مكان بيتك أو اسحب الدبوس، أو اكتب العنوان بس.');
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
  }
  function showErr(msg) { const e = box && box.querySelector('[data-sbl-err]'); if (e) { e.textContent = msg; e.style.display = msg ? '' : 'none'; } }

  function openMap(opts) {
    opts = opts || {};
    css();
    const ov = document.createElement('div'); ov.className = 'sbl-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'حدد موقعك');
    ov.innerHTML = '<div class="sbl-top"><span>حدد موقعك</span><button type="button" data-x aria-label="إغلاق">✕</button></div>' +
      '<div class="sbl-st" data-st>بنحمّل الخريطة...</div><div class="sbl-map" data-map></div>' +
      '<div class="sbl-bot"><button type="button" class="sbl-btn" data-me>استخدم موقعي الحالي</button>' +
      '<div class="sbl-row"><button type="button" class="sbl-btn pri" data-ok disabled>تأكيد الموقع</button><button type="button" class="sbl-btn gh" data-cancel>إلغاء</button></div></div>';
    document.body.appendChild(ov);
    const prevOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
    const $ = s => ov.querySelector(s);
    const st = $('[data-st]');
    let map = null, marker = null, placed = false, cur = null, closed = false;
    function close() { if (closed) return; closed = true; try { map && map.remove(); } catch (e) {} ov.remove(); document.body.style.overflow = prevOverflow; document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    $('[data-x]').onclick = close; $('[data-cancel]').onclick = close;

    function setPin(ll, center, zoom) {
      cur = { lat: ll.lat, lng: ll.lng }; placed = true; $('[data-ok]').disabled = false;
      marker.setLatLng(ll);
      if (center) map.setView(ll, zoom || map.getZoom());
    }
    function locate(auto) {
      if (!navigator.geolocation) { st.textContent = 'جهازك مش بيدّي الموقع. اضغط على الخريطة مكان بيتك أو حرّك الدبوس.'; return; }
      st.textContent = 'بنحدد موقعك... اسمح للموقع لو المتصفح سأل.';
      navigator.geolocation.getCurrentPosition(p => {
        if (closed) return;
        setPin({ lat: p.coords.latitude, lng: p.coords.longitude }, true, 17);
        st.textContent = 'ده موقعك الحالي. اسحب الدبوس أو اضغط على الخريطة لو محتاج تظبطه، وبعدين اضغط تأكيد.';
      }, err => {
        if (closed) return;
        st.textContent = (err && err.code === 1)
          ? 'الموقع مش مسموح. عادي: اضغط على الخريطة مكان بيتك أو اسحب الدبوس. أو اكتب العنوان بس وكمّل الطلب.'
          : 'مقدرناش نحدد موقعك. اضغط على الخريطة مكان بيتك أو اسحب الدبوس.';
      }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
    }

    loadLeaflet().then(() => {
      if (closed) return;
      const L = window.L;
      const start = pos ? [pos.lat, pos.lng] : CENTER;
      map = L.map($('[data-map]'), { zoomControl: true, attributionControl: true }).setView(start, pos ? 17 : 14);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map);
      marker = L.marker(start, { draggable: true, icon: L.divIcon({ className: '', html: '<div class="sbl-pin"><svg width="38" height="46" viewBox="0 0 38 46" xmlns="http://www.w3.org/2000/svg"><path d="M19 45C19 45 3 28 3 17A16 16 0 0 1 35 17C35 28 19 45 19 45Z" fill="#df642c" stroke="#fff" stroke-width="2.5"/><circle cx="19" cy="17" r="6" fill="#fff"/></svg></div>', iconSize: [38, 46], iconAnchor: [19, 44] }) }).addTo(map);
      marker.on('dragend', () => { const p = marker.getLatLng(); setPin(p, false); st.textContent = 'تمام. لو الدبوس مكانه صح اضغط تأكيد.'; });
      map.on('click', e => { setPin(e.latlng, false); st.textContent = 'تمام. لو الدبوس مكانه صح اضغط تأكيد.'; });
      setTimeout(() => map && map.invalidateSize(), 150);
      if (pos) { cur = { lat: pos.lat, lng: pos.lng }; placed = true; $('[data-ok]').disabled = false; st.textContent = 'ده موقعك اللي اخترته. اسحب الدبوس لو عايز تغيّره.'; }
      else if (opts.note) st.textContent = opts.note;
      else locate(true);
    }).catch(() => {
      close();
      showErr('الخريطة مش شغالة دلوقتي. اكتب العنوان بالتفصيل وكمّل طلبك عادي.');
    });

    $('[data-me]').onclick = () => { if (map) locate(false); };
    $('[data-ok]').onclick = () => {
      if (!placed || !cur) return;
      pos = { lat: Math.round(cur.lat * 1e6) / 1e6, lng: Math.round(cur.lng * 1e6) / 1e6 };
      persist(); close(); renderBox();
    };
  }

  function mount(el) {
    if (!el) return;
    css(); box = el; renderBox();
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-sbl]'); if (!b) return;
      if (b.dataset.sbl === 'quick') quick();
      else if (b.dataset.sbl === 'open') openMap();
      else if (b.dataset.sbl === 'clear') { pos = null; persist(); renderBox(); }
    });
  }
  return {
    mount,
    get: () => (pos ? { lat: pos.lat, lng: pos.lng } : null),
    clear: () => { pos = null; persist(); renderBox(); },
  };
})();
