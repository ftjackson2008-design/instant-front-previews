(function(){
 var d=document,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var hdr=d.querySelector('.hdr');
 function sc(){hdr&&hdr.classList.toggle('scrolled',scrollY>10)}addEventListener('scroll',sc,{passive:true});sc();
 if(hdr)d.documentElement.style.setProperty('--hdr-h',hdr.getBoundingClientRect().bottom+'px');
 var b=d.querySelector('.burger');
 if(b)b.addEventListener('click',function(){var o=d.body.classList.toggle('nav-open');b.setAttribute('aria-expanded',o);if(hdr)d.documentElement.style.setProperty('--hdr-h',hdr.getBoundingClientRect().bottom+'px')});
 d.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){d.body.classList.remove('nav-open')})});
 var els=[].slice.call(d.querySelectorAll('.reveal')),g=new Map();
 els.forEach(function(e){var p=e.parentNode,n=g.get(p)||0;e.style.setProperty('--i',n);g.set(p,n+1)});
 function count(e){var to=parseFloat(e.dataset.count),dec=+e.dataset.dec||0,fr=e.dataset.from?parseFloat(e.dataset.from):0,t0;if(rm||isNaN(to))return;
  function f(t){t0=t0||t;var p=Math.min((t-t0)/1400,1),k=1-Math.pow(1-p,3);e.textContent=(fr+(to-fr)*k).toFixed(dec);if(p<1)requestAnimationFrame(f);else e.textContent=to.toFixed(dec)}
  e.textContent=fr.toFixed(dec);requestAnimationFrame(f)}
 function show(e){e.classList.add('in');e.querySelectorAll('[data-count]').forEach(count);var i=+e.style.getPropertyValue('--i')||0;setTimeout(function(){e.classList.add('done')},rm?0:950+i*90)}
 if(rm||!('IntersectionObserver' in window))els.forEach(show);
 else{var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){show(x.target);io.unobserve(x.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});els.forEach(function(e){io.observe(e)})}
 d.querySelectorAll('.hero [data-count]').forEach(function(e){setTimeout(function(){count(e)},450)});
 if(!rm&&matchMedia('(hover:hover)').matches)d.querySelectorAll('.svc').forEach(function(c){c.addEventListener('pointermove',function(ev){var r=c.getBoundingClientRect();c.style.setProperty('--mx',ev.clientX-r.left+'px');c.style.setProperty('--my',ev.clientY-r.top+'px')})});
 d.querySelectorAll('.ba').forEach(function(ba){var i=ba.querySelector('input');if(i)i.addEventListener('input',function(){ba.style.setProperty('--pos',i.value+'%')})});
 d.querySelectorAll('form.quote').forEach(function(f){f.addEventListener('submit',function(ev){ev.preventDefault();var n=f.querySelector('.formnote');if(n){n.innerHTML='<b>Preview only:</b> nothing was sent. On the live site this form would deliver straight to the business\u2019s inbox.';n.style.color='inherit'}})});
})();
