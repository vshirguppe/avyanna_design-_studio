/* Avyanna — About page story. Vanilla JS, no dependencies. Load after js/scripts.js */
(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var J=$('#avJourney');if(!J)return;
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var svg=$('#avTrail'),pa=$('#avPa'),pb=$('#avPb'),da=$('#avDa'),db=$('#avDb'),intro=$('.av-intro'),chs=$$('.av-ch'),c2=$('.av-c2'),c3=$('.av-c3');
var film=$('#avFilm'),frs=$$('.av-fr'),btns=$$('.av-cast button'),cur=$('#avCur'),bar=$('#avBar');
var dots=$('#avDots'),prev=$('.av-prev'),next=$('.av-next'),reel=$('.av-reel');
var L=1,active=-1,M=J.clientWidth<=959,F=innerWidth<=860,ys=0,ye=1;

function layout(){
 var W=J.clientWidth,H=J.clientHeight,a,b,wasF=F;
 M=W<=959;F=innerWidth<=860;
 if(F&&!wasF)show(0);
 if(!F&&wasF)show(-1);
 svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('viewBox','0 0 '+W+' '+H);
 if(M){
  var rail=parseFloat(getComputedStyle(J).getPropertyValue('--av-rail'))||20;
  var last=chs[chs.length-1];
  ys=intro.offsetTop+intro.offsetHeight+8;ye=last.offsetTop+last.offsetHeight-8;
  a=b='M'+rail+' '+ys+'V'+ye;
 }
 else{
  ys=intro.offsetTop+intro.offsetHeight-40;
  var x1=W*.22,x2=W*.78,m=W*.5,y0=c2.offsetTop+c2.offsetHeight+8,ym=c3.offsetTop+10,k=(ym-y0)*.45;
  a='M'+x1+' '+ys+'V'+y0+'C'+x1+' '+(y0+k)+' '+m+' '+(ym-k)+' '+m+' '+ym+'V'+H;
  b='M'+x2+' '+ys+'V'+y0+'C'+x2+' '+(y0+k)+' '+m+' '+(ym-k)+' '+m+' '+ym+'V'+H;
 }
 pa.setAttribute('d',a);pb.setAttribute('d',b);
 L=pa.getTotalLength();pa.style.strokeDasharray=pb.style.strokeDasharray=L;
 tick();
}

function tick(){
 var vh=innerHeight,r=J.getBoundingClientRect(),A,B,t;
 if(M){
  t=rm?1:Math.min(1,Math.max(0,(vh*.72-r.top-ys)/(ye-ys)));
  pa.style.strokeDashoffset=L*(1-t);
  A=pa.getPointAtLength(L*t);
  da.setAttribute('cx',A.x);da.setAttribute('cy',A.y);
  chs.forEach(function(c){c.classList.toggle('on',rm||A.y>c.offsetTop+Math.min(28,c.offsetHeight*.2))});
 }
 else{
  t=rm?1:Math.min(1,Math.max(0,(vh*.7-r.top-intro.offsetHeight*.6)/(r.height*.9)));
  pa.style.strokeDashoffset=pb.style.strokeDashoffset=L*(1-t);
  A=pa.getPointAtLength(L*t);B=pb.getPointAtLength(L*t);
  da.setAttribute('cx',A.x);da.setAttribute('cy',A.y);db.setAttribute('cx',B.x);db.setAttribute('cy',B.y);
  chs.forEach(function(c){c.classList.toggle('on',rm||A.y>c.offsetTop+c.offsetHeight*.3)});
 }

 if(!F){
  var f=film.getBoundingClientRect(),span=film.offsetHeight-vh;
  var p=Math.min(1,Math.max(0,-f.top/span)),i=Math.min(3,Math.floor(p*4));
  if(f.top<=vh*.5&&f.bottom>=0&&i!==active)show(i);
  if(f.top>vh*.5&&active!==-1)show(-1);
  bar.style.width=(p*100)+'%';
 }
}
function show(i){
 active=i;
 frs.forEach(function(fr,n){fr.classList.toggle('on',n<=i)});
 btns.forEach(function(b,n){b.classList.toggle('on',n===i)});
 if(i>=0)cur.textContent='0'+(i+1);
 if(dots)Array.prototype.forEach.call(dots.children,function(d,n){d.classList.toggle('on',n===i)});
 if(F)bar.style.width=(i>=0?(i+1)/frs.length*100:0)+'%';
}
function go(i){show(Math.max(0,Math.min(frs.length-1,i)))}
if(dots)frs.forEach(function(_,n){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Founder '+(n+1));b.addEventListener('click',function(){go(n)});dots.appendChild(b)});
if(prev&&next){
 prev.addEventListener('click',function(){go(active<=0?frs.length-1:active-1)});
 next.addEventListener('click',function(){go(active>=frs.length-1?0:active+1)});
}
if(reel){
 var tx=0,ty=0;
 reel.addEventListener('touchstart',function(e){var t=e.changedTouches[0];tx=t.clientX;ty=t.clientY},{passive:true});
 reel.addEventListener('touchend',function(e){var t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2)go(active+(dx<0?1:-1))},{passive:true});
}
btns.forEach(function(b){b.addEventListener('click',function(){
 var i=+b.getAttribute('data-i'),span=film.offsetHeight-innerHeight,top=film.getBoundingClientRect().top+pageYOffset;
 scrollTo({top:top+span*(i+.5)/4,behavior:rm?'auto':'smooth'});
})});

var raf=0;
addEventListener('scroll',function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)},{passive:true});
addEventListener('resize',layout);addEventListener('load',layout);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layout);
if(window.ResizeObserver)new ResizeObserver(layout).observe(J);
layout();
if(F)show(0);

function once(el,cls,th){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){el.classList.add(cls);o.disconnect()}},{threshold:th}).observe(el)}
if(M){once(intro,'in',.1);once($('.av-sofar'),'in',.08)}
else{once(intro,'in',.4);once($('.av-sofar'),'in',.3)}
})();
