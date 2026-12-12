/* Rev8: dropdown e calendário próprios (substituem <select> e <input type=date> nativos). O elemento nativo continua no DOM, oculto, com o valor sincronizado (o formulário e o app.js seguem lendo ele). */
(function(){
'use strict';
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var uid=0,openC=null;
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function hide(n){n.classList.add('cs-native');n.setAttribute('aria-hidden','true');n.tabIndex=-1}
function closeAll(except){if(openC&&openC!==except)openC.close(true)}
document.addEventListener('click',function(e){if(openC&&!openC.root.contains(e.target)&&!openC.panel.contains(e.target))openC.close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&openC){var b=openC.btn;openC.close();b.focus();e.stopPropagation()}},true);
function build(native,kind){
  var id='cs'+(++uid),root=el('div','cs'),lab=document.querySelector('label[for="'+native.id+'"]');
  var btn=el('button','cs-btn','<span class="cs-val"></span><i class="cs-arrow" aria-hidden="true"></i>');
  btn.type='button';btn.id=id+'b';btn.setAttribute('role','combobox');btn.setAttribute('aria-haspopup',kind==='date'?'dialog':'listbox');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls',id+'p');
  if(lab){lab.removeAttribute('for');lab.id=lab.id||id+'l';btn.setAttribute('aria-labelledby',lab.id+' '+id+'b');lab.addEventListener('click',function(){btn.focus()})}
  var panel=el('div','cs-panel');panel.id=id+'p';panel.hidden=true;
  var scrim=el('div','cs-scrim');scrim.hidden=true;
  native.parentNode.insertBefore(root,native);root.appendChild(native);root.appendChild(btn);root.appendChild(scrim);root.appendChild(panel);hide(native);
  var api={root:root,btn:btn,panel:panel,close:null,open:null};
  function place(){if(innerWidth<=700||innerHeight<=500){panel.style.cssText='';return}var r=btn.getBoundingClientRect();panel.style.cssText='position:absolute;left:'+(r.left+scrollX)+'px;top:'+(r.bottom+scrollY+6)+'px;width:'+r.width+'px;right:auto'}
  function setOpen(o,quiet){
    if(o===!panel.hidden)return;
    if(o){closeAll(api);document.body.appendChild(panel);place();panel.hidden=false;scrim.hidden=false;void panel.offsetWidth;root.classList.add('open');panel.classList.add('open');openC=api}
    else{root.classList.remove('open');panel.classList.remove('open');scrim.hidden=true;var done=function(){if(!root.classList.contains('open')){panel.hidden=true;root.appendChild(panel)}};if(reduce)done();else setTimeout(done,200);if(openC===api)openC=null}
    btn.setAttribute('aria-expanded',o?'true':'false');
  }
  api.close=function(q){setOpen(false,q)};api.open=function(){setOpen(true)};
  scrim.addEventListener('click',function(){setOpen(false);btn.focus()});
  btn.addEventListener('click',function(){setOpen(panel.hidden);if(!panel.hidden&&api.onOpen)api.onOpen()});
  document.addEventListener('focusin',function(e){if(!panel.hidden&&!root.contains(e.target)&&!panel.contains(e.target))setOpen(false)});window.addEventListener('resize',function(){if(!panel.hidden)place()});
  return api;
}
/* ---------- select ---------- */
function mkSelect(sel){
  var a=build(sel,'list'),opts=[].slice.call(sel.options),ul=el('ul','cs-list');ul.setAttribute('role','listbox');ul.tabIndex=-1;
  var lab=document.querySelector('#'+a.btn.getAttribute('aria-labelledby').split(' ')[0]);if(lab)ul.setAttribute('aria-labelledby',lab.id);
  ul.id=a.panel.id+'l';a.panel.appendChild(ul);
  ul.innerHTML=opts.map(function(o,i){return '<li role="option" class="cs-opt" id="'+ul.id+'o'+i+'" data-i="'+i+'" aria-selected="false"><span class="cs-ck" aria-hidden="true"></span><span>'+esc(o.textContent)+'</span></li>'}).join('');
  var items=[].slice.call(ul.children),act=0,buf='',bt=0;
  function paint(){var i=sel.selectedIndex<0?0:sel.selectedIndex;a.btn.querySelector('.cs-val').textContent=opts[i].textContent;items.forEach(function(li,j){li.setAttribute('aria-selected',j===i?'true':'false')})}
  function hl(i){act=Math.max(0,Math.min(items.length-1,i));items.forEach(function(li,j){li.classList.toggle('act',j===act)});a.btn.setAttribute('aria-activedescendant',items[act].id);items[act].scrollIntoView({block:'nearest'})}
  function pick(i){sel.selectedIndex=i;sel.dispatchEvent(new Event('change',{bubbles:true}));paint();a.close();a.btn.focus()}
  a.onOpen=function(){hl(sel.selectedIndex<0?0:sel.selectedIndex)};
  a.btn.addEventListener('keydown',function(e){
    var k=e.key,o=!a.panel.hidden;
    if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();if(!o){a.open();a.onOpen()}else hl(act+(k==='ArrowDown'?1:-1))}
    else if(k==='Home'&&o){e.preventDefault();hl(0)}else if(k==='End'&&o){e.preventDefault();hl(items.length-1)}
    else if(k==='Enter'||(k===' '&&!buf)){if(o){e.preventDefault();pick(act)}else{e.preventDefault();a.open();a.onOpen()}}
    else if(k==='Tab'&&o)a.close();
    else if((k.length===1)&&!e.ctrlKey&&!e.metaKey){if(k===' ')e.preventDefault();var n=Date.now();buf=(n-bt>700?'':buf)+k.toLowerCase();bt=n;for(var j=0;j<opts.length;j++){if(opts[j].textContent.toLowerCase().indexOf(buf)===0){if(!o){a.open()}hl(j);break}}}
  });
  a.btn.addEventListener('keyup',function(e){if(e.key===' '&&buf.length>1&&Date.now()-bt<900)e.preventDefault()});
  items.forEach(function(li){li.addEventListener('click',function(){pick(+li.dataset.i)});li.addEventListener('mousemove',function(){if(!li.classList.contains('act'))hl(+li.dataset.i)})});
  sel.addEventListener('change',paint);paint();
}
/* ---------- calendário ---------- */
var MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],DS=['D','S','T','Q','Q','S','S'];
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function fmt(v){if(!v)return 'Escolha o dia';var p=v.split('-');return p[2]+'/'+p[1]+'/'+p[0]}
function mkDate(inp){
  var a=build(inp,'date');a.panel.setAttribute('role','dialog');a.panel.setAttribute('aria-label','Escolher o dia');
  var today=new Date();today.setHours(0,0,0,0);var cur=inp.value?new Date(inp.value+'T00:00:00'):new Date(today),vm=new Date(cur.getFullYear(),cur.getMonth(),1),focusD=null;
  var head=el('div','cs-cal-h'),prev=el('button','cs-nav','<span aria-hidden="true">&lsaquo;</span>'),next=el('button','cs-nav','<span aria-hidden="true">&rsaquo;</span>'),tt=el('p','cs-cal-t');tt.setAttribute('aria-live','polite');
  prev.type=next.type='button';prev.setAttribute('aria-label','Mês anterior');next.setAttribute('aria-label','Próximo mês');head.appendChild(prev);head.appendChild(tt);head.appendChild(next);
  var grid=el('div','cs-grid');grid.setAttribute('role','grid');a.panel.appendChild(head);a.panel.appendChild(grid);
  function paint(){a.btn.querySelector('.cs-val').textContent=fmt(inp.value)}
  function draw(){
    tt.textContent=MES[vm.getMonth()]+' de '+vm.getFullYear();
    var h='<div class="cs-row cs-dow" role="row">'+DS.map(function(d,i){return '<span role="columnheader" aria-label="'+['domingo','segunda','terça','quarta','quinta','sexta','sábado'][i]+'">'+d+'</span>'}).join('')+'</div>',first=vm.getDay(),n=new Date(vm.getFullYear(),vm.getMonth()+1,0).getDate(),cells='';
    for(var i=0;i<first;i++)cells+='<span class="cs-e"></span>';
    for(var d=1;d<=n;d++){var dt=new Date(vm.getFullYear(),vm.getMonth(),d),past=dt<today,sel=iso(dt)===inp.value,now=+dt===+today;
      cells+='<button type="button" class="cs-d'+(sel?' sel':'')+(now?' now':'')+'" data-d="'+iso(dt)+'" '+(past?'disabled ':'')+'tabindex="-1" aria-label="'+d+' de '+MES[dt.getMonth()]+(now?', hoje':'')+'" aria-pressed="'+sel+'">'+d+'</button>'}
    grid.innerHTML=h+'<div class="cs-days">'+cells+'</div>';
    prev.disabled=new Date(vm.getFullYear(),vm.getMonth(),0)<today;
  }
  function focusDay(d){var b=grid.querySelector('[data-d="'+iso(d)+'"]');if(b&&!b.disabled){grid.querySelectorAll('.cs-d').forEach(function(x){x.tabIndex=-1});b.tabIndex=0;b.focus();focusD=d}}
  a.onOpen=function(){var c=inp.value?new Date(inp.value+'T00:00:00'):new Date(today);vm=new Date(c.getFullYear(),c.getMonth(),1);draw();setTimeout(function(){focusDay(c<today?today:c)},0)};
  prev.addEventListener('click',function(){vm=new Date(vm.getFullYear(),vm.getMonth()-1,1);draw()});
  next.addEventListener('click',function(){vm=new Date(vm.getFullYear(),vm.getMonth()+1,1);draw()});
  grid.addEventListener('click',function(e){var b=e.target.closest('.cs-d');if(!b||b.disabled)return;inp.value=b.dataset.d;inp.dispatchEvent(new Event('change',{bubbles:true}));paint();a.close();a.btn.focus()});
  grid.addEventListener('keydown',function(e){var b=e.target.closest('.cs-d');if(!b)return;var d=new Date(b.dataset.d+'T00:00:00'),k=e.key,m={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[k];
    if(m){e.preventDefault();d.setDate(d.getDate()+m);if(d<today)return;if(d.getMonth()!==vm.getMonth()){vm=new Date(d.getFullYear(),d.getMonth(),1);draw()}focusDay(d)}
    else if(k==='Home'||k==='End'){e.preventDefault();d.setDate(k==='Home'?1:new Date(d.getFullYear(),d.getMonth()+1,0).getDate());if(d>=today)focusDay(d)}
    else if(k==='PageUp'||k==='PageDown'){e.preventDefault();vm=new Date(vm.getFullYear(),vm.getMonth()+(k==='PageDown'?1:-1),1);draw();var t=new Date(vm.getFullYear(),vm.getMonth(),Math.min(d.getDate(),28));focusDay(t<today?today:t)}
    else if(k==='Tab'&&!e.shiftKey&&false){}
  });
  a.btn.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='Enter'||e.key===' '){e.preventDefault();if(a.panel.hidden){a.open();a.onOpen()}}});
  inp.addEventListener('change',paint);paint();
  /* valor definido por script depois da montagem (app.js) */
  api2=a;
}
var api2=null;
function init(){
  [].slice.call(document.querySelectorAll('select')).forEach(function(s){if(!s.closest('.cs'))mkSelect(s)});
  [].slice.call(document.querySelectorAll('input[type=date]')).forEach(function(i){if(!i.closest('.cs'))mkDate(i)});
}
init();
window.__csInit=init;
})();
