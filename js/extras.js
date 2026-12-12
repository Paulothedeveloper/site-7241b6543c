/* Mock Z revisão 2: logos (manifesto), marquee, órbita, palco do pipeline, carrossel, fundo animado do podcast, logo viva do hero. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------- manifesto de logos (assets/logos/logos.json; logos.js é o espelho para file://) ---------- */
var L=window.MENTORS_LOGOS||{marca:[],ferramentas:[]};
var BASE='assets/logos/';
function applyManifest(m){L=m;window.MENTORS_LOGOS=m;document.dispatchEvent(new Event('logos-updated'))}
/* logos.js (espelho do logos.json) já é carregado por <script>; sem segundo download */
function matches(tool){
  var t=String(tool).toLowerCase(),out=[];
  L.ferramentas.forEach(function(f){if(f.aliases.some(function(a){return t.indexOf(a)>-1}))out.push(f)});
  return out;
}
function tile(f){
  if(f.arquivo)return '<span class="lg" data-id="'+f.id+'"><span class="lg-i"><img src="'+BASE+f.arquivo+'"'+(f.inverter?' class="inv"':'')+' alt="" width="48" height="48" loading="lazy" decoding="async"></span><b>'+esc(f.nome)+'</b></span>';
  return '<span class="lg ph" data-id="'+f.id+'"><span class="lg-i"><span class="phn">'+esc(f.nome)+'</span></span><b>logo pendente</b></span>';
}
function chip(t){
  var m=matches(t)[0];
  var ic=m&&m.arquivo?'<img src="'+BASE+m.arquivo+'"'+(m.inverter?' class="inv"':'')+' alt="" width="18" height="18" loading="lazy" decoding="async">':'';
  return '<li class="'+(ic?'wi':'')+'">'+ic+esc(t)+'</li>';
}
window.MS={matches:matches,tile:tile,chip:chip,stage:function(c){
  var seen={},arr=[];
  c.tools.forEach(function(t){matches(t).forEach(function(f){if(!seen[f.id]){seen[f.id]=1;arr.push(f)}})});
  if(!arr.length)return '<div class="stage" aria-hidden="true"><span class="lg int"><span class="lg-i"><img src="'+BASE+'mentors/mentors-studio-amarelo-320.webp" alt="" width="40" height="29" loading="lazy" decoding="async"></span><b>Processo interno</b></span></div>';
  return '<div class="stage" aria-hidden="true"><i class="wire"></i><i class="spark"></i>'+arr.map(function(f,i){return tile(f).replace('class="lg','style="--d:'+(i*.35)+'s" class="lg')}).join('')+'</div>';
}};

/* ---------- logo do Mentors: cabeçalho/rodapé/hero ficam no HTML; aqui só motion ---------- */
function heroLogo(){
  var w=$('#heroLogo');if(!w||reduce)return;
  var early=document.documentElement.classList.contains('r-home')&&!document.documentElement.classList.contains('routed');
  if(window.gsap&&!early)gsap.from(w.querySelector('img'),{clipPath:'inset(0 0 100% 0)',duration:1.2,ease:'expo.out',delay:.25});
  var img=w.querySelector('img');
  var fine=window.matchMedia('(pointer:fine)').matches;
  if(!fine)return;
  var hero=$('.hero');
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;w.style.setProperty('--tx',(x*-14).toFixed(1)+'px');w.style.setProperty('--ty',(y*-10).toFixed(1)+'px')});
}

/* ---------- marquee ---------- */
function marquee(){
  var box=$('#logoMarquee');if(!box)return;
  var real=L.ferramentas.filter(function(f){return f.arquivo}),ph=L.ferramentas.filter(function(f){return !f.arquivo});
  var all=real.concat(ph);
  var a=all.filter(function(_,i){return i%2===0}),b=all.filter(function(_,i){return i%2===1});
  function row(list,rev){
    var one=list.map(function(f,i){return tile(f).replace('class="lg','style="--d:'+((i*.7)%5).toFixed(1)+'s" class="lg')}).join('');
    return '<div class="mq-row'+(rev?' rev':'')+'"><ul class="mq-track"><li class="mq-set">'+one+'</li><li class="mq-set mq-dup" aria-hidden="true">'+one+'</li></ul></div>';
  }
  box.innerHTML=row(a,false)+row(b,true);
  watchVisible(box,function(on){box.classList.toggle('paused',!on)});
}
/* ---------- órbita (vitrine) ---------- */
function orbit(){
  var o=$('#orbit');if(!o)return;
  var real=L.ferramentas.filter(function(f){return f.arquivo}).slice(0,12);
  var inner=real.slice(0,5),outer=real.slice(5);
  function ring(list,r,cls){return '<div class="ring '+cls+'" style="--r:'+r+'">'+list.map(function(f,i){var a=360/list.length*i;return '<div class="pos" style="--a:'+a+'deg"><div class="cnt"><div class="unspin">'+tile(f)+'</div></div></div>'}).join('')+'</div>'}
  o.innerHTML='<div class="core"><img src="'+BASE+'mentors/mentors-studio-amarelo-320.webp" alt="Mentors Studio" width="400" height="212" loading="lazy" decoding="async"></div>'+ring(inner,'var(--r1)','r1')+ring(outer,'var(--r2)','r2');
  watchVisible(o,function(on){o.classList.toggle('paused',!on)});
  function fit(){var w=o.clientWidth;if(w)o.style.setProperty('--s',w+'px')}
  fit();if(window.ResizeObserver)new ResizeObserver(fit).observe(o);else window.addEventListener('resize',fit);
}
function watchVisible(node,cb){
  if(!('IntersectionObserver' in window)){cb(true);return}
  new IntersectionObserver(function(es){cb(es[0].isIntersecting)},{rootMargin:'80px'}).observe(node);
}

/* ---------- carrossel ---------- */
var PHOTOS=[
 ['assets/sala1-01-1600.avif','Estúdio com letreiro neon Mentors, cortina preta, parede amarela com quadros e mesa de som','Estúdio · visão geral'],
 ['assets/estudio/sala1-02-960.avif','Estúdio visto do fundo: cadeiras de entrevista, softbox no teto e mesa de apoio','Estúdio · cenário de entrevista'],
 ['assets/estudio/sala1-03-960.avif','Detalhe do letreiro neon amarelo Mentors e microfone em haste','Estúdio · neon e microfone'],
 ['assets/estudio/sala1-04-960.avif','Poltrona de couro, mesa lateral de madeira e microfone no estúdio','Estúdio · poltronas'],
 ['assets/sala2-02-960.avif','Estúdio com sofá claro, poltrona e microfone em haste diante de cortina vinho','Estúdio · sofá e microfone'],
 ['assets/estudio/sala2-01-960.avif','Estúdio com estante de livros, poltrona, sofá e cortina azul','Estúdio · estante e sofá'],
 ['assets/estudio/sala2-04-960.avif','Estúdio: poltronas claras, estante e painel quadriculado','Estúdio · poltronas claras']
];
function carousel(root){
  if(!root)return;var n=PHOTOS.length,i=0,timer=null,playing=!reduce,hover=false,vis=true,dragging=false;
  root.innerHTML='<div class="car-stage">'+PHOTOS.map(function(p,k){return '<figure class="car-s" role="group" aria-roledescription="slide" aria-label="'+(k+1)+' de '+n+'"><img data-cs="'+p[0]+'" alt="'+esc(p[1])+'" draggable="false" width="960" height="540" decoding="async"><figcaption class="cap mono">'+esc(p[2])+'</figcaption></figure>'}).join('')+'</div>'+
  '<div class="car-ui"><div class="car-btns"><button type="button" class="cb" data-d="-1" aria-label="Foto anterior"><span aria-hidden="true">&larr;</span></button><button type="button" class="cb" data-d="1" aria-label="Próxima foto"><span aria-hidden="true">&rarr;</span></button><button type="button" class="cb pp" aria-pressed="'+(!playing)+'" aria-label="'+(playing?'Pausar':'Reproduzir')+' troca automática"><span aria-hidden="true">'+(playing?'II':'&#9654;')+'</span></button></div>'+
  '<div class="car-dots" role="group" aria-label="Escolher foto">'+PHOTOS.map(function(p,k){return '<button type="button" class="dot" data-i="'+k+'" aria-label="Foto '+(k+1)+' de '+n+'"><i></i></button>'}).join('')+'</div><p class="car-n mono" aria-live="off"></p></div>';
  root.setAttribute('role','region');root.setAttribute('aria-roledescription','carrossel');root.setAttribute('aria-label','Fotos do estúdio');root.tabIndex=0;
  var slides=$$('.car-s',root),dots=$$('.dot',root),num=$('.car-n',root),pp=$('.pp',root),stage=$('.car-stage',root);
  if(!near)new IntersectionObserver(function(es,io){if(es[0].isIntersecting){near=true;io.disconnect();feed()}},{rootMargin:'400px 0px'}).observe(root);
  var near=!('IntersectionObserver' in window);
  function feed(){if(!near)return;slides.forEach(function(s,k){var rel=(k-i+n)%n;if(rel<3||rel===n-1){var im=s.querySelector('img[data-cs]');if(im){im.src=im.getAttribute('data-cs');im.removeAttribute('data-cs')}}})}
  function render(){
    feed();
    slides.forEach(function(s,k){var rel=(k-i+n)%n;s.dataset.rel=rel===0?'0':rel===1?'1':rel===2?'2':rel===n-1?'out':'h';s.setAttribute('aria-hidden',rel!==0);s.style.transform='';s.style.transition=''});
    dots.forEach(function(d,k){d.setAttribute('aria-current',k===i?'true':'false')});
    num.textContent=String(i+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');
  }
  function go(d,abs){i=abs!==undefined?abs:(i+d+n)%n;render();restart()}
  function restart(){clearInterval(timer);if(playing&&!hover&&vis&&!document.hidden)timer=setInterval(function(){i=(i+1)%n;render()},4800)}
  function setPlay(p){playing=p;pp.setAttribute('aria-pressed',!p);pp.setAttribute('aria-label',(p?'Pausar':'Reproduzir')+' troca automática');pp.firstChild.innerHTML=p?'II':'&#9654;';root.setAttribute('aria-live',p?'off':'polite');restart()}
  $$('.cb[data-d]',root).forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.d)})});
  dots.forEach(function(d){d.addEventListener('click',function(){go(0,+d.dataset.i)})});
  pp.addEventListener('click',function(){setPlay(!playing)});
  root.addEventListener('keydown',function(e){var k=e.key;if(e.target.closest('.car-ui')&&(k!=='ArrowLeft'&&k!=='ArrowRight'))return;if(k==='ArrowRight'){go(1)}else if(k==='ArrowLeft'){go(-1)}else if(k==='Home'){go(0,0)}else if(k==='End'){go(0,n-1)}else return;e.preventDefault()});
  root.addEventListener('mouseenter',function(){hover=true;restart()});root.addEventListener('mouseleave',function(){hover=false;restart()});
  root.addEventListener('focusin',function(){hover=true;restart()});root.addEventListener('focusout',function(){hover=false;restart()});
  document.addEventListener('visibilitychange',restart);
  watchVisible(root,function(on){vis=on;restart()});
  /* arrastar / deslizar */
  var sx=0,front=null;
  stage.addEventListener('pointerdown',function(e){if(e.button>0)return;dragging=true;sx=e.clientX;front=slides.filter(function(s){return s.dataset.rel==='0'})[0];stage.setPointerCapture(e.pointerId);front.style.transition='none'});
  stage.addEventListener('pointermove',function(e){if(!dragging)return;var dx=e.clientX-sx;front.style.transform='translateX('+dx+'px) rotate('+(dx/40)+'deg)'});
  function end(e){if(!dragging)return;dragging=false;var dx=e.clientX-sx;front.style.transition='';front.style.transform='';if(dx<-50)go(1);else if(dx>50)go(-1);else render()}
  stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
  render();restart();
}

/* ---------- fundo animado do podcast ---------- */
var MIC='<svg class="d-mic" viewBox="-80 -130 160 260" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><rect x="-30" y="-110" width="60" height="110" rx="30"/><path d="M-50 -20v14a50 50 0 0 0 100 0v-14M0 44v50M-34 96h68M-14 -80h28M-14 -60h28M-14 -40h28"/></svg>';
var HP='<svg class="d-hp" viewBox="-80 -60 160 130" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M-62 22v-22a62 62 0 0 1 124 0v22"/><rect x="-74" y="10" width="26" height="46" rx="12"/><rect x="48" y="10" width="26" height="46" rx="12"/></svg>';
function podBg(sec){
  if(!sec||sec.querySelector('.pod-bg'))return;
  sec.classList.add('has-bg');
  var bg=document.createElement('div');bg.className='pod-bg';bg.setAttribute('aria-hidden','true');
  bg.innerHTML='<img class="d-logo" src="'+BASE+'mentors-podcast-3-claro-1200.png" alt="" width="1200" height="1785" loading="lazy"><canvas></canvas>'+MIC+HP;
  sec.insertBefore(bg,sec.firstChild);
  var cv=$('canvas',bg),ctx=cv.getContext('2d'),w=0,h=0,dpr=Math.min(window.devicePixelRatio||1,1.5),raf=0,on=false,last=0,rings=[],parts=[],notes=[],t0=performance.now(),nextRing=0;
  var glyph=['\u266A','\u266B','\u266A'];
  function size(){var r=bg.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);cv.width=w*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);if(!on)frame(performance.now(),true)}
  for(var k=0;k<34;k++)parts.push({x:Math.random(),y:Math.random(),v:.02+Math.random()*.05,r:1+Math.random()*2,p:Math.random()*6});
  for(k=0;k<6;k++)notes.push({x:Math.random(),y:Math.random(),v:.025+Math.random()*.03,s:18+Math.random()*18,g:glyph[k%3],p:Math.random()*6});
  function env(t){/* "voz" simulada: envelope que sobe e desce */return .35+.65*Math.abs(Math.sin(t*.0013)*Math.sin(t*.00071+1.3))}
  function frame(ts,stat){
    var t=stat?9000:ts-t0,e=stat?.7:env(t);
    ctx.clearRect(0,0,w,h);
    /* equalizador no rodapé */
    var n=Math.max(18,Math.floor(w/26)),bw=w/n;
    for(var i=0;i<n;i++){var a=Math.abs(Math.sin(t*.003+i*.55))*.6+Math.abs(Math.sin(t*.0017+i*1.3))*.4;var bh=(.08+a*e*.34)*h;ctx.fillStyle='rgba(255,210,0,'+(.06+a*.08).toFixed(3)+')';ctx.fillRect(i*bw+2,h-bh,bw-5,bh)}
    /* forma de onda */
    ctx.beginPath();var cy=h*.5;ctx.lineWidth=2;ctx.strokeStyle='rgba(255,210,0,'+(.10+.10*e).toFixed(3)+')';
    for(var x=0;x<=w;x+=6){var u=x/w,amp=Math.sin(u*Math.PI)*(h*.09)*e;var y=cy+Math.sin(x*.035+t*.006)*amp*Math.sin(x*.011-t*.002)+Math.sin(x*.09+t*.004)*amp*.3;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}
    ctx.stroke();
    /* ondas concêntricas do microfone */
    var mx=w*(w<700?.82:.8),my=h*.38;
    if(!stat&&t>nextRing){rings.push(t);nextRing=t+1100}
    var rl=stat?[t-300,t-900,t-1500]:rings=rings.filter(function(s){return t-s<3200&&t>=s});
    rl.forEach(function(s){var p=(t-s)/3200,r=30+p*Math.min(w,900)*.5;ctx.beginPath();ctx.arc(mx,my,r,0,6.2832);ctx.lineWidth=2;ctx.strokeStyle='rgba(255,210,0,'+((1-p)*.28).toFixed(3)+')';ctx.stroke()});
    /* partículas */
    parts.forEach(function(p){var y=((p.y-(stat?0:t*p.v*.001))%1+1)%1;ctx.fillStyle='rgba(255,210,0,'+(.10+.12*Math.abs(Math.sin(t*.002+p.p))).toFixed(3)+')';ctx.beginPath();ctx.arc(p.x*w+Math.sin(t*.001+p.p)*8,y*h,p.r,0,6.2832);ctx.fill()});
    /* notas */
    ctx.textBaseline='middle';
    notes.forEach(function(p){var y=((p.y-(stat?0:t*p.v*.001))%1+1)%1;ctx.font=p.s+'px "Segoe UI Symbol","Noto Sans Symbols2",sans-serif';ctx.fillStyle='rgba(255,210,0,'+(.16+.12*Math.sin(t*.002+p.p)).toFixed(3)+')';ctx.fillText(p.g,p.x*w+Math.sin(t*.0012+p.p)*14,y*h)});
  }
  function loop(ts){raf=requestAnimationFrame(loop);if(ts-last<33)return;last=ts;frame(ts)}
  function set(v){if(reduce)return;if(v&&!on&&!document.hidden){on=true;last=0;raf=requestAnimationFrame(loop)}else if(!v&&on){on=false;cancelAnimationFrame(raf)}}
  size();window.addEventListener('resize',size);
  watchVisible(sec,function(v){bg.classList.toggle('paused',!v);if(v)size();set(v)});
  document.addEventListener('visibilitychange',function(){if(document.hidden)set(false);else if(!bg.classList.contains('paused'))set(true)});
  bg._stats=function(){return{on:on}};
  window.__podBgs=(window.__podBgs||[]).concat([bg]);
}

function refreshAll(){marquee();orbit();$$('.pipe-panel').forEach(function(p){/* painel refeito na próxima seleção */})}
function init(){
  heroLogo();marquee();orbit();
  $$('[data-car]').forEach(carousel);
  $$('[data-podbg]').forEach(podBg);
}
init();
})();
