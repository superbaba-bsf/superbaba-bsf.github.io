// Super Baba shared menu data. Server recomputes prices on order; display only.
window.SB_MENU = [
  {id:'p01',kind:'pizza',num:'01',name:'مارجريتا',price:125,detail:'صوص البيتزا الإيطالي - موتزاريلا - فلفل - زيتون - زعتر',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-pizza-margherita.jpg'},
  {id:'p02',kind:'pizza',num:'02',name:'ميكس جبنة',price:145,detail:'',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-pizza-mixed-cheese.jpg'},
  {id:'p03',kind:'pizza',num:'03',name:'تشيكن رانش',price:150,detail:'',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-pizza-chicken-ranch.jpg'},
  {id:'p04',kind:'pizza',num:'04',name:'تشيكن باربيكيو',price:145,detail:'',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-pizza-chicken-bbq.jpg'},
  {id:'p05',kind:'pizza',num:'05',name:'شاورما فراخ',price:150,detail:'',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-pizza-chicken-shawarma.jpg'},
  {id:'p06',kind:'pizza',num:'06',name:'تشيكن كريسبي',price:150,detail:'',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-pizza-chicken-crispy.jpg'},
  {id:'p07',kind:'pizza',num:'07',name:'سجق شرقي',price:155,detail:'',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-pizza-oriental-sausage.jpg'},
  {id:'p08',kind:'pizza',num:'08',name:'سوبر سوبريم',price:160,detail:'',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-pizza-super-supreme.jpg'},
  {id:'p09',kind:'pizza',num:'09',name:'تونة',price:165,detail:'',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-pizza-tuna.jpg'},
  {id:'p10',kind:'pizza',num:'10',name:'ميكس لحوم',price:170,detail:'',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-pizza-mixed-meats.jpg'},
  {id:'x01',kind:'extra',num:'+',name:'حشو الأطراف',price:40,detail:'',photo:''},
  {id:'x02',kind:'extra',num:'+',name:'إضافة لحم',price:30,detail:'',photo:''},
  {id:'x03',kind:'extra',num:'+',name:'إضافة فراخ',price:30,detail:'',photo:''},
  {id:'x04',kind:'extra',num:'+',name:'إضافة جبن',price:30,detail:'',photo:''},
  {id:'s01',kind:'sandwich',num:'01',name:'برجر على الفحم',price:60,detail:'بيف مشوي على الفحم مع جبنة وخضار طازة في عيش برجر دافي',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-charcoal-grilled-burger.jpg'},
  {id:'s02',kind:'sandwich',num:'02',name:'دبل برجر على الفحم',price:100,detail:'قطعتين بيف مشويين على الفحم، عصاريين وتقال على بعض',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-double-charcoal-burger.jpg'},
  {id:'s03',kind:'sandwich',num:'03',name:'سندوتش كريسبي تشيكن',price:65,detail:'فراخ كريسبي دهبي ومقرمشة في عيش طري',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-crispy-chicken.jpg'},
  {id:'s04',kind:'sandwich',num:'04',name:'دبل كريسبي تشيكن',price:90,detail:'قطعتين فراخ كريسبي، مقرمشين من برا وعصاريين من جوه',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-double-crispy-chicken.jpg'},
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
  {id:'f01',kind:'fries',num:'01',name:'باكت بطاطس',price:30,detail:'بطاطس مقلية دهبي ومقرمشة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-fries-packet.jpg'},
  {id:'f02',kind:'fries',num:'02',name:'بطاطس بصوص الشيدر أو الرانش',price:45,detail:'بطاطس مقرمشة مغطية بصوص الشيدر أو الرانش، إنت اللي تختار',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-fries-cheddar-ranch.jpg'},
  {id:'f03',kind:'fries',num:'03',name:'زنجر فرايز',price:85,detail:'قطع زنجر فراخ مقرمشة فوق بطاطس دهبي ومعاها صوص',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-zinger-fries-box.jpg'},
  {id:'sd01',kind:'side',num:'01',name:'أصابع موتزاريلا (6 قطع)',price:50,detail:'ستة أصابع موتزاريلا مقرمشة من برا وسايحة من جوه',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mozzarella-sticks.jpg'},
  {id:'sd02',kind:'side',num:'02',name:'ناجتس فراخ (8 قطع)',price:55,detail:'تمن قطع ناجتس فراخ دهبي ومقرمش',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-chicken-nuggets.jpg'},
  {id:'sd03',kind:'side',num:'03',name:'خبز التوم والجبنة المحمص',price:40,detail:'خبز محمص بالتوم والجبنة الدايبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-garlic-cheese-bread.jpg'},
  {id:'d01',kind:'drink',num:'01',name:'بيبسي',price:25,detail:'بيبسي ساقعة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-drink-pepsi.jpg'},
  {id:'d02',kind:'drink',num:'02',name:'سفن أب',price:25,detail:'سفن أب ساقعة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-drink-7up.jpg'},
  {id:'d03',kind:'drink',num:'03',name:'عصير',price:25,detail:'كوباية عصير',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-drink-juice.jpg'},
  {id:'d04',kind:'drink',num:'04',name:'مياه',price:15,detail:'زجاجة مياه',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-drink-water.jpg'},
  {id:'d05',kind:'drink',num:'05',name:'ميلك شيك',price:55,detail:'ميلك شيك كريمي وتقيل',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-milkshake.jpg'},
  {id:'k01',kind:'kids',num:'01',name:'بيتزا صغيرة مارجريتا',price:85,detail:'بيتزا صغيرة بصوص الطماطم والموتزاريلا السايحة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-kids-pizza-margherita.jpg'},
  {id:'k02',kind:'kids',num:'02',name:'بيتزا صغيرة بيبروني',price:85,detail:'بيتزا صغيرة بالبيبروني والموتزاريلا السايحة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-kids-pizza-pepperoni.jpg'},
  {id:'k03',kind:'kids',num:'03',name:'بيتزا صغيرة فراخ رانش',price:85,detail:'بيتزا صغيرة بالفراخ وصوص الرانش والموتزاريلا',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-kids-pizza-chicken-ranch.jpg'},
  {id:'k04',kind:'kids',num:'04',name:'ميني برجر',price:35,detail:'برجر صغير مشوي على قد إيد الكيدز',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-burger.jpg'},
  {id:'k05',kind:'kids',num:'05',name:'ميني كريسبي',price:35,detail:'فراخ كريسبي مقرمشة في عيش صغير',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-crispy.jpg'},
  {id:'k06',kind:'kids',num:'06',name:'ميني هوت دوج',price:30,detail:'سوسيس في عيش صغير',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-hotdog.jpg'},
  {id:'k07',kind:'kids',num:'07',name:'بيتزا بالبرجر',price:85,detail:'بيتزا صغيرة بطعم البرجر وموتزاريلا دايبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-pizza-burger.jpg'},
  {id:'c01',kind:'choice',num:'+',name:'مشروب: بيبسي',price:0,detail:'',photo:''},
  {id:'c02',kind:'choice',num:'+',name:'مشروب: سفن أب',price:0,detail:'',photo:''},
  {id:'c03',kind:'choice',num:'+',name:'مشروب: عصير',price:0,detail:'',photo:''},
  {id:'c11',kind:'choice',num:'+',name:'صوص: شيدر',price:0,detail:'',photo:''},
  {id:'c12',kind:'choice',num:'+',name:'صوص: رانش',price:0,detail:'',photo:''},
  {id:'km01',kind:'kidsmeal',num:'01',name:'كيدز ميل: بيتزا صغيرة مارجريتا',price:120,detail:'بيتزا صغيرة مارجريتا + عصير + لعبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-kids-pizza-margherita.jpg'},
  {id:'km02',kind:'kidsmeal',num:'02',name:'كيدز ميل: بيتزا صغيرة بيبروني',price:120,detail:'بيتزا صغيرة بيبروني + عصير + لعبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-kids-pizza-pepperoni.jpg'},
  {id:'km03',kind:'kidsmeal',num:'03',name:'كيدز ميل: بيتزا صغيرة فراخ رانش',price:120,detail:'بيتزا صغيرة فراخ رانش + عصير + لعبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-kids-pizza-chicken-ranch.jpg'},
  {id:'km04',kind:'kidsmeal',num:'04',name:'كيدز ميل: ميني برجر',price:70,detail:'ميني برجر + عصير + لعبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-burger.jpg'},
  {id:'km05',kind:'kidsmeal',num:'05',name:'كيدز ميل: ميني كريسبي',price:70,detail:'ميني كريسبي + عصير + لعبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-crispy.jpg'},
  {id:'km06',kind:'kidsmeal',num:'06',name:'كيدز ميل: ميني هوت دوج',price:65,detail:'ميني هوت دوج + عصير + لعبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-hotdog.jpg'},
  {id:'km07',kind:'kidsmeal',num:'07',name:'كيدز ميل: بيتزا بالبرجر',price:120,detail:'بيتزا بالبرجر + عصير + لعبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-pizza-burger.jpg'},
  {id:'cb01',kind:'combo',num:'01',name:'كومبو برجر على الفحم',price:100,detail:'برجر على الفحم + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-charcoal-grilled-burger.jpg'},
  {id:'cb02',kind:'combo',num:'02',name:'كومبو دبل برجر على الفحم',price:140,detail:'دبل برجر على الفحم + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-double-charcoal-burger.jpg'},
  {id:'cb03',kind:'combo',num:'03',name:'كومبو سندوتش كريسبي تشيكن',price:105,detail:'سندوتش كريسبي تشيكن + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-crispy-chicken.jpg'},
  {id:'cb04',kind:'combo',num:'04',name:'كومبو دبل كريسبي تشيكن',price:130,detail:'دبل كريسبي تشيكن + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-double-crispy-chicken.jpg'},
  {id:'cb05',kind:'combo',num:'05',name:'كومبو زنجر',price:110,detail:'زنجر + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:'assets/n-sandwich-zinger.jpg'},
  {id:'cb06',kind:'combo',num:'06',name:'كومبو تشيز برجر',price:115,detail:'تشيز برجر + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:'assets/n-cheeseburger.jpg'},
  {id:'cb07',kind:'combo',num:'07',name:'كومبو كريسبي لافا',price:110,detail:'كريسبي لافا + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:'assets/n-sandwich-crispy-red-hot.jpg'},
  {id:'cb08',kind:'combo',num:'08',name:'كومبو جولدن برجر',price:125,detail:'جولدن برجر + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:'assets/n-sandwich-charcoal-burger.jpg'},
  {id:'cb09',kind:'combo',num:'09',name:'كومبو فيلي بابا',price:135,detail:'فيلي بابا + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:'assets/n-sandwich-philly-cheesesteak.jpg'},
  {id:'cb10',kind:'combo',num:'10',name:'كومبو بافالو كراش',price:115,detail:'بافالو كراش + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:'assets/n-sandwich-buffalo-chicken.jpg'},
  {id:'cb11',kind:'combo',num:'11',name:'كومبو هوت دوج كرنش',price:105,detail:'هوت دوج كرنش + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:'assets/n-sandwich-hotdog-cheese-crispy-onion.jpg'},
  {id:'cb12',kind:'combo',num:'12',name:'كومبو هوت دوج',price:95,detail:'هوت دوج + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير). بتوفر 15 جنيه',photo:'assets/n-hotdog.jpg'}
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

/* ---- in-menu ordering (shared by home and /order) ---- */
window.SB_OM=(function(){
  var css='.om-sec{margin:14px 0}.om-sec>h3{margin:0 0 4px}.om-sec>small{display:block;color:var(--muted);margin-bottom:8px}.om-note{background:var(--cream);border-radius:10px;padding:8px 12px;font-size:13px;color:var(--green);margin:6px 0}'
  +'.om-nav{display:flex;gap:8px;overflow-x:auto;padding:8px 0;position:sticky;top:0;background:var(--sand,#f6f1e7);z-index:5}.om-nav a{white-space:nowrap;border:1px solid var(--hair);background:#fff;border-radius:18px;padding:8px 14px;text-decoration:none;font-size:14px}'
  +'.om-step{display:inline-flex;align-items:center;gap:6px}.om-step button{width:44px;height:44px;border-radius:10px;border:0;background:var(--orange);color:#fff;font-size:22px;font-weight:700;cursor:pointer}.om-step b{min-width:22px;text-align:center}'
  +'.om-bar{position:fixed;left:10px;right:10px;bottom:calc(env(safe-area-inset-bottom,0px) + 62px);z-index:30;display:none}.om-bar button{width:100%;min-height:54px;border:0;border-radius:14px;background:var(--green);color:#fff;font:inherit;font-weight:700;font-size:16px;display:flex;justify-content:space-between;align-items:center;padding:0 18px;line-height:1.3;box-shadow:0 4px 18px rgba(0,0,0,.3);cursor:pointer}.om-bar button>span{display:flex;align-items:center;gap:8px;line-height:1.3;padding:0}.om-bar .c{background:var(--orange);border-radius:12px;padding:2px 10px;line-height:1.4}'
  +'.om-sheet{position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.5);display:none}.om-sheet.on{display:block}.om-sheet>div{position:absolute;left:0;right:0;bottom:0;max-height:92vh;overflow:auto;background:var(--sand,#f6f1e7);border-radius:18px 18px 0 0;padding:14px 14px 28px}.om-sh{display:flex;justify-content:space-between;align-items:center}.om-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 132px);background:#222;color:#fff;border-radius:20px;padding:8px 16px;font-size:14px;z-index:35;display:none}.om-pad{height:150px}.og-play{display:flex;align-items:center;gap:12px;width:100%;border:0;border-radius:14px;background:linear-gradient(135deg,#e8590c,#f59f00);color:#fff;font:inherit;padding:10px 14px;margin:6px 0 10px;cursor:pointer;text-align:right;min-height:64px;box-shadow:0 3px 10px rgba(0,0,0,.18)}.og-play b{font-size:18px;display:block}.og-play small{font-size:13px;opacity:.95}.og-play .og-i{font-size:34px}.og-ov{position:fixed;inset:0;z-index:20000;background:#0b3532;display:none;overflow:auto}.og-ov.on{display:block}.og-box{max-width:420px;margin:0 auto;padding:14px 12px 30px;color:#fff;text-align:center}.og-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.og-top h3{color:#fff;margin:0}.og-top button{background:#fff;color:var(--green);border:0;border-radius:10px;padding:8px 14px;font:inherit;font-weight:700;min-height:44px;cursor:pointer}.og-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.og-c{aspect-ratio:1;border:0;border-radius:12px;padding:0;background:linear-gradient(135deg,#2bb3a8,#0f8f88);color:#fff;font-size:34px;cursor:pointer;overflow:hidden;position:relative;font:inherit}.og-c .bk{display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-size:34px}.og-c img{width:100%;height:100%;object-fit:cover;display:block}.og-c.up{background:#fff4dc}.og-c.ok{outline:4px solid #f59f00}.og-info{display:flex;justify-content:space-around;font-weight:700;margin:6px 0}.og-win{background:#fff4dc;color:var(--green);border-radius:14px;padding:12px;margin:10px 0;display:none}.og-win.on{display:block}.og-win .btn{margin-top:8px}.og-note{font-size:12px;opacity:.8;margin-top:8px}.og-pz{width:100%;max-width:300px;margin:6px auto;display:block}.og-steps{display:flex;justify-content:center;gap:6px;margin:4px 0 8px}.og-steps i{width:26px;height:6px;border-radius:3px;background:rgba(255,255,255,.3)}.og-steps i.on{background:#f59f00}.og-opts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}.og-opts button{background:#fff4dc;color:var(--green);border:0;border-radius:12px;padding:10px 14px;font:inherit;font-weight:700;min-height:48px;cursor:pointer;font-size:16px}.og-opts button.sel{outline:3px solid #f59f00}.og-say{background:#fff4dc;color:var(--green);border-radius:12px;padding:8px 12px;margin:6px 0;font-weight:700}.og-bar{height:14px;background:rgba(255,255,255,.25);border-radius:8px;overflow:hidden;margin:10px 0}.og-bar>div{height:100%;width:0;background:#f59f00;transition:width 3s linear}.og-baba{width:56px;height:56px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-left:8px}.om-kids{background:#e8f7f5;border:2px dashed #2bb3a8;border-radius:16px;padding:12px}.om-kids>h3{background:linear-gradient(135deg,#0f8f88,#2bb3a8);color:#fff;border-radius:12px;padding:10px 14px;margin:0 0 6px}.om-kids>small{color:#0b5f5a}.om-kids .om-note{background:#fff;color:#0b5f5a}.om-kids .sbo-card{background:#fff;border:2px solid #bfe9e4}.om-kids .sbo-price{color:#0f7f79}.om-kids .sbo-add{background:#14a39a}.om-kids .sbo-add.alt{background:#0b5f5a}.om-kids .om-step button{background:#14a39a}.om-kids .sbo-card-f{flex-direction:column;align-items:stretch;gap:6px}.om-kids .sbo-acts{justify-content:flex-start}.om-nav a.k{border-color:#2bb3a8;color:#0f7f79;font-weight:700;background:#e8f7f5}.om-toy{display:inline-block;background:#fff3c4;color:#8a5a00;border-radius:10px;padding:2px 8px;font-size:12px;font-weight:700}.om-x{margin-top:6px}.om-x>summary{cursor:pointer;color:var(--green);font-weight:700;font-size:14px;padding:8px 0;min-height:36px}.om-x .sbo-chips{gap:4px;margin:2px 0}.om-x .sbo-chip{padding:3px 9px;font-size:12px;min-height:30px;line-height:1.4}.sbo-line .sbo-chips.om-ch .sbo-chip{padding:4px 10px;font-size:13px;min-height:32px}';
  var SECS=[{k:'pizza',id:'pizza',t:'بيتزا لارج',s:'اختار وزود إضافات من «عرض الطلب»'},{k:'sandwich',id:'sand',t:'سندوتشات',s:'برجر وكريسبي فراخ'},{k:'combo',id:'combo',t:'🔥 الكومبو',s:'ساندوتش + باكت بطاطس + مشروب',note:'أي ساندوتش + باكت بطاطس + مشروب (بيبسي أو سفن أب أو عصير) بسعر الساندوتش + 40 ج.م بس. اختار المشروب من «عرض الطلب».'},{k:'fries',id:'fries',t:'🍟 البطاطس',s:'سخنة ومقرمشة'},{k:'side',id:'side',t:'🧀 حاجات جنب',s:'تكمل بيها الطلب'},{k:'drink',id:'drink',t:'🥤 المشروبات',s:'ساقعة وملبّنة'},{k:'kids',id:'kids',t:'🧸 ركن الكيدز',s:'أكل على قد الصغيرين',note:'كيدز ميل: أي صنف من هنا + عصير + لعبة بزيادة 35 ج.م بس'}];
  var ICON={f01:'🍟',f02:'🍟',f03:'🍗',sd01:'🧀',sd02:'🍗',sd03:'🥖',d01:'🥤',d02:'🥤',d03:'🧃',d04:'💧',d05:'🥛',k01:'🍕',k02:'🍕',k03:'🍕',k04:'🍔',k05:'🍗',k06:'🌭',k07:'🍕'};
  var SAUCE=['x05','x06','x07','x08','x09'];
  function mount(root,opt){
    opt=opt||{};
    var M,byId,extras,lines=[],keyN=0,busy=false,toastT;
    var money=window.SB_MONEY,api=window.SB_API,errText=window.SB_ERR;
    function rebuild(){M=window.SB_MENU;byId={};M.forEach(function(m){byId[m.id]=m;});extras=M.filter(function(m){return m.kind==='extra';});}
    rebuild();
    if(!document.getElementById('om-css')){var st=document.createElement('style');st.id='om-css';st.textContent=css;document.head.appendChild(st);}
    root.innerHTML='<div id="om-nav" class="om-nav"></div><div id="om-secs"></div><div class="om-pad"></div>'
     +'<div class="om-bar" id="om-bar"><button type="button" id="om-open"></button></div><div class="om-toast" id="om-toast"></div>'
     +'<div class="om-sheet" id="om-sheet"><div><div class="om-sh"><h3 style="margin:0">طلبك</h3><button type="button" class="btn sec sm" id="om-close">إغلاق</button></div>'
     +'<div id="om-cart"></div><p id="om-total" style="font-weight:700"></p>'
     +'<div class="sbo-form"><label>الاسم<input id="f-name" autocomplete="name"></label><label>رقم التليفون<input id="f-phone" inputmode="tel" dir="ltr" autocomplete="tel"></label><label>العنوان بالتفصيل<textarea id="f-addr" rows="2"></textarea></label><label>ملاحظات<textarea id="f-note" rows="2"></textarea></label></div>'
     +'<button type="button" class="btn" id="send" disabled>إرسال الطلب</button><p class="err" id="err" role="alert" style="display:none"></p><p class="muted">مفيش دفع أونلاين من الصفحة. رسوم التوصيل والإجمالي النهائي بنأكدهم معاك قبل التنفيذ.</p></div></div>';
    var $=function(i){return document.getElementById(i);};
    function unit(l){return byId[l.id].price+(l.extras||[]).reduce(function(t,x){return t+byId[x].price;},0);}
    function total(){return lines.reduce(function(t,l){return t+unit(l)*l.qty;},0);}
    function count(){return lines.reduce(function(t,l){return t+l.qty;},0);}
    function qtyOf(id){return lines.filter(function(l){return l.id===id;}).reduce(function(t,l){return t+l.qty;},0);}
    function extrasFor(l){var k=byId[l.id].kind;var NUT=['x10','x11','x12','x13'];if(k==='pizza'){if(l.id==='p17')return extras.filter(function(x){return NUT.indexOf(x.id)>=0;});if(['p15','p18','p19'].indexOf(l.id)>=0)return [];return extras.filter(function(x){return NUT.indexOf(x.id)<0;});}return k==='sandwich'?extras.filter(function(x){return SAUCE.indexOf(x.id)>=0;}):[];}
    function choicesFor(l){var k=byId[l.id].kind;return (k==='combo'?['c01','c02','c03']:l.id==='f02'?['c11','c12']:[]).map(function(i){return byId[i];}).filter(Boolean);}
    function toast(t){var e=$('om-toast');e.textContent=t;e.style.display='block';clearTimeout(toastT);toastT=setTimeout(function(){e.style.display='none';},1600);}
    function card(m){
      var q=qtyOf(m.id);
      var pic=m.photo?'<img src="'+m.photo+'" alt="'+m.name+'" loading="lazy">':'<div class="sbo-ico" aria-hidden="true">'+(ICON[m.id]||'🍽️')+'</div>';
      var acts;
      var stepper=function(id,qq){return qq>0?'<span class="om-step"><button type="button" aria-label="قلل" data-m="'+id+'">−</button><b>'+qq+'</b><button type="button" aria-label="زود" data-p="'+id+'">+</button></span>':'<button type="button" class="sbo-add" data-p="'+id+'">+ أضف</button>';};
      if(m.id==='f02')acts='<div class="sbo-acts"><button type="button" class="sbo-add sm" data-p="f02" data-x="c11">+ شيدر</button><button type="button" class="sbo-add sm" data-p="f02" data-x="c12">+ رانش</button></div>'+(q?'<small>في الطلب: '+q+'</small>':'');
      else if(m.kind==='kids'){var mm=byId['km0'+m.id.slice(2)];acts='<div class="sbo-acts">'+stepper(m.id,q)+(mm?'<button type="button" class="sbo-add sm alt" data-p="'+mm.id+'">+ كيدز ميل '+money(mm.price)+(qtyOf(mm.id)?' ('+qtyOf(mm.id)+')':'')+'</button>':'')+'</div>';}
      else acts=stepper(m.id,q);
      return '<div class="sbo-card">'+pic+'<div class="sbo-card-b"><b>'+m.name+'</b><p class="sbo-detail">'+m.detail+'</p>'+(m.kind==='kids'&&byId['km0'+m.id.slice(2)]?'<span class="om-toy">🎁 الكيدز ميل فيه عصير + لعبة</span>':'')+'<div class="sbo-card-f"><span class="sbo-price">'+money(m.price)+'</span>'+acts+'</div></div></div>';
    }
    function renderMenu(){
      var secs=SECS.filter(function(s){return M.some(function(m){return m.kind===s.k;});});
      $('om-nav').innerHTML=secs.map(function(s){return '<a'+(s.k==='kids'?' class="k"':'')+' href="#om-'+s.id+'">'+s.t+'</a>';}).join('');
      $('om-secs').innerHTML=secs.map(function(s){return '<section class="om-sec'+(s.k==='kids'?' om-kids':'')+'" id="om-'+s.id+'"><h3>'+s.t+'</h3><small>'+s.s+'</small>'+(s.note?'<p class="om-note">'+s.note+'</p>':'')+(s.k==='kids'?'<button type="button" class="og-play" data-game="1"><span class="og-i">🎮</span><span><b>العب: اعمل بيتزا مع بابا</b><small>اختار العجينة والصوص والجبنة وزيّن واخبزها</small></span></button>':'')+'<div class="sbo-grid">'+M.filter(function(m){return m.kind===s.k;}).map(card).join('')+'</div></section>';}).join('');
    }
    function defaultsFor(id,x){var k=byId[id].kind;if(x)return [x];if(k==='combo')return ['c01'];if(id==='f02')return ['c11'];return [];}
    function sig(l){return l.id+'|'+(l.extras||[]).slice().sort().join(',');}
    function merge(){var seen={},out=[];lines.forEach(function(l){var s=sig(l);if(seen[s]){seen[s].qty=Math.min(20,seen[s].qty+l.qty);}else{seen[s]=l;out.push(l);}});lines=out;}
    function add(id,x){lines.push({key:++keyN,id:id,qty:1,extras:defaultsFor(id,x)});merge();toast('اتضاف: '+byId[id].name);renderAll();}
    function dec(id){for(var i=lines.length-1;i>=0;i--){if(lines[i].id===id){if(lines[i].qty>1)lines[i].qty--;else lines.splice(i,1);break;}}renderAll();}
    var openK={};
    function patch(k,f){var l=lines.filter(function(x){return x.key===k;})[0];if(!l)return;var nk=k;if(l.qty>1){l.qty--;nk=++keyN;var c={key:nk,id:l.id,qty:1,extras:(l.extras||[]).slice()};lines.push(c);l=c;}f(l);openK[nk]=true;merge();renderAll(true);}
    function qtyPatch(k,d){var l=lines.filter(function(x){return x.key===k;})[0];if(!l)return;l.qty=Math.min(20,l.qty+d);renderAll();}
    function renderCart(){
      var el=$('om-cart');
      if(!lines.length){el.innerHTML='<p class="muted">لسه مفيش أصناف. اضغط + على أي صنف.</p>';}
      else el.innerHTML=lines.map(function(l){var ch=choicesFor(l),ex=extrasFor(l);return '<div class="sbo-line"><div class="sbo-line-h"><b>'+byId[l.id].name+'</b><span>'+money(unit(l)*l.qty)+'</span></div>'+(byId[l.id].kind==='kidsmeal'?'<span class="om-toy">🎁 معاها عصير + لعبة</span>':'')
       +'<div class="sbo-step"><button type="button" aria-label="قلل" data-lq="'+l.key+'" data-d="-1">−</button><b>'+l.qty+'</b><button type="button" aria-label="زود" data-lq="'+l.key+'" data-d="1">+</button></div>'
       +(ch.length?'<div class="sbo-pick">'+(l.id==='f02'?'اختار الصوص':'اختار المشروب')+'</div><div class="sbo-chips om-ch">'+ch.map(function(x){var on=(l.extras||[]).indexOf(x.id)>=0;return '<label class="sbo-chip'+(on?' on':'')+'"><input type="radio" name="ch'+l.key+'" '+(on?'checked':'')+' data-ch="'+l.key+'" data-x="'+x.id+'">'+x.name.replace(/^(مشروب|صوص): /,'')+'</label>';}).join('')+'</div>':'')
       +(ex.length?'<details class="om-x" data-ok="'+l.key+'"'+((l.extras||[]).some(function(e){return byId[e]&&byId[e].kind==='extra';})||openK[l.key]?' open':'')+'><summary>إضافات'+((l.extras||[]).filter(function(e){return byId[e]&&byId[e].kind==='extra';}).length?' ('+(l.extras||[]).filter(function(e){return byId[e]&&byId[e].kind==='extra';}).length+')':'')+'</summary><div class="sbo-chips">'+ex.map(function(x){var on=(l.extras||[]).indexOf(x.id)>=0;return '<label class="sbo-chip'+(on?' on':'')+'"><input type="checkbox" '+(on?'checked':'')+' data-tx="'+l.key+'" data-x="'+x.id+'">'+x.name+' +'+x.price+'</label>';}).join('')+'</div></details>':'')+'</div>';}).join('');
      $('om-total').textContent=lines.length?'إجمالي الأصناف: '+money(total())+' (بدون التوصيل)':'';
      validate();
    }
    function renderBar(){var b=$('om-bar');b.style.display=lines.length?'block':'none';$('om-open').innerHTML='<span>عرض الطلب <span class="c">'+count()+'</span></span><span>'+money(total())+'</span>';}
    function renderAll(keepScroll){
      var y=window.scrollY;renderMenu();renderCart();renderBar();if(keepScroll!==undefined||true)window.scrollTo(0,y);
    }
    function validate(){
      var name=$('f-name').value,phone=$('f-phone').value,addr=$('f-addr').value;
      var ready=lines.length>0&&name.trim().length>0&&/^[0-9+]{8,15}$/.test(phone.replace(/\s+/g,''))&&addr.trim().length>=5&&!busy;
      var b=$('send');b.disabled=!ready;b.textContent=busy?'بيتبعت...':'إرسال الطلب';
    }
    root.addEventListener('click',function(e){
      var t=e.target.closest('button');if(!t)return;
      if(t.dataset.game){window.SB_GAME.open();}
      else if(t.dataset.p){add(t.dataset.p,t.dataset.x);}
      else if(t.dataset.m){dec(t.dataset.m);}
      else if(t.dataset.lq){var k=+t.dataset.lq,d=+t.dataset.d;var l=lines.filter(function(x){return x.key===k;})[0];if(!l)return;if(l.qty+d<1){lines=lines.filter(function(x){return x.key!==k;});renderAll();}else qtyPatch(k,d);}
      else if(t.id==='om-open'){$('om-sheet').classList.add('on');}
      else if(t.id==='om-close'){$('om-sheet').classList.remove('on');}
    });
    root.addEventListener('toggle',function(e){var d=e.target;if(d.dataset&&d.dataset.ok){openK[d.dataset.ok]=d.open;}},true);
    root.addEventListener('change',function(e){
      var t=e.target;
      if(t.dataset.ch){var k=+t.dataset.ch,x=t.dataset.x;patch(k,function(l){l.extras=(l.extras||[]).filter(function(e2){return byId[e2]&&byId[e2].kind!=='choice';}).concat([x]);return l;});}
      else if(t.dataset.tx){var k2=+t.dataset.tx,x2=t.dataset.x;patch(k2,function(l){var a=l.extras||[];l.extras=a.indexOf(x2)>=0?a.filter(function(v){return v!==x2;}):a.concat([x2]);return l;});}
    });
    ['f-name','f-phone','f-addr'].forEach(function(i){$(i).addEventListener('input',validate);});
    $('om-sheet').addEventListener('click',function(e){if(e.target===this)this.classList.remove('on');});
    $('send').addEventListener('click',function(){
      busy=true;validate();var err=$('err');err.style.display='none';
      api.placeOrder({name:$('f-name').value,phone:$('f-phone').value,address:$('f-addr').value,note:$('f-note').value,items:lines.map(function(l){return {id:l.id,qty:l.qty,extras:l.extras};})})
      .then(function(t){lines=[];busy=false;$('om-sheet').classList.remove('on');renderAll();if(opt.onPlaced)opt.onPlaced(t);})
      .catch(function(e){err.textContent=errText(e);err.style.display='';busy=false;validate();});
    });
    renderAll();
    window.SB_MENU_LOAD&&window.SB_MENU_LOAD().then(function(ch){if(!ch)return;rebuild();lines=lines.filter(function(l){return byId[l.id];}).map(function(l){l.extras=(l.extras||[]).filter(function(x){return byId[x];});return l;});renderAll();});
    return {lines:function(){return lines;}};
  }
  return {mount:mount};
})();

/* ---- kids game: make a pizza (no data, no network) ---- */
window.SB_GAME=(function(){
  var ov,S;
  var SAUCES=[['red','صوص طماطم','#c8321e'],['white','صوص رانش','#f6ecd2'],['bbq','صوص باربكيو','#7a2e12']];
  var TOP=[['pep','بيبروني 🍕','#b3261e'],['olive','زيتون ⚫','#222'],['pepper','فلفل 🫑','#3c9d3c'],['mush','مشروم 🍄','#e8d5b0'],['corn','درة 🌽','#f2c230']];
  var STEPS=['العجينة','الصوص','الجبنة','الإضافات','الفرن'];
  function fresh(){return {step:0,dough:'thin',sauce:null,cheese:0,tops:[],baked:false,baking:false};}
  function rnd(n){return Math.random()*n;}
  function pizzaSvg(){
    var crust=S.baked?'#c98a3a':'#ecc27d', inner=S.baked?'#d9a24f':'#f3d08f';
    var r=S.dough==='thick'?132:118;
    var s='<svg class="og-pz" viewBox="0 0 300 300" role="img" aria-label="البيتزا"><circle cx="150" cy="150" r="146" fill="rgba(255,255,255,.12)"/><circle cx="150" cy="150" r="'+(r+14)+'" fill="'+crust+'"/><circle cx="150" cy="150" r="'+r+'" fill="'+inner+'"/>';
    if(S.sauce){var c=SAUCES.filter(function(x){return x[0]===S.sauce;})[0][2];s+='<circle cx="150" cy="150" r="'+(r-12)+'" fill="'+c+'"/>';}
    if(S.cheese){s+='<circle cx="150" cy="150" r="'+(r-18)+'" fill="'+(S.baked?'#f2b84b':'#fbdc7a')+'" opacity="'+Math.min(1,.45+S.cheese*.18)+'"/>';}
    S.tops.forEach(function(t){
      var col=TOP.filter(function(x){return x[0]===t.k;})[0][2];
      if(t.k==='olive')s+='<circle cx="'+t.x+'" cy="'+t.y+'" r="9" fill="none" stroke="#222" stroke-width="5"/>';
      else if(t.k==='pepper')s+='<rect x="'+(t.x-11)+'" y="'+(t.y-4)+'" width="22" height="8" rx="4" fill="'+col+'" transform="rotate('+t.a+' '+t.x+' '+t.y+')"/>';
      else if(t.k==='corn')s+='<circle cx="'+t.x+'" cy="'+t.y+'" r="5" fill="'+col+'"/>';
      else s+='<circle cx="'+t.x+'" cy="'+t.y+'" r="'+(t.k==='pep'?14:10)+'" fill="'+col+'"/>';
    });
    return s+'</svg>';
  }
  function place(k){
    var R=(S.dough==='thick'?118:104)-20, a=rnd(6.283), d=Math.sqrt(Math.random())*R;
    S.tops.push({k:k,x:Math.round(150+Math.cos(a)*d),y:Math.round(150+Math.sin(a)*d),a:Math.round(rnd(180))});
    if(S.tops.length>24)S.tops.shift();
  }
  function view(){
    var st='<div class="og-steps">'+STEPS.map(function(x,i){return '<i class="'+(i<=S.step?'on':'')+'"></i>';}).join('')+'</div>';
    var h='',say='';
    if(S.step===0){say='يلا نعمل بيتزا! اختار العجينة';h='<div class="og-opts"><button data-a="dough" data-v="thin" class="'+(S.dough==='thin'?'sel':'')+'">عجينة رفيعة</button><button data-a="dough" data-v="thick" class="'+(S.dough==='thick'?'sel':'')+'">عجينة سميكة</button></div><div class="og-opts"><button data-a="next">التالي</button></div>';}
    else if(S.step===1){say='دلوقتي الصوص، اختار واحد';h='<div class="og-opts">'+SAUCES.map(function(x){return '<button data-a="sauce" data-v="'+x[0]+'" class="'+(S.sauce===x[0]?'sel':'')+'">'+x[1]+'</button>';}).join('')+'</div><div class="og-opts"><button data-a="next"'+(S.sauce?'':' disabled style="opacity:.5"')+'>التالي</button></div>';}
    else if(S.step===2){say='اضغط على الجبنة كذا مرة عشان تكتّر';h='<div class="og-opts"><button data-a="cheese">🧀 زوّد جبنة ('+S.cheese+')</button></div><div class="og-opts"><button data-a="next"'+(S.cheese?'':' disabled style="opacity:.5"')+'>التالي</button></div>';}
    else if(S.step===3){say='زيّن بيتزتك، اضغط على أي إضافة';h='<div class="og-opts">'+TOP.map(function(x){return '<button data-a="top" data-v="'+x[0]+'">'+x[1]+'</button>';}).join('')+'</div><div class="og-opts"><button data-a="clear">شيل الإضافات</button><button data-a="next">للفرن</button></div>';}
    else {
      if(S.baked){say='البيتزا جاهزة! بالهنا والشفا 🎉';h='<div class="og-opts"><button data-a="again">اعمل بيتزا تانية</button></div>';}
      else if(S.baking){say='البيتزا في الفرن... استنى شوية';h='<div class="og-bar"><div id="og-fill"></div></div>';}
      else {say='جاهزة للفرن؟';h='<div class="og-opts"><button data-a="bake">🔥 اخبز البيتزا</button></div>';}
    }
    ov.querySelector('.og-body').innerHTML=st+'<div class="og-say">'+say+'</div>'+pizzaSvg()+h;
    if(S.baking){var f=document.getElementById('og-fill');setTimeout(function(){if(f)f.style.width='100%';},30);}
  }
  function act(b){
    var a=b.dataset.a,v=b.dataset.v;
    if(a==='dough'){S.dough=v;}
    else if(a==='sauce'){S.sauce=v;}
    else if(a==='cheese'){S.cheese=Math.min(4,S.cheese+1);}
    else if(a==='top'){place(v);}
    else if(a==='clear'){S.tops=[];}
    else if(a==='next'){if(S.step===1&&!S.sauce)return;if(S.step===2&&!S.cheese)return;S.step++;}
    else if(a==='bake'){S.baking=true;view();setTimeout(function(){S.baking=false;S.baked=true;if(ov&&ov.classList.contains('on'))view();},3100);return;}
    else if(a==='again'){S=fresh();}
    view();
  }
  function open(){
    if(!ov){
      ov=document.createElement('div');ov.className='og-ov';
      ov.innerHTML='<div class="og-box"><div class="og-top"><h3>🎮 اعمل بيتزا مع بابا</h3><button type="button" class="og-x">إغلاق</button></div><div class="og-body"></div><p class="og-note">لعبة للتسلية بس. من غير تسجيل ومن غير بيانات.</p></div>';
      document.body.appendChild(ov);
      ov.addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;
        if(t.classList.contains('og-x')){ov.classList.remove('on');document.body.style.overflow='';}
        else if(t.dataset.a){act(t);}
      });
    }
    S=fresh();view();ov.classList.add('on');document.body.style.overflow='hidden';
  }
  return {open:open};
})();
