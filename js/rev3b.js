(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
/* ancoras da Home */
$$('[data-anc]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=document.getElementById(a.dataset.anc);if(t){var y=t.getBoundingClientRect().top+window.scrollY-64;window.scrollTo({top:y,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}})});
/* form rápido da Home */
var f=$('#quick');
if(f){
  var rules={kNome:function(v){return v.trim().length>1},kWa:function(v){return v.replace(/\D/g,'').length>=10}};
  function chk(i,ok){var w=i.closest('.f');w.classList.toggle('err',!ok);i.setAttribute('aria-invalid',!ok);return ok}
  Object.keys(rules).forEach(function(id){var i=$('#'+id);i.addEventListener('blur',function(){chk(i,rules[id](i.value))})});
  f.addEventListener('submit',function(e){e.preventDefault();var ok=true,first=null;Object.keys(rules).forEach(function(id){var i=$('#'+id);var v=chk(i,rules[id](i.value));if(!v){ok=false;first=first||i}});if(first)first.focus();$('#kOk').classList.toggle('on',ok)});
}
/* pausa o canvas do hero fora da tela e o marquee de logos */
/* botão fixo some na página de contato */
var st=$('.stick');
function sync(){if(st)st.style.display=(location.hash.indexOf('contato')>-1)?'none':''}
window.addEventListener('hashchange',sync);sync();
})();
