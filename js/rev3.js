/* Revisão 3: cases reais, portal do cliente (mockups), equipe, faixa do mock. Dados de portal são EXEMPLO. */
(function(){
'use strict';
var M=window.MOCK,$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------- 4 frentes (ecossistema do site atual) ---------- */
var FR=[
 ['Crescimento e comercial','Tráfego, Google Meu Negócio, CRM e automação.','Estratégia comercial e tráfego pago|Google Meu Negócio e Analytics|CRM e automação comercial sob medida'],
 ['IA e tecnologia','Atendimento no WhatsApp, sites e software sob medida.','Chatwoot, bots e agentes de IA no WhatsApp|Sites de alta conversão e landing pages|Apps e software sob medida para a sua empresa'],
 ['Audiovisual e estúdio','Filme, foto e estúdio em Porto Velho.','Filmmaker, videomaker, comerciais e fotografia|Cobertura de eventos e casamentos|Podcasts, cursos e gravações em estúdio'],
 ['Marca e conteúdo','Identidade visual, posicionamento e direção criativa.','Branding, identidade visual e design|Posicionamento para empresas e pessoa física|Direção criativa para blogueiras e creators']
];
var fr=$('#fronts');
if(fr)fr.innerHTML=FR.map(function(f,i){return '<article class="front"><span class="mono">0'+(i+1)+'</span><h3>'+f[0]+'</h3><p class="mute">'+f[1]+'</p><ul>'+f[2].split('|').map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><a class="btn ghost" href="#/contato">Pedir orçamento</a></article>'}).join('');

/* ---------- cases ---------- */
var cm=$('#cmodal'),lastBtn=null;
function card(c){return '<button type="button" class="ccard" data-id="'+c.id+'" aria-label="Abrir: '+esc(c.t)+'"><span class="cimg"><img src="'+c.img+'" alt="" loading="lazy"></span><span class="mono ck">'+esc(c.s)+'</span><span class="ct">'+esc(c.t)+'</span><span class="mono cc">'+esc(c.c)+'</span></button>'}
function grid(root,arr){root.innerHTML=arr.map(card).join('');$$('.ccard',root).forEach(function(b){b.addEventListener('click',function(){openCase(b.dataset.id,b)})})}
function openCase(id,btn){
  var c=M.cases.filter(function(x){return x.id===id})[0];if(!c)return;lastBtn=btn;
  $('#cmImg').src=c.img;$('#cmImg').alt=c.t;$('#cmK').textContent=c.s;$('#cmT').textContent=c.t;$('#cmC').textContent=c.c;$('#cmD').textContent=c.d;
  var a=$('#cmA');a.href=c.url;a.textContent=c.cta;
  cm.className='cmodal '+c.k;
  if(cm.showModal)cm.showModal();else cm.setAttribute('open','');
  $('#cmX').focus();
}
function closeCase(){if(cm.close)cm.close();else cm.removeAttribute('open');if(lastBtn)lastBtn.focus()}
if(cm){
  $('#cmX').addEventListener('click',closeCase);
  cm.addEventListener('click',function(e){if(e.target===cm)closeCase()});
  cm.addEventListener('cancel',function(e){e.preventDefault();closeCase()});
}
var hc=$('#homeCases');if(hc)grid(hc,M.cases.slice(0,6));
var ac=$('#allCases');
if(ac){
  var F=[['todos','Todos'],['podcast','Podcast'],['video','Vídeos'],['instagram','Instagram']],box=$('#caseFilters');
  box.innerHTML=F.map(function(x,i){return '<button class="chip" type="button" data-f="'+x[0]+'" aria-pressed="'+(i===0)+'">'+x[1]+'</button>'}).join('');
  $$('.chip',box).forEach(function(b){b.addEventListener('click',function(){$$('.chip',box).forEach(function(o){o.setAttribute('aria-pressed',o===b)});grid(ac,M.cases.filter(function(c){return b.dataset.f==='todos'||c.k===b.dataset.f}))})});
  grid(ac,M.cases);
}

/* ---------- portal ---------- */
var BENS=['Entregas num só lugar: status, link e chat de cada uma','Aprovar ou pedir ajustes sem e-mail nem WhatsApp perdido','Pagamentos e contrato visíveis, com Pago ou Pendente','Reuniões, solicitações e contrato no mesmo login'];
['bensHome','bensPage'].forEach(function(id){var r=$('#'+id);if(r)r.innerHTML=BENS.slice(0,id==='bensHome'?4:5).map(function(b){return '<li>'+b+'</li>'}).join('')});
/* mockups desenhados (tour/abas CRM e Redes) removidos na revisão 5: o Portal usa telas reais em js/portal.js */
$$('[data-demo]').forEach(function(a){a.addEventListener('click',function(){window.__fluxo='demonstração do Portal do cliente (Mentors OS)'})});

/* ---------- equipe ---------- */
var ARE={'adriana-ferreira':'socios','lucas-ramos':'socios','paulo-adriel':'socios','gabriel-fonseca':'comercial','levi-fernandes':'marca','falyne-nascimento':'financeiro','endrew':'audiovisual','george-henrique':'audiovisual','guxta-monteiro':'audiovisual','marlom-farias':'audiovisual','samarah-smith':'audiovisual','talita-cesar':'audiovisual'};
var ROL={'Adriana Ferreira':'Sócia Fundadora','Lucas Ramos':'Sócio Fundador · Comercial','Paulo Adriel':'Sócio Fundador · Especialista em IA','Gabriel Fonseca':'Tráfego Pago','Levi Fernandes':'Branding e Designer','Falyne Nascimento':'Financeiro','Endrew':'Fotógrafo e Editor','George Henrique':'Fotógrafo','Guxta Monteiro':'Filmmaker e Editor','Marlom Farias':'Filmmaker e Editor','Samarah Smith':'Videomaker e Mobile','Talita Cesar':'Publicitária e Videomaker Mobile'};
var TEAM=Object.keys(ROL).map(function(n){var s=n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ /g,'-');return {n:n,r:ROL[n],s:s,a:ARE[s]}});
function tcard(p){return '<article class="pc" tabindex="0" aria-label="'+esc(p.n)+', '+esc(p.r)+'"><div class="pf"><img src="assets/equipe/'+p.s+'.webp" srcset="assets/equipe/'+p.s+'-400.webp 400w, assets/equipe/'+p.s+'.webp 800w" sizes="(max-width:560px) 46vw, (max-width:1100px) 30vw, 240px" alt="'+esc(p.n)+', '+esc(p.r)+'" width="800" height="1000" loading="lazy"></div><h3>'+esc(p.n)+'</h3><p class="mono">'+esc(p.r)+'</p><span class="mono soon">Portfólio em breve</span></article>'}
function tgrid(root,arr){root.innerHTML=arr.map(tcard).join('')}
var th=$('#teamHome');if(th)tgrid(th,TEAM);
var ta=$('#teamAll');
if(ta){
  var G=[['todos','Todos'],['socios','Sócios'],['comercial','Comercial e tráfego'],['marca','Marca e design'],['audiovisual','Audiovisual'],['financeiro','Financeiro']],tb=$('#teamFilters');
  tb.innerHTML=G.map(function(x,i){return '<button class="chip" type="button" data-f="'+x[0]+'" aria-pressed="'+(i===0)+'">'+x[1]+'</button>'}).join('');
  $$('.chip',tb).forEach(function(b){b.addEventListener('click',function(){$$('.chip',tb).forEach(function(o){o.setAttribute('aria-pressed',o===b)});tgrid(ta,TEAM.filter(function(p){return b.dataset.f==='todos'||p.a===b.dataset.f}))})});
  tgrid(ta,TEAM);
}

/* ---------- faixa do mock recolhível ---------- */
var mb=$('#mockBar');
if(mb){
  try{if(sessionStorage.getItem('mockbar')==='0')mb.classList.add('off')}catch(e){}
  $('#mockX').addEventListener('click',function(){mb.classList.add('off');try{sessionStorage.setItem('mockbar','0')}catch(e){}});
}
/* revela (rv) em conteúdo gerado depois do reveal inicial */
window.dispatchEvent(new Event('hashchange'));
})();
