/* Rev7: fundo estilo CHUVA (canvas 2D). 3 camadas em parallax (riscas finas) + chuva de palavras em Mono + respingos sutis.
   Uso: Chuva.mount(elemento, {densidade:1, palavras:true, respingos:true}). Cada instância pausa fora da tela (IntersectionObserver) e com aba oculta.
   reduced-motion: um quadro estático. DPR máx 1.5, 30 fps alvo (<=60). */
(function(){
'use strict';
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var PAL=['GRAVAR','IA','ROTEIRO','AÇÃO'];
var REG=[]; // para testes: window.__chuva
function mount(host,o){
  o=o||{};var dens=o.densidade==null?1:o.densidade,words=o.palavras!==false,spl=o.respingos!==false;
  var COR=o.cor||'255,210,0';var cv=document.createElement('canvas');cv.className='chuva-cv';cv.setAttribute('aria-hidden','true');
  host.insertBefore(cv,host.firstChild);host.classList.add('chuva-host');
  var ctx=cv.getContext('2d'),w=0,h=0,dpr=Math.min(window.devicePixelRatio||1,1.5);
  var L=[{v:.28,a:.16,len:[10,26],wd:1,n:1},{v:.55,a:.26,len:[16,40],wd:1,n:.6},{v:1.0,a:.38,len:[26,64],wd:1.4,n:.3}]; // camadas: longe, meio, perto
  var drops=[],cols=[],splash=[],raf=0,vis=true,last=0,st={fps:0,frames:0,t0:0};
  function rnd(a,b){return a+Math.random()*(b-a)}
  function build(){
    drops=[];cols=[];splash=[];
    var area=w*h/1e5; // por 100k px²
    L.forEach(function(l,li){var n=Math.round(area*26*l.n*dens);for(var i=0;i<n;i++)drops.push({l:li,x:rnd(0,w),y:rnd(-h,h),len:rnd(l.len[0],l.len[1])})});
    if(words){var nc=Math.max(3,Math.round(w/150*dens));for(var c=0;c<nc;c++)cols.push({x:(c+.5)*(w/nc)+rnd(-20,20),y:rnd(-h,h),v:rnd(.5,1.1),t:PAL[Math.floor(Math.random()*PAL.length)],a:rnd(.10,.2)})}
  }
  function size(){var r=host.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);build();draw(0)}
  function draw(dt){
    ctx.clearRect(0,0,w,h);
    ctx.lineCap='round';
    for(var i=0;i<drops.length;i++){var d=drops[i],l=L[d.l];
      d.y+=l.v*dt*.5;
      if(d.y-d.len>h){d.y=-d.len;d.x=rnd(0,w);if(spl&&d.l===2&&splash.length<24&&Math.random()<.25)splash.push({x:d.x,y:h-rnd(2,10),r:1,a:.3})}
      ctx.strokeStyle='rgba('+COR+','+l.a+')';ctx.lineWidth=l.wd;ctx.beginPath();ctx.moveTo(d.x,d.y-d.len);ctx.lineTo(d.x,d.y);ctx.stroke()}
    ctx.font='500 13px "JetBrains Mono",ui-monospace,monospace';ctx.textAlign='center';
    for(var c=0;c<cols.length;c++){var k=cols[c];k.y+=k.v*dt*.06;
      var chars=k.t.split('');
      for(var j=0;j<chars.length;j++){var yy=k.y+j*16;if(yy<-16||yy>h+16)continue;ctx.fillStyle='rgba('+COR+','+(k.a*(j===chars.length-1?1.6:1)).toFixed(3)+')';ctx.fillText(chars[j],k.x,yy)}
      if(k.y>h+16*chars.length){k.y=-16*chars.length-rnd(0,h*.5);k.t=PAL[Math.floor(Math.random()*PAL.length)]}}
    for(var s=splash.length-1;s>=0;s--){var p=splash[s];p.r+=dt*.012;p.a-=dt*.0004;if(p.a<=0){splash.splice(s,1);continue}
      ctx.strokeStyle='rgba('+COR+','+p.a.toFixed(3)+')';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(p.x,p.y,p.r*3,p.r,0,0,6.283);ctx.stroke()}
  }
  function loop(ts){raf=requestAnimationFrame(loop);if(ts-last<33)return;var dt=Math.min(64,ts-last);last=ts;draw(dt);st.frames++;if(!st.t0)st.t0=ts;st.fps=st.frames/((ts-st.t0)/1000||1)}
  function run(){if(reduce||raf||!vis||document.hidden)return;last=performance.now();raf=requestAnimationFrame(loop)}
  function stop(){if(raf){cancelAnimationFrame(raf);raf=0}}
  size();
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(size,120)});
  if('ResizeObserver' in window)new ResizeObserver(function(){clearTimeout(rt);rt=setTimeout(size,120)}).observe(host);
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)run();else stop()}).observe(host);
  document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else run()});
  if(!reduce)run();
  var api={cv:cv,stats:st,running:function(){return !!raf},reduce:reduce};REG.push(api);window.__chuva=REG;return api;
}
window.Chuva={mount:mount};
document.querySelectorAll('[data-chuva]').forEach(function(el){mount(el,{densidade:parseFloat(el.dataset.chuva)||1,palavras:el.dataset.palavras!=='0',cor:el.dataset.cor})});
})();
