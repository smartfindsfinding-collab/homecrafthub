
(function(){var b=document.querySelector('.nav-toggle'),n=document.getElementById('nav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
var d=document.getElementById('search'),i=d&&d.querySelector('input'),u=d&&d.querySelector('ul'),idx=null;
function open(){if(!d)return;d.showModal();i.value='';u.innerHTML='';i.focus();if(!idx){fetch(ROOT+'search.json').then(function(r){return r.json()}).then(function(j){idx=j})}}
document.querySelectorAll('[data-search]').forEach(function(x){x.addEventListener('click',open)});
document.addEventListener('keydown',function(ev){if(ev.key==='/'&&document.activeElement.tagName!=='INPUT'){ev.preventDefault();open()}});
if(d){d.addEventListener('click',function(ev){if(ev.target===d)d.close()});
i.addEventListener('input',function(){var q=i.value.toLowerCase().trim();if(!idx||!q){u.innerHTML='';return}
var t=q.split(/\s+/),r=idx.filter(function(p){var h=(p.t+' '+p.d+' '+p.k).toLowerCase();return t.every(function(w){return h.indexOf(w)>-1})}).slice(0,12);
u.innerHTML=r.length?r.map(function(p){return '<li><a href="'+ROOT+p.u+'">'+esc(p.t)+'<small>'+esc(p.s)+'</small></a></li>'}).join(''):'<li style="padding:14px;color:#5F6670">No guides match yet.</li>'})}
document.querySelectorAll('[data-q]').forEach(function(c){c.addEventListener('click',function(){open();i.value=c.getAttribute('data-q');
var go=function(){if(idx){i.dispatchEvent(new Event('input'))}else{setTimeout(go,120)}};go()})});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)})}else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in')})}
var pb=document.querySelector('.progress');if(pb){addEventListener('scroll',function(){var h=document.documentElement;pb.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true})}
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
document.querySelectorAll('.card').forEach(function(c){c.addEventListener('pointermove',function(ev){var r=c.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width-.5,y=(ev.clientY-r.top)/r.height-.5;
c.style.setProperty('--ry',(x*6).toFixed(2)+'deg');c.style.setProperty('--rx',(-y*5).toFixed(2)+'deg')});c.addEventListener('pointerleave',function(){c.style.removeProperty('--rx');c.style.removeProperty('--ry')})})}
var d3=document.querySelectorAll('[data-3d]');if(d3.length&&'IntersectionObserver' in window){var gl=null;try{var cv=document.createElement('canvas');gl=cv.getContext('webgl2')||cv.getContext('webgl')}catch(_){}
var cn=navigator.connection||{},weak=cn.saveData||/2g/.test(cn.effectiveType||'')||(navigator.deviceMemory&&navigator.deviceMemory<2);
if(gl&&!weak){var mod=null,imp;try{imp=new Function('u','return import(u)')}catch(_){imp=null}
if(imp){var o3=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;o3.unobserve(x.target);
(mod=mod||imp(new URL(ROOT+'assets/scene3d.js',location.href).href)).then(function(m){m.mount(x.target)}).catch(function(){x.target.classList.add('no-3d')})})},{rootMargin:'250px'});
d3.forEach(function(el){o3.observe(el)})}}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}})();
