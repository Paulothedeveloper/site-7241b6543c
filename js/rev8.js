/* Rev8: "Quem confia na gente" (Home: marquee de 2 fileiras + contador; #/clientes: lista completa com filtro, busca e "carregar mais").
   Dados lidos EM TEMPO DE EXECUÇÃO de window.CLIENTES_CONFIANCA (data-clientes/clientes-confianca.js), completados por slug com window.CLIENTES
   (instagram, fotos). Nada é copiado para o código. Só entra quem tem visivel !== false. Quem está "retido_confirmar_dono" mostra só nome e tile neutro. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var FLAGS=window.MOCK_FLAGS||{};
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var FULL={};(window.CLIENTES||[]).forEach(function(c){FULL[c.slug]=c});
var CATS=[['todos','Todos'],['empresa','Empresas e marcas'],['profissional','Profissionais'],['projeto','Projetos e podcasts'],['instituicao','Instituições'],['comunicacao politica','Comunicação política']];
var CATNOME={empresa:'Empresa ou marca',profissional:'Profissional',projeto:'Projeto ou podcast',instituicao:'Instituição','comunicacao politica':'Comunicação política'};
var IGSVG='<svg class="qc-igi" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/></svg>';

function retido(c){return [c.status_publicacao,c.autorizacao_uso,c.privacidade,c.retido_confirmar_dono===true?'retido_confirmar_dono':''].indexOf('retido_confirmar_dono')>-1}
function norm(c){
  var f=FULL[c.slug]||{},o={slug:c.slug,nome:c.nome,semIg:!!c.sem_instagram||/sem instagram/i.test(c.nota_instagram||''),sigla:c.sigla||f.sigla||null,nfotos:((f.fotos||[]).filter(function(x){return x&&(x.arquivo||x.thumb)}).length),cat:c.categoria||f.categoria||'empresa',segmento:c.segmento||f.segmento||null,retido:retido(c)||retido(f)};
  var ig=c.instagram||f.instagram||{status:c.instagram_status||'aguardando_dono'};
  o.ig={status:ig.status||c.instagram_status||'aguardando_dono',handle:ig.handle||null,url:ig.url||null,outros:(ig.outros||[]).filter(function(x){return x&&x.handle&&igOk(x.url)})};
  if(o.retido){o.ig={status:'aguardando_dono'};o.img=null;return o}
  var ip=c.imagem_principal,src=null,tipo=null;
  if(ip&&typeof ip==='object'){tipo=ip.tipo||null;src=(tipo==='foto'?(ip.retrato_4x5||ip.thumb||ip.arquivo):(ip.thumb||ip.arquivo))||ip.src||ip.url||null}else if(ip){src=ip}
  if(src&&!tipo)tipo=c.imagem_tipo||c.imagem_principal_tipo||null;
  if(!src&&!('imagem_principal' in c)){
    if(c.logo&&c.logo_status!=='ausente'){src=c.logo;tipo='logo'}
    else if(c.avatar){src=c.avatar;tipo='avatar'}
    else if(f.fotos&&f.fotos[0]){src=f.fotos[0].thumb||f.fotos[0].arquivo;tipo='foto'}
  }
  if(src&&!tipo)tipo=/logo/i.test(src)?'logo':(/avatar/i.test(src)?'avatar':'foto');
  if(src&&tipo==='foto'&&f.fotos){for(var i=0;i<f.fotos.length;i++){if(f.fotos[i].arquivo===src&&f.fotos[i].thumb){src=f.fotos[i].thumb;break}}}
  o.img=src?{src:src,tipo:(tipo==='perfil'||tipo==='avatar_instagram')?'avatar':tipo}:null;
  return o;
}
var RAW=(window.CLIENTES_CONFIANCA||[]).filter(function(c){return c.visivel!==false});
RAW.sort(function(a,b){return (a.ordem||0)-(b.ordem||0)});
var ITEMS=RAW.map(norm);
window.__clientesExibidos=ITEMS;

function iniciais(n){var p=String(n).replace(/[^A-Za-zÀ-ÿ ]/g,'').split(/\s+/).filter(Boolean);return ((p[0]||'?')[0]+(p.length>1?p[p.length-1][0]:'')).toUpperCase()}
function igOk(u){return typeof u==='string'&&/^https:\/\/(www\.)?instagram\.com\//i.test(u)}
function igHtml(o,dup){
  var s=o.ig.status,h=(o.ig.handle||'').replace(/^@/,'');
  if(s==='confirmado'&&h&&igOk(o.ig.url)){
    if(dup)return '<span class="qc-ig">'+IGSVG+'<span>@'+esc(h)+'</span></span>';
    return '<a class="qc-ig qc-ig-a" href="'+esc(o.ig.url)+'" target="_blank" rel="noopener noreferrer" aria-label="Instagram de '+esc(o.nome)+': @'+esc(h)+' (abre em nova aba)">'+IGSVG+'<span>@'+esc(h)+'</span></a>';
  }
  if(s==='provavel'&&h){
    return '<span class="qc-ig qc-ig-p">'+IGSVG+'<span>@'+esc(h)+'</span>'+(FLAGS.igAConfirmar===false?'':'<em class="qc-conf mono">a confirmar</em>')+'</span>';
  }
  if(o.semIg)return '<span class="qc-ig qc-ig-0 qc-ig-none">Sem Instagram por enquanto</span>';
  return '<span class="qc-ig qc-ig-0">Instagram em breve</span>';
}
function maisHtml(o,dup){
  if(!o.ig.outros||!o.ig.outros.length||o.ig.status!=='confirmado')return '';
  return '<ul class="qc-mais" '+(dup?'':'aria-label="Outros perfis de '+esc(o.nome)+'"')+'>'+o.ig.outros.map(function(x){var h=x.handle.replace(/^@/,'');return '<li>'+(dup?'<span class="qc-chipig">'+IGSVG+'<span>@'+esc(h)+'</span></span>':'<a class="qc-chipig" href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer" aria-label="Instagram de '+esc(o.nome)+': @'+esc(h)+' (abre em nova aba)">'+IGSVG+'<span>@'+esc(h)+'</span></a>')+'</li>'}).join('')+'</ul>';
}
function card(o,opt){
  opt=opt||{};var dup=!!opt.dup;
  var im;
  if(o.img){
    im='<img class="qc-'+esc(o.img.tipo)+'" src="'+esc(o.img.src)+'" alt="'+(dup?'':esc(o.sigla||o.nome))+'" width="600" height="750" '+(opt.eager?'':'loading="lazy" ')+'decoding="async">';
  }else{
    im='<span class="qc-ini" aria-hidden="true">'+esc(iniciais(o.nome))+'</span>';
  }
  var seg=o.segmento?'<span class="qc-seg">'+esc(o.segmento)+'</span>':'';
  var tit=o.sigla||o.nome,full=(o.sigla&&o.nome!==o.sigla)?'<p class="qc-full">'+esc(o.nome)+'</p>':'';
  var trab=(opt.trab&&!dup&&o.nfotos>0&&!o.retido)?'<button type="button" class="qc-trab" data-trab="'+esc(o.slug)+'" data-nome="'+esc(tit)+'">Ver trabalhos ('+o.nfotos+')</button>':'';
  return '<li class="qc-card'+(o.img?'':' qc-sem')+'" data-cat="'+esc(o.cat)+'"'+(dup?' aria-hidden="true"':'')+'><div class="qc-fig qc-t-'+(o.img?esc(o.img.tipo):'sem')+'">'+im+'</div><div class="qc-tx"><h3 class="qc-nome">'+esc(tit)+'</h3>'+full+'<p class="qc-cat mono">'+esc(CATNOME[o.cat]||'Cliente')+'</p>'+seg+igHtml(o,dup)+maisHtml(o,dup)+trab+'</div></li>';
}

/* ---------- Home: marquee de duas fileiras ---------- */
function mount(){
  var n=ITEMS.length;
  $$('[data-cli-n]').forEach(function(e){e.textContent=String(n)});
  var host=$('#cliMq');if(!host)return;
  if(!n){host.innerHTML='<p class="mute">Lista de clientes indisponível.</p>';return}
  if(reduce){
    host.classList.add('qm-static');
    host.innerHTML='<ul class="qc-grid" aria-label="Clientes em destaque">'+ITEMS.slice(0,12).map(function(o,i){return card(o,{})}).join('')+'</ul>';
    return;
  }
  var a=[],b=[];ITEMS.forEach(function(o,i){(i%2?b:a).push(o)});
  if(!b.length)b=a.slice().reverse();
  function row(list,rev,id){
    var dur=Math.max(40,list.length*5.5);
    var one=list.map(function(o){return card(o,{})}).join('');
    var two=list.map(function(o){return card(o,{dup:true})}).join('');
    return '<div class="qm-row'+(rev?' qm-rev':'')+'"><ul class="qm-track" style="--qm-dur:'+dur+'s" '+(id?'aria-label="'+id+'"':'')+'>'+one+two+'</ul></div>';
  }
  host.innerHTML=row(a,false,'Clientes, primeira fileira')+row(b,true,'Clientes, segunda fileira');
  var btn=$('#cliPause');
  function setP(p){host.classList.toggle('qm-paused',p);if(btn){btn.setAttribute('aria-pressed',p?'true':'false');btn.textContent=p?'Continuar movimento':'Pausar movimento'}}
  if(btn)btn.addEventListener('click',function(){setP(!host.classList.contains('qm-paused'));host.dataset.userPaused=host.classList.contains('qm-paused')?'1':''});
  host.addEventListener('focusin',function(){host.classList.add('qm-hold')});
  host.addEventListener('focusout',function(){host.classList.remove('qm-hold')});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){host.classList.toggle('qm-off',!es[0].isIntersecting)}).observe(host);
}

/* ---------- Página #/clientes ---------- */
function pagina(){
  var pg=$('.page[data-page="clientes"]');if(!pg)return;
  var list=$('#clGrid',pg),inp=$('#clBusca',pg),more=$('#clMais',pg),stat=$('#clStatus',pg),chips=$('#clChips',pg),vazio=$('#clVazio',pg);
  var cat='todos',q='',shown=0,STEP=(window.innerWidth<=860?10:24),cur=[];
  function sem(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
  function counts(){return CATS.map(function(c){return c[0]==='todos'?ITEMS.length:ITEMS.filter(function(o){return o.cat===c[0]}).length})}
  var cn=counts();
  chips.innerHTML=CATS.map(function(c,i){return cn[i]||c[0]==='todos'?'<button type="button" class="qc-chip" data-cat="'+c[0]+'" aria-pressed="'+(c[0]==='todos'?'true':'false')+'">'+esc(c[1])+' <span class="mono">'+cn[i]+'</span></button>':''}).join('');
  function filtra(){cur=ITEMS.filter(function(o){return (cat==='todos'||o.cat===cat)&&(!q||sem(o.nome+' '+(o.sigla||'')+' '+(o.segmento||'')+' '+(o.ig.handle||'')).indexOf(q)>-1)})}
  function draw(reset){
    if(reset){shown=0;list.innerHTML=''}
    var next=cur.slice(shown,shown+STEP);
    list.insertAdjacentHTML('beforeend',next.map(function(o,i){return card(o,{eager:shown+i<6,trab:true})}).join(''));
    shown+=next.length;
    var left=cur.length-shown;
    more.hidden=left<=0;
    more.textContent='Carregar mais ('+Math.min(STEP,left)+' de '+left+' restantes)';
    vazio.hidden=cur.length>0;
    stat.textContent='Mostrando '+shown+' de '+cur.length+(cur.length===1?' cliente':' clientes')+(cat!=='todos'||q?' (filtro ativo)':'');
  }
  function apply(){filtra();draw(true)}
  chips.addEventListener('click',function(e){var b=e.target.closest('.qc-chip');if(!b)return;cat=b.dataset.cat;$$('.qc-chip',chips).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});apply()});
  var t=0;inp.addEventListener('input',function(){clearTimeout(t);t=setTimeout(function(){q=sem(inp.value.trim());apply()},120)});
  $('#clLimpa',pg).addEventListener('click',function(){inp.value='';q='';cat='todos';$$('.qc-chip',chips).forEach(function(x){x.setAttribute('aria-pressed',x.dataset.cat==='todos'?'true':'false')});apply();inp.focus()});
  more.addEventListener('click',function(){var first=shown;draw(false);var el=list.children[first];var l=el&&$('a,h3',el);if(l){if(!l.hasAttribute('href')){l.setAttribute('tabindex','-1')}l.focus({preventScroll:false})}});
  $$('[data-cli-n]',pg).forEach(function(e){e.textContent=String(ITEMS.length)});
  apply();
}
mount();pagina();
/* evita deslocamento do rodapé antes de o roteador mostrar a página (CLS) */
(function(){var go=function(){document.documentElement.classList.add('ready')};if(document.fonts&&document.fonts.ready){var t=setTimeout(go,1500);document.fonts.ready.then(function(){clearTimeout(t);go()})}else go()})();
})();
