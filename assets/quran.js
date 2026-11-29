/* Super Baba: plays the basmala + Quran 35:2 once per session when the site opens. Recitation: Muhammad Siddiq Al-Minshawi (murattal), files from everyayah.com, unaltered. */
(function(){
  var BASE='https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/';
  var A1,A2;try{A1=new Audio();A2=new Audio();}catch(e){A1={},A2={};}
  try{document.documentElement.setAttribute('data-sbq','4');}catch(e){}
  try{A1.preload='auto';A2.preload='auto';}catch(e){}
  A1.src=BASE+'quran-basmala-minshawi.mp3';A2.src=BASE+'quran-35-2-minshawi.mp3';
  var DONE='sbq_done',MUTE='sbq_muted';
  var done=false,started=false,btn;
  function get(k){try{return sessionStorage.getItem(k)==='1';}catch(e){return false;}}
  function set(k,v){try{sessionStorage.setItem(k,v?'1':'0');}catch(e){}}
  done=get(DONE);A1.muted=A2.muted=get(MUTE);
  
  function playing(){return A1.paused===false||A2.paused===false;}
  var EV=['pointerup','click','touchend','keydown','scroll','wheel'];
  function unbind(){EV.forEach(function(n){document.removeEventListener(n,tryPlay,true);});}
  function ui(){
    if(!btn)return;
    var m=A1.muted;
    btn.textContent=(m?'🔇':'🔊')+' تلاوة القرآن'+(m?' (مكتومة)':'');
    btn.setAttribute('aria-label',m?'تشغيل الصوت':'كتم الصوت');
    btn.title=m?'تشغيل الصوت':'كتم الصوت';
  }
  function go(){
    A1.currentTime=0;A2.currentTime=0;started=true;
    var p;try{p=A1.play();}catch(e){started=false;return;}
    if(p&&p.catch)p.catch(function(){started=false;});
  }
  function tryPlay(){if(done||started)return;go();}
  A1.addEventListener('playing',function(){done=true;set(DONE,true);unbind();ui();});
  A1.addEventListener('ended',function(){var p=A2.play();if(p&&p.catch)p.catch(function(){started=false;});});
  A2.addEventListener('ended',function(){started=false;ui();});
  document.addEventListener('visibilitychange',function(){if(document.hidden){A1.pause();A2.pause();}});
  function mount(){
    btn=document.createElement('button');btn.type='button';btn.className='sbq-btn';
    var st=document.createElement('style');
    st.textContent='.sbq-btn{display:inline-flex;align-items:center;gap:6px;margin:10px 0 0;min-height:44px;padding:8px 16px;border-radius:24px;border:2px solid #0f3c3a;background:#0f3c3a;color:#fff;font:700 16px/1.2 inherit;font-family:inherit;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.25)}.sbq-btn.sbq-fix{position:fixed;top:150px;left:10px;z-index:2147483000;margin:0}';
    document.head.appendChild(st);
    btn.addEventListener('click',function(e){
      e.stopPropagation();
      if(!playing()){A1.muted=A2.muted=false;set(MUTE,false);go();}
      else{var m=!A1.muted;A1.muted=A2.muted=m;set(MUTE,m);}
      ui();
    });
    var h=document.querySelector('header.card')||document.querySelector('header');
    if(h){var w=document.createElement('div');w.style.cssText='margin-top:6px';w.appendChild(btn);h.appendChild(w);}else{btn.className+=' sbq-fix';document.body.appendChild(btn);}
    ui();
  }
  if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
  if(!done){
    tryPlay();
    if(!done)EV.forEach(function(n){document.addEventListener(n,tryPlay,{capture:true,passive:true});});
  }
})();
