// فوتر حسابات سوبر بابا في آخر الصفحة (الرئيسية وصفحة الطلب).
// لإضافة فيسبوك: حط لينك صفحة سوبر بابا بني سويف في CFG.facebook وخلاص، الأيقونة هتظهر لوحدها.
(function () {
  var CFG = {
    instagram: 'https://www.instagram.com/superbaba_bsf/',
    facebook: 'https://www.facebook.com/share/1JvnLzfhVE/', // صفحة سوبر بابا الرسمية
    whatsapp: 'https://wa.me/201102707994',
    site: '' // فاضي = لينك الموقع نفسه
  };

  var root = '';
  try { root = new URL('../', document.currentScript.src).href; } catch (e) { root = '/'; }

  var IG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.2" cy="6.9" r="1.15" fill="currentColor" stroke="none"></circle></svg>';
  var FB = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M13.6 21v-7.4h2.5l.4-2.9h-2.9V8.8c0-.84.24-1.42 1.45-1.42h1.55V4.78c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.8 1.38-3.8 3.9v2.14H8v2.9h2.5V21h3.1z"></path></svg>';
  var WA = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8.9c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.3 0-.4.1-.5l.5-.6c.1-.2.1-.3 0-.5l-.7-1.6c-.1-.3-.3-.3-.5-.3h-.5c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1s.9 2.5 1 2.6c.1.2 1.7 2.7 4.2 3.7 2 .8 2.4.7 2.9.6.4 0 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1z"></path></svg>';
  var WEB = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18"></path><path d="M12 3c2.5 2.6 3.8 5.7 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"></path></svg>';

  function item(href, label, icon) {
    return '<a class="sbs-i" href="' + href + '" target="_blank" rel="noopener noreferrer">' + icon + '<span>' + label + '</span></a>';
  }

  var items = '';
  if (CFG.instagram) items += item(CFG.instagram, 'قم بزيارتنا على انستجرام', IG);
  if (CFG.facebook) items += item(CFG.facebook, 'قم بزيارتنا على فيسبوك', FB);
  if (CFG.whatsapp) items += item(CFG.whatsapp, 'كلمنا على واتساب', WA);
  if (CFG.site) items += item(CFG.site, 'قم بزيارة موقعنا', WEB);

  var css = ''
    + '.sb-social{margin:16px auto 90px;max-width:620px;padding:14px 8px 0;border-top:1px solid rgba(16,61,59,.12);display:flex;flex-wrap:wrap;justify-content:center;gap:8px 10px}'
    + '.sb-social .sbs-i{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:8px 14px;border:1px solid rgba(16,61,59,.16);border-radius:14px;background:#fff;color:#103d3b;text-decoration:none;font-size:13px;font-weight:700;line-height:1.25}'
    + '.sb-social .sbs-i:active{transform:scale(.98)}'
    + '.sb-social .sbs-i svg{flex:0 0 auto;opacity:.9}'
    + '.sb-legal{width:100%;text-align:center;margin:8px 0 0;font-size:12px;line-height:1.6}'
    + '.sb-legal a{color:#103d3b;opacity:.75;text-decoration:underline}'
    + '@media(max-width:380px){.sb-social{gap:6px 8px}.sb-social .sbs-i{font-size:12px;padding:8px 11px;gap:6px;min-height:44px}}';

  function build() {
    if (document.querySelector('.sb-social')) return;
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
    var box = document.createElement('div');
    box.className = 'sb-social';
    box.setAttribute('role', 'navigation');
    box.setAttribute('aria-label', 'حسابات سوبر بابا');
    box.innerHTML = items;
    var lg = document.createElement('p');
    lg.className = 'sb-legal';
    lg.innerHTML = '<a href="' + root + 'privacy/">سياسة الخصوصية</a>'
      + ' <span aria-hidden="true">·</span> '
      + '<a href="' + root + 'returns/">الاسترجاع والاستبدال</a>'
      + ' <span aria-hidden="true">·</span> '
      + '<a href="' + root + 'terms/">الشروط والأحكام</a>';
    box.appendChild(lg);
    var anchor = document.querySelector('footer.closing');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor.nextSibling);
    else document.body.appendChild(box);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
