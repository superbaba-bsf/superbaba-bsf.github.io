// Super Baba shared menu data. Server recomputes prices on order; display only.
window.SB_MENU = [
  {id:'p01',kind:'pizza',num:'01',name:'مارجريتا',price:125,detail:'صوص البيتزا الإيطالي - موتزاريلا - فلفل - زيتون - زعتر',photo:''},
  {id:'p02',kind:'pizza',num:'02',name:'ميكس جبنة',price:145,detail:'',photo:''},
  {id:'p03',kind:'pizza',num:'03',name:'تشيكن رانش',price:150,detail:'',photo:''},
  {id:'p04',kind:'pizza',num:'04',name:'تشيكن باربيكيو',price:145,detail:'',photo:''},
  {id:'p05',kind:'pizza',num:'05',name:'شاورما فراخ',price:150,detail:'',photo:''},
  {id:'p06',kind:'pizza',num:'06',name:'تشيكن كريسبي',price:150,detail:'',photo:''},
  {id:'p07',kind:'pizza',num:'07',name:'سجق شرقي',price:155,detail:'',photo:''},
  {id:'p08',kind:'pizza',num:'08',name:'سوبر سوبريم',price:160,detail:'',photo:''},
  {id:'p09',kind:'pizza',num:'09',name:'تونة',price:165,detail:'',photo:''},
  {id:'p10',kind:'pizza',num:'10',name:'ميكس لحوم',price:170,detail:'',photo:''},
  {id:'x01',kind:'extra',num:'+',name:'حشو الأطراف',price:40,detail:'',photo:''},
  {id:'x02',kind:'extra',num:'+',name:'إضافة لحم',price:30,detail:'',photo:''},
  {id:'x03',kind:'extra',num:'+',name:'إضافة فراخ',price:30,detail:'',photo:''},
  {id:'x04',kind:'extra',num:'+',name:'إضافة جبن',price:30,detail:'',photo:''},
  {id:'s01',kind:'sandwich',num:'01',name:'برجر على الفحم',price:60,detail:'بيف مشوي على الفحم مع جبنة وخضار طازة في عيش برجر دافي',photo:''},
  {id:'s02',kind:'sandwich',num:'02',name:'دبل برجر على الفحم',price:100,detail:'قطعتين بيف مشويين على الفحم، عصاريين وتقال على بعض',photo:''},
  {id:'s03',kind:'sandwich',num:'03',name:'سندوتش كريسبي تشيكن',price:65,detail:'فراخ كريسبي دهبي ومقرمشة في عيش طري',photo:''},
  {id:'s04',kind:'sandwich',num:'04',name:'دبل كريسبي تشيكن',price:90,detail:'قطعتين فراخ كريسبي، مقرمشين من برا وعصاريين من جوه',photo:''},
  {id:'p11',kind:'pizza',num:'11',name:'بيتزا بيبروني',price:145,detail:'صوص البيتزا الإيطالي - موتزاريلا - شرائح بيبروني - زعتر',photo:'assets/n-pizza-pepperoni.jpg'},
  {id:'p12',kind:'pizza',num:'12',name:'بيتزا الفراخ الحارة بالرانش',price:150,detail:'صوص البيتزا الإيطالي - موتزاريلا - فراخ متبلة حارة - ذرة - صوص رانش',photo:'assets/n-pizza-spicy-chicken-ranch.jpg'},
  {id:'p13',kind:'pizza',num:'13',name:'بيتزا برجر',price:160,detail:'صوص طماطم خفيف - لحمة مفرومة متبلة - بصل - شيدر - موتزاريلا - مخلل - صوص برجر',photo:'assets/n-pizza-burger.jpg'},
  {id:'p14',kind:'pizza',num:'14',name:'بيتزا باربكيو رانش بالبصل المقرمش',price:155,detail:'صوص باربكيو - فراخ - بصل أحمر - موتزاريلا - بصل مقرمش - صوص رانش',photo:'assets/n-pizza-bbq-ranch-crispy-onion.jpg'},
  {id:'p15',kind:'pizza',num:'15',name:'كالزوني فراخ',price:85,detail:'عجينة مقفولة مخبوزة - موتزاريلا - فراخ - صوص طماطم للغمس',photo:'assets/n-calzone-chicken.jpg'},
  {id:'p16',kind:'pizza',num:'16',name:'بيتزا الأربع مواسم',price:175,detail:'صوص طماطم - لحمة مفرومة - فراخ - ميكس جبن - لحوم مدخنة',photo:'assets/n-pizza-four-seasons.jpg'},
  {id:'p17',kind:'pizza',num:'17',name:'بيتزا نوتيلا',price:85,detail:'عجينة مخبوزة - نوتيلا ساخنة - موز أو فراولة - مكسرات - سكر بودرة',photo:'assets/n-pizza-nutella.jpg'},
  {id:'s05',kind:'sandwich',num:'05',name:'زنجر',price:70,detail:'فراخ مقرمشة حارة، مقرمشة من برا وعصاري من جوه',photo:'assets/n-sandwich-zinger.jpg'},
  {id:'s06',kind:'sandwich',num:'06',name:'تشيز برجر',price:75,detail:'برجر مشوي مع جبنة شيدر دايبة',photo:'assets/n-cheeseburger.jpg'},
  {id:'s07',kind:'sandwich',num:'07',name:'كريسبي لافا',price:70,detail:'فراخ كريسبي مغموسة في صوص أحمر حار، مع خس ومخلل',photo:'assets/n-sandwich-crispy-red-hot.jpg'},
  {id:'s08',kind:'sandwich',num:'08',name:'جولدن برجر',price:85,detail:'لحمة مشوية على الفحم، شيدر دايب بينقط، بصل متكرمل دهبي، صوص برجر وخس',photo:'assets/n-sandwich-charcoal-burger.jpg'},
  {id:'s09',kind:'sandwich',num:'09',name:'فيلي بابا',price:95,detail:'فيلي تشيز ستيك: شرائح لحمة رفيعة مع بصل وفلفل رومي وجبنة دايبة في عيش صب',photo:'assets/n-sandwich-philly-cheesesteak.jpg'},
  {id:'s10',kind:'sandwich',num:'10',name:'بافالو كراش',price:75,detail:'بافالو تشيكن: فراخ كريسبي في صوص بافالو وصوص أبيض مع خس',photo:'assets/n-sandwich-buffalo-chicken.jpg'},
  {id:'s11',kind:'sandwich',num:'11',name:'هوت دوج كرنش',price:65,detail:'سوسيس هوت دوج مع صوص شيدر وبصل مقرمش ومسطردة',photo:'assets/n-sandwich-hotdog-cheese-crispy-onion.jpg'},
  {id:'x05',kind:'extra',num:'+',name:'صوص رانش',price:20,detail:'صوص إضافي',photo:''},
  {id:'x06',kind:'extra',num:'+',name:'صوص ألف جزيرة',price:20,detail:'صوص إضافي',photo:''},
  {id:'x07',kind:'extra',num:'+',name:'صوص تكساس',price:20,detail:'صوص إضافي',photo:''},
  {id:'x08',kind:'extra',num:'+',name:'صوص باربكيو',price:20,detail:'صوص إضافي',photo:''},
  {id:'x09',kind:'extra',num:'+',name:'صوص شيدر',price:20,detail:'صوص إضافي',photo:''},
  {id:'p18',kind:'pizza',num:'18',name:'كالزوني لحمة',price:90,detail:'عجينة مقفولة مخبوزة - موتزاريلا - لحمة مفرومة - صوص طماطم للغمس',photo:'assets/n-calzone-beef.jpg'},
  {id:'p19',kind:'pizza',num:'19',name:'كالزوني ميكس جبن',price:85,detail:'عجينة مقفولة مخبوزة - ميكس جبن - صوص طماطم للغمس',photo:'assets/n-calzone-mixed-cheese.jpg'},
  {id:'s12',kind:'sandwich',num:'12',name:'هوت دوج',price:55,detail:'سوسيس هوت دوج مشوي مع مسطردة',photo:'assets/n-hotdog.jpg'},
  {id:'f01',kind:'fries',num:'01',name:'باكت بطاطس',price:30,detail:'بطاطس مقلية دهبي ومقرمشة',photo:''},
  {id:'f02',kind:'fries',num:'02',name:'بطاطس بصوص الشيدر أو الرانش',price:45,detail:'بطاطس مقرمشة مغطية بصوص الشيدر أو الرانش، إنت اللي تختار',photo:''},
  {id:'f03',kind:'fries',num:'03',name:'زنجر فرايز',price:85,detail:'قطع زنجر فراخ مقرمشة فوق بطاطس دهبي ومعاها صوص',photo:''},
  {id:'sd01',kind:'side',num:'01',name:'أصابع موتزاريلا (6 قطع)',price:50,detail:'ستة أصابع موتزاريلا مقرمشة من برا وسايحة من جوه',photo:''},
  {id:'sd02',kind:'side',num:'02',name:'ناجتس فراخ (8 قطع)',price:55,detail:'تمن قطع ناجتس فراخ دهبي ومقرمش',photo:''},
  {id:'sd03',kind:'side',num:'03',name:'خبز التوم والجبنة المحمص',price:40,detail:'خبز محمص بالتوم والجبنة الدايبة',photo:''},
  {id:'d01',kind:'drink',num:'01',name:'بيبسي',price:25,detail:'بيبسي ساقعة',photo:''},
  {id:'d02',kind:'drink',num:'02',name:'سفن أب',price:25,detail:'سفن أب ساقعة',photo:''},
  {id:'d03',kind:'drink',num:'03',name:'عصير',price:25,detail:'كوباية عصير',photo:''},
  {id:'d04',kind:'drink',num:'04',name:'مياه',price:15,detail:'زجاجة مياه',photo:''},
  {id:'d05',kind:'drink',num:'05',name:'ميلك شيك',price:55,detail:'ميلك شيك كريمي وتقيل',photo:''},
  {id:'k01',kind:'kids',num:'01',name:'بيتزا صغيرة مارجريتا',price:65,detail:'بيتزا صغيرة بصوص الطماطم والموتزاريلا السايحة',photo:''},
  {id:'k02',kind:'kids',num:'02',name:'بيتزا صغيرة بيبروني',price:80,detail:'بيتزا صغيرة بالبيبروني والموتزاريلا السايحة',photo:''},
  {id:'k03',kind:'kids',num:'03',name:'بيتزا صغيرة فراخ رانش',price:85,detail:'بيتزا صغيرة بالفراخ وصوص الرانش والموتزاريلا',photo:''},
  {id:'k04',kind:'kids',num:'04',name:'ميني برجر',price:35,detail:'برجر صغير مشوي على قد إيد الكيدز',photo:''},
  {id:'k05',kind:'kids',num:'05',name:'ميني كريسبي',price:35,detail:'فراخ كريسبي مقرمشة في عيش صغير',photo:''},
  {id:'k06',kind:'kids',num:'06',name:'ميني هوت دوج',price:30,detail:'سوسيس في عيش صغير',photo:''},
  {id:'k07',kind:'kids',num:'07',name:'ميني بيتزا برجر',price:45,detail:'برجر صغير بصوص البيتزا وموتزاريلا دايبة',photo:''},
  {id:'c01',kind:'choice',num:'+',name:'مشروب: بيبسي',price:0,detail:'',photo:''},
  {id:'c02',kind:'choice',num:'+',name:'مشروب: سفن أب',price:0,detail:'',photo:''},
  {id:'c03',kind:'choice',num:'+',name:'مشروب: عصير',price:0,detail:'',photo:''},
  {id:'c11',kind:'choice',num:'+',name:'صوص: شيدر',price:0,detail:'',photo:''},
  {id:'c12',kind:'choice',num:'+',name:'صوص: رانش',price:0,detail:'',photo:''},
  {id:'km01',kind:'kidsmeal',num:'01',name:'كيدز ميل: بيتزا صغيرة مارجريتا',price:100,detail:'بيتزا صغيرة مارجريتا + عصير + لعبة',photo:''},
  {id:'km02',kind:'kidsmeal',num:'02',name:'كيدز ميل: بيتزا صغيرة بيبروني',price:115,detail:'بيتزا صغيرة بيبروني + عصير + لعبة',photo:''},
  {id:'km03',kind:'kidsmeal',num:'03',name:'كيدز ميل: بيتزا صغيرة فراخ رانش',price:120,detail:'بيتزا صغيرة فراخ رانش + عصير + لعبة',photo:''},
  {id:'km04',kind:'kidsmeal',num:'04',name:'كيدز ميل: ميني برجر',price:70,detail:'ميني برجر + عصير + لعبة',photo:''},
  {id:'km05',kind:'kidsmeal',num:'05',name:'كيدز ميل: ميني كريسبي',price:70,detail:'ميني كريسبي + عصير + لعبة',photo:''},
  {id:'km06',kind:'kidsmeal',num:'06',name:'كيدز ميل: ميني هوت دوج',price:65,detail:'ميني هوت دوج + عصير + لعبة',photo:''},
  {id:'km07',kind:'kidsmeal',num:'07',name:'كيدز ميل: ميني بيتزا برجر',price:80,detail:'ميني بيتزا برجر + عصير + لعبة',photo:''},
  {id:'cb01',kind:'combo',num:'01',name:'كومبو برجر على الفحم',price:100,detail:'برجر على الفحم + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:''},
  {id:'cb02',kind:'combo',num:'02',name:'كومبو دبل برجر على الفحم',price:140,detail:'دبل برجر على الفحم + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:''},
  {id:'cb03',kind:'combo',num:'03',name:'كومبو سندوتش كريسبي تشيكن',price:105,detail:'سندوتش كريسبي تشيكن + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:''},
  {id:'cb04',kind:'combo',num:'04',name:'كومبو دبل كريسبي تشيكن',price:130,detail:'دبل كريسبي تشيكن + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:''},
  {id:'cb05',kind:'combo',num:'05',name:'كومبو زنجر',price:110,detail:'زنجر + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:''},
  {id:'cb06',kind:'combo',num:'06',name:'كومبو تشيز برجر',price:115,detail:'تشيز برجر + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:''},
  {id:'cb07',kind:'combo',num:'07',name:'كومبو كريسبي لافا',price:110,detail:'كريسبي لافا + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:''},
  {id:'cb08',kind:'combo',num:'08',name:'كومبو جولدن برجر',price:125,detail:'جولدن برجر + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:''},
  {id:'cb09',kind:'combo',num:'09',name:'كومبو فيلي بابا',price:135,detail:'فيلي بابا + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:''},
  {id:'cb10',kind:'combo',num:'10',name:'كومبو بافالو كراش',price:115,detail:'بافالو كراش + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:''},
  {id:'cb11',kind:'combo',num:'11',name:'كومبو هوت دوج كرنش',price:105,detail:'هوت دوج كرنش + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:''},
  {id:'cb12',kind:'combo',num:'12',name:'كومبو هوت دوج',price:95,detail:'هوت دوج + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:''}
];
/* ---- live menu: the database is the source of truth (staff edit it from the kitchen page).
   The list above is only the first paint / offline fallback. ---- */
(function(){
  var ROOT=new URL('../',document.currentScript.src).href;
  var BASE='https://oyrebngeqxfkiczsltru.supabase.co', KEY='sb_publishable_BRk0ALVVuSwxKj1PpCB37g_uZycYy69';
  var stat={}; window.SB_MENU.forEach(function(m){stat[m.id]=m;});
  function abs(p){return !p?'':/^https?:/.test(p)?p:new URL(p,ROOT).href;}
  window.SB_MENU.forEach(function(m){m.photo=abs(m.photo);});
  function build(rows,all){
    var cnt={};
    return rows.filter(function(r){return all||r.active;}).sort(function(a,b){return a.sort-b.sort;}).map(function(r){
      var s=stat[r.id]||{}; cnt[r.kind]=(cnt[r.kind]||0)+1;
      return {id:r.id,kind:r.kind,num:r.kind==='extra'?'+':String(cnt[r.kind]).padStart(2,'0'),name:r.name,price:r.price_egp,
        detail:r.detail!=null?r.detail:(s.detail||''),photo:r.photo?abs(r.photo):(s.photo||''),sort:r.sort,active:r.active};
    });
  }
  function apply(rows){var out=build(rows,false); if(out.length)window.SB_MENU.splice.apply(window.SB_MENU,[0,window.SB_MENU.length].concat(out));}
  window.SB_MENU_BUILD=build;
  var CK='sb-menu.v1', cached=null;
  try{cached=localStorage.getItem(CK);if(cached)apply(JSON.parse(cached));}catch(e){cached=null;}
  window.SB_MENU_LOAD=function(){
    return fetch(BASE+'/rest/v1/menu_items?select=id,kind,sort,name,price_egp,active,detail,photo&active=eq.true&order=sort.asc',{headers:{apikey:KEY,Authorization:'Bearer '+KEY}})
      .then(function(r){if(!r.ok)throw 0;return r.json();})
      .then(function(rows){
        if(!Array.isArray(rows)||!rows.length)return false;
        var j=JSON.stringify(rows); apply(rows);
        try{localStorage.setItem(CK,j);}catch(e){}
        return true;
      }).catch(function(){return false;});
  };
})();
window.SB_STATUS_AR = {new:'استلمنا طلبك',preparing:'بيتجهز',ready:'جاهز للتوصيل',assigned:'اتسلّم لمندوب',picked_up:'في الطريق',delivered:'اتسلّم',cancelled:'اتلغى'};
window.SB_MONEY = n => n + ' ج.م';
