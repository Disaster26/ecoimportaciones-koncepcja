(function(){
var d=document,q=function(s){return d.querySelector(s)},A=function(s){return [].slice.call(d.querySelectorAll(s))};
// menu na telefonie: zamyka sie tez tapnieciem poza, Esc, linkiem i przewinieciem
var ham=q('.ham'),menu=q('.menu');
function m(o){menu.classList.toggle('otw',o);ham.setAttribute('aria-expanded',o);ham.querySelector('.sr').textContent=o?ham.dataset.z:ham.dataset.o}
var y0=0;ham.addEventListener('click',function(){y0=scrollY;m(!menu.classList.contains('otw'))});
d.addEventListener('click',function(e){if(menu.classList.contains('otw')&&!e.target.closest('.ham')&&(!e.target.closest('.menu')||e.target.closest('.menu a')))m(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('otw')){m(false);ham.focus()}});
addEventListener('scroll',function(){if(menu.classList.contains('otw')&&Math.abs(scrollY-y0)>40)m(false)},{passive:true});
// zmiana jezyka zostawia czytelnika przy tym samym produkcie
A('.jez a').forEach(function(a){a.addEventListener('click',function(e){
var h='';A('main>section[id],.prod').forEach(function(s){if(s.getBoundingClientRect().top<innerHeight*.4)h='#'+s.id});
if(h){e.preventDefault();location.href=a.getAttribute('href')+h}})});
// przycisk przy dole ekranu dopiero za pierwszym ekranem
var pas=q('.pasek'),hb=true,ko=false;
function p(){var w=!hb&&!ko;pas.classList.toggle('widac',w);pas.setAttribute('aria-hidden',!w);pas.tabIndex=w?0:-1}
new IntersectionObserver(function(e){hb=e[0].isIntersecting;p()}).observe(q('.hero .btn'));
new IntersectionObserver(function(e){ko=e[0].isIntersecting||e[0].boundingClientRect.top<0;p()}).observe(q('.kontakt'));
A('[data-prod]').forEach(function(a){a.addEventListener('click',function(){q('#zap').p.value=a.dataset.prod})});
// formularz pokazowy, nic nie wysyla
q('#zap').addEventListener('submit',function(e){e.preventDefault();var f=this,w=q('#wynik'),ok=/^\S+@\S+\.\S+$/.test(f.e.value);
f.e.setAttribute('aria-invalid',!ok);w.textContent=ok?f.dataset.ok:f.dataset.zle;if(!ok)f.e.focus()});
// powiekszanie zdjec
var L=q('.lupa'),im=L.querySelector('img'),op=L.querySelector('p'),gr=[],n=0;
function pok(i){n=(i+gr.length)%gr.length;im.src=gr[n].getAttribute('href');im.alt=op.textContent=gr[n].dataset.podpis}
A('.zdj').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();
gr=[].slice.call((a.closest('.para')||a.closest('ul')).querySelectorAll('.zdj'));pok(gr.indexOf(a));L.showModal()})});
q('.l-x').onclick=function(){L.close()};q('.l-p').onclick=function(){pok(n-1)};q('.l-n').onclick=function(){pok(n+1)};
var sx=null,ruch=false;L.addEventListener('pointerdown',function(e){sx=e.clientX;ruch=false});
L.addEventListener('pointerup',function(e){if(sx===null)return;var r=e.clientX-sx;sx=null;if(Math.abs(r)>45){ruch=true;pok(n+(r<0?1:-1))}});
L.addEventListener('click',function(e){if(!ruch&&!e.target.closest('button,img'))L.close();ruch=false});
im.draggable=false;
L.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')pok(n-1);if(e.key==='ArrowRight')pok(n+1)});
})();
