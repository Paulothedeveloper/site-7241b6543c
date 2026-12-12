/* Galeria de projetos (IA e Software + Home). Lê window.PROJETOS (data-projetos/projetos.js, 17 projetos) e window.PROJETOS_PROPRIOS (Mentors OS e Hub). */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var TIPOS={'app mobile':'App mobile','app desktop':'App desktop','site':'Site','software/portal':'Software e portal','ferramenta':'Ferramenta'};
var raw=(window.PROJETOS_PROPRIOS||[]).concat(Array.isArray(window.PROJETOS)?window.PROJETOS:[]);
var list=raw.map(function(p,i){return {id:p.slug||('p'+i),nome:p.nome,tipo:TIPOS[p.tipo]||(p.tipo==='software e app'?'Software e app':p.tipo),tipos:p.tipo==='software e app'?['App desktop','App mobile']:[TIPOS[p.tipo]||p.tipo],versoes:p.versoes||[],desc:p.resumo||'',techs:p.stack||[],imgs:p.imagens||[],cover:(p.imagens&&p.imagens[0])?(p.imagens[0].thumb||p.imagens[0].arquivo):'',
 final:p.status==='em finalizacao',cliente:p.autorizacao==='cliente_pendente',destaque:!!p.destaque,url:(p.link&&!/paulocodex\.com\/p\//.test(p.link))?p.link:'',rot:p.rotulo_imagem||''}});
var dlg=$('#swModal'),back=null;
function tags(p){return '<span class="tag pub">'+(p.cliente?'Entregue para cliente':'Projeto próprio')+'</span>'+(p.final?'<span class="tag soon">Em finalização</span>':'')+'<span class="tag int">'+esc(p.tipo)+'</span>'}
function card(p){
  return '<button type="button" class="sw-card'+(p.destaque?' feat':'')+'" data-id="'+esc(p.id)+'" aria-label="Abrir: '+esc(p.nome)+'"><span class="sw-img">'+(p.cover?'<img src="'+esc(p.cover)+'" alt="" loading="lazy" decoding="async">':'<span class="sw-none mono">Sem imagem pública</span>')+'</span><span class="sw-tags">'+tags(p)+'</span><span class="sw-n">'+esc(p.nome)+'</span>'+(p.destaque&&p.rot?'<span class="sw-rot mono">'+esc(p.rot)+'</span>':'')+'</button>';
}
function mount(o){
  var box=$(o.grid),fbox=$(o.filters),count=$(o.count);if(!box)return;var filter='todos';
  function render(){
    var ts=[];list.forEach(function(p){p.tipos.forEach(function(t){if(ts.indexOf(t)<0)ts.push(t)})});
    if(fbox){fbox.innerHTML=['todos'].concat(ts).map(function(t){return '<button type="button" class="chip" data-f="'+esc(t)+'" aria-pressed="'+(t===filter)+'">'+(t==='todos'?'Todos':esc(t))+'</button>'}).join('');
      $$('.chip',fbox).forEach(function(b){b.addEventListener('click',function(){filter=b.dataset.f;render();var n=$('.chip[aria-pressed=true]',fbox);if(n)n.focus()})})}
    var v=list.filter(function(p){return filter==='todos'||p.tipos.indexOf(filter)>-1});
    var shown=o.limit?v.slice(0,o.limit):v;
    if(count)count.textContent=shown.length+' de '+list.length+' projetos';
    box.innerHTML=shown.map(card).join('');
    $$('.sw-card',box).forEach(function(b){b.addEventListener('click',function(){open(b.dataset.id,b)})});
  }
  render();
}
function open(id,btn){
  var p=list.filter(function(x){return x.id===id})[0];if(!p)return;back=btn;
  var vb=$('#swV');if(!vb){vb=document.createElement('ul');vb.id='swV';vb.className='sw-ver';$('#swD').insertAdjacentElement('afterend',vb)}vb.hidden=!p.versoes.length;vb.innerHTML=p.versoes.map(function(v){return '<li><b>'+esc(v.plataforma)+'</b>: '+esc(v.nome)+' <span class="tag '+(v.status==='terminado'?'pub':'soon')+'">'+(v.status==='terminado'?'Terminado':'Em finalização')+'</span>'+(v.link?' <a href="'+esc(v.link)+'" target="_blank" rel="noopener noreferrer">Abrir</a>':'')+'</li>'}).join('');$('#swT').textContent=p.nome;$('#swD').textContent=p.desc;$('#swS').innerHTML=tags(p);
  $('#swTech').innerHTML=p.techs.map(function(t){return '<li>'+esc(t)+'</li>'}).join('');
  var main=$('#swMain'),th=$('#swThumbs'),cap=$('#swCap');
  function setImg(i){var im=p.imgs[i];main.src=im.arquivo;main.alt=p.nome+(im.legenda?', '+im.legenda:', imagem '+(i+1));cap.textContent=(im.legenda||'')+(p.rot?' · '+p.rot:'');$$('button',th).forEach(function(b,j){b.setAttribute('aria-pressed',j===i)})}
  th.innerHTML=p.imgs.length>1?p.imgs.map(function(s,i){return '<button type="button" aria-label="Imagem '+(i+1)+'" aria-pressed="'+(i===0)+'"><img src="'+esc(s.thumb||s.arquivo)+'" alt=""></button>'}).join(''):'';
  $$('button',th).forEach(function(b,i){b.addEventListener('click',function(){setImg(i)})});
  main.hidden=!p.imgs.length;cap.hidden=!p.imgs.length;if(p.imgs.length)setImg(0);
  $('#swNoImg').hidden=!!p.imgs.length;
  var a=$('#swA');a.hidden=!p.url;if(p.url){a.href=p.url;a.textContent=/mentorsstudio|play\.google|github|http/.test(p.url)?'Abrir projeto':'Abrir'}
  if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');
  $('#swX').focus();
}
function close(){if(dlg.close)dlg.close();else dlg.removeAttribute('open');if(back)back.focus()}
$('#swX').addEventListener('click',close);
dlg.addEventListener('click',function(e){if(e.target===dlg)close()});
dlg.addEventListener('cancel',function(e){e.preventDefault();close()});
window.PROJ_LIST=list;
mount({grid:'#swGrid',filters:'#swFilters',count:'#swCount'});
mount({grid:'#swGridHome',filters:'#swFiltersHome',count:'#swCountHome',limit:8});
})();
