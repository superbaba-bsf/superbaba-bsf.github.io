// شريط لايف ستايل في نص الرئيسية.
// لتغيير الصورة: غيّر photo هنا وبس (أو حط لينك صورة كامل). مفيش حاجة تانية محتاجة تتغير.
(function () {
  var CFG = {
    photo: 'assets/banner-lifestyle-ai.jpg', // ← صورة البانر
    title: 'مقرمش لآخر لقمة',
    line: 'فراخ كريسبي بتتعمل على الطلب، وعيش طري طالع من الفرن.',
    btn: 'اطلب دلوقتي',
    href: 'order/'
  };

  var el = document.getElementById('sb-lifestyle');
  if (!el) return;

  var css = ''
    + '#sb-lifestyle{padding:0;overflow:hidden;border-radius:18px;position:relative}'
    + '#sb-lifestyle .sbl-hero{display:block;position:relative;text-decoration:none;color:#fff}'
    + '#sb-lifestyle img{width:100%;height:300px;object-fit:cover;object-position:center 40%;display:block}'
    + '#sb-lifestyle .sbl-ov{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;gap:6px;padding:18px;background:linear-gradient(180deg,rgba(0,0,0,0) 25%,rgba(6,32,30,.55) 60%,rgba(6,32,30,.88) 100%)}'
    + '#sb-lifestyle h2{color:#fff;margin:0;font-size:23px;line-height:1.35;text-shadow:0 1px 6px rgba(0,0,0,.35)}'
    + '#sb-lifestyle p{color:#f6f1e6;margin:0;font-size:13.5px;line-height:1.75;text-shadow:0 1px 4px rgba(0,0,0,.35)}'
    + '#sb-lifestyle .sbl-btn{align-self:flex-start;margin-top:10px;background:#f28c28;color:#fff;border-radius:12px;padding:11px 20px;font-weight:800;font-size:15px;text-decoration:none;display:inline-block}'
    + '@media(max-width:420px){#sb-lifestyle img{height:240px}#sb-lifestyle h2{font-size:20px}}'
    + '@media(max-width:360px){#sb-lifestyle img{height:205px}}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  el.innerHTML = '<a class="sbl-hero" href="' + CFG.href + '">'
    + '<img src="' + CFG.photo + '" alt="' + CFG.title + '" loading="lazy">'
    + '<span class="sbl-ov"><h2>' + CFG.title + '</h2><p>' + CFG.line + '</p>'
    + '<span class="sbl-btn">' + CFG.btn + '</span></span></a>';
})();
