/* Rev7: contador 0 a 7 do selo do rodape ("7 anos de história", fala do dono em 11/12/2026). */
(function(){
var el=document.getElementById('fhN');if(!el)return;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce||!('IntersectionObserver' in window))return;
var done=false;el.textContent='0';
new IntersectionObserver(function(es,ob){if(!es[0].isIntersecting||done)return;done=true;ob.disconnect();var t0=performance.now();
 (function f(t){var p=Math.min(1,(t-t0)/1400);el.textContent=String(Math.round(7*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(f)})(t0)}).observe(el);
})();
