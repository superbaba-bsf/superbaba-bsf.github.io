/* Super Baba: plays Quran 35:2 once per session when the site opens. Recitation: Mishary Alafasy (everyayah.com). */
(function(){
  var SRC='https://oyrebngeqxfkiczsltru.supabase.co/storage/v1/object/public/menu/quran-35-2.mp3';
  var DONE='sbq_done',MUTE='sbq_muted';
  var a=new Audio();a.preload='auto';a.src=SRC;
  var done=false,started=false,btn;
  function get(k){try{return sessionStorage.getItem(k)==='1';}catch(e){return false;}}
  function set(k,v){try{sessionStorage.setItem(k,v?'1':'0');}catch(e){}}
  done=get(DONE);a.muted=get(MUTE);
  var EV=['pointerup','click','touchend','keydown','scroll','wheel'];
  function unbind(){EV.forEach(function(n){document.removeEventListener(n,tryPlay,true);});}
  function ui(){
    if(!btn)return;
    var m=a.muted;
    btn.textContent=m?'🔇':'🔊';
    btn.setAttribute('aria-label',m?'تشغيل الصوت':'كتم الصوت');
    btn.title=m?'تشغيل الصوت':'كتم الصوت';
  }
  function tryPlay(){
    if(done||started)return;
    started=true;
    var p;try{p=a.play();}catch(e){started=false;return;}
    if(p&&p.catch)p.catch(function(){started=false;});
  }
  a.addEventListener('playing',function(){done=true;set(DONE,true);unbind();ui();});
  a.addEventListener('ended',function(){started=false;ui();});
  document.addEventListener('visibilitychange',function(){if(document.hidden&&!a.paused)a.pause();});
  function mount(){
    btn=document.createElement('button');btn.type='button';btn.className='sbq-btn';
    var st=document.createElement('style');
    st.textContent='.sbq-btn{position:fixed;top:74px;left:10px;z-index:30;width:40px;height:40px;border-radius:50%;border:0;background:rgba(15,60,58,.92);color:#fff;font-size:20px;line-height:40px;padding:0;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3)}';
    document.head.appendChild(st);
    btn.addEventListener('click',function(e){
      e.stopPropagation();
      if(a.paused){a.muted=false;set(MUTE,false);a.currentTime=0;started=true;var p=a.play();if(p&&p.catch)p.catch(function(){started=false;});}
      else{a.muted=!a.muted;set(MUTE,a.muted);}
      ui();
    });
    document.body.appendChild(btn);ui();
  }
  if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
  if(!done){
    tryPlay();
    if(!done)EV.forEach(function(n){document.addEventListener(n,tryPlay,{capture:true,passive:true});});
  }
})();
