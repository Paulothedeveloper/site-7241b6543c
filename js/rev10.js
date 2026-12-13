/* rev10: marca h1 longos (mais de 38 caracteres) para a escala menor no celular. Ver MOBILE-MUDANCAS.md */
(function(){document.querySelectorAll('h1').forEach(function(h){if(h.textContent.replace(/\s+/g,' ').trim().length>38)h.classList.add('h1-long')})})();

/* ---- faixas animadas (divisores): UM sentido, loop exato, sem emenda e sem vazio ----
   Cada trilha .dv-t tem 2 copias identicas do conjunto; a rev10 mede a largura de UMA copia (--cw, px), garante copias
   suficientes para cobrir viewport + 1 copia e anima de 0 a -cw (linear infinite). Direcao alterna por faixa (par: esquerda, impar: direita). */
(function(){
  function fixStrip(d,idx){
    var t=d.querySelector('.dv-t');if(!t||!(d.classList.contains('dv-mq')||d.classList.contains('dv-film')))return;
    if(!t._half){var n=t.children.length;if(n<2)return;t._half=n/2;t._set=[].slice.call(t.children,0,n/2).map(function(x){return x.cloneNode(true)})}
    var kids=t.children;if(!kids[t._half]||t.getBoundingClientRect().width===0)return;
    var cw=kids[t._half].offsetLeft-kids[0].offsetLeft;if(!(cw>20))return;
    var vw=d.clientWidth||innerWidth;
    while(t.scrollWidth<vw+cw+2&&t.children.length<t._half*8){t._set.forEach(function(c){t.appendChild(c.cloneNode(true))})}
    t.style.setProperty('--cw',cw+'px');d.dataset.dir=(idx%2)?'r':'l';
  }
  function all(){var i=0;[].forEach.call(document.querySelectorAll('.page.on .dv'),function(d){fixStrip(d,i++)});
    [].forEach.call(document.querySelectorAll('.dv'),function(d,k){if(!d.dataset.dir)d.dataset.dir=(k%2)?'r':'l'})}
  var tm;function later(){clearTimeout(tm);tm=setTimeout(all,120)}
  window.addEventListener('hashchange',later);window.addEventListener('resize',later);window.addEventListener('load',later);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(later);later();
})();

/* ---- filtros idempotentes: clicar na aba ja ativa nao re-renderiza a grade (evita 2o piscar) ---- */
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('#swFilters .chip,#swFiltersHome .chip,#caseFilters .chip,#clChips .qc-chip,#teamFilters .chip');
  if(b&&b.getAttribute('aria-pressed')==='true'){e.stopImmediatePropagation();e.preventDefault()}
},true);

/* ---- Cases: puxa os CLIENTES reais (data-clientes) + videos/Instagram que ja existiam ----
   Dados lidos em tempo de execucao de window.__clientesExibidos (rev8: so visivel!==false e nao retidos) e window.CLIENTES (fotos[], servicos[]).
   "O que a gente fez" so aparece se existir em servicos[] do dado; nada e inventado. Ordem: mais material (fotos) primeiro. */
(function(){
  var ac=document.getElementById('allCases'),box=document.getElementById('caseFilters'),hc=document.getElementById('homeCases');
  var CL=window.__clientesExibidos||[],FULL={};(window.CLIENTES||[]).forEach(function(c){FULL[c.slug]=c});
  if(!ac||!box||!CL.length)return;
  var CATN={empresa:'Empresa ou marca',profissional:'Profissional',projeto:'Projeto ou podcast',instituicao:'Instituição','comunicacao politica':'Comunicação política'};
  var CATF={empresa:'Empresas e marcas',profissional:'Profissionais',projeto:'Projetos e podcasts',instituicao:'Instituições','comunicacao politica':'Comunicação política'};
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  var IG='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/></svg>';
  var items=CL.map(function(o){var f=FULL[o.slug]||{},fotos=(f.fotos||[]).filter(function(x){return x&&(x.thumb||x.arquivo)});
    var img=fotos.length?{src:fotos[0].thumb||fotos[0].arquivo,tipo:'foto'}:(o.img?{src:o.img.src,tipo:o.img.tipo}:null);
    var sv=(f.servicos||[]).filter(function(s){return !/contrato|cobran/i.test(s)});
    return {o:o,n:fotos.length,img:img,serv:sv.slice(0,3),cat:o.cat}}).sort(function(a,b){return b.n-a.n});
  function clientNode(it){
    var o=it.o,tit=o.sigla||o.nome,h=(o.ig&&o.ig.status==='confirmado'&&o.ig.handle)?o.ig.handle.replace(/^@/,''):'',url=o.ig&&o.ig.url;
    var a=document.createElement('article');a.className='ccard cl-case';a.dataset.cat=it.cat;a.dataset.k='cliente';
    var im=it.img?'<span class="cimg cl-'+it.img.tipo+'"><img src="'+esc(it.img.src)+'" alt="'+esc(tit)+'" loading="lazy" decoding="async" width="600" height="375"></span>':'<span class="cimg cl-sem"><i>'+esc(tit.slice(0,2).toUpperCase())+'</i></span>';
    a.innerHTML=im+'<span class="mono ck">'+esc(CATN[it.cat]||'Cliente')+'</span><h3 class="ct">'+esc(tit)+'</h3>'
      +(it.serv.length?'<span class="cl-faz">'+esc(it.serv.join(' · '))+'</span>':(o.segmento?'<span class="cl-faz">'+esc(o.segmento)+'</span>':''))
      +'<span class="cl-acts">'+(it.n?'<button type="button" class="btn ghost sm" data-trab="'+esc(o.slug)+'" data-nome="'+esc(tit)+'">Ver trabalhos ('+it.n+')</button>':'')
      +(h&&url?'<a class="cl-ig" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" aria-label="Instagram de '+esc(tit)+': @'+esc(h)+' (abre em nova aba)">'+IG+'<span>@'+esc(h)+'</span></a>':'')+'</span>';
    return a;
  }
  var vids=[].slice.call(ac.children),MSC=(window.MOCK&&window.MOCK.cases)||[];
  vids.forEach(function(n){var c=MSC.filter(function(x){return x.id===n.dataset.id})[0];n.dataset.k=c?c.k:'video'});
  var cn=items.map(clientNode);
  var cats=[];items.forEach(function(it){if(cats.indexOf(it.cat)<0&&CATF[it.cat])cats.push(it.cat)});
  var F=[['todos','Todos'],['cliente','Clientes'],['podcast','Podcast'],['video','Vídeos'],['instagram','Instagram']].concat(cats.map(function(c){return ['cat:'+c,CATF[c]]}));
  box.innerHTML=F.map(function(x,i){return '<button class="chip" type="button" data-f="'+esc(x[0])+'" aria-pressed="'+(i===0)+'">'+esc(x[1])+'</button>'}).join('');
  var cnt=document.getElementById('caseCount');if(!cnt){cnt=document.createElement('p');cnt.id='caseCount';cnt.className='mono mute';cnt.setAttribute('role','status');box.insertAdjacentElement('afterend',cnt)}
  function pick(f){
    if(f==='todos')return cn.concat(vids);
    if(f==='cliente')return cn;
    if(f.indexOf('cat:')===0)return cn.filter(function(n){return n.dataset.cat===f.slice(4)});
    return vids.filter(function(n){return n.dataset.k===f});
  }
  function render(f){var arr=pick(f);var fr=document.createDocumentFragment();arr.forEach(function(n){fr.appendChild(n)});ac.replaceChildren(fr);
    cnt.textContent=(f==='todos'?cn.length+' clientes e '+vids.length+' conteúdos públicos (YouTube e Instagram)':'Mostrando '+arr.length+' de '+(cn.length+vids.length));}
  box.addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;[].forEach.call(box.children,function(o){o.setAttribute('aria-pressed',o===b?'true':'false')});render(b.dataset.f)});
  render('todos');
  /* Home: 4 clientes com mais material + 2 conteudos */
  if(hc){hc.textContent='';cn.slice(0,4).forEach(function(n){hc.appendChild(clientNode(items[cn.indexOf(n)]))});
    var sel=[].slice.call(document.querySelectorAll('#homeCases')).length;vids.slice(0,2).forEach(function(n){hc.appendChild(n.cloneNode(true))})}
  /* o clone perde os listeners do modal de video: delega o clique */
  if(hc)hc.addEventListener('click',function(e){var b=e.target.closest('.ccard[data-id]');if(!b)return;var orig=vids.filter(function(n){return n.dataset.id===b.dataset.id})[0];if(orig&&orig!==b)orig.click()});
  /* textos de venda */
  var t=document.querySelector('.page[data-page="cases"] .band .mute');if(t)t.textContent='Quem já grava e cresce com a Mentors: veja os trabalhos de cada cliente, os vídeos no YouTube e os posts do nosso Instagram.';
  var n=document.querySelector('.page[data-page="cases"] .note');if(n)n.innerHTML='Quer ver o seu trabalho aqui? <a href="#/contato">Peça um orçamento</a>.';
  var th=document.querySelector('#s-cases .mute');if(th)th.textContent='Clientes e projetos que já atendemos. Veja os trabalhos de cada um ou assista no YouTube.';
})();

/* ---- reveal com rede de seguranca: conteudo nunca fica invisivel se o IntersectionObserver falhar ---- */
(function(){
  function rescue(all){[].forEach.call(document.querySelectorAll('.rv:not(.in)'),function(e){var r=e.getBoundingClientRect();if(all||(r.top<innerHeight&&r.bottom>0))e.classList.add('in')})}
  if(!('IntersectionObserver' in window)){rescue(true);return}
  var t;function later(){clearTimeout(t);t=setTimeout(function(){rescue(false)},1500)}
  window.addEventListener('load',later);window.addEventListener('scroll',later,{passive:true});window.addEventListener('hashchange',later);
})();

/* ---- "ver mais" nas listas longas do celular (IA e Software): mostra 8 projetos e abre o resto sob demanda ---- */
(function(){
  var g=document.getElementById('swGrid');if(!g||!g.parentNode)return;
  var b=document.createElement('button');b.type='button';b.className='btn ghost vermais';b.id='swMais';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','swGrid');b.textContent='Ver mais projetos';
  g.insertAdjacentElement('afterend',b);
  function sync(){var mob=window.innerWidth<=860,n=g.children.length;b.hidden=!(mob&&n>8);if(b.hidden||g.classList.contains('open')){b.hidden=b.hidden}}
  b.addEventListener('click',function(){var o=g.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Ver menos':'Ver mais projetos ('+(g.children.length-8)+')'});
  new MutationObserver(function(){sync();if(!g.classList.contains('open'))b.textContent='Ver mais projetos ('+Math.max(0,g.children.length-8)+')'}).observe(g,{childList:true});
  window.addEventListener('resize',sync);sync();b.textContent='Ver mais projetos ('+Math.max(0,g.children.length-8)+')';
})();
