/* Revisão 5: menu Canais, faixa de logos, bloco "Canais que a gente gerencia", 5 páginas de canais.
   Dados: window.CLIENTES (data-clientes/clientes.js), window.CANAIS (data-clientes/servicos-canais.js). Só autorizacao_uso != nao_usar. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var FLAGS=window.MOCK_FLAGS||{seloAutorizacao:true};
var CL=(window.CLIENTES||[]).filter(function(c){return c.autorizacao_uso!=='nao_usar'});
var CA=(window.CANAIS||{}).abas||{};
var SELO='autorização do cliente pendente';

/* ---------- canais: textos (cada frase vem dos itens de servicos-canais.json; ver FONTES-DOS-DADOS.md) ---------- */
var CH={
 youtube:{slug:'canais/youtube',json:'youtube',tipo:'youtube',nome:'YouTube',logo:'youtube',
  frase:'Roteiro, gravação no nosso estúdio, edição, miniatura, SEO e publicação do seu canal.',
  lead:'Do roteiro à análise de desempenho: a gente cuida do canal inteiro, com gravação no nosso estúdio em Porto Velho.',
  passos:[['Roteiro e pauta','Ideia, estrutura e pauta de cada vídeo.'],['Gravação no estúdio','Duas salas próprias em Porto Velho.'],['Edição de vídeo','Corte, ritmo, áudio e cor.'],['Miniatura','A thumbnail de cada vídeo.'],['Título, descrição e SEO','Texto de publicação pensado para ser encontrado.'],['Publicação','O vídeo vai ao ar com o texto pronto.'],['Cortes para Shorts e Reels','Trechos curtos do vídeo longo.'],['Análise de desempenho','Leitura do que funcionou, para o próximo vídeo.']],
  entreg:['Vídeo editado','Miniatura','Texto de publicação (título e descrição)','Cortes curtos']},
 instagram:{slug:'canais/instagram',json:'instagram',tipo:'instagram',nome:'Instagram',logo:'instagram',
  frase:'Reels, posts, carrosséis e cards, com cortes de vídeo e estratégia de conteúdo.',
  lead:'Conteúdo para o seu perfil: reels, posts, carrosséis e cards, com fotografia, captação e estratégia.',
  passos:[['Estratégia de conteúdo','O que publicar e por quê.'],['Captação e produção','Fotografia, vídeo, reels, posts, carrosséis e cards.'],['Aprovação no portal','O cliente aprova antes de publicar.'],['Entrega para publicação','Peças prontas, no formato de cada tipo de post.']],
  entreg:['Reels editados','Artes (post, carrossel e card)','Calendário e estratégia']},
 meta:{slug:'canais/meta-business',json:'meta_business',tipo:'meta_business',nome:'Meta Business',logo:'meta',
  frase:'Gestão de tráfego pago, estrutura da conta de anúncios, públicos, criativos e relatórios.',
  lead:'Gestão de tráfego pago: estrutura da conta de anúncios, públicos, criativos e relatórios de campanha.',
  passos:[['Estrutura da conta','Conta de anúncios e Gerenciador de Negócios organizados.'],['Públicos e criativos','Quem alcançar e com qual peça.'],['Campanhas no ar','Gestão de tráfego pago.'],['Relatório de campanha','Prestação de contas da campanha.']],
  entreg:['Campanhas configuradas','Relatório de campanha'],servico:true},
 google:{slug:'canais/google-meu-negocio',json:'google_meu_negocio',tipo:'google_meu_negocio',nome:'Google Meu Negócio',logo:'googlemaps',
  frase:'Criação e otimização da ficha, fotos, postagens e resposta a avaliações.',
  lead:'Sua empresa encontrada no Google e no Maps: ficha bem cuidada, fotos, postagens, avaliações respondidas e métricas acompanhadas.',
  passos:[['Criação e otimização da ficha','Dados, categorias e descrição completos.'],['Fotos e postagens','Imagens e novidades na ficha.'],['Resposta a avaliações','Cada avaliação respondida.'],['Acompanhamento de métricas','Relatório do que a ficha entrega.']],
  entreg:['Ficha criada e otimizada','Fotos e postagens','Respostas a avaliações','Relatório de métricas da ficha'],servico:true}
};
var ORDER=['youtube','instagram','meta','google'];
function dado(k){return CA[CH[k].json]||{}}
function nCli(k){/* conta só os clientes exibidos (CL já exclui nao_usar) e que não são canal próprio; o número do JSON inclui nao_usar e não é exibido */var n=(CL||[]).filter(function(c){return c.autorizacao_uso!=='marca_propria'&&(c.canais||[]).some(function(x){return x.tipo===CH[k].tipo})}).length;return CH[k].servico&&!n?null:n}
function cliCanal(k){return CL.filter(function(c){return (c.canais||[]).some(function(x){return x.tipo===CH[k].tipo})})}
function ic(k,v){return 'assets/logos/canais/'+CH[k].logo+'-'+(v||'branco')+'.svg'}
function pendente(c){return FLAGS.seloAutorizacao&&c.autorizacao_uso!=='marca_propria'}
function logoTile(c){
  return c.logo_arquivo?'<img src="'+esc(c.logo_arquivo)+'" alt="Logo de '+esc(c.nome)+'" loading="lazy" decoding="async">':'<b class="cli-t">'+esc(c.nome)+'</b>';
}
function miniLogos(k){
  var cs=cliCanal(k).filter(function(c){return c.autorizacao_uso!=='marca_propria'});if(!cs.length)return '';
  return '<ul class="mini-lg" aria-label="Clientes deste canal">'+cs.slice(0,4).map(function(c){return '<li>'+(c.logo_arquivo?'<img src="'+esc(c.logo_arquivo)+'" alt="Logo de '+esc(c.nome)+'" loading="lazy" decoding="async">':'<b>'+esc(c.nome)+'</b>')+'</li>'}).join('')+'</ul>';
}

/* ---------- Home: faixa de logos ---------- */
var lg=$('#logosClientes');
if(lg){
  lg.innerHTML=CL.map(function(c){return '<li class="cli"><span class="cli-box">'+logoTile(c)+'</span>'+(c.logo_arquivo?'<span class="cli-n mono">'+esc(c.nome)+'</span>':'')+(c.autorizacao_uso==='marca_propria'?'<span class="cli-s mono">canal próprio</span>':(pendente(c)?'<span class="cli-s cli-pend mono">'+SELO+'</span>':''))+'</li>'}).join('');
}

/* ---------- Home: Canais que a gente gerencia ---------- */
function canalCard(k,big){
  var n=nCli(k),d=dado(k);
  var num=n>0?'<p class="cc-n"><b>'+n+'</b><span class="mono">'+(n===1?'cliente atendido neste canal':'clientes atendidos neste canal')+'</span></p>':'<p class="cc-n"><span class="mono">Serviço oferecido pela equipe</span></p>';
  return '<article class="cc'+(big?' cc-big':'')+'"><div class="cc-top"><span class="cc-ic"><img src="'+ic(k,'branco')+'" alt="" width="44" height="44"></span><h3>'+esc(CH[k].nome)+'</h3></div><p class="cc-f">'+esc(CH[k].frase)+'</p>'+num+miniLogos(k)+'<a class="btn ghost sm" href="#/'+CH[k].slug+'" aria-label="Ver aba '+esc(CH[k].nome)+'">Ver aba '+esc(CH[k].nome)+'</a></article>';
}
var ch=$('#canaisHome');
if(ch)ch.innerHTML=ORDER.map(function(k,i){return canalCard(k,i===0)}).join('');

/* ---------- páginas de canais ---------- */
function limpa(t){return String(t||'').replace(/\s*\([^)]*\)/g,'').replace(/\s+$/,'')}
function oQueFaz(c,k){
  if(k==='meta')return 'Tem projeto de tráfego pago com a gente.';
  var x=(c.canais||[]).filter(function(z){return z.tipo===CH[k].tipo})[0];if(!x)return '';
  var t=x.o_que_a_gente_faz||'';
  var m=t.match(/^Projeto '([^']+)' no portal \((.*)\)$/);if(m)return 'Projeto de '+m[1]+': '+m[2]+'.';
  m=t.match(/^Projetos de conteúdo no portal \((.*)\)$/);if(m)return 'Projetos de conteúdo: '+m[1]+'.';
  m=t.match(/^Canal próprio do estúdio \((.*)\)$/);if(m)return 'Canal próprio do estúdio: '+m[1]+'.';
  return t;
}
function clienteCard(c,k){
  var f=c.fotos&&c.fotos[0];
  return '<article class="cl-card">'+(f?'<div class="cl-foto"><img src="'+esc(f.thumb||f.arquivo)+'" alt="Imagem de capa do cadastro de '+esc(c.nome)+'" loading="lazy" decoding="async"></div>':'')+'<div class="cl-body"><div class="cl-logo">'+logoTile(c)+'</div><h3>'+esc(c.nome)+'</h3><p class="mono mute">'+esc(c.segmento||'')+'</p><p class="cl-faz"><b class="mono">O que fazemos</b><br>'+esc(oQueFaz(c,k))+'</p>'+(c.autorizacao_uso==='marca_propria'?'<p class="cli-s mono">canal próprio do estúdio</p>':(pendente(c)?'<p class="cli-s cli-pend mono">'+SELO+'</p>':''))+'</div></article>';
}
function ytExemplos(){
  var v=(CA.youtube&&CA.youtube.videos_exemplo)||[];
  return '<section class="band" id="'+'ex-yt'+'"><div class="wrap"><p class="label mono"><b>EXEMPLOS</b> Vídeos públicos</p><h2 style="margin-bottom:32px">Quem assiste <span class="y">vê</span> isto.</h2><div class="eps">'+v.map(function(e){return '<a class="ep" href="'+esc(e.url)+'" target="_blank" rel="noopener noreferrer"><div class="media" style="aspect-ratio:16/9"><img src="'+esc(e.miniatura)+'" alt="Miniatura: '+esc(e.titulo)+'" loading="lazy" decoding="async"><span class="cap mono">YouTube</span></div><h3>'+esc(e.titulo)+'</h3><span class="mono mute">'+esc(e.canal)+'</span></a>'}).join('')+'</div><p class="note" style="margin-top:20px">Vídeos públicos do Mentors Podcast e do Mentors Studio. Ainda não há vídeos públicos de clientes confirmados.</p><p class="cta-row" style="margin-top:20px"><a class="btn ghost" href="https://www.youtube.com/@mentorspodcast" target="_blank" rel="noopener noreferrer">Mentors Podcast no YouTube</a></p></div></section>';
}
function igExemplos(){
  var g=window.IG_EX||[];if(!g.length)return '';
  return '<section class="band"><div class="wrap"><p class="label mono"><b>EXEMPLOS</b> Perfil público do estúdio</p><h2 style="margin-bottom:32px">O feed do <span class="y">estúdio</span>.</h2><div class="ig-ex">'+g.slice(0,5).map(function(x,i){return '<a href="'+esc(x.href)+'" target="_blank" rel="noopener noreferrer" aria-label="Post '+(i+1)+' do Instagram @mentorsstudio"><img src="'+esc(x.file)+'" alt="Post '+(i+1)+' do perfil @mentorsstudio no Instagram" loading="lazy" decoding="async"></a>'}).join('')+'</div><p class="cta-row" style="margin-top:24px"><a class="btn ghost" href="https://www.instagram.com/mentorsstudio" target="_blank" rel="noopener noreferrer">@mentorsstudio</a></p></div></section>';
}
function pagina(k){
  var c=CH[k],d=dado(k),cs=cliCanal(k),n=nCli(k),i=ORDER.indexOf(k)+1;
  var h='';
  h+='<section class="band ch-hero"><div class="wrap"><p class="label mono"><b>CANAL '+String(i).padStart(2,'0')+'</b> Gestão de canais</p><div class="two ch-two"><div><h1 style="font-size:clamp(37px,5.6vw,92px)">'+(k==='youtube'?'Seu canal no <span class="y">YouTube</span>.':k==='instagram'?'Seu perfil no <span class="y">Instagram</span>.':k==='meta'?'Tráfego pago com <span class="y">Meta</span>.':'Achado no <span class="y">Google</span>.')+'</h1><p class="mute" style="margin-top:22px;font-size:20px;max-width:54ch">'+esc(c.lead)+'</p><p class="cta-row" style="margin-top:28px"><a class="btn" href="#/contato">Pedir orçamento</a><a class="btn ghost" href="#/canais">Ver todos os canais</a></p></div><div class="ch-logo"><img src="'+ic(k,'cor')+'" alt="Logo do '+esc(c.nome==='Meta Business'?'Meta':c.nome==='Google Meu Negócio'?'Google Maps':c.nome)+'" width="220" height="220"><p class="mono">'+esc(c.nome)+(c.servico&&!cs.length?' · serviço oferecido':'')+'</p>'+(n>0?'<p class="ch-num"><b>'+n+'</b><span class="mono">'+(n===1?'cliente atendido neste canal':'clientes atendidos neste canal')+'</span></p>':'')+'</div></div></div></section>';
  h+='<section class="band paper"><div class="wrap two"><div><p class="label mono"><b>O QUE FAZEMOS</b> Neste canal</p><h2>O que a gente <span class="y">faz</span>.</h2></div><ul class="ch-list">'+(d.o_que_fazemos||[]).map(function(x){return '<li>'+esc(limpa(x))+'</li>'}).join('')+'</ul></div></section>';
  h+='<section class="band"><div class="wrap"><p class="label mono"><b>COMO FUNCIONA</b> '+c.passos.length+' etapas</p><h2 style="margin-bottom:32px">Do briefing ao <span class="y">resultado</span>.</h2><ol class="ch-steps">'+c.passos.map(function(p,j){return '<li><span class="mono">'+String(j+1).padStart(2,'0')+'</span><h3>'+esc(p[0])+'</h3><p class="mute">'+esc(p[1])+'</p></li>'}).join('')+'</ol></div></section>';
  h+='<section class="band paper"><div class="wrap two"><div><p class="label mono"><b>ENTREGÁVEIS</b> O que você recebe</p><h2>O que <span class="y">chega</span> até você.</h2></div><ul class="ch-list">'+c.entreg.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div></section>';
  if(k==='youtube')h+=ytExemplos();
  if(k==='instagram')h+=igExemplos();
  if(cs.length){
    h+='<section class="band'+(k==='youtube'||k==='instagram'?' paper':'')+'"><div class="wrap"><p class="label mono"><b>CLIENTES</b> Empresas que atendemos neste canal</p><h2 style="margin-bottom:12px">Quem já <span class="y">trabalha</span> com a gente.</h2><p class="mute" style="margin-bottom:32px;max-width:62ch">'+(k==='meta'?'Estas empresas têm projeto de tráfego pago com a gente. Não mostramos verba nem resultado de campanha.':'Clientes com projeto neste canal registrado no portal do estúdio.')+'</p><div class="cl-grid">'+cs.map(function(x){return clienteCard(x,k)}).join('')+'</div></div></section>';
  }else{
    h+='<section class="band paper"><div class="wrap"><p class="label mono"><b>SERVIÇO</b> Oferecido pela equipe</p><h2 style="margin-bottom:16px">Serviço <span class="y">oferecido</span>.</h2><p class="mute" style="max-width:62ch;font-size:19px">Este é um serviço que a equipe oferece. Ainda não exibimos fichas de clientes nesta página, e não publicamos resultado que não possa ser comprovado.</p></div></section>';
  }
  h+='<section class="band yellow"><div class="wrap two"><div><h2>Quer o seu <span class="hl hl-dark">'+esc(c.nome)+'</span> no ar?</h2></div><div><p style="font-size:19px">Conte o que você precisa. Atendimento de segunda a sexta, das 9h às 18h.</p><p class="cta-row" style="margin-top:24px"><a class="btn" href="#/contato">Pedir orçamento</a><a class="btn ghost" href="#/canais">Ver todos os canais</a></p></div></div></section>';
  return h;
}
ORDER.forEach(function(k){var p=$('.page[data-page="'+CH[k].slug+'"]');if(p)p.innerHTML=pagina(k)});
var ov=$('#canaisVisao');
if(ov)ov.innerHTML=ORDER.map(function(k,i){return canalCard(k,i===0)}).join('');

/* ---------- menu: dropdown Canais ---------- */
var dd=$('.dd'),btn=$('.dd-btn'),menu=$('.dd-menu');
if(dd&&btn&&menu){
  var tm=null,links=$$('a',menu);
  var desk=function(){return window.innerWidth>1100};
  var setOpen=function(o){dd.classList.toggle('open',o);btn.setAttribute('aria-expanded',o?'true':'false')};
  var tOpen=0;
  btn.addEventListener('click',function(){var o=dd.classList.contains('open');if(o&&Date.now()-tOpen<700)return;setOpen(!o)});
  btn.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();setOpen(true);links[0].focus()}});
  dd.addEventListener('mouseenter',function(){if(!desk())return;clearTimeout(tm);if(!dd.classList.contains('open'))tOpen=Date.now();setOpen(true)});
  dd.addEventListener('mouseleave',function(){if(!desk())return;tm=setTimeout(function(){setOpen(false)},160)});
  dd.addEventListener('focusout',function(e){if(!e.relatedTarget||!dd.contains(e.relatedTarget))setOpen(false)});
  dd.addEventListener('keydown',function(e){
    var i=links.indexOf(document.activeElement);
    if(e.key==='Escape'&&dd.classList.contains('open')){e.stopPropagation();setOpen(false);btn.focus()}
    else if(i>-1&&e.key==='ArrowDown'){e.preventDefault();links[(i+1)%links.length].focus()}
    else if(i>-1&&e.key==='ArrowUp'){e.preventDefault();(i?links[i-1]:btn).focus()}
  });
  links.forEach(function(a){a.addEventListener('click',function(){setOpen(false)})});
  document.addEventListener('click',function(e){if(!dd.contains(e.target))setOpen(false)});
  var mark=function(){var h=location.hash.replace(/^#\/?/,'').split('?')[0];btn.classList.toggle('cur',h.indexOf('canais')===0)};
  window.addEventListener('hashchange',mark);mark();
}
})();
