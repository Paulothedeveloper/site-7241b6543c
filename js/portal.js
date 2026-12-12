/* Visualizador das telas REAIS do portal: moldura de navegador + celular, tour animado, destaques, lightbox. */
(function(){
'use strict';
var P=window.PORTAL;if(!P)return;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var by={};P.screens.forEach(function(s){by[s.id]=s});
function src(s,k){if(s.file)return k==='m'?s.file.m:s.file.d;return P.base+s.side+'-'+s.id+'-'+(k==='m'?'mobile':'desktop')+'.webp'}
var SIDE={cliente:'Lado do cliente',equipe:'Lado da equipe'};
var REAL='Tela real do portal, conta de demonstração';
function rot(s){return s.rotulo||REAL}

/* ---------- lightbox ---------- */
var lb=null,lbList=[],lbI=0,lbBack=null;
function buildLb(){
  lb=document.createElement('dialog');lb.className='pv-lb';lb.setAttribute('aria-labelledby','pvLbT');
  lb.innerHTML='<div class="pv-lb-in"><div class="pv-lb-top"><p class="mono pv-lb-real">'+REAL+'</p><button type="button" class="pv-lb-x" aria-label="Fechar">&times;</button></div><div class="pv-lb-img"><img alt=""></div><div class="pv-lb-bot"><button type="button" class="btn ghost pv-lb-p">Anterior</button><div><h3 id="pvLbT"></h3><p class="pv-lb-c"></p></div><button type="button" class="btn ghost pv-lb-n">Próxima</button></div></div>';
  document.body.appendChild(lb);
  $('.pv-lb-x',lb).addEventListener('click',closeLb);
  $('.pv-lb-p',lb).addEventListener('click',function(){lbGo(-1)});
  $('.pv-lb-n',lb).addEventListener('click',function(){lbGo(1)});
  lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
  lb.addEventListener('cancel',function(e){e.preventDefault();closeLb()});
  lb.addEventListener('keydown',function(e){if(e.key==='ArrowRight')lbGo(1);else if(e.key==='ArrowLeft')lbGo(-1)});
}
function lbShow(){
  var s=lbList[lbI],img=$('img',lb),mob=window.innerWidth<=700;
  img.src=src(s,mob?'m':'d');img.alt=s.alt;
  lb.classList.toggle('mob',mob);
  $('#pvLbT',lb).textContent=SIDE[s.side]+': '+s.t;$('.pv-lb-real',lb).textContent=rot(s);$('.pv-lb-c',lb).textContent=s.cap;
  var one=lbList.length<2;$('.pv-lb-p',lb).hidden=one;$('.pv-lb-n',lb).hidden=one;
}
function lbGo(d){lbI=(lbI+d+lbList.length)%lbList.length;lbShow()}
function openLb(list,i,back){
  if(!lb)buildLb();lbList=list;lbI=i;lbBack=back;lbShow();
  if(lb.showModal)lb.showModal();else lb.setAttribute('open','');
  $('.pv-lb-x',lb).focus();
}
function closeLb(){if(lb.close)lb.close();else lb.removeAttribute('open');if(lbBack)lbBack.focus()}

/* ---------- visualizador ---------- */
var uid=0;
/* rev7: legendas dos destaques nunca saem da moldura do print */
function clampHots(box){
  var W=box.getBoundingClientRect().width;
  $$('.hot',box).forEach(function(h){var b=h.querySelector('b');if(!b)return;b.style.transform='';b.style.top='';
    var hr=h.getBoundingClientRect(),br=b.getBoundingClientRect(),bx=box.getBoundingClientRect(),dx=0,dy=0;
    if(br.top<bx.top+2){b.style.top='auto';b.style.bottom='-31px';b.querySelector&&0;br=b.getBoundingClientRect();if(br.bottom>bx.bottom-2){b.style.bottom='auto';b.style.top='3px'}}
    br=b.getBoundingClientRect();
    if(br.right>bx.right-2)dx=bx.right-2-br.right;if(br.left+dx<bx.left+2)dx=bx.left+2-br.left;
    if(dx)b.style.transform='translateX('+Math.round(dx)+'px)';});
}
window.addEventListener('resize',function(){$$('.pv-hots').forEach(clampHots)});
function mount(root,o){
  if(!root)return;
  var list=o.ids.map(function(id){return by[id]}).filter(Boolean),cur=0,timer=null,vis=true,hold=false,id='pv'+(++uid);
  root.classList.add('pv');
  root.innerHTML=
   '<div class="pv-tabs" role="tablist" aria-label="'+esc(o.label)+'">'+list.map(function(s,i){return '<button type="button" role="tab" class="pv-tab" id="'+id+'t'+i+'" aria-selected="'+(i===0)+'" aria-controls="'+id+'p" data-i="'+i+'" tabindex="'+(i?-1:0)+'"><span class="mono">'+String(i+1).padStart(2,'0')+'</span><b>'+esc(s.t)+'</b></button>'}).join('')+'</div>'+
   '<div class="pv-stage" role="tabpanel" id="'+id+'p" aria-labelledby="'+id+'t0">'+
    '<div class="pv-desk"><div class="pv-bar" aria-hidden="true"><i></i><i></i><i></i><span class="pv-url mono"></span><em class="mono">tela real</em></div>'+
     '<button type="button" class="pv-zoom pv-zd"><span class="pv-shots"><img class="a on" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" width="1600" height="1000"><img class="b" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" width="1600" height="1000"><span class="pv-hots" aria-hidden="true"></span></span><span class="pv-zh mono" aria-hidden="true">Ampliar</span></button></div>'+
    '<div class="pv-phone"><div class="pv-ph-in"><button type="button" class="pv-zoom pv-zm"><span class="pv-shots pv-pshots"><img class="a on" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" width="780" height="1688"><img class="b" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" width="780" height="1688"></span><span class="pv-zh mono" aria-hidden="true">Ampliar</span></button></div></div>'+
   '</div>'+
   '<div class="pv-cap"><div><p class="mono pv-side"></p><h3 class="pv-h"></h3><p class="pv-p"></p></div><ul class="pv-lg" aria-label="O que olhar nesta tela"></ul></div>'+
   '<p class="pv-real mono"><b>'+REAL+'</b> ALPHA (dados fictícios de treinamento) · captura de 11/12/2026</p>';
  var tabs=$$('.pv-tab',root),stage=$('.pv-stage',root),hots=$('.pv-hots',root),panel=stage;
  /* 3G: as telas só baixam quando o visualizador chega perto da tela (os de páginas escondidas esperam a visita) */
  var seen=!('IntersectionObserver' in window),pend={};
  function swap(box,url,alt){
    if(!seen){pend[box.className]=[box,url,alt];return}
    var a=$('img.a',box),b=$('img.b',box),on=a.classList.contains('on')?a:b,off=on===a?b:a;
    off.alt=alt;off.src=url;off.classList.add('on');on.classList.remove('on');
  }
  if(!seen)new IntersectionObserver(function(es,io){if(es[0].isIntersecting){seen=true;io.disconnect();Object.keys(pend).forEach(function(k){swap(pend[k][0],pend[k][1],pend[k][2])});pend={}}},{rootMargin:'300px 0px'}).observe(root);
  function show(i){
    cur=i;var s=list[i];
    tabs.forEach(function(b,j){b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});
    panel.setAttribute('aria-labelledby',id+'t'+i);
    swap($('.pv-desk',root),src(s,'d'),s.alt);swap($('.pv-phone',root),src(s,'m'),s.alt+' (versão celular)');
    $('.pv-url',root).textContent='mentorsstudio.com.br'+s.url;
    $('.pv-side',root).textContent=SIDE[s.side]+' · '+String(i+1).padStart(2,'0')+'/'+String(list.length).padStart(2,'0');
    var pr=$('.pv-real',root);pr.innerHTML='<b>'+esc(rot(s))+'</b> '+(s.extra?'dados fictícios de demonstração (banco local, nunca produção) · captura de 11/12/2026':'ALPHA (dados fictícios de treinamento) · captura de 11/12/2026');
    $('.pv-h',root).textContent=s.t;$('.pv-p',root).textContent=s.cap;
    var hs=s.hot||[];
    hots.innerHTML=hs.map(function(h,k){return '<span class="hot" style="left:'+(h[0]/14.4)+'%;top:'+(h[1]/9)+'%;width:'+(h[2]/14.4)+'%;height:'+(h[3]/9)+'%;animation-delay:'+(k*.25)+'s"><b class="mono">'+esc(h[4])+'</b></span>'}).join('');
    clampHots(hots);
    $('.pv-lg',root).innerHTML=hs.map(function(h){return '<li>'+esc(h[4])+'</li>'}).join('');
    stage.classList.remove('flip');void stage.offsetWidth;stage.classList.add('flip');
  }
  function stop(){if(timer){clearInterval(timer);timer=null}}
  tabs.forEach(function(b,i){
    b.addEventListener('click',function(){stop();show(i)});
    b.addEventListener('keydown',function(e){var n=i,k=e.key;
      if(k==='ArrowRight'||k==='ArrowDown')n=(i+1)%tabs.length;else if(k==='ArrowLeft'||k==='ArrowUp')n=(i-1+tabs.length)%tabs.length;else if(k==='Home')n=0;else if(k==='End')n=tabs.length-1;else return;
      e.preventDefault();stop();show(n);tabs[n].focus()});
  });
  $$('.pv-zoom',root).forEach(function(z){z.addEventListener('click',function(){stop();openLb(list,cur,z)})});
  show(0);
  if(o.auto&&!reduce){
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(root);
    root.addEventListener('mouseenter',function(){hold=true});root.addEventListener('mouseleave',function(){hold=false});
    timer=setInterval(function(){if(vis&&!hold&&!document.hidden)show((cur+1)%list.length)},5200);
    root.addEventListener('pointerdown',stop);root.addEventListener('focusin',stop);
  }
}
window.PV={mount:mount};
mount($('#pvHome'),{ids:P.tourHome,auto:true,label:'Telas reais do portal'});
mount($('#pvPage'),{ids:P.tourPage,auto:true,label:'Tour pelas telas reais do portal'});
mount($('#pvClient'),{ids:P.cliente,auto:false,label:'Telas reais do lado do cliente'});
mount($('#pvTeam'),{ids:P.equipe,auto:false,label:'Telas reais do lado da equipe'});
})();
