/* Revisão 9: marcador deslizante (FLIP), troca de conteúdo, halo, grade com saída/entrada, pin de Porto Velho, mapa vetorial (dados OSM), modal de trabalhos dos clientes. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var mq=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
var reduce=!!(mq&&mq.matches);
if(mq&&mq.addEventListener)mq.addEventListener('change',function(e){reduce=e.matches});
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

/* ================= 1. halo amarelo no clique ================= */
var HALO='.btn,.chip,.qc-chip,.pv-tab,.cs-btn,.cs-opt,.dd-btn,.burger,.stick,.sw-card,.cm-x,.clm-x,.qc-trab,.slots button,[role=tab],.nav a,.mock-bar button,.car-dot,.car-btn';
document.addEventListener('pointerdown',function(e){
  if(reduce)return;var b=e.target.closest&&e.target.closest(HALO);if(!b)return;
  b.classList.remove('halo');void b.offsetWidth;b.classList.add('halo');
},{passive:true});
document.addEventListener('animationend',function(e){if(e.animationName==='halo'||e.animationName==='haloDk')e.target.classList.remove('halo')});

/* ================= 2. marcador ativo que desliza (FLIP) ================= */
function items(g){return Array.prototype.filter.call(g.children,function(c){return c.hasAttribute('aria-pressed')||c.hasAttribute('aria-selected')})}
function isOn(c){return c.getAttribute('aria-pressed')==='true'||c.getAttribute('aria-selected')==='true'}
function candidate(g){
  if(!g||g.nodeType!==1||g.getAttribute('role')==='listbox')return false;
  var its=items(g);if(its.length<2)return false;
  return its.filter(isOn).length<=1;
}
function place(g,animate){
  var its=items(g),a=its.filter(isOn)[0];
  var p=g.querySelector(':scope>.fp');
  if(!p){p=document.createElement('i');p.className='fp';p.setAttribute('aria-hidden','true');g.appendChild(p);
    if(g._last){g.classList.add('fp-n');p.style.width=g._last.w+'px';p.style.height=g._last.h+'px';p.style.transform='translate('+g._last.x+'px,'+g._last.y+'px)';void p.offsetWidth;if(animate!==false)g.classList.remove('fp-n')}}
  if(!a){p.style.opacity='0';return}
  var w=a.offsetWidth,h=a.offsetHeight;if(!w||!h)return;      /* escondido: o ResizeObserver refaz */
  var x=a.offsetLeft,y=a.offsetTop;
  p.style.opacity='1';p.style.borderRadius=getComputedStyle(a).borderRadius;
  if(animate===false||reduce)g.classList.add('fp-n');
  p.style.width=w+'px';p.style.height=h+'px';p.style.transform='translate('+x+'px,'+y+'px)';
  g._last={x:x,y:y,w:w,h:h};
  if(animate===false||reduce){void p.offsetWidth;g.classList.remove('fp-n')}
}
function swap(g){
  if(reduce)return;
  var a=items(g).filter(isOn)[0],id=a&&a.getAttribute('aria-controls'),pn=id&&document.getElementById(id);
  if(pn){pn.classList.remove('pn-swap');void pn.offsetWidth;pn.classList.add('pn-swap')}
}
var ROs=window.ResizeObserver?new ResizeObserver(function(es){es.forEach(function(en){var g=en.target;if(g._init)place(g,false)})}):null;
var MOc=new MutationObserver(function(ms){ms.forEach(function(m){var g=m.target;if(m.addedNodes.length&&Array.prototype.some.call(m.addedNodes,function(n){return n.nodeType===1&&n.classList&&!n.classList.contains('fp')})){requestAnimationFrame(function(){place(g,true)})}})});
function setup(g){
  if(g._init)return;g._init=1;g.classList.add('fp-g');
  place(g,false);
  if(ROs)ROs.observe(g);MOc.observe(g,{childList:true});
}
function scan(){$$('[role=tablist],[role=group],.chips,.filters,.qc-chips,.pv-tabs,.dd-menu').forEach(function(g){if(candidate(g))setup(g)})}
var MOa=new MutationObserver(function(ms){
  var seen=[];
  ms.forEach(function(m){var g=m.target.parentElement;if(!g||seen.indexOf(g)>-1)return;seen.push(g);
    if(!g._init){if(candidate(g))setup(g);else return}
    else{place(g,true)}
    swap(g);
  });
});
MOa.observe(document.body,{attributes:true,attributeFilter:['aria-pressed','aria-selected'],subtree:true});
/* grupos que só passam a existir depois (cartões, abas montadas por script) */
window.__fpScan=scan;

/* ================= 3. grade filtrada: saída curta + entrada em cascata ================= */
var GRID={clChips:'clGrid',caseFilters:'allCases',teamFilters:'teamAll',swFilters:'swGrid',swFiltersHome:'swGridHome'};
document.addEventListener('click',function(e){
  if(reduce||e.__fp)return;
  var b=e.target.closest&&e.target.closest('.chip,.qc-chip');if(!b||!b.parentElement)return;
  var gid=GRID[b.parentElement.id];if(!gid||b.getAttribute('aria-pressed')==='true')return;
  var grid=document.getElementById(gid);if(!grid||!grid.children.length||b._pend)return;
  e.stopImmediatePropagation();e.preventDefault();b._pend=1;
  grid.classList.add('gout');
  setTimeout(function(){
    var ev=new MouseEvent('click',{bubbles:true,cancelable:true,view:window});ev.__fp=1;
    b.dispatchEvent(ev);b._pend=0;
    grid.classList.remove('gout');
  },150);
},true);
var GMO=new MutationObserver(function(ms){
  if(reduce)return;
  ms.forEach(function(m){
    var n=0;Array.prototype.forEach.call(m.addedNodes,function(el){
      if(el.nodeType!==1||el.classList.contains('gin'))return;
      el.style.setProperty('--gi',Math.min(n++,12));el.classList.add('gin');
    });
  });
});
function watchGrids(){Object.keys(GRID).forEach(function(k){var g=document.getElementById(GRID[k]);if(g&&!g._gm){g._gm=1;GMO.observe(g,{childList:true})}})}
document.addEventListener('animationend',function(e){if(e.animationName==='gridIn'){e.target.classList.remove('gin');e.target.style.removeProperty('--gi')}});

/* ================= 4. pin: identidade no site inteiro ================= */
function pins(){
  [['#s-canais .label'],['#s-estudio .label'],['#homePod .label'],['.page[data-page="canais"] .label'],['.page[data-page="estudio"] .label'],['.page[data-page="podcast"] .label'],['.page[data-page="contato"] .label']].forEach(function(x){
    var l=$(x[0]);if(!l||$('.pinm',l))return;
    var i=document.createElement('i');i.className='pinm pulse';i.setAttribute('aria-hidden','true');
    var b=$('b',l);if(b&&b.nextSibling)l.insertBefore(i,b.nextSibling);else l.appendChild(i);
  });
  $$('[data-pin-pulse]').forEach(function(i){i.classList.add('pulse')});
}

/* ================= 5. mapa de Porto Velho ================= */
var ADDR='R. da Beira, 6191, Sala 07 - Nova Porto Velho, Porto Velho - RO, 76820-007',Q=encodeURIComponent(ADDR);
var URL_MAPS='https://www.google.com/maps/search/?api=1&query='+Q,URL_DIR='https://www.google.com/maps/dir/?api=1&destination='+Q;
var NS='http://www.w3.org/2000/svg';
function fmtKm(k){return k==null?'—':String(k).replace('.',',')+' km'}
function loadMap(cb){
  if(window.MAPA_PV)return cb();
  var s=document.createElement('script');s.src='assets/mapa/mapa-pv.js';s.async=true;s.onload=cb;
  s.onerror=function(){$$('[data-pvx]').forEach(function(h){h.innerHTML='<p class="mute">Mapa indisponível agora. Endereço: '+esc(ADDR)+'.</p>'})};
  document.head.appendChild(s);
}
var seqPv=0;
var EMPTY={viewBox:[800,601],studio:{x:580,y:432},pois:[{id:'aeroporto',nome:'Aeroporto de Porto Velho',x:383,y:52,km:9.1},{id:'rodoviaria',nome:'Rodoviária',x:463,y:304,km:3.7},{id:'centro',nome:'Centro histórico',x:356,y:344,km:5.1}],water:'',minor:'',bank:'',major:'',trunk:'',beira:'',river:'M0 0'};
function build(host,shell){
  var D=shell?EMPTY:window.MAPA_PV;if(!D||(!shell&&host._built))return;if(!shell)host._built=1;
  var W=D.viewBox[0],H=D.viewBox[1],st=D.studio,id=++seqPv,flags=window.MOCK_FLAGS||{};
  var routes='',labels='';
  D.pois.forEach(function(p,i){
    var mx=(p.x+st.x)/2,my=(p.y+st.y)/2,dx=st.x-p.x,dy=st.y-p.y,l=Math.hypot(dx,dy),k=(i%2?-1:1)*.14;
    var cx=mx-dy*k,cy=my+dx*k;
    routes+='<path class="m-route r'+i+'" style="--i:'+i+'" pathLength="1" d="M'+p.x+' '+p.y+' Q'+cx.toFixed(1)+' '+cy.toFixed(1)+' '+st.x+' '+st.y+'"/>';
    var side=p.id==='centro'?'left':'right';
    labels+='<span class="pvm-lb '+side+'" style="left:'+(p.x/W*100).toFixed(2)+'%;top:'+(p.y/H*100).toFixed(2)+'%;--i:'+i+'"><span class="full">'+esc(p.nome)+'</span><span class="short">'+esc(p.id==='aeroporto'?'Aeroporto':p.id==='centro'?'Centro':p.nome)+'</span> <em>'+fmtKm(p.km).replace(' km','&nbsp;km')+'</em></span>';
  });
  var R=(!shell&&D.rota)?D.rota:null,BRSVG='',BRHTML='';
  if(R){
    BRSVG='<g class="m-br"><path class="m-br-base" d="'+R.d+'"/><path class="m-br-glow" pathLength="1" d="'+R.d+'"/><path class="m-br-draw" pathLength="1" d="'+R.d+'"/><path class="m-br-comet" pathLength="1" d="'+R.d+'"/><circle class="m-br-car" r="5.5" cx="'+R.x0+'" cy="'+R.y0+'"/></g>';
    BRHTML='<span class="pvm-br" style="left:'+(R.x0/W*100).toFixed(2)+'%;top:'+(R.y0/H*100).toFixed(2)+'%"><b>BR</b><i>364</i></span><span class="pvm-km mono" role="status" aria-live="off"><b data-km>'+fmtKm((R.len_m/1000).toFixed(1))+'</b></span>';
  }
  var svgBg='<svg class="pvm-svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><path class="m-water" d="'+D.water+'"/><path class="m-minor" d="'+D.minor+'"/><path class="m-bank" d="'+D.bank+'"/></svg>';
  var svgMid='<svg class="pvm-svg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mapa estilizado de Porto Velho, Rondônia, com o Rio Madeira em amarelo e o estúdio na Rua da Beira"><title>Mapa estilizado de Porto Velho, Rondônia</title><path class="m-major" d="'+D.major+'"/><path class="m-trunk" d="'+D.trunk+'"/><path class="m-beira" d="'+D.beira+'"/><path class="m-glow" d="'+D.river+'"/><path class="m-river" pathLength="1" d="'+D.river+'"/><path class="m-flow" d="'+D.river+'"/>'+routes+BRSVG+'</svg>';
  var pin='<div class="pvm-pin" style="left:'+(st.x/W*100).toFixed(2)+'%;top:'+(st.y/H*100).toFixed(2)+'%" aria-hidden="true"><i class="pn-ring" style="--i:0"></i><i class="pn-ring" style="--i:1"></i><i class="pn-ring" style="--i:2"></i><i class="pn-sh"></i><i class="pn-body"></i></div>';
  var list=D.pois.map(function(p){return '<li><span>'+esc(p.nome)+'</span><b>'+fmtKm(p.km)+'</b></li>'}).join('');
  host.innerHTML='<div class="pvm-grid"><figure class="pvm" data-pvm><div class="pvm-stage">'
   +'<div class="pvm-l pvm-l0">'+svgBg+'</div><div class="pvm-l pvm-l1">'+svgMid+'<div class="pvm-ov">'+labels+BRHTML+'<span class="pvm-rio" aria-hidden="true">Rio Madeira</span>'+pin+'</div></div>'
   +'<div class="pvm-vig"></div><div class="pvm-grain"></div></div>'
   +'<figcaption class="pvm-cap"><i class="pinm pulse" aria-hidden="true"></i><span>Porto Velho, Rondônia, <b>há 7 anos gravando aqui</b></span></figcaption>'
   +'<p class="pvm-credit"><span>Mapa estilizado, sem escala.</span><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">Dados do OpenStreetMap (ODbL)</a></p></figure>'
   +'<aside class="pvm-card" aria-label="Endereço do estúdio"><h3><i class="pinm lg pulse" aria-hidden="true"></i> Mentors Studio</h3>'
   +'<address>'+esc(ADDR.replace(', Porto Velho, RO',''))+'<br>Porto Velho, Rondônia</address>'
   +'<p class="hr"><b>Seg a Sex, 9h às 18h</b></p>'
   +'<div class="acts"><a class="btn" href="'+URL_MAPS+'" target="_blank" rel="noopener noreferrer">Abrir no Google Maps</a><a class="btn ghost" href="'+URL_DIR+'" target="_blank" rel="noopener noreferrer">Como chegar</a><a class="btn ghost" href="https://wa.me/5569996022671" target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a></div>'
   +'<ul class="dist" aria-label="Distância em linha reta até o estúdio">'+list+'</ul>'
   +(flags.pinAproximado===false?'':'<p class="nota">Pin aproximado na Rua da Beira (entre dois pontos numerados do OpenStreetMap). O botão acima abre o endereço exato.</p>')
   +'</aside></div>';
  var fig=$('[data-pvm]',host);
  if(shell){fig.classList.add('shell');return}
  /* rótulo do rio, ancorado em um ponto real da linha do Madeira */
  var rv=$('.m-river',fig),rio=$('.pvm-rio',fig);
  try{
    var len=rv.getTotalLength(),best=null,bd=1e9;
    for(var t=0;t<=len;t+=len/200){var pt=rv.getPointAtLength(t);if(pt.x<W*.06||pt.x>W*.7||pt.y<H*.12||pt.y>H*.9)continue;var d=Math.abs(pt.y-H*.62)+Math.abs(pt.x-W*.2)*.4;if(d<bd){bd=d;best={t:t,x:pt.x,y:pt.y}}}
    if(best){var a=rv.getPointAtLength(Math.max(0,best.t-14)),b=rv.getPointAtLength(Math.min(len,best.t+14));var ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;if(ang>90)ang-=180;if(ang<-90)ang+=180;
      rio.style.left=(best.x/W*100).toFixed(2)+'%';rio.style.top=(best.y/H*100).toFixed(2)+'%';rio.style.setProperty('--rot',ang.toFixed(1)+'deg')}else rio.style.display='none';
  }catch(err){rio.style.display='none'}
  if(R)routeAnim(fig,R);
  if(reduce){fig.classList.add('static')}
  else if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(en){
      if(en.isIntersecting&&en.intersectionRatio>=.3)fig.classList.add('go');
      fig.classList.toggle('off',!en.isIntersecting);fig._vis=en.isIntersecting;if(fig._vis)par(fig);
    })},{threshold:[0,.3]}).observe(fig);
  }else fig.classList.add('go');
  pvmList.push(fig);
}

/* rota da BR-364 ate o estudio: um unico percurso (vias reais do OSM), carro + cometa, contagem de km, chegada com pin. 7 s, pausa 2 s, repete; so anima visivel; reduced-motion = rota completa estatica */
function routeAnim(fig,R){
  var draw=$('.m-br-draw',fig),comet=$('.m-br-comet',fig),glow=$('.m-br-glow',fig),car=$('.m-br-car',fig),chip=$('[data-km]',fig),pin=$('.pvm-pin',fig);
  var total=draw.getTotalLength(),km=R.len_m/1000,DUR=7000,HOLD=2000,t0=0,raf=0,state='idle',arrivedOnce=false;
  fig.classList.add('rt');fig._route={total:total,km:km};
  function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
  function show(p){
    var q=ease(p),pt=draw.getPointAtLength(q*total);
    draw.style.strokeDashoffset=String(1-q);glow.style.strokeDashoffset=String(1-q);
    var c=.07;comet.style.strokeDasharray=c+' 2';comet.style.strokeDashoffset=String(-(Math.max(0,q-c)));comet.style.opacity=q<=0?0:1;
    car.setAttribute('cx',pt.x.toFixed(1));car.setAttribute('cy',pt.y.toFixed(1));car.style.opacity=q<=0?0:1;
    var left=Math.max(0,km*(1-q));
    chip.textContent=q>=.999?'Chegou: Estúdio Mentors':'faltam '+left.toFixed(1).replace('.',',')+' km';
    fig._rp=q;
  }
  function arrive(){
    pin.classList.add('arrived');arrivedOnce=true;fig.classList.remove('pulse');void fig.offsetWidth;fig.classList.add('pulse');
  }
  function frame(now){
    raf=0;if(fig._vis===false||document.hidden){state='idle';return}
    if(!t0)t0=now;var e=now-t0;
    if(e<DUR){state='run';show(e/DUR)}
    else if(e<DUR+HOLD){if(state!=='hold'){state='hold';show(1);arrive()}}
    else{t0=now;state='run';show(0)}
    raf=requestAnimationFrame(frame);
  }
  function start(){if(raf)return;t0=0;state='idle';show(0);raf=requestAnimationFrame(frame)}
  function stop(){if(raf){cancelAnimationFrame(raf);raf=0}state='idle'}
  fig._routeStart=start;
  if(reduce){show(1);draw.style.strokeDashoffset='0';comet.style.opacity=0;pin.classList.add('arrived');return}
  show(0);
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting&&en.intersectionRatio>=.3)start();else if(!en.isIntersecting)stop()})},{threshold:[0,.3]}).observe(fig);
  else start();
  document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else if(fig._vis)start()});
}
var pvmList=[],tick=0;
function par(fig){
  var r=fig.getBoundingClientRect(),vh=window.innerHeight,p=((r.top+r.height/2)-vh/2)/(vh/2+r.height/2);
  p=Math.max(-1,Math.min(1,p));fig.style.setProperty('--py',p.toFixed(3));
}
window.addEventListener('scroll',function(){
  if(reduce||tick)return;tick=requestAnimationFrame(function(){tick=0;pvmList.forEach(function(f){if(f._vis)par(f)})});
},{passive:true});
function initMaps(){
  var hosts=$$('[data-pvx]');if(!hosts.length)return;
  hosts.forEach(function(h){build(h,true)});
  if(!('IntersectionObserver' in window)){loadMap(function(){hosts.forEach(build)});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){io.unobserve(en.target);var h=en.target;loadMap(function(){build(h)})}})},{rootMargin:'500px 0px'});
  hosts.forEach(function(h){io.observe(h)});
}

/* ================= 6. modal de trabalhos do cliente ================= */
function clientModal(){
  var dlg=document.createElement('dialog');dlg.className='cmodal clmodal';dlg.id='clModal';dlg.setAttribute('aria-labelledby','clmT');
  dlg.innerHTML='<button class="clm-x" type="button" aria-label="Fechar">&times;</button><div class="clm-in"><h2 id="clmT"></h2><figure class="clm-main"><img alt=""></figure><p class="clm-cap"></p><ul class="clm-th" aria-label="Fotos do trabalho"></ul></div>';
  document.body.appendChild(dlg);
  var img=$('.clm-main img',dlg),cap=$('.clm-cap',dlg),th=$('.clm-th',dlg),ttl=$('#clmT',dlg),last=null;
  function show(f,i,list){img.src=f.arquivo||f.thumb;img.alt=f.descricao||'Trabalho do cliente';cap.textContent=(f.descricao||'')+(list.length>1?'  ('+(i+1)+' de '+list.length+')':'');
    $$('button',th).forEach(function(b,j){b.setAttribute('aria-pressed',j===i?'true':'false')})}
  function open(slug,nome,btn){
    var c=(window.CLIENTES||[]).filter(function(x){return x.slug===slug})[0],fs=(c&&c.fotos||[]).filter(function(f){return f&&(f.arquivo||f.thumb)});
    if(!fs.length)return;last=btn;ttl.textContent=nome;
    th.innerHTML=fs.map(function(f,i){return '<li><button type="button" aria-pressed="'+(i===0)+'" aria-label="Foto '+(i+1)+' de '+fs.length+'"><img src="'+esc(f.thumb||f.arquivo)+'" alt="" width="64" height="64" loading="lazy" decoding="async"></button></li>'}).join('');
    $$('button',th).forEach(function(b,i){b.addEventListener('click',function(){show(fs[i],i,fs)})});
    show(fs[0],0,fs);if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');
  }
  $('.clm-x',dlg).addEventListener('click',function(){dlg.close()});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
  dlg.addEventListener('close',function(){if(last&&last.focus)last.focus()});
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-trab]');if(b){e.preventDefault();open(b.dataset.trab,b.dataset.nome,b)}});
}

/* ================= início ================= */
function start(){
  document.documentElement.classList.add('hydrated');
  pins();watchGrids();scan();initMaps();clientModal();
  window.addEventListener('hashchange',function(){setTimeout(function(){pins();watchGrids();scan()},50);setTimeout(scan,700)});
  setTimeout(function(){watchGrids();scan()},900);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
