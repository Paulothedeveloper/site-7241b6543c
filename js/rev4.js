/* Revisão 4: divisores, texturas, contadores, transição de página, indicador do menu, âncoras. Tudo pausa fora da tela e respeita reduced-motion. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var root=document.documentElement;

/* ---------- divisores entre seções, textura, número grande, forma ---------- */
var WORDS=['FILME','FOTO','PODCAST','IA','ESTÚDIO','SOM','PORTAL','EDIÇÃO','COR','ROTEIRO','VOZ','CÂMERA','LUZ','AÇÃO'];
function words(i){var a=[];for(var k=0;k<8;k++)a.push(WORDS[(i*3+k)%WORDS.length]);return a}
function marquee(i){var w=words(i).join('  /  ')+'  /  ';return '<div class="dv dv-mq'+(i%2?' rev':'')+'" aria-hidden="true"><div class="dv-t"><span>'+w+'</span><span>'+w+'</span></div></div>'}
function film(i){var f='';for(var k=0;k<16;k++)f+='<span class="mono">FR '+String(i*40+k*3+1).padStart(3,'0')+'</span>';return '<div class="dv dv-film" aria-hidden="true"><div class="dv-t">'+f+f+'</div></div>'}
function wave(){return '<div class="dv dv-wave" aria-hidden="true"><div class="dv-t"></div></div>'}
function slate(i){var s='CENA '+String(i+1).padStart(2,'0')+'  /  TAKE '+String((i*2)%5+1).padStart(2,'0')+'  /  00:0'+(i%6)+':1'+(i%9)+':08  /  ';return '<div class="dv dv-slate" aria-hidden="true"><div class="dv-st"></div><p class="mono">'+s+s+s+'</p></div>'}
var MAKERS=[marquee,film,wave,slate];
var DECO=['mira','circle','tc','mira'];
var MIRA='<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="4"/><path d="M50 4v30M50 66v30M4 50h30M66 50h30"/></svg>';
$$('.page').forEach(function(pg){
  var secs=$$('section.band',pg),dv=0;
  secs.forEach(function(s,i){
    var lb=$('.label b',s),num=lb&&/^\d+$/.test(lb.textContent.trim())?lb.textContent.trim():'';
    var nums=s.classList.contains('nums');
    var yel=s.classList.contains('yellow'),pod=s.hasAttribute('data-podbg');
    var fx='<i class="tex'+(yel?' on-y':s.classList.contains('paper')?' on-p':'')+'" aria-hidden="true"></i>'+(num?'<i class="bignum" aria-hidden="true">'+num+'</i>':'');
    var d=DECO[i%DECO.length];
    if(nums){}
    else if(d==='mira')fx+='<i class="deco d-mira" aria-hidden="true">'+MIRA+'</i>';
    else if(d==='circle')fx+='<i class="deco d-circle" aria-hidden="true"></i>';
    else fx+='<i class="deco d-tc mono" aria-hidden="true">REC 00:0'+(i%6)+':2'+(i%9)+':12</i>';
    if(pod)fx=fx.replace(/<i class="tex[^>]*><\/i>/,'');
    s.insertAdjacentHTML('afterbegin',fx);
    if(i>0){var near=yel||secs[i-1].classList.contains('yellow'),k=near?(dv%2?3:1):dv%4;var h=MAKERS[k](dv+i);dv++;s.insertAdjacentHTML('beforebegin',h)}
  });
});
/* pausa tudo que anima quando está fora da tela */
if('IntersectionObserver' in window){
  var po=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('off',!e.isIntersecting)})},{rootMargin:'80px'});
  $$('.dv,.deco,.nums').forEach(function(n){po.observe(n)});
}

/* ---------- reveal de linhas/rótulos e contadores ---------- */
function fmt(n){return String(Math.round(n))}
function count(b){
  var to=+b.dataset.count;
  if(reduce||!window.gsap){b.textContent=fmt(to);return}
  var o={v:0};b.textContent='0';
  window.gsap.to(o,{v:to,duration:1.3,ease:'expo.out',onUpdate:function(){b.textContent=fmt(o.v)},onComplete:function(){b.textContent=fmt(to)}});
}
if('IntersectionObserver' in window){
  var seen=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
    var t=e.target;t.classList.add('in4');
    if(t.hasAttribute('data-count')){count(t)}
    seen.unobserve(t)})},{rootMargin:'0px 0px -10% 0px',threshold:.1});
  $$('.label,h2,[data-count],.stats4>div,.pm-feat li').forEach(function(n){seen.observe(n)});
}else{$$('.label,h2,.stats4>div').forEach(function(n){n.classList.add('in4')})}

/* ---------- indicador do menu ---------- */
var nav=$('#nav'),ind=document.createElement('i');ind.className='nav-ind';ind.setAttribute('aria-hidden','true');nav.appendChild(ind);
function moveInd(){
  var a=$('.nav a[aria-current=page]:not(.btn)');
  if(a&&a.closest('.dd-menu'))a=$('.dd-btn');
  if(!a||window.innerWidth<=1100){ind.style.opacity='0';return}
  var nr=nav.getBoundingClientRect(),r=a.getBoundingClientRect();
  ind.style.opacity='1';ind.style.width=(r.width-28)+'px';ind.style.transform='translateX('+(r.left-nr.left+14)+'px)';
}
moveInd();setTimeout(function(){ind.classList.add('ready');moveInd()},60);
window.addEventListener('resize',moveInd);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(moveInd);

/* ---------- transição de página ---------- */
var cv=document.createElement('div');cv.className='curtain';cv.setAttribute('aria-hidden','true');
cv.innerHTML='<img src="assets/logos/mentors/mentors-studio-creme-320.webp" alt="" width="320" height="181">';
document.body.appendChild(cv);
var busy=false,pending=false,t0=0,hashNow=location.hash;
window.__pt={count:0,last:0,focus:''};
function curPage(){var p=$('.page.on');return p?p.dataset.page:'home'}
function target(href){var h=href.replace(/^#\/?/,'').split('?')[0]||'home';return $('.page[data-page="'+h+'"]')?h:'home'}
function split(h){
  if(!h||h.closest('.hero'))return;
  var orig=h.innerHTML,n=0;h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());
  (function walk(node){
    Array.prototype.slice.call(node.childNodes).forEach(function(c){
      if(c.nodeType===3){
        var fr=document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function(w){
          if(!w)return;
          if(/^\s+$/.test(w)){fr.appendChild(document.createTextNode(' '));return}
          var ws=document.createElement('span');ws.className='pt-w';ws.setAttribute('aria-hidden','true');
          w.split('').forEach(function(ch){var s=document.createElement('span');s.className='pt-c';s.style.animationDelay=(Math.min(n++,26)*14)+'ms';s.textContent=ch;ws.appendChild(s)});
          fr.appendChild(ws);
        });
        node.replaceChild(fr,c);
      }else if(c.nodeType===1)walk(c);
    });
  })(h);
  setTimeout(function(){h.innerHTML=orig;h.removeAttribute('aria-label')},950);
}
function afterRoute(anim){
  var pg=$('.page.on'),h1=pg&&$('h1',pg);
  moveInd();
  if(h1){h1.setAttribute('tabindex','-1');h1.focus({preventScroll:true});window.__pt.focus=document.activeElement===h1?'H1':document.activeElement.tagName}
  if(anim&&!reduce){pg.classList.add('pt-enter');split(h1);setTimeout(function(){pg.classList.remove('pt-enter')},700)}
}
window.addEventListener('hashchange',function(){
  if(pending){pending=false;
    cv.className='curtain cv-out';
    afterRoute(true);
    setTimeout(function(){cv.className='curtain';root.classList.remove('no-smooth');busy=false;window.__pt.last=Math.round(performance.now()-t0);window.__pt.count++},330);
  }else{afterRoute(!reduce&&!busy)}
});
function go(href){
  busy=true;pending=true;t0=performance.now();
  root.classList.add('no-smooth');
  cv.className='curtain cv-in';
  setTimeout(function(){location.hash=href},280);
}
document.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest&&e.target.closest('a[href^="#/"]');
  if(!a||a.hasAttribute('data-anc'))return;
  var href=a.getAttribute('href'),tp=target(href);
  if(reduce)return;
  e.preventDefault();
  if(busy)return;
  if(tp===curPage()){
    if(location.hash!==href)location.hash=href;
    window.scrollTo({top:0,behavior:'smooth'});return;
  }
  go(href);
});

/* ---------- âncoras da Home: varredura amarela no destino ---------- */
$$('[data-anc]').forEach(function(a){a.addEventListener('click',function(){
  var t=document.getElementById(a.dataset.anc);if(!t)return;
  var sec=t.closest('section')||t;
  $$('.anc a').forEach(function(x){x.classList.toggle('on',x===a)});
  if(reduce)return;
  setTimeout(function(){var s=document.createElement('i');s.className='sweep';s.setAttribute('aria-hidden','true');sec.appendChild(s);setTimeout(function(){s.remove()},1100)},380);
})});
})();
