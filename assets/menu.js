// Super Baba shared menu data. Server recomputes prices on order; display only.
window.SB_MENU = [
  {id:'p01',kind:'pizza',num:'01',name:'مارجريتا',price:125,detail:'صوص البيتزا الإيطالي - موتزاريلا - فلفل - زيتون - زعتر',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-pizza-margherita.jpg'},
  {id:'p02',kind:'pizza',num:'02',name:'بيتزا تشيز لافرز',price:155,detail:'صوص بيتزا إيطالي، موتزاريلا، رومي، جودة، بلو تشيز، صوص شيدر',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/7-n-pizza-cheese-lovers.jpg'},
  {id:'p03',kind:'pizza',num:'03',name:'تشيكن رانش',price:150,detail:'فراخ جريل ومشروم فريش وصوص الرانش',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-pizza-chicken-ranch.jpg'},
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
  {id:'x04',kind:'extra',num:'+',name:'إضافة جبن موتزاريلا',price:25,detail:'',photo:''},
  {id:'x17',kind:'extra',num:'+',name:'إضافة جبن شيدر',price:30,detail:'',photo:''},
  {id:'x18',kind:'extra',num:'+',name:'إضافة جبن بلو تشيز',price:35,detail:'',photo:''},
  {id:'s01',kind:'sandwich',num:'01',name:'برجر على الفحم',price:60,detail:'بيف مشوي على الفحم مع جبنة وخضار طازة في عيش برجر دافي',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-charcoal-grilled-burger.jpg'},
  {id:'s02',kind:'sandwich',num:'02',name:'دبل برجر على الفحم',price:100,detail:'قطعتين بيف مشويين على الفحم، عصاريين وتقال على بعض',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-double-charcoal-burger.jpg'},
  {id:'s03',kind:'sandwich',num:'03',name:'سندوتش كريسبي تشيكن',price:65,detail:'فراخ كريسبي دهبي ومقرمشة في عيش طري',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-crispy-chicken.jpg'},
  {id:'s04',kind:'sandwich',num:'04',name:'دبل كريسبي تشيكن',price:90,detail:'قطعتين فراخ كريسبي، مقرمشين من برا وعصاريين من جوه',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-double-crispy-chicken.jpg'},
  {id:'p11',kind:'pizza',num:'11',name:'بيتزا بيبروني',price:145,detail:'صوص البيتزا الإيطالي - موتزاريلا - شرائح بيبروني - زعتر',photo:'assets/n-pizza-pepperoni.jpg'},
  {id:'p12',kind:'pizza',num:'12',name:'بيتزا الفراخ الحارة بالرانش',price:150,detail:'صوص البيتزا الإيطالي - موتزاريلا - فراخ جريل - مشروم فريش - ذرة - صوص رانش - هالبينو',photo:'assets/n-pizza-spicy-chicken-ranch.jpg'},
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
  {id:'x14',kind:'extra',num:'+',name:'صوص بافلو',price:20,detail:'صوص إضافي',photo:''},
  {id:'x15',kind:'extra',num:'+',name:'صوص سويت شيلي',price:20,detail:'صوص إضافي',photo:''},
  {id:'x16',kind:'extra',num:'+',name:'صوص هريسة حار',price:20,detail:'صوص إضافي',photo:''},
  {id:'p18',kind:'pizza',num:'18',name:'كالزوني لحمة',price:90,detail:'عجينة مقفولة مخبوزة - موتزاريلا - لحمة مفرومة - صوص طماطم للغمس',photo:'assets/n-calzone-beef.jpg'},
  {id:'p19',kind:'pizza',num:'19',name:'كالزوني ميكس جبن',price:85,detail:'عجينة مقفولة مخبوزة - ميكس جبن - صوص طماطم للغمس',photo:'assets/n-calzone-mixed-cheese.jpg'},
  {id:'p20',kind:'pizza',num:'20',name:'فاهيتا فراخ',price:150,detail:'صوص البيتزا الإيطالي - موتزاريلا - فراخ - فلفل ألوان - بصل - سويت كورن - مشروم - صوص باربكيو',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-pizza-fajita-chicken.jpg'},
  {id:'p24',kind:'pizza',num:'21',name:'بيتزا تندوري',price:175,detail:'صوص بيتزا إيطالي، موتزاريلا، فراخ متبلة تندوري، بصل أحمر',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/1-n-pizza-tandoori.jpg'},
  {id:'p25',kind:'pizza',num:'22',name:'بيتزا ناشفيل',price:180,detail:'صوص بيتزا إيطالي، موتزاريلا، فراخ كريسبي في الزبدة الحارة، صوص ناشفيل',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/2-n-pizza-nashville.jpg'},
  {id:'p26',kind:'pizza',num:'23',name:'بيتزا خضروات',price:145,detail:'صوص بيتزا إيطالي، موتزاريلا، مشروم، فلفل أخضر، زيتون أسود',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/1-n-pizza-vegetables.jpg'},
  {id:'p27',kind:'pizza',num:'24',name:'بيتزا مشروم فريش',price:155,detail:'صوص بيتزا إيطالي، موتزاريلا، مشروم فريش، فلفل أخضر، زيتون',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/2-n-pizza-fresh-mushroom.jpg'},
  {id:'p28',kind:'pizza',num:'25',name:'بيتزا هوت دوج',price:150,detail:'صوص بيتزا إيطالي، موتزاريلا، هوت دوج، فلفل أخضر، زيتون',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/3-n-pizza-hotdog.jpg'},
  {id:'p29',kind:'pizza',num:'26',name:'بيتزا سلامي',price:155,detail:'صوص بيتزا إيطالي، موتزاريلا، سلامي بيف، فلفل أخضر، زيتون',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/4-n-pizza-salami.jpg'},
  {id:'p30',kind:'pizza',num:'27',name:'بيتزا بسطرمة',price:165,detail:'صوص بيتزا إيطالي، موتزاريلا، بسطرمة، فلفل أخضر، زيتون',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/5-n-pizza-pastrami.jpg'},
  {id:'p31',kind:'pizza',num:'28',name:'بيتزا سموكد',price:170,detail:'صوص بيتزا إيطالي، موتزاريلا، بيف مدخن، تركي مدخن، فلفل أخضر، زيتون',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/6-n-pizza-smoked.jpg'},
  {id:'s12',kind:'sandwich',num:'12',name:'هوت دوج',price:55,detail:'سوسيس هوت دوج مشوي مع مسطردة',photo:'assets/n-hotdog.jpg'},
  {id:'s13',kind:'sandwich',num:'13',name:'فاهيتا فراخ',price:75,detail:'عيش صب - فراخ مشوحة - فلفل ألوان - بصل - سويت كورن - مشروم - جبنة - صوص باربكيو',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-fajita-sub.jpg'},
  {id:'s14',kind:'sandwich',num:'14',name:'سندوتش ناشفيل',price:90,detail:'عيش بريوش، فراخ كريسبي في الزبدة الحارة، صوص ناشفيل، كولسلو',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/1-n-sandwich-nashville-white.jpg'},
  {id:'f01',kind:'fries',num:'01',name:'باكت بطاطس',price:30,detail:'بطاطس مقلية دهبي ومقرمشة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-fries-packet.jpg'},
  {id:'f02',kind:'fries',num:'02',name:'بطاطس بصوص الشيدر أو الرانش',price:45,detail:'بطاطس مقرمشة مغطية بصوص الشيدر أو الرانش، إنت اللي تختار',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-fries-cheddar-ranch.jpg'},
  {id:'f03',kind:'fries',num:'03',name:'زنجر فرايز',price:85,detail:'قطع زنجر فراخ مقرمشة فوق بطاطس دهبي ومعاها صوص',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-zinger-fries-box.jpg'},
  {id:'sd01',kind:'side',num:'01',name:'أصابع موتزاريلا (6 قطع)',price:50,detail:'ستة أصابع موتزاريلا مقرمشة من برا وسايحة من جوه',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mozzarella-sticks.jpg'},
  {id:'sd02',kind:'side',num:'02',name:'ناجتس فراخ (8 قطع)',price:55,detail:'تمن قطع ناجتس فراخ دهبي ومقرمش',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-chicken-nuggets.jpg'},
  {id:'sd04',kind:'side',num:'04',name:'وينجز فراخ (6 قطع)',price:55,detail:'٦ قطع وينجز مقرمشة — اختار الصوص: رانش، بافلو، أو باربكيو.',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/1-n-chicken-wings.jpg'},
  {id:'sd03',kind:'side',num:'03',name:'خبز التوم والجبنة المحمص',price:40,detail:'خبز محمص بالتوم والجبنة الدايبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-garlic-cheese-bread.jpg'},
  {id:'sd05',kind:'side',num:'05',name:'سلطة كولسلو',price:35,detail:'كرنب أبيض، جزر، مايونيز وصوص كولسلو',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/1-n-side-coleslaw-white.jpg'},
  {id:'d01',kind:'drink',num:'01',name:'حاجة ساقعة',price:25,detail:'حاجة ساقعة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-drink-pepsi.jpg'},
  {id:'d03',kind:'drink',num:'03',name:'عصير',price:25,detail:'كوباية عصير',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-drink-juice.jpg'},
  {id:'d04',kind:'drink',num:'04',name:'مياه',price:15,detail:'زجاجة مياه',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-drink-water.jpg'},
  {id:'k01',kind:'kids',num:'01',name:'بيتزا صغيرة مارجريتا',price:85,detail:'بيتزا صغيرة بصوص الطماطم والموتزاريلا السايحة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-kids-pizza-margherita.jpg'},
  {id:'k02',kind:'kids',num:'02',name:'بيتزا صغيرة بيبروني',price:85,detail:'بيتزا صغيرة بالبيبروني والموتزاريلا السايحة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-kids-pizza-pepperoni.jpg'},
  {id:'k03',kind:'kids',num:'03',name:'بيتزا صغيرة فراخ رانش',price:85,detail:'بيتزا صغيرة بالفراخ وصوص الرانش والموتزاريلا',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-kids-pizza-chicken-ranch.jpg'},
  {id:'k04',kind:'kids',num:'04',name:'ميني برجر',price:35,detail:'برجر صغير مشوي على قد إيد الكيدز',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-burger.jpg'},
  {id:'k05',kind:'kids',num:'05',name:'ميني كريسبي',price:35,detail:'فراخ كريسبي مقرمشة في عيش صغير',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-crispy.jpg'},
  {id:'k06',kind:'kids',num:'06',name:'ميني هوت دوج',price:30,detail:'سوسيس في عيش صغير',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-hotdog.jpg'},
  {id:'k07',kind:'kids',num:'07',name:'بيتزا بالبرجر',price:85,detail:'بيتزا صغيرة بطعم البرجر وموتزاريلا دايبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-pizza-burger.jpg'},
  {id:'c01',kind:'choice',num:'+',name:'مشروب: حاجة ساقعة',price:0,detail:'',photo:''},
  {id:'c03',kind:'choice',num:'+',name:'مشروب: عصير',price:0,detail:'',photo:''},
  {id:'c11',kind:'choice',num:'+',name:'صوص: شيدر',price:0,detail:'',photo:''},
  {id:'c12',kind:'choice',num:'+',name:'صوص: رانش',price:0,detail:'',photo:''},
  {id:'c13',kind:'choice',num:'+',name:'صوص: رانش',price:0,detail:'',photo:''},
  {id:'c14',kind:'choice',num:'+',name:'صوص: بافلو',price:0,detail:'',photo:''},
  {id:'c15',kind:'choice',num:'+',name:'صوص: باربكيو',price:0,detail:'',photo:''},
  {id:'km01',kind:'kidsmeal',num:'01',name:'كيدز ميل: بيتزا صغيرة مارجريتا',price:120,detail:'بيتزا صغيرة مارجريتا + عصير + لعبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-kids-pizza-margherita.jpg'},
  {id:'km02',kind:'kidsmeal',num:'02',name:'كيدز ميل: بيتزا صغيرة بيبروني',price:120,detail:'بيتزا صغيرة بيبروني + عصير + لعبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-kids-pizza-pepperoni.jpg'},
  {id:'km03',kind:'kidsmeal',num:'03',name:'كيدز ميل: بيتزا صغيرة فراخ رانش',price:120,detail:'بيتزا صغيرة فراخ رانش + عصير + لعبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-kids-pizza-chicken-ranch.jpg'},
  {id:'km04',kind:'kidsmeal',num:'04',name:'كيدز ميل: ميني برجر',price:70,detail:'ميني برجر + عصير + لعبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-burger.jpg'},
  {id:'km05',kind:'kidsmeal',num:'05',name:'كيدز ميل: ميني كريسبي',price:70,detail:'ميني كريسبي + عصير + لعبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-crispy.jpg'},
  {id:'km06',kind:'kidsmeal',num:'06',name:'كيدز ميل: ميني هوت دوج',price:65,detail:'ميني هوت دوج + عصير + لعبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-hotdog.jpg'},
  {id:'km07',kind:'kidsmeal',num:'07',name:'كيدز ميل: بيتزا بالبرجر',price:120,detail:'بيتزا بالبرجر + عصير + لعبة',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-mini-pizza-burger.jpg'},
  {id:'cb01',kind:'combo',num:'01',name:'كومبو برجر على الفحم',price:100,detail:'برجر على الفحم + باكت بطاطس + مشروب (حاجة ساقعة أو عصير). بتوفر 15 جنيه',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-charcoal-grilled-burger.jpg'},
  {id:'cb02',kind:'combo',num:'02',name:'كومبو دبل برجر على الفحم',price:140,detail:'دبل برجر على الفحم + باكت بطاطس + مشروب (حاجة ساقعة أو عصير). بتوفر 15 جنيه',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-double-charcoal-burger.jpg'},
  {id:'cb03',kind:'combo',num:'03',name:'كومبو سندوتش كريسبي تشيكن',price:105,detail:'سندوتش كريسبي تشيكن + باكت بطاطس + مشروب (حاجة ساقعة أو عصير). بتوفر 15 جنيه',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-crispy-chicken.jpg'},
  {id:'cb04',kind:'combo',num:'04',name:'كومبو دبل كريسبي تشيكن',price:130,detail:'دبل كريسبي تشيكن + باكت بطاطس + مشروب (حاجة ساقعة أو عصير). بتوفر 15 جنيه',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-sandwich-double-crispy-chicken.jpg'},
  {id:'cb05',kind:'combo',num:'05',name:'كومبو زنجر',price:110,detail:'زنجر + باكت بطاطس + مشروب (حاجة ساقعة أو عصير). بتوفر 15 جنيه',photo:'assets/n-sandwich-zinger.jpg'},
  {id:'cb06',kind:'combo',num:'06',name:'كومبو تشيز برجر',price:115,detail:'تشيز برجر + باكت بطاطس + مشروب (حاجة ساقعة أو عصير). بتوفر 15 جنيه',photo:'assets/n-cheeseburger.jpg'},
  {id:'cb07',kind:'combo',num:'07',name:'كومبو كريسبي لافا',price:110,detail:'كريسبي لافا + باكت بطاطس + مشروب (حاجة ساقعة أو عصير). بتوفر 15 جنيه',photo:'assets/n-sandwich-crispy-red-hot.jpg'},
  {id:'cb08',kind:'combo',num:'08',name:'كومبو جولدن برجر',price:125,detail:'جولدن برجر + باكت بطاطس + مشروب (حاجة ساقعة أو عصير). بتوفر 15 جنيه',photo:'assets/n-sandwich-charcoal-burger.jpg'},
  {id:'cb09',kind:'combo',num:'09',name:'كومبو فيلي بابا',price:135,detail:'فيلي بابا + باكت بطاطس + مشروب (حاجة ساقعة أو عصير). بتوفر 15 جنيه',photo:'assets/n-sandwich-philly-cheesesteak.jpg'},
  {id:'cb10',kind:'combo',num:'10',name:'كومبو بافالو كراش',price:115,detail:'بافالو كراش + باكت بطاطس + مشروب (حاجة ساقعة أو عصير). بتوفر 15 جنيه',photo:'assets/n-sandwich-buffalo-chicken.jpg'},
  {id:'cb11',kind:'combo',num:'11',name:'كومبو هوت دوج كرنش',price:105,detail:'هوت دوج كرنش + باكت بطاطس + مشروب (حاجة ساقعة أو عصير). بتوفر 15 جنيه',photo:'assets/n-sandwich-hotdog-cheese-crispy-onion.jpg'},
  {id:'cb12',kind:'combo',num:'12',name:'كومبو هوت دوج',price:95,detail:'هوت دوج + باكت بطاطس + مشروب (حاجة ساقعة أو عصير). بتوفر 15 جنيه',photo:'assets/n-hotdog.jpg'},
  {id:'cb13',kind:'combo',num:'13',name:'كومبو فاهيتا فراخ',price:115,detail:'فاهيتا فراخ + باكت بطاطس + مشروب (حاجة ساقعة أو عصير). بتوفر 15 جنيه',photo:'https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/n-combo-fajita.jpg'},
  {id:'cb14',kind:'combo',num:'14',name:'كومبو ناشفيل',price:130,detail:'سندوتش ناشفيل + باكت بطاطس + مشروب (حاجة ساقعة أو عصير)',photo:''},
  {id:'of1',kind:'combo',num:'1',name:'كومبو الفرد',price:109,detail:'ساندوتش زنجر + باكت بطاطس + مشروب ساقع (حاجة ساقعة أو عصير)',photo:'assets/combo-solo.jpg'},
  {id:'of2',kind:'combo',num:'2',name:'كومبو الثنائي',price:189,detail:'ساندوتش زنجر + ساندوتش كريسبي تشيكن + باكت بطاطس + 2 مشروب (حاجة ساقعة أو عصير)',photo:'assets/combo-duo.jpg'},
  {id:'of3',kind:'combo',num:'3',name:'كومبو العيلة (صوص شيدر)',price:349,detail:'بيتزا سوبر سوبريم + بيتزا تشيكن رانش + بطاطس بصوص شيدر + 2 مشروب (حاجة ساقعة أو عصير)',photo:'assets/combo-family.jpg'},
  {id:'of4',kind:'combo',num:'4',name:'كومبو العيلة (صوص رانش)',price:349,detail:'بيتزا سوبر سوبريم + بيتزا تشيكن رانش + بطاطس بصوص رانش + 2 مشروب (حاجة ساقعة أو عصير)',photo:'assets/combo-family.jpg'},
];
window.SB_OFFERS_SEED = window.SB_MENU.filter(function(m){return /^of[0-9]+$/.test(String(m.id));}).slice();
/* ---- live menu: the database is the source of truth (staff edit it from the kitchen page).
   The list above is only the first paint / offline fallback. ---- */
(function(){
  var ROOT=new URL('../',document.currentScript.src).href;
  var BASE='https://oyrebngeqxfkiczsltru.supabase.co', KEY='sb_publishable_v3P9xTwwPuwTeAWlkPAsAA_9q-b1mR4';
  var stat={}; window.SB_MENU.forEach(function(m){stat[m.id]=m;});
  function abs(p){return !p?'':/^https?:/.test(p)?p:new URL(p,ROOT).href;}
  window.SB_MENU.forEach(function(m){m.photo=abs(m.photo);});
  function build(rows,all){
    var cnt={};
    return rows.filter(function(r){return all||r.active;}).sort(function(a,b){return a.sort-b.sort;}).map(function(r){
      var s=stat[r.id]||{}; cnt[r.kind]=(cnt[r.kind]||0)+1;
      return {id:r.id,kind:r.kind,num:r.kind==='extra'?'+':String(cnt[r.kind]).padStart(2,'0'),name:r.name,price:r.price_egp,
        detail:r.detail!=null?r.detail:(s.detail||''),photo:r.photo?abs(r.photo):(s.photo||''),sort:r.sort,active:r.active,hot:!!r.hot};
    });
  }
  function apply(rows){var out=build(rows,true); if(out.length){var have={};out.forEach(function(m){have[m.id]=1;});(window.SB_OFFERS_SEED||[]).forEach(function(m){if(!have[m.id])out.push(m);});window.SB_MENU.splice.apply(window.SB_MENU,[0,window.SB_MENU.length].concat(out));}}
  window.SB_MENU_BUILD=build;
  var CK='sb-menu.v1', cached=null;
  try{cached=localStorage.getItem(CK);if(cached)apply(JSON.parse(cached));}catch(e){cached=null;}
  window.SB_MENU_LOAD=function(){
    return fetch(BASE+'/rest/v1/rpc/menu_public',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'},body:'{}'})
      .then(function(r){if(!r.ok)throw 0;return r.json();})
      .catch(function(){return fetch(BASE+'/rest/v1/menu_items?select=id,kind,sort,name,price_egp,active,detail,photo,hot&active=eq.true&order=sort.asc',{headers:{apikey:KEY,Authorization:'Bearer '+KEY}}).then(function(r){if(!r.ok)throw 0;return r.json();});})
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
window.SB_HOURS={open:12,close:4,tz:'Africa/Cairo',msg:'مقفول دلوقتي\nهنستناك ترجعلنا من 12 الظهر لحد 4 الفجر يومياً'};
window.SB_OM=(function(){
  var css='.om-off img,.om-off .sbo-ico,.om-off .sbo-detail,.om-off .sbo-price{opacity:.5;filter:grayscale(1)}.om-off .sbo-card-b>b{color:#777}.om-out{display:inline-block;background:#e9e4d8;color:#555;border-radius:10px;padding:8px 12px;font-weight:700;font-size:13px}.om-sec{margin:14px 0}.om-sec>h3{margin:0 0 4px}.om-sec>small{display:block;color:var(--muted);margin-bottom:8px}.om-note{background:var(--cream);border-radius:10px;padding:8px 12px;font-size:13px;color:var(--green);margin:6px 0}'
  +'.om-nav{display:flex;flex-wrap:wrap;gap:8px;padding:8px 0;margin:6px 0 14px;background:var(--sand,#f6f1e7);z-index:5}.om-nav a{white-space:nowrap;border:1px solid var(--hair);background:#fff;border-radius:18px;padding:8px 14px;text-decoration:none;font-size:14px}'
  +'.om-step{display:inline-flex;align-items:center;gap:6px}.om-step button{width:44px;height:44px;border-radius:10px;border:0;background:var(--orange);color:#fff;font-size:22px;font-weight:700;cursor:pointer}.om-step b{min-width:22px;text-align:center}'
  +'.om-bar{position:fixed;left:10px;right:10px;bottom:calc(env(safe-area-inset-bottom,0px) + 62px);z-index:30;display:none}.om-bar button{width:100%;min-height:54px;border:0;border-radius:14px;background:var(--green);color:#fff;font:inherit;font-weight:700;font-size:16px;display:flex;justify-content:space-between;align-items:center;padding:0 18px;line-height:1.3;box-shadow:0 4px 18px rgba(0,0,0,.3);cursor:pointer}.om-bar button>span{display:flex;align-items:center;gap:8px;line-height:1.3;padding:0}.om-bar .c{background:var(--orange);border-radius:12px;padding:2px 10px;line-height:1.4}'
  +'.om-sheet{position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.5);display:none}.om-sheet.on{display:block}.om-sheet>div{position:absolute;left:0;right:0;bottom:0;max-height:calc(100vh - var(--om-top,92px));overflow:auto;background:var(--sand,#f6f1e7);border-radius:18px 18px 0 0;padding:14px 14px 28px}.om-sh{display:flex;justify-content:flex-start;gap:10px;align-items:center;position:sticky;top:0;z-index:2;background:var(--sand,#f6f1e7);padding:6px 0 8px;margin-top:6px}.om-sh h3{margin:0}.om-sh .btn{padding:4px 10px;font-size:13px;min-height:36px;border-radius:10px;line-height:1.2}.om-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 132px);background:#222;color:#fff;border-radius:20px;padding:8px 16px;font-size:14px;z-index:35;display:none}.om-pad{height:150px}.og-ov{position:fixed;inset:0;z-index:20000;background:#0b3532;display:none;overflow:auto}.og-ov.on{display:block}.og-box{max-width:420px;margin:0 auto;padding:14px 12px 30px;color:#fff;text-align:center}.og-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.og-top h3{color:#fff;margin:0}.og-top button{background:#fff;color:var(--green);border:0;border-radius:10px;padding:8px 14px;font:inherit;font-weight:700;min-height:44px;cursor:pointer}.og-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.og-c{aspect-ratio:1;border:0;border-radius:12px;padding:0;background:linear-gradient(135deg,#2bb3a8,#0f8f88);color:#fff;font-size:34px;cursor:pointer;overflow:hidden;position:relative;font:inherit}.og-c .bk{display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-size:34px}.og-c img{width:100%;height:100%;object-fit:cover;display:block}.og-c.up{background:#fff4dc}.og-c.ok{outline:4px solid #f59f00}.og-info{display:flex;justify-content:space-around;font-weight:700;margin:6px 0}.og-win{background:#fff4dc;color:var(--green);border-radius:14px;padding:12px;margin:10px 0;display:none}.og-win.on{display:block}.og-win .btn{margin-top:8px}.og-note{font-size:12px;opacity:.8;margin-top:8px}.og-pz{width:100%;max-width:300px;margin:6px auto;display:block}.og-steps{display:flex;justify-content:center;gap:6px;margin:4px 0 8px}.og-steps i{width:26px;height:6px;border-radius:3px;background:rgba(255,255,255,.3)}.og-steps i.on{background:#f59f00}.og-opts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}.og-opts button{background:#fff4dc;color:var(--green);border:0;border-radius:12px;padding:10px 14px;font:inherit;font-weight:700;min-height:48px;cursor:pointer;font-size:16px}.og-opts button.sel{outline:3px solid #f59f00}.og-say{background:#fff4dc;color:var(--green);border-radius:12px;padding:8px 12px;margin:6px 0;font-weight:700}.og-bar{height:14px;background:rgba(255,255,255,.25);border-radius:8px;overflow:hidden;margin:10px 0}.og-bar>div{height:100%;width:0;background:#f59f00;transition:width 3s linear}.og-baba{width:56px;height:56px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-left:8px}.om-kids{background:#e8f7f5;border:2px dashed #2bb3a8;border-radius:16px;padding:12px}.om-kids>h3{background:linear-gradient(135deg,#0f8f88,#2bb3a8);color:#fff;border-radius:12px;padding:10px 14px;margin:0 0 6px}.om-kids>small{color:#0b5f5a}.om-kids .om-note{background:#fff;color:#0b5f5a}.om-kids .sbo-card{background:#fff;border:2px solid #bfe9e4}.om-kids .sbo-card{flex-direction:column}.om-kids .sbo-card img{width:100%;height:auto;min-height:0;aspect-ratio:1/1}.om-kids .sbo-price{color:#0f7f79}.om-kids .sbo-add{background:#14a39a}.om-kids .sbo-add.alt{background:#0b5f5a}.om-kids .om-step button{background:#14a39a}.om-kids .sbo-card-f{flex-direction:column;align-items:stretch;gap:6px}.om-kids .sbo-acts{justify-content:flex-start}.om-halfcard .sbo-card-f{flex-direction:column;align-items:stretch;gap:6px}.om-halfcard .sbo-price{white-space:nowrap}.om-halfcard .sbo-acts{justify-content:flex-end}.om-nav a.k{border-color:#2bb3a8;color:#0f7f79;font-weight:700;background:#e8f7f5}.om-hot{display:inline-block;background:none;border:0;border-radius:0;padding:0;color:#c62828;font-size:12px;font-weight:700;margin:0;vertical-align:middle;white-space:nowrap;line-height:1.5}.om-toy{display:inline-block;background:#fff3c4;color:#8a5a00;border-radius:10px;padding:2px 8px;font-size:12px;font-weight:700}.om-x{margin-top:6px}.om-x>summary{cursor:pointer;color:var(--green);font-weight:700;font-size:14px;padding:8px 0;min-height:36px}.om-x .sbo-chips{gap:4px;margin:2px 0}.om-x .sbo-chip{padding:3px 9px;font-size:12px;min-height:30px;line-height:1.4}.sbo-line .sbo-chips.om-ch .sbo-chip{padding:4px 10px;font-size:13px;min-height:32px}.om-sum{display:flex;justify-content:space-between;gap:10px;font-weight:700;margin:2px 0}.om-sum b{white-space:nowrap}.om-disc,.om-disc b{color:#0f7f79}.om-offer{display:block;background:#fff;border:2px solid #f0b429;border-radius:18px;overflow:hidden;padding:0;margin:0 0 12px;box-shadow:0 3px 14px rgba(16,61,59,.08)}.om-offer-img{position:relative;width:100%;height:auto;aspect-ratio:16/10;max-height:280px;overflow:hidden;background:var(--sand,#f6f1e7)}.om-offer-img img{width:100%;height:100%;object-fit:cover;object-position:center 45%;display:block;transition:transform .3s ease}.om-offer:hover .om-offer-img img{transform:scale(1.03)}.om-offer-tag{position:absolute;top:10px;right:10px;background:rgba(16,61,59,.92);color:#fff;border-radius:999px;padding:4px 12px;font-size:12px;font-weight:700;letter-spacing:.2px}.om-offer-b{padding:12px 14px 14px;display:flex;flex-direction:column;gap:6px}.om-offer-b>b{font-size:17px;line-height:1.35}.om-offer-b>p{margin:0;font-size:13px;line-height:1.7;color:var(--muted)}.om-offer-f{display:flex;align-items:center;gap:8px;margin-top:4px;flex-wrap:wrap}.om-offer-old{color:#9b8f7a;text-decoration:line-through;font-size:13px}.om-offer-save{background:#e6f6ee;color:#0f7f4f;border-radius:999px;padding:2px 8px;font-size:12px;font-weight:700}.om-offer-add{margin-right:auto;border:0;border-radius:12px;background:var(--orange);color:#fff;font:inherit;font-weight:800;font-size:16px;padding:10px 16px;min-height:44px;cursor:pointer}.om-offer-tog{display:flex;align-items:center;gap:6px;font-size:12.5px;color:var(--muted)}.om-offer-tog button{border:1px solid var(--hair);background:#fff;border-radius:999px;padding:5px 12px;font:inherit;font-size:12.5px;min-height:32px;cursor:pointer}.om-offer-tog button.on{background:var(--green);color:#fff;border-color:var(--green);font-weight:700}.om-offer-cont{margin:2px 0 4px;font-size:12.5px;color:var(--muted);line-height:1.6}.om-addr{background:linear-gradient(180deg,#fff7e3,#ffeec8);border:2px solid #f0a92e;border-radius:16px;padding:12px;margin:0 0 12px;box-shadow:0 2px 10px rgba(240,169,46,.22)}.om-addr>b{display:block;font-size:17px;margin:0 0 3px;color:#8a5300}.om-addr>small{display:block;color:#8a5300;font-size:12.5px;margin:0 0 8px;line-height:1.6;opacity:.9}.om-addr-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 8px}.om-addr-grid label{display:block;font-size:12px;font-weight:700;color:#8a5300}.om-addr-grid input{width:100%;box-sizing:border-box;border:1.5px solid #e8c07a;border-radius:12px;padding:10px 12px;font:inherit;min-height:48px;background:#fff;margin-top:4px}.om-addr-grid .full{grid-column:1 / -1}.om-addr-ok{width:100%;border:0;border-radius:12px;background:#f0a92e;color:#fff;font:inherit;font-weight:800;font-size:16px;min-height:50px;cursor:pointer}.om-addr-err{color:#b3261e;font-size:12.5px;margin:8px 0 0;display:none;font-weight:700}.om-addr-note{background:#fff3c4;color:#8a5300;border-radius:10px;padding:8px 10px;font-size:12.5px;line-height:1.65;margin:8px 0 0;display:none}@media(max-width:380px){.om-addr-grid{grid-template-columns:1fr}}@media(max-width:480px){.om-offer{margin:0 0 9px;border-radius:15px}.om-offer-img{aspect-ratio:16/9;max-height:168px}.om-offer-tag{top:8px;right:8px;padding:3px 10px;font-size:11px}.om-offer-b{padding:9px 12px 11px;gap:3px}.om-offer-b>b{font-size:15.5px;line-height:1.3}.om-offer-b>p{font-size:12px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.om-offer-f{margin-top:3px;gap:6px}.om-offer-old{font-size:11.5px}.om-offer-save{font-size:11px;padding:2px 7px}.om-offer-add{font-size:15px;padding:9px 14px;min-height:42px;border-radius:11px}.om-offer-tog{margin:0}.om-offer-tog button{min-height:28px;padding:3px 10px;font-size:12px}}.om-addr-done{display:flex;flex-direction:column;gap:6px;font-size:14px;line-height:1.6;color:#5a3a00}.om-addr-done>div{display:flex;gap:8px;align-items:center}.om-addr-done b{flex:1;min-width:0;font-size:15px;color:#3d2a00}.om-addr-done button{border:1px solid #e8c07a;background:#fff;color:#8a5300;border-radius:10px;padding:6px 12px;font:inherit;font-size:13px;min-height:36px;cursor:pointer;white-space:nowrap}.om-addr-tag{display:inline-block;align-self:flex-start;background:#f0a92e;color:#fff;border-radius:999px;padding:3px 10px;font-size:12px;font-weight:700}';
  var SECS=[{k:'pizza',id:'pizza',t:'بيتزا',s:'البيتزا حجم لارج 35 سم تكفي فردين او تلاتة · اختار وزود إضافات من «عرض الطلب»'},{k:'sandwich',id:'sand',t:'سندوتشات',s:'برجر وكريسبي فراخ',note:'🔥 ادفع 40 ج بس زيادة وخليها كومبو (بطاطس وحاجة ساقعة). اضغط «+ كومبو» على أي سندوتش.'},{k:'fries',id:'fries',t:'🍟 البطاطس',s:'سخنة ومقرمشة'},{k:'side',id:'side',t:'🧀 حاجات بتكمل بيها',s:'جنب طلبك'},{k:'drink',id:'drink',t:'🥤 المشروبات',s:'ساقعة'},{k:'kids',id:'kids',t:'🧸 ركن الكيدز',s:'أكل على قد الصغيرين',note:'كيدز ميل: أي صنف من هنا + عصير + لعبة بزيادة 35 ج.م بس'}];
  var ICON={f01:'🍟',f02:'🍟',f03:'🍗',sd01:'🧀',sd02:'🍗',sd04:'🍗',sd03:'🥖',d01:'🥤',d03:'🧃',d04:'💧',k01:'🍕',k02:'🍕',k03:'🍕',k04:'🍔',k05:'🍗',k06:'🌭',k07:'🍕'};
  var SAUCE=['x05','x06','x07','x08','x09','x14','x15','x16'],CHEESE=['x04','x17','x18'];
  function isH(e){return String(e).indexOf('hp')===0;}
  function isOffer(l){return /^of[0-9]+$/.test(String((l&&l.id)||''));}
  function mount(root,opt){
    opt=opt||{};
    var M,byId,extras,lines=[],keyN=0,busy=false,toastT,disc=null,discFor=-1,discT=0,dz=null,zoneCode='';
    var money=window.SB_MONEY,api=window.SB_API,errText=window.SB_ERR;
    function rebuild(){M=window.SB_MENU;byId={};M.forEach(function(m){byId[m.id]=m;});extras=M.filter(function(m){return m.kind==='extra'&&m.active!==false;});}
    rebuild();
    var CK2='sb-cart.v1',FK2='sb-form.v1',cartRestored=false;
    function saveCart(){try{if(!lines.length){localStorage.removeItem(CK2);return;}localStorage.setItem(CK2,JSON.stringify(lines.map(function(l){return {id:l.id,qty:l.qty,extras:(l.extras||[]).slice()};})));}catch(e){}}
    function loadCart(){try{var s=localStorage.getItem(CK2);if(!s)return [];var a=JSON.parse(s);if(!Array.isArray(a))return [];var out=[];a.forEach(function(l){if(!l||typeof l.id!=='string'||!byId[l.id]||byId[l.id].active===false)return;var q=+l.qty||1;if(q<1||q>20)q=1;var ex=Array.isArray(l.extras)?l.extras.filter(function(x){return byId[x]&&byId[x].active!==false;}):[];out.push({key:++keyN,id:l.id,qty:q,extras:ex});});return out;}catch(e){return [];}}
    function tryRestore(){if(cartRestored)return;if(!M||!M.length)return;if(lines.length)return;cartRestored=true;lines=loadCart();}
    function saveForm(){try{localStorage.setItem(FK2,JSON.stringify({n:$('f-name').value,p:$('f-phone').value,p2:$('f-phone2').value,a:$('f-addr').value,no:$('f-note').value}));}catch(e){}}
    function loadForm(){try{var v=JSON.parse(localStorage.getItem(FK2)||'null');if(!v)return;if(v.n)$('f-name').value=v.n;if(v.p)$('f-phone').value=v.p;if(v.p2)$('f-phone2').value=v.p2;if(v.a)$('f-addr').value=v.a;if(v.no)$('f-note').value=v.no;}catch(e){}}
    if(!document.getElementById('om-css')){var st=document.createElement('style');st.id='om-css';st.textContent=css;document.head.appendChild(st);}
    root.innerHTML='<div class="om-addr" id="om-addr"><b>📍 فين نوصل الطلب؟</b><small>اكتب عنوانك بالتفصيل وأكده — ده العنوان اللي الطلب هيتبعت عليه.</small><div id="om-addr-form"><div class="om-addr-grid"><label>الشارع<input id="om-addr-st" placeholder="اسم الشارع" autocomplete="address-line1"></label><label>رقم العمارة<input id="om-addr-bld" inputmode="numeric" placeholder="12" autocomplete="address-line2"></label><label>الدور<input id="om-addr-flr" placeholder="التالت / أرضي"></label><label>علامة مميزة (اختياري)<input id="om-addr-lm" placeholder="جنب صيدلية، فوق مسجد…"></label></div><button type="button" class="om-addr-ok" id="om-addr-ok">أكد العنوان</button><p class="om-addr-err" id="om-addr-err"></p></div><div class="om-addr-done" id="om-addr-done" style="display:none"><span class="om-addr-tag">الطلب هيتبعت على العنوان ده</span><div><b id="om-addr-val"></b><button type="button" id="om-addr-edit">تعديل</button></div><p class="om-addr-note" id="om-addr-old">العنوان ده متسجل بالشكل القديم. اضغط «تعديل» وقسّمه على الخانات.</p></div></div><div class="om-note om-closed" id="om-closed-top" style="display:none"></div><div id="om-nav" class="om-nav"></div><div id="om-secs"></div><div class="om-pad"></div>'
     +'<div class="om-bar" id="om-bar"><button type="button" id="om-open"></button></div><div class="om-toast" id="om-toast"></div>'
     +'<div class="om-sheet" id="om-sheet"><div><div class="om-sh"><h3 style="margin:0">طلبك</h3><button type="button" class="btn sec sm" id="om-back">↑ رجوع للأصناف</button> <button type="button" class="btn sec sm" id="om-close">إغلاق</button></div>'
     +'<div class="om-note om-closed" id="om-closed" style="display:none"></div><div id="om-cart"></div><p id="om-total" style="font-weight:700"></p>'
     +'<div class="sbo-form"><label>الاسم<input id="f-name" autocomplete="name"></label><label>رقم التليفون<input id="f-phone" inputmode="tel" dir="ltr" autocomplete="tel" placeholder="01xxxxxxxxx"></label><p class="err" id="f-phone-err" role="alert" style="display:none"></p><label>رقم تاني (اختياري)<input id="f-phone2" inputmode="tel" dir="ltr" autocomplete="tel" placeholder="01xxxxxxxxx"></label><p class="err" id="f-phone2-err" role="alert" style="display:none"></p><label>العنوان بالتفصيل<textarea id="f-addr" rows="2"></textarea></label><div id="f-loc"></div><label>ملاحظات<textarea id="f-note" rows="2"></textarea></label></div>'
     +'<button type="button" class="btn" id="send" disabled>إرسال الطلب</button><button type="button" class="btn sec" id="om-reconfirm" style="display:none">أكد بالسعر الجديد</button><p class="err" id="err" role="alert" style="display:none"></p><p class="muted" id="om-fee-note">مفيش دفع أونلاين من الصفحة. رسوم التوصيل والإجمالي النهائي بنأكدهم معاك قبل التنفيذ.</p></div></div>';
    var $=function(i){return document.getElementById(i);};
    var AK='sb-addr4.v1';
    function addrParts(){try{return JSON.parse(localStorage.getItem(AK)||'null');}catch(e){return null;}}
    function saveParts(p){try{if(p)localStorage.setItem(AK,JSON.stringify(p));else localStorage.removeItem(AK);}catch(e){}}
    function addrCompose(p){return p.st+(p.bld?'، عمارة '+p.bld:'')+(p.flr?'، الدور '+p.flr:'')+(p.lm?'، '+p.lm:'');}
    function addrDraw(){
      var f=$('f-addr');var v=((f&&f.value)||'').trim();var p=addrParts();var has=!!(p&&p.st);
      var done=has||v.length>=5;
      if($('om-addr-form'))$('om-addr-form').style.display=done?'none':'block';
      if($('om-addr-done'))$('om-addr-done').style.display=done?'flex':'none';
      if($('om-addr-val'))$('om-addr-val').textContent=has?addrCompose(p):v;
      if($('om-addr-old'))$('om-addr-old').style.display=(done&&!has)?'block':'none';
    }
    function addrWire(){
      var f=$('f-addr'),ok=$('om-addr-ok');
      if(!f||!ok)return;
      ok.addEventListener('click',function(){
        var p={st:($('om-addr-st').value||'').trim(),bld:($('om-addr-bld').value||'').trim(),flr:($('om-addr-flr').value||'').trim(),lm:($('om-addr-lm').value||'').trim()};
        var miss=[];if(p.st.length<2)miss.push('الشارع');if(!p.bld)miss.push('رقم العمارة');if(!p.flr)miss.push('الدور');
        var e=$('om-addr-err');
        if(miss.length){if(e){e.textContent='ناقص: '+miss.join('، ');e.style.display='block';}var m=$('om-addr-'+({['الشارع']:'st','رقم العمارة':'bld','الدور':'flr'}[miss[0]]||'st'));if(m)m.focus();return;}
        if(e)e.style.display='none';
        var line=addrCompose(p);
        saveParts(p);f.value=line;try{saveForm();}catch(x){}
        addrDraw();toast('تم تأكيد العنوان');try{validate();}catch(x){}
      });
      if($('om-addr-edit'))$('om-addr-edit').addEventListener('click',function(){
        var p=addrParts()||{st:'',bld:'',flr:'',lm:''};
        if(!p.st){var v=((f&&f.value)||'').trim();if(v)p.st=v;}
        $('om-addr-st').value=p.st||'';$('om-addr-bld').value=p.bld||'';$('om-addr-flr').value=p.flr||'';$('om-addr-lm').value=p.lm||'';
        if($('om-addr-form'))$('om-addr-form').style.display='block';
        if($('om-addr-done'))$('om-addr-done').style.display='none';
        if($('om-addr-err'))$('om-addr-err').style.display='none';
        $('om-addr-st').focus();
      });
      ['om-addr-st','om-addr-bld','om-addr-flr','om-addr-lm'].forEach(function(id){var el=$(id);if(el)el.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();ok.click();}});});
      f.addEventListener('input',function(){saveParts(null);addrDraw();});
      addrDraw();
    }
    function sbClosed(){var H=window.SB_HOURS,h;try{h=+new Intl.DateTimeFormat('en-GB',{timeZone:H.tz,hour:'numeric',hourCycle:'h23'}).format(new Date());}catch(e){return false;}var q=/[?&]sbhour=(\d+)/.exec(location.search);if(q)h=+q[1];return H.open>H.close?(h>=H.close&&h<H.open):(h>=H.close&&h<H.open);}
    function showClosed(){var c=sbClosed(),H=window.SB_HOURS;['om-closed','om-closed-top'].forEach(function(i){var e=$(i);if(!e)return;e.textContent=c?H.msg:'';e.style.whiteSpace='pre-line';e.style.display=c?'':'none';});try{validate();}catch(x){}return c;}
    function unit(l){return byId[l.id].price+(l.extras||[]).reduce(function(t,x){return t+byId[x].price;},0);}
    function total(){return lines.reduce(function(t,l){return t+unit(l)*l.qty;},0);}
    function count(){return lines.reduce(function(t,l){return t+l.qty;},0);}
    function qtyOf(id){return lines.filter(function(l){return l.id===id;}).reduce(function(t,l){return t+l.qty;},0);}
    function extrasFor(l){var k=byId[l.id].kind;var NUT=['x10','x11','x12','x13'];if(k==='pizza'){if(l.id==='p17')return extras.filter(function(x){return NUT.indexOf(x.id)>=0;});if(['p15','p18','p19'].indexOf(l.id)>=0)return [];return extras.filter(function(x){return NUT.indexOf(x.id)<0&&!isH(x.id);});}return (k==='sandwich'||k==='combo')?extras.filter(function(x){return SAUCE.indexOf(x.id)>=0;}):[];}
    function choicesFor(l){var k=byId[l.id].kind;return (k==='combo'?['c01','c03']:l.id==='f02'?['c11','c12']:l.id==='sd04'?['c13','c14','c15']:[]).map(function(i){return byId[i];}).filter(function(x){return x&&x.active!==false;});}
    function toast(t){var e=$('om-toast');e.textContent=t;e.style.display='block';clearTimeout(toastT);toastT=setTimeout(function(){e.style.display='none';},1600);}
    function card(m){
      var q=qtyOf(m.id),off=m.active===false;
      var pic=m.photo?'<img src="'+m.photo+'" alt="'+m.name+'" loading="lazy">':'<div class="sbo-ico" aria-hidden="true">'+(ICON[m.id]||'🍽️')+'</div>';
      var acts;
      var stepper=function(id,qq,lbl,attr){return qq>0?'<span class="om-step"><button type="button" aria-label="قلل" data-m="'+id+'">−</button><b>'+qq+'</b><button type="button" aria-label="زود" data-p="'+id+'">+</button></span>':'<button type="button" class="sbo-add" data-p="'+id+'"'+(attr||'')+'>'+(lbl||('+ '+money(byId[id].price)))+'</button>';};
      if(m.id==='f02')acts='<div class="sbo-acts"><button type="button" class="sbo-add sm" data-p="f02" data-x="c11">+ شيدر</button><button type="button" class="sbo-add sm" data-p="f02" data-x="c12">+ رانش</button></div>'+(q?'<small>في الطلب: '+q+'</small>':'');
      else if(m.kind==='kids'){var mm=byId['km0'+m.id.slice(2)];acts='<div class="sbo-acts">'+stepper(m.id,q)+(mm&&mm.active!==false?'<button type="button" class="sbo-add sm alt" data-p="'+mm.id+'">+ كيدز ميل '+money(mm.price)+(qtyOf(mm.id)?' ('+qtyOf(mm.id)+')':'')+'</button>':'')+'</div>';}
      else if(m.kind==='sandwich'){var cbm=byId['cb'+m.id.slice(1)];acts='<div class="sbo-acts">'+stepper(m.id,q)+(cbm&&cbm.active!==false?'<button type="button" class="sbo-add sm alt" data-p="'+cbm.id+'">+ كومبو +'+(cbm.price-m.price)+(qtyOf(cbm.id)?' ('+qtyOf(cbm.id)+')':'')+'</button>':'')+'</div>';}
      else if(m.id==='p23'){acts='<div class="sbo-acts">'+stepper(m.id,q,'اختار النصين',' data-open="1"')+(q?'<button type="button" class="sbo-add sm" data-open="1">اختار النصين</button>':'')+'</div>';}
      else acts=stepper(m.id,q);
      if(off)acts='<span class="om-out">مش متاح دلوقتي</span>';
      return '<div class="sbo-card'+(off?' om-off':'')+(m.id==='p23'?' om-halfcard':'')+'">'+pic+'<div class="sbo-card-b"><b>'+m.name+(m.hot?' <span class="om-hot">( بيتطلب كتير🔥)</span>':'')+'</b><p class="sbo-detail">'+m.detail+'</p>'+(m.kind==='kids'&&byId['km0'+m.id.slice(2)]?'<span class="om-toy">🎁 الكيدز ميل فيه عصير + لعبة</span>':'')+'<div class="sbo-card-f">'+(q>0||m.id==='p23'||m.id==='f02'?'<span class="sbo-price">'+(m.id==='p23'?'السعر حسب النصين':money(m.price))+'</span>':'')+acts+'</div></div></div>';
    }
    function renderMenu(){
      function ord(id){return id==='p23'?1:(id==='p15'||id==='p18'||id==='p19')?2:id==='p17'?3:0;}
      function items(s){var a=M.filter(function(m){return m.kind===s.k;});if(s.id==='pizza')a=a.slice().sort(function(x,y){return ord(x.id)-ord(y.id);});return a;}
      var secs=SECS.filter(function(s){return items(s).length;});
      $('om-nav').innerHTML=secs.map(function(s){return '<a'+(s.k==='kids'?' class="k"':'')+' href="#om-'+s.id+'">'+s.t+'</a>';}).join('');
      $('om-secs').innerHTML=secs.map(function(s){return '<section class="om-sec'+(s.k==='kids'?' om-kids':'')+'" id="om-'+s.id+'"><h3>'+s.t+'</h3><small>'+s.s+'</small>'+(s.note?'<p class="om-note">'+s.note+'</p>':'')+'<div class="sbo-grid">'+items(s).map(card).join('')+'</div></section>';}).join('');
    }
    function defaultsFor(id,x){var k=byId[id].kind;if(x)return [x];if(k==='combo')return ['c01'];if(id==='f02')return ['c11'];if(id==='sd04')return ['c13'];return [];}
    function sig(l){return l.id+'|'+(l.extras||[]).slice().sort().join(',');}
    function merge(){var seen={},out=[];lines.forEach(function(l){var s=sig(l);if(seen[s]){seen[s].qty=Math.min(20,seen[s].qty+l.qty);}else{seen[s]=l;out.push(l);}});lines=out;}
    function add(id,x){if(!byId[id]||byId[id].active===false){toast('الصنف ده مش متاح دلوقتي');return;}lines.push({key:++keyN,id:id,qty:1,extras:defaultsFor(id,x)});merge();toast('اتضاف: '+byId[id].name);renderAll();}
    function dec(id){for(var i=lines.length-1;i>=0;i--){if(lines[i].id===id){if(lines[i].qty>1)lines[i].qty--;else lines.splice(i,1);break;}}renderAll();}
    var openK={};
    function patch(k,f){var l=lines.filter(function(x){return x.key===k;})[0];if(!l)return;var nk=k;if(l.qty>1){l.qty--;nk=++keyN;var c={key:nk,id:l.id,qty:1,extras:(l.extras||[]).slice()};lines.push(c);l=c;}f(l);openK[nk]=true;merge();renderAll(true);}
    function qtyPatch(k,d){var l=lines.filter(function(x){return x.key===k;})[0];if(!l)return;l.qty=Math.min(20,l.qty+d);renderAll();}
    function discAmt(){return (disc&&disc.available&&discFor===total())?(+disc.discount_egp||0):0;}
    function zonesOn(){return !!(dz&&dz.enabled);}
    function zoneOf(code){if(!dz||!dz.zones)return null;for(var i=0;i<dz.zones.length;i++){if(dz.zones[i].code===code)return dz.zones[i];}return null;}
    function zoneFee(){var z=zoneOf(zoneCode);return (zonesOn()&&z&&z.online)?(+z.fee||0):0;}
    function payable(){return total()-discAmt()+zoneFee();}
    function renderTotals(){
      var el=$('om-total'),t=total(),d=discAmt();
      if(!el)return;
      if(!lines.length){el.innerHTML='';return;}
      var h='<div class="om-sum"><span>إجمالي الأصناف</span><b>'+money(t)+'</b></div>';
      if(d>0){
        h+='<div class="om-sum om-disc"><span>خصم '+(disc.percent||25)+'% (أول أوردر في اليوم)</span><b>−'+money(d)+'</b></div>';
      } else if(disc && disc.available===false && disc.day_taken){
        h+='<p class="om-note om-disc-used">الخصم ده لأول أوردر في اليوم بس — الرقم ده أخد خصمه النهاردة، والخصم بيرجع تاني بكرة.</p>';
      }
      if(zonesOn()){
        var z=zoneOf(zoneCode);
        h+='<div class="om-zone"><div class="om-zone-t">منطقة التوصيل</div><div class="om-zones">'+dz.zones.map(function(x){var on=x.code===zoneCode;return '<button type="button" class="sbo-chip'+(on?' on':'')+'" data-zone="'+x.code+'">'+x.label+(x.online?' · '+x.fee+' ج':'')+'</button>';}).join('')+'</div>';
        if(z&&z.online)h+='<div class="om-sum"><span>رسوم التوصيل</span><b>'+money(z.fee)+'</b></div>';
        if(z&&!z.online)h+='<p class="om-note">التوصيل بره المدينة بالاتفاق على واتساب. كلمنا وهنحدد الرسوم معاك.</p>';
        if(z&&z.online&&t<z.min)h+='<p class="om-note" style="color:#b3261e">أقل أوردر للمنطقة دي '+money(z.min)+' جنيه قبل رسوم التوصيل.</p>';
        if(!z)h+='<p class="om-note">اختار منطقة التوصيل عشان نكمل.</p>';
        h+='</div>';
        if(z&&z.online)h+='<div class="om-sum" style="font-size:16px"><span>الإجمالي</span><b>'+money(payable())+'</b></div>';
      } else {
        if(d>0)h+='<div class="om-sum"><span>الإجمالي بعد الخصم</span><b>'+money(t-d)+'</b></div>';
        h+='<div class="om-sum"><small class="muted">بدون رسوم التوصيل</small></div>';
      }
      el.innerHTML=h;
    }
    function loadZones(){
      api.deliveryConfig().then(function(c){
        dz=c||null;renderTotals();
        var st=document.getElementById('om-zone-css');
        if(dz&&dz.enabled&&!st){var s=document.createElement('style');s.id='om-zone-css';s.textContent='.om-zone{margin:8px 0 6px;padding:10px;border:1px solid var(--hair);border-radius:12px;background:#fff}.om-zone-t{font-size:13px;font-weight:700;margin-bottom:6px}.om-zones{display:flex;flex-wrap:wrap;gap:6px}.om-zones .sbo-chip{cursor:pointer;font:inherit;min-height:36px;line-height:1.4;text-align:right}.om-zone .om-note{margin:6px 0 0}.om-disc-used{margin:6px 0 0;padding:8px 10px;border-radius:10px;background:#fff7e6;border:1px solid #f0d9a8;font-size:13px;line-height:1.5;color:#7a5b12}';document.head.appendChild(s);}
        var nt=document.getElementById('om-fee-note');
        if(nt)nt.textContent=(dz&&dz.enabled)?'رسوم التوصيل بتتحدد حسب المنطقة اللي تختارها فوق، والدفع كاش للمندوب.':'مفيش دفع أونلاين من الصفحة. رسوم التوصيل والإجمالي النهائي بنأكدهم معاك قبل التنفيذ.';
        validate();
      }).catch(function(){dz=null;});
    }
    function refreshDisc(){
      if(!lines.length){disc=null;discFor=-1;return;}
      var ph=(($('f-phone')||{}).value||'').replace(/[^0-9]/g,'');clearTimeout(discT);
      if(ph.length<11){disc=null;discFor=-1;renderTotals();renderBar();return;}
      var t=total();
      discT=setTimeout(function(){
        api.discount(t,ph).then(function(r){disc=r;discFor=t;renderTotals();renderBar();}).catch(function(){disc=null;discFor=-1;renderTotals();renderBar();});
      },180);
    }
    function comboRow(l){if(isOffer(l))return '';var m=byId[l.id];if(m.kind==='sandwich'){var c=byId['cb'+l.id.slice(1)];if(!c||c.active===false)return '';return '<div class="sbo-chips om-cb"><label class="sbo-chip"><input type="checkbox" data-cb="'+l.key+'">خليها كومبو +'+(c.price-m.price)+' (بطاطس وحاجة ساقعة)</label></div>';}
      if(m.kind==='combo'){var sm=byId['s'+l.id.slice(2)];return '<div class="sbo-chips om-cb"><label class="sbo-chip on"><input type="checkbox" checked data-cb="'+l.key+'">كومبو (بطاطس وحاجة ساقعة)'+(sm?' +'+(m.price-sm.price):'')+'</label></div>';}return '';}
    function cheeseRow(l,ex){var cs=ex.filter(function(x){return CHEESE.indexOf(x.id)>=0;});if(!cs.length)return '';return '<div class="sbo-pick">إضافة جبن (اختيار واحد)</div><div class="sbo-chips">'+cs.map(function(x){var on=(l.extras||[]).indexOf(x.id)>=0;return '<label class="sbo-chip'+(on?' on':'')+'"><input type="checkbox" '+(on?'checked':'')+' data-cx="'+l.key+'" data-x="'+x.id+'">'+x.name.replace(/^إضافة جبن /,'')+' +'+x.price+'</label>';}).join('')+'</div>';}
    function halvesRow(l){if(l.id!=='p23')return '';var hs=(l.extras||[]).filter(isH),opts=extras.filter(function(x){return isH(x.id);});
      function sel(i){var v=hs[i]||'';return '<select data-hs="'+l.key+'" data-i="'+i+'"'+(i===1&&!hs[0]?' disabled':'')+' style="width:100%;min-height:44px;border:1px solid var(--hair);border-radius:10px;padding:0 10px;font:inherit;background:#fff"><option value="">'+(i?'النص التاني':'النص الأول')+': اختار البيتزا</option>'+opts.map(function(x){return '<option value="'+x.id+'"'+(x.id===v?' selected':'')+'>'+x.name.replace(/^نص: /,'')+'</option>';}).join('')+'</select>';}
      return '<div class="sbo-pick">اختار نصين (أي بيتزا)</div><div style="display:grid;gap:8px;margin:6px 0">'+sel(0)+sel(1)+'</div>'+(hs.length<2?'<p class="om-note" style="color:#b3261e">لازم تختار النصين عشان تكمل الطلب</p>':'');}
    function halvesOk(){return lines.every(function(l){return l.id!=='p23'||(l.extras||[]).filter(isH).length===2;});}
    function renderCart(){
      var el=$('om-cart');
      if(!lines.length){el.innerHTML='<p class="muted">لسه مفيش أصناف. اضغط + على أي صنف.</p>';}
      else el.innerHTML=lines.map(function(l){var ch=choicesFor(l),ex=extrasFor(l);return '<div class="sbo-line"><div class="sbo-line-h"><b>'+byId[l.id].name+'</b><span>'+money(unit(l)*l.qty)+'</span></div>'+(isOffer(l)?'<p class="om-offer-cont">'+byId[l.id].detail+'</p>':'')+(byId[l.id].kind==='kidsmeal'?'<span class="om-toy">🎁 معاها عصير + لعبة</span>':'')
       +'<div class="sbo-step"><button type="button" aria-label="قلل" data-lq="'+l.key+'" data-d="-1">−</button><b>'+l.qty+'</b><button type="button" aria-label="زود" data-lq="'+l.key+'" data-d="1">+</button></div>'
       +(ch.length?'<div class="sbo-pick">'+((l.id==='f02'||l.id==='sd04')?'اختار الصوص':'اختار المشروب')+'</div><div class="sbo-chips om-ch">'+ch.map(function(x){var on=(l.extras||[]).indexOf(x.id)>=0;return '<label class="sbo-chip'+(on?' on':'')+'"><input type="radio" name="ch'+l.key+'" '+(on?'checked':'')+' data-ch="'+l.key+'" data-x="'+x.id+'">'+x.name.replace(/^(مشروب|صوص): /,'')+'</label>';}).join('')+'</div>':'')
       +comboRow(l)+halvesRow(l)+(ex.length?'<details class="om-x" data-ok="'+l.key+'"'+((l.extras||[]).some(function(e){return byId[e]&&byId[e].kind==='extra'&&!isH(e);})||openK[l.key]?' open':'')+'><summary>إضافات'+((l.extras||[]).filter(function(e){return byId[e]&&byId[e].kind==='extra'&&!isH(e);}).length?' ('+(l.extras||[]).filter(function(e){return byId[e]&&byId[e].kind==='extra'&&!isH(e);}).length+')':'')+'</summary>'+cheeseRow(l,ex)+'<div class="sbo-chips">'+ex.filter(function(x){return CHEESE.indexOf(x.id)<0;}).map(function(x){var on=(l.extras||[]).indexOf(x.id)>=0;return '<label class="sbo-chip'+(on?' on':'')+'"><input type="checkbox" '+(on?'checked':'')+' data-tx="'+l.key+'" data-x="'+x.id+'">'+x.name+' +'+x.price+'</label>';}).join('')+'</div></details>':'')+'</div>';}).join('');
      renderTotals();refreshDisc();
      validate();
    }
    function renderBar(){var b=$('om-bar');b.style.display=lines.length?'block':'none';$('om-open').innerHTML='<span>عرض الطلب <span class="c">'+count()+'</span></span><span>'+money(payable())+'</span>';}
    function renderAll(keepScroll){
      saveCart();var y=window.scrollY;renderMenu();renderCart();renderBar();if(keepScroll!==undefined||true)window.scrollTo(0,y);
    }
    function normPhone(v){v=String(v==null?'':v).replace(/[\u0660-\u0669]/g,function(d){return d.charCodeAt(0)-1632;}).replace(/[\u06F0-\u06F9]/g,function(d){return d.charCodeAt(0)-1776;}).replace(/[^0-9+]/g,'');if(/^\+20/.test(v))v='0'+v.slice(3);else if(/^0020/.test(v))v='0'+v.slice(4);else if(/^20/.test(v)&&v.length===12)v='0'+v.slice(2);return v;}
    function phoneOk(v){return /^01[0125][0-9]{8}$/.test(v);}
    function phoneErr(id,msg){var e=$(id);if(!e)return;e.textContent=msg||'';e.style.display=msg?'':'none';}
    function validate(){
      var name=$('f-name').value,phone=normPhone($('f-phone').value),phone2=normPhone($('f-phone2').value),addr=$('f-addr').value;
      var bad1=phone.length>0&&!phoneOk(phone),bad2=phone2.length>0&&!phoneOk(phone2);
      phoneErr('f-phone-err',bad1?'رقم التليفون مش صح. اكتبه 11 رقم يبدأ بـ 01: 010 أو 011 أو 012 أو 015.':'');
      phoneErr('f-phone2-err',bad2?'الرقم التاني مش صح. اكتبه 11 رقم يبدأ بـ 01، أو سيب الخانة فاضية.':'');
      var z=zoneOf(zoneCode),zoneOk=!zonesOn()||(z&&z.online&&total()>=z.min);
      var ready=lines.length>0&&name.trim().length>0&&phoneOk(phone)&&(phone2.length===0||phoneOk(phone2))&&addr.trim().length>=5&&halvesOk()&&!busy&&!sbClosed()&&zoneOk;
      var b=$('send');b.disabled=!ready;b.textContent=busy?'بيتبعت...':(sbClosed()?'المطعم مقفول دلوقتي':'إرسال الطلب');
    }
    function openHalf(){openSheet();var hs=$('om-cart').querySelector('select[data-hs]');if(hs)hs.scrollIntoView({block:'center'});}
    function openSheet(){showClosed();refreshDisc();var pr=document.elementFromPoint(Math.round(window.innerWidth/2),6);var tp=pr?Math.max(0,Math.min(pr.getBoundingClientRect().bottom,window.innerHeight*0.35)):0;$('om-sheet').style.setProperty('--om-top',Math.round(tp+8)+'px');$('om-sheet').classList.add('on');}
    root.addEventListener('click',function(e){
      var t=e.target.closest('button');if(!t)return;
      if(t.dataset.p){add(t.dataset.p,t.dataset.x);if(t.dataset.open)openHalf();}
      else if(t.dataset.open){openHalf();}
      else if(t.dataset.m){dec(t.dataset.m);}
      else if(t.dataset.lq){var k=+t.dataset.lq,d=+t.dataset.d;var l=lines.filter(function(x){return x.key===k;})[0];if(!l)return;if(l.qty+d<1){lines=lines.filter(function(x){return x.key!==k;});renderAll();}else qtyPatch(k,d);}
      else if(t.id==='om-open'){openSheet();}
      else if(t.id==='om-close'){$('om-sheet').classList.remove('on');}
      else if(t.id==='om-back'){$('om-sheet').classList.remove('on');var rr=$('om-root');if(rr)rr.scrollIntoView({block:'start',behavior:'smooth'});}
    });
    root.addEventListener('toggle',function(e){var d=e.target;if(d.dataset&&d.dataset.ok){openK[d.dataset.ok]=d.open;}},true);
    root.addEventListener('change',function(e){
      var t=e.target;
      if(t.dataset.ch){var k=+t.dataset.ch,x=t.dataset.x;patch(k,function(l){l.extras=(l.extras||[]).filter(function(e2){return byId[e2]&&byId[e2].kind!=='choice';}).concat([x]);return l;});}
      else if(t.dataset.cb){var k3=+t.dataset.cb;patch(k3,function(l){var m=byId[l.id];if(m.kind==='sandwich'){var c='cb'+l.id.slice(1);if(!byId[c]||byId[c].active===false){toast('الكومبو مش متاح دلوقتي');return l;}l.id=c;l.extras=(l.extras||[]).filter(function(e){return SAUCE.indexOf(e)>=0;}).concat(['c01']);}else if(m.kind==='combo'&&byId['s'+l.id.slice(2)]){l.id='s'+l.id.slice(2);l.extras=(l.extras||[]).filter(function(e){return SAUCE.indexOf(e)>=0;});}return l;});}
      else if(t.dataset.cx){var k5=+t.dataset.cx,x5=t.dataset.x;patch(k5,function(l){var a=l.extras||[],had=a.indexOf(x5)>=0;a=a.filter(function(e){return CHEESE.indexOf(e)<0;});l.extras=had?a:a.concat([x5]);return l;});}
      else if(t.dataset.hs){var k4=+t.dataset.hs,i4=+t.dataset.i,v4=t.value;patch(k4,function(l){var a=l.extras||[],hs=a.filter(isH),rest=a.filter(function(e){return !isH(e);});hs[i4]=v4;hs=hs.filter(Boolean);if(i4===0&&!v4)hs=[];l.extras=rest.concat(hs);return l;});}
      else if(t.dataset.tx){var k2=+t.dataset.tx,x2=t.dataset.x;patch(k2,function(l){var a=l.extras||[];l.extras=a.indexOf(x2)>=0?a.filter(function(v){return v!==x2;}):a.concat([x2]);return l;});}
    });
    ['f-name','f-phone','f-phone2','f-addr'].forEach(function(i){$(i).addEventListener('input',function(){validate();if(i==='f-phone')refreshDisc();});});
    $('om-total').addEventListener('click',function(e){var t=e.target.closest?e.target.closest('[data-zone]'):null;if(!t)return;zoneCode=t.getAttribute('data-zone');renderTotals();renderBar();validate();});
    loadZones();
    $('om-sheet').addEventListener('click',function(e){if(e.target===this)this.classList.remove('on');});
    var pendingTotal=null;
    function submitOrder(expected){
      var err=$('err'),rc=$('om-reconfirm');
      if(err)err.style.display='none';
      if(rc)rc.style.display='none';
      busy=true;validate();
      var ph=normPhone($('f-phone').value),ph2=normPhone($('f-phone2').value);
      if(!phoneOk(ph)||(ph2&&!phoneOk(ph2))){busy=false;validate();return;}
      $('f-phone').value=ph;if(ph2)$('f-phone2').value=ph2;
      api.placeOrder({name:$('f-name').value,phone:ph,phone2:ph2||'',address:$('f-addr').value,note:$('f-note').value,loc:(window.SB_LOC&&SB_LOC.get())||null,expected_total:expected,zone:(zonesOn()?zoneCode:null),items:lines.map(function(l){return {id:l.id,qty:l.qty,extras:l.extras};})})
      .then(function(r){try{window.SB_LOC&&SB_LOC.clear();}catch(x){}var tok=(r&&typeof r==='object')?r.token:r;pendingTotal=null;lines=[];busy=false;disc=null;discFor=-1;$('om-sheet').classList.remove('on');renderAll();if(opt.onPlaced)opt.onPlaced(tok,r);})
      .catch(function(e){
        var m=String((e&&e.message)||e),pc=/price_changed\|(\d+)\|(\d+)\|(\d+)\|(\d+)/.exec(m);
        if(pc){
          var nw=+pc[4];pendingTotal=nw;
          err.textContent='السعر اتغير: '+(nw<expected?'الخصم بقى متاح ليك':'الخصم اتملى قبلك النهاردة')+'، الإجمالي بقى '+money(nw)+' جنيه بدل '+money(expected)+'. لو موافق اضغط «أكد بالسعر الجديد».';
          err.style.display='';if(rc)rc.style.display='';busy=false;validate();return;
        }
        err.textContent=/choose zone/.test(m)?'اختار منطقة التوصيل الأول.':/min_order/.test(m)?'أقل أوردر للمنطقة دي أكبر من كده. زوّد صنف أو غيّر المنطقة.':/zone offline/.test(m)?'التوصيل بره المدينة بالاتفاق على واتساب. كلمنا.':/closed/.test(m)?window.SB_HOURS.msg:/unknown item/.test(m)?'فيه صنف في طلبك مش متاح دلوقتي. حدّث الصفحة وجرّب تاني.':errText(e);
        err.style.display='';busy=false;validate();
      });
    }
    $('send').addEventListener('click',function(){
      if(!navigator.onLine){busy=false;var en=$('err');if(en){en.textContent='محتاج نت عشان تبعت الطلب. جرّب تاني أول ما النت يرجع.';en.style.display='';}validate();return;}
      if(showClosed()){var cn=$('om-closed');if(cn&&cn.scrollIntoView)cn.scrollIntoView({block:'center'});}
      submitOrder(payable());
    });
    var rcb=$('om-reconfirm');
    if(rcb)rcb.addEventListener('click',function(){if(pendingTotal!=null)submitOrder(pendingTotal);});
    tryRestore();loadForm();addrWire();try{window.SB_LOC&&SB_LOC.mount($('f-loc'));}catch(x){}showClosed();renderAll();
    if(lines.length)toast('رجّعنا طلبك اللي كنت بتعمله');
    ['f-name','f-phone','f-phone2','f-addr','f-note'].forEach(function(i){var e=$(i);if(e)e.addEventListener('input',saveForm);});
    window.SB_MENU_LOAD&&window.SB_MENU_LOAD().then(function(ch){if(!ch)return;rebuild();tryRestore();var n0=lines.length;lines=lines.filter(function(l){return byId[l.id]&&byId[l.id].active!==false;}).map(function(l){l.extras=(l.extras||[]).filter(function(x){return byId[x]&&byId[x].active!==false;});return l;});if(lines.length<n0)toast('اتشال من طلبك صنف مش متاح دلوقتي');renderAll();});
    var offerSauce='of3';
    function offerBefore(id){var map={of1:['s05','f01','d01'],of2:['s05','s03','f01','d01','d01'],of3:['p08','p03','f02','d01','d01'],of4:['p08','p03','f02','d01','d01']};
      var a=map[id]||[],t=0,i;for(i=0;i<a.length;i++){var mm=byId[a[i]];if(!mm)return 0;t+=mm.price;}return t;}
    function offerTitle(m){return m.name.replace(/\s*\(صوص[^)]*\)\s*$/,'');}
    function offerCard(m,tog){
      if(!m)return '';
      var before=offerBefore(m.id),save=before>m.price?('<span class="om-offer-old">'+money(before)+'</span><span class="om-offer-save">توفر '+money(before-m.price)+'</span>'):'';
      return '<div class="om-offer"><div class="om-offer-img">'+(m.photo?'<img src="'+m.photo+'" alt="'+m.name+'" loading="lazy">':'')+'<span class="om-offer-tag">كومبو</span></div><div class="om-offer-b"><b>'+offerTitle(m)+'</b><p>'+m.detail+'</p>'+(tog||'')+'<div class="om-offer-f">'+save+'<button type="button" class="om-offer-add" data-p="'+m.id+'">+ '+money(m.price)+'</button></div></div></div>';
    }
    function pickOffer(id){
      if(byId&&byId[id])return byId[id];
      var s=(window.SB_OFFERS_SEED||[]).filter(function(m){return m.id===id;})[0];
      return s||null;
    }
    function paintOffers(el){
      if(!el)return;
      var h='',o1=pickOffer('of1'),o2=pickOffer('of2'),o3=pickOffer('of3'),o4=pickOffer('of4');
      if(o1&&o1.active!==false)h+=offerCard(o1,'');
      if(o2&&o2.active!==false)h+=offerCard(o2,'');
      var use=(offerSauce==='of4'&&o4&&o4.active!==false)?'of4':'of3';
      if(o3&&o3.active!==false){
        h+=offerCard(pickOffer(use),'<div class="om-offer-tog"><span>الصوص:</span><button type="button" data-ofs="of3" class="'+(use==='of3'?'on':'')+'">شيدر</button><button type="button" data-ofs="of4" class="'+(use==='of4'?'on':'')+'">رانش</button></div>');
      }
      el.innerHTML=h;
      var sec=el.parentNode;
      if(sec&&sec.id==='offers')sec.style.display=h?'':'none';
    }
    function wireOffers(el){
      if(!el||el.getAttribute('data-wired'))return;
      el.setAttribute('data-wired','1');
      el.addEventListener('click',function(e){
        var t=e.target.closest?e.target.closest('button'):null;if(!t)return;
        var ofs=t.getAttribute('data-ofs');
        if(ofs){offerSauce=ofs;paintOffers(el);return;}
        var pid=t.getAttribute('data-p');
        if(pid){add(pid);}
      });
    }
    return {lines:function(){return lines;},offers:function(el){paintOffers(el);wireOffers(el);}};
  }
  var live=null;
  return {mount:function(root,opt){live=mount(root,opt);return live;},offers:function(el){if(live&&live.offers)live.offers(el);}};
})();
