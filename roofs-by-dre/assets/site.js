(function(){var d=document,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var b=d.querySelector('.burger');if(b)b.addEventListener('click',function(){var o=d.body.classList.toggle('nav-open');b.setAttribute('aria-expanded',o)});
d.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){d.body.classList.remove('nav-open')})});
d.querySelectorAll('.split').forEach(function(h){if(!h.querySelector('.ln'))h.innerHTML='<span class="ln"><span>'+h.innerHTML+'</span></span>'});
var els=[].slice.call(d.querySelectorAll('.rv,.split')),g=new Map();els.forEach(function(e){var p=e.parentNode,n=g.get(p)||0;if(!e.style.getPropertyValue('--i'))e.style.setProperty('--i',n);g.set(p,n+1)});
function count(e){var to=parseFloat(e.dataset.count),dec=+e.dataset.dec||0,fr=e.dataset.from?parseFloat(e.dataset.from):0,t0,dur=+e.dataset.dur||1500;if(rm||isNaN(to)){e.textContent=to.toFixed(dec);return}
 function f(t){t0=t0||t;var p=Math.min((t-t0)/dur,1),k=1-Math.pow(1-p,3);e.textContent=(fr+(to-fr)*k).toFixed(dec);if(p<1)requestAnimationFrame(f);else e.textContent=to.toFixed(dec)}e.textContent=fr.toFixed(dec);requestAnimationFrame(f)}
function show(e){if(e.classList.contains('in'))return;e.classList.add('in');e.querySelectorAll('[data-count]').forEach(count);if(e.dataset.count)count(e)}
if(rm||!('IntersectionObserver' in window))els.forEach(show);
else{var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){show(x.target);io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -5% 0px'});els.forEach(function(e){io.observe(e)})}
d.querySelectorAll('.marq-track').forEach(function(t){t.innerHTML+=t.innerHTML});
d.querySelectorAll('form.quote').forEach(function(f){f.addEventListener('submit',function(ev){ev.preventDefault();var n=f.querySelector('.formnote');if(n){n.innerHTML='<b>Preview only:</b> nothing was sent. On the live site this form would deliver straight to the business\u2019s inbox.';n.classList.add('flash')}})});
window.__rm=rm;})();

(function(){var r=document.querySelector('.rail');if(!r)return;var down=false,x0,s0;
r.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;x0=e.clientX;s0=r.scrollLeft;r.style.cursor='grabbing';r.style.scrollSnapType='none'});
addEventListener('pointerup',function(){if(!down)return;down=false;r.style.cursor='';r.style.scrollSnapType=''});
r.addEventListener('pointermove',function(e){if(down)r.scrollLeft=s0-(e.clientX-x0)});})();
