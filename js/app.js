(function(){
'use strict';
var M=window.MOCK,$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(h){var t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function tag(s){return '<span class="tag '+s+'">'+M.tag[s]+'</span>'}

/* ---------- conteúdo gerado ---------- */
function buildPipe(root){
  var list='<ul class="pipe-list" role="tablist" aria-label="Etapas com IA">'+M.caps.map(function(c,i){
   return '<li role="presentation"><button role="tab" id="pt'+root.id+i+'" aria-selected="'+(i===0)+'" aria-controls="pp'+root.id+'" tabindex="'+(i?-1:0)+'" data-i="'+i+'"><span class="n">'+c.n+'</span><span class="t">'+c.t+'</span><span aria-hidden="true" class="mono">&rarr;</span></button></li>'}).join('')+'</ul>';
  root.innerHTML=list+'<div class="pipe-panel" role="tabpanel" id="pp'+root.id+'" tabindex="0"></div>';
  var panel=$('.pipe-panel',root);
  function show(i){
    var c=M.caps[i];
    panel.setAttribute('aria-labelledby','pt'+root.id+i);
    panel.innerHTML='<span class="corner">'+tag(c.s)+'</span><p class="mono mute">Etapa '+c.n+' de 09</p><h3>'+c.t+'</h3>'+window.MS.stage(c)+'<p>'+c.d+'</p><ul class="tools" aria-label="Ferramentas">'+c.tools.map(window.MS.chip).join('')+'</ul><p class="proof"><b>Prova:</b> '+c.proof+'</p>';
    if(window.gsap&&!reduce)gsap.fromTo(panel.children,{opacity:0,y:14},{opacity:1,y:0,duration:.45,stagger:.05,ease:'expo.out'});
  }
  var btns=$$('button',root);
  btns.forEach(function(b,i){
    b.addEventListener('click',function(){sel(i)});
    b.addEventListener('keydown',function(e){
      var k=e.key,n=i;
      if(k==='ArrowDown'||k==='ArrowRight')n=(i+1)%btns.length;else if(k==='ArrowUp'||k==='ArrowLeft')n=(i-1+btns.length)%btns.length;else if(k==='Home')n=0;else if(k==='End')n=btns.length-1;else return;
      e.preventDefault();sel(n);btns[n].focus();
    });
  });
  function sel(i){btns.forEach(function(b,j){b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});show(i)}
  show(0);
}
function services(root,n){ if(!root)return;
  var arr=M.services.slice(0,n||99);
  root.innerHTML=arr.map(function(s,i){
   var id=(root.id||'s')+i;
   return '<li><button class="row" aria-expanded="false" aria-controls="d'+id+'"><span class="mono">0'+(i+1)+'</span><span class="t">'+s.t+'</span><span class="d">'+s.d+'</span><span class="ar" aria-hidden="true">+</span></button><div class="detail" id="d'+id+'" role="region"><ul>'+s.x.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><a class="btn" href="#/contato">Orçar '+s.t.toLowerCase()+'</a></div></li>'}).join('');
  $$('.row',root).forEach(function(b){b.addEventListener('click',function(){
    var open=b.getAttribute('aria-expanded')==='true';
    $$('.row',root).forEach(function(o){o.setAttribute('aria-expanded','false');$('#'+o.getAttribute('aria-controls')).classList.remove('on')});
    if(!open){b.setAttribute('aria-expanded','true');$('#'+b.getAttribute('aria-controls')).classList.add('on')}
  })});
}
function casesList(root,filter,limit){
  var arr=M.cases.filter(function(c){return !filter||filter==='todos'||c.k===filter}).slice(0,limit||99);
  root.innerHTML=arr.length?arr.map(function(c,i){
    var inner='<span class="c">'+String(i+1).padStart(2,'0')+'</span><span class="t">'+esc(c.t)+'</span><span class="y2"><span class="c">'+esc(c.c)+'</span><br><span class="c" style="opacity:.75">'+esc(c.s)+'</span></span><span class="c">'+(c.pub?'Público':'Reservado')+'</span>';
    var a=c.pub?'<a class="row credit" href="'+c.url+'" target="_blank" rel="noopener noreferrer" data-img="'+c.img+'" aria-label="'+esc(c.t)+', '+esc(c.c)+', abre o vídeo no YouTube">'+inner+'</a>':'<div class="row credit res" tabindex="0" data-img="'+c.img+'" style="cursor:default" aria-label="'+esc(c.t)+', '+esc(c.res)+'">'+inner+'</div>';
    return '<li>'+a+'</li>'}).join(''):'<li class="row credit"><span></span><span class="t">Nenhum case nesse filtro ainda</span></li>';
  bindPeek(root);
}
var peek=$('#peek'),peekImg=$('img',peek);
function bindPeek(root){
  $$('.credit',root).forEach(function(r){
    r.addEventListener('mouseenter',function(){peekImg.src=r.dataset.img;peek.classList.add('on')});
    r.addEventListener('mousemove',function(e){peek.style.left=(e.clientX+190)+'px';peek.style.top=(e.clientY)+'px'});
    r.addEventListener('mouseleave',function(){peek.classList.remove('on')});
    r.addEventListener('focus',function(){peekImg.src=r.dataset.img;peek.style.left='70%';peek.style.top='50%';peek.classList.add('on')});
    r.addEventListener('blur',function(){peek.classList.remove('on')});
  });
}
function eps(root){
  root.innerHTML=M.eps.map(function(e){return '<a class="ep" href="https://www.youtube.com/watch?v='+e.id+'" target="_blank" rel="noopener noreferrer"><div class="media" style="aspect-ratio:16/9"><img src="assets/yt-'+e.id+'.jpg" alt="Miniatura: '+esc(e.t)+'" loading="lazy"><span class="cap mono">YouTube</span></div><h3>'+esc(e.t)+'</h3><span class="mono mute">'+e.c+'</span></a>'}).join('');
}
function matrix(){
  $('#matrix').innerHTML=M.caps.map(function(c){return '<div class="cap-row"><span class="n">'+c.n+'</span><h3>'+c.t+'</h3><div><p>'+c.d+'</p><ul class="tools">'+c.tools.map(window.MS.chip).join('')+'</ul><p style="font-size:14px;margin-top:8px" class="mute"><b>Prova:</b> '+c.proof+'</p></div><div class="tag-col">'+tag(c.s)+'</div></div>'}).join('');
  if($('#soft'))$('#soft').innerHTML=M.soft.map(function(s){return '<div>'+tag(s[2])+'<h3>'+s[0]+'</h3><p class="mute">'+s[1]+'</p></div>'}).join('');
}
function roster(){if(!$('#roster'))return;$('#roster').innerHTML=M.team.map(function(p){return '<li><b>'+p[0]+'</b><span class="mute">'+p[1]+'</span></li>'}).join('')}
function reel(){
  var imgs=[1,2,3,4,5,6].map(function(n){return 'assets/estudio/reel-'+n+'.webp'});
  var one=imgs.map(function(s,i){return '<div class="frame"><img src="'+s+'" alt="" width="320" height="200" loading="lazy" decoding="async"><span class="mono">FR '+String(i*24+1).padStart(3,'0')+'</span></div>'}).join('');
  $('#reelTrack').innerHTML=one+one;
}
function igSlots(){
  $('#igSlots').innerHTML=[1,2,3].map(function(i){return '<div class="media" style="aspect-ratio:1/1;display:grid;place-items:center;border:1px dashed #555"><span class="mono mute" style="text-align:center;padding:16px">Placeholder<br>post '+i+' do feed real</span></div>'}).join('');
}
function filters(){
  var f=[['todos','Todos'],['podcast','Podcast'],['filme','Filme'],['evento','Evento'],['ia','IA']];
  var box=$('#caseFilters');
  box.innerHTML=f.map(function(x,i){return '<button class="chip" data-f="'+x[0]+'" aria-pressed="'+(i===0)+'">'+x[1]+'</button>'}).join('');
  $$('.chip',box).forEach(function(b){b.addEventListener('click',function(){
    $$('.chip',box).forEach(function(o){o.setAttribute('aria-pressed',o===b)});
    casesList($('#allCases'),b.dataset.f);
  })});
}
/* configurador */
function cfg(){
  var F=$('#cfgFormat'),A=$('#cfgAI');
  F.innerHTML=M.cfgFormats.map(function(f,i){return '<label class="opt"><input type="radio" name="fmt" value="'+f+'"'+(i===0?' checked':'')+'><span>'+f+'</span></label>'}).join('');
  A.innerHTML=M.cfgAI.map(function(f,i){return '<label class="opt"><input type="checkbox" value="'+f+'"'+(i<2?' checked':'')+'><span>'+f+'</span></label>'}).join('');
  var steps=$('#cfgSteps'),go=$('#cfgGo');
  function render(){
    var fmt=$('input[name=fmt]:checked',F).value,ai=$$('input:checked',A).map(function(i){return i.value});
    var s=[['Briefing de '+fmt.toLowerCase(),0],['Proposta e referência',ai.indexOf('Roteiro')>-1],['Imagens geradas para aprovar',ai.indexOf('Imagens geradas')>-1],['Planos de vídeo generativo',ai.indexOf('Vídeo generativo')>-1],['Gravação no estúdio ou externa',0],['Voz e dublagem',ai.indexOf('Voz e dublagem')>-1],['Edição, cor e trilha',0],['Legendas e cortes automáticos',ai.indexOf('Legendas e cortes')>-1],['Entrega no portal com aprovação',0],['Atendimento no WhatsApp após o lançamento',ai.indexOf('Atendimento no WhatsApp')>-1]];
    var hasGen=ai.indexOf('Imagens geradas')>-1||ai.indexOf('Vídeo generativo')>-1;
    steps.innerHTML=s.map(function(x){var isAI=x[1]===true;var labelOnly=(x[0]==='Gravação no estúdio ou externa'&&hasGen&&ai.length>1);
      var optional=/^(Imagens|Planos|Voz|Legendas|Atendimento)/.test(x[0]);
      if(optional&&!isAI)return '';
      return '<li class="'+(isAI?'ai':'')+'">'+x[0]+'</li>'}).join('');
    go.setAttribute('href','#/contato?fluxo='+encodeURIComponent(fmt+': '+ai.join(', ')));
    window.__fluxo=fmt+' com IA em: '+(ai.join(', ')||'nenhuma etapa');
  }
  $$('input',F).concat($$('input',A)).forEach(function(i){i.addEventListener('change',render)});
  render();
}
/* reserva */
function booking(){
  var slots=$('#slots'),h=['09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00'];
  slots.innerHTML=h.map(function(t,i){return '<label><input type="radio" name="slot" value="'+t+'"'+(i===1?' checked':'')+(i===3?' disabled':'')+'><span>'+t+'</span></label>'}).join('');
  var d=new Date();d.setDate(d.getDate()+3);$('#bDia').value=d.toISOString().slice(0,10);
  var PRECO_HORA=250,PRECO_EP=500;
  function tot(){var pod=$('#bModo').value==='podcast';$('#bHWrap').hidden=pod;$('#bEpWrap').hidden=!pod;
    var v=pod?PRECO_EP*parseInt($('#bEp').value,10):PRECO_HORA*parseInt($('#bH').value,10);
    $('#bTot').textContent='R$ '+v.toLocaleString('pt-BR')}
  ['#bH','#bModo','#bEp','#bFmt'].forEach(function(q){$(q).addEventListener('change',tot)});tot();
  $('#book').addEventListener('submit',function(e){e.preventDefault();$('#bOk').classList.add('on')});
}
/* formulário */
function quote(){
  var f=$('#quote');
  function check(inp,valid){var w=inp.closest('.f');w.classList.toggle('err',!valid);inp.setAttribute('aria-invalid',!valid);var m=$('.msg',w);if(m){m.id=inp.id+'E';if(!valid)inp.setAttribute('aria-describedby',m.id);else inp.removeAttribute('aria-describedby')}return valid}
  var rules={qNome:function(v){return v.trim().length>1},qWa:function(v){return v.replace(/\D/g,'').length>=10},qMsg:function(v){return v.trim().length>5}};
  Object.keys(rules).forEach(function(id){var i=$('#'+id);i.addEventListener('blur',function(){check(i,rules[id](i.value))});i.addEventListener('input',function(){if(i.closest('.f').classList.contains('err'))check(i,rules[id](i.value))})});
  f.addEventListener('submit',function(e){e.preventDefault();var ok=true,first=null;
    Object.keys(rules).forEach(function(id){var i=$('#'+id);var v=check(i,rules[id](i.value));if(!v){ok=false;first=first||i}});
    if(first)first.focus();
    $('#qOk').classList.toggle('on',ok);
    if(ok&&window.__fluxo)$('#qOk').textContent='Recebido (exemplo). Fluxo escolhido: '+window.__fluxo+'. Nada foi enviado: este é um mock.';
  });
}

/* ---------- hero: canvas e timecode ---------- */
function hero(){
  /* rev7: fundo animado antigo removido; o fundo agora é js/chuva.js */
  var tcs=$$('.tc'),s0=performance.now();
  function pad(n){return String(n).padStart(2,'0')}
  function tick(){var e=(performance.now()-s0),f=Math.floor(e/1000*24)%24,s=Math.floor(e/1000)%60,m=Math.floor(e/60000)%60;var v='00:'+pad(m)+':'+pad(s)+':'+pad(f);tcs.forEach(function(x){x.textContent=v})}
  if(reduce){tcs.forEach(function(x){x.textContent='00:00:12:00'})}else setInterval(tick,41);
}
function heroIn(){
  if(!window.gsap||reduce)return;
  var spans=$$('.hero h1 .ln>span');
  gsap.set(spans,{yPercent:110});
  gsap.to(spans,{yPercent:0,duration:.9,stagger:.12,ease:'expo.out',delay:.1});
  gsap.killTweensOf('.hero-row>*');gsap.fromTo('.hero-row>*',{opacity:0,y:24},{opacity:1,y:0,duration:.8,stagger:.1,delay:.6,ease:'expo.out',overwrite:true,clearProps:'opacity,transform'});
}

/* ---------- roteamento ---------- */
var pages=$$('.page'),links=$$('.nav a:not(.btn)');
function route(){
  var rootEl=document.documentElement,firstPaint=!rootEl.classList.contains('routed')&&rootEl.classList.contains('r-home');
  var h=location.hash.replace(/^#\/?/,'').split('?')[0]||'home';
  var pg=pages.filter(function(p){return p.dataset.page===h})[0]||pages[0];
  pages.forEach(function(p){p.classList.toggle('on',p===pg)});
  links.forEach(function(a){var on=a.getAttribute('href')==='#/'+pg.dataset.page;if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  document.title=pg.dataset.title+' | Mentors Studio, Porto Velho (MOCK)';
  window.scrollTo(0,0);
  setTimeout(function(){window.dispatchEvent(new Event('resize'))},30);
  $('#nav').classList.remove('on');$('#burger').setAttribute('aria-expanded','false');
  reveal(pg);
  if(pg.dataset.page==='home'){if(!firstPaint)heroIn();countUp()}
  rootEl.classList.add('routed');
  if(!reduce&&window.ScrollTrigger&&pg.dataset.page==='home'){ScrollTrigger.getAll().forEach(function(s){s.kill()})}
}
var io=null;
function reveal(pg){
  $$('.rv',pg).forEach(function(n){n.classList.remove('in')});
  if(!('IntersectionObserver' in window)||reduce){$$('.rv',pg).forEach(function(n){n.classList.add('in')});return}
  if(io)io.disconnect();
  io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.05});
  $$('.rv',pg).forEach(function(n){io.observe(n)});
}
function countUp(){/* contadores agora em rev4.js (ao entrar na viewport) */}
/* menu */
$('#burger').addEventListener('click',function(){var on=$('#nav').classList.toggle('on');this.setAttribute('aria-expanded',on);this.setAttribute('aria-label',on?'Fechar menu':'Abrir menu')});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&$('#nav').classList.contains('on')){$('#nav').classList.remove('on');$('#burger').setAttribute('aria-expanded','false');$('#burger').focus()}});

/* init */
buildPipe($('#pipeHome'));
services($('#homeServices'),4);services($('#allServices'));

eps($('#homeEps'));eps($('#allEps'));
matrix();roster();reel();cfg();booking();quote();hero();
window.addEventListener('hashchange',route);route();
$$('[data-wa]').forEach(function(a){a.href='https://wa.me/5569996022671';a.target='_blank';a.rel='noopener noreferrer'});
})();
