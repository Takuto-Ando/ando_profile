document.querySelectorAll('[data-y]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();document.getElementById(a.getAttribute('data-y')).scrollIntoView()})});
(function(){var d=document,q=function(s){return [].slice.call(d.querySelectorAll(s))},h=d.querySelector('.hd'),n=h.querySelector('nav');
q('.tb button').forEach(function(b,i,a){b.addEventListener('click',function(){a.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;d.getElementById(x.getAttribute('aria-controls')).hidden=!on})});b.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();var t=a[(i+1)%a.length];t.focus();t.click()}})});
q('.mo').forEach(function(b){b.addEventListener('click',function(){var u=b.previousElementSibling,c=u.children[10],f=c&&c.querySelector('a');u.classList.add('all');b.setAttribute('aria-expanded','true');if(f)f.focus({preventScroll:true})})});
function m(){h.style.setProperty('--ht',-n.offsetTop+'px')}addEventListener('resize',m);addEventListener('load',m);m();
function c(){var a=n.querySelector('[aria-current]');if(a)n.scrollLeft=a.offsetLeft-n.offsetLeft-(n.clientWidth-a.offsetWidth)/2}
new MutationObserver(c).observe(n,{subtree:true,attributes:true,attributeFilter:['aria-current']});q('.lang button').forEach(function(b){b.addEventListener('click',function(){setTimeout(function(){m();c()},0)})});c();
if(!d.querySelector('.v')){n.querySelector('[href="#home"]').addEventListener('click',function(){setTimeout(function(){scrollTo(0,0)},0)});
var M=matchMedia('(max-width:760px)'),K=[].slice.call(d.getElementById('main').children),pg=function(e){var on=M.matches,k=location.hash.slice(1),A=[].slice.call(n.querySelectorAll('a[href^="#"]'));if(!A.some(function(a){return a.getAttribute('href')==='#'+k}))k='home';
K.forEach(function(x){x.hidden=on&&(x.classList.contains('pg')?x.id:'home')!==k});if(on){A.forEach(function(a){if(a.getAttribute('href')==='#'+k)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(e)scrollTo(0,k==='home'?0:n.offsetTop)}else dispatchEvent(new Event('scroll'))};
addEventListener('hashchange',function(){setTimeout(function(){pg(1)},0)});addEventListener('load',function(){setTimeout(function(){pg(location.hash)},0)});M.addEventListener('change',function(){pg(0)})}})();

(function(){var d=document,r=d.documentElement,q=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
var T={ja:r.getAttribute('data-title-ja'),en:r.getAttribute('data-title-en')};
function setLang(l){r.lang=l;d.title=T[l];
q('[data-ja]').forEach(function(e){e.textContent=e.getAttribute('data-'+l)});
q('[data-ja-label]').forEach(function(e){e.setAttribute('aria-label',e.getAttribute('data-'+l+'-label'))});
q('[data-ja-ph]').forEach(function(e){e.placeholder=e.getAttribute('data-'+l+'-ph')});
q('[data-lang]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-lang')===l))});
try{localStorage.setItem('ando-lang',l)}catch(e){}}
q('[data-lang]').forEach(function(b){b.addEventListener('click',function(){setLang(b.getAttribute('data-lang'))})});
q('.bibbtn').forEach(function(b){b.addEventListener('click',function(){var p=d.getElementById(b.getAttribute('aria-controls'));p.hidden=!p.hidden;b.setAttribute('aria-expanded',String(!p.hidden))})});
q('.copy').forEach(function(b){b.addEventListener('click',function(){var pre=b.parentNode.querySelector('pre'),done=function(){b.textContent=r.lang==='en'?'Copied':'コピー済み';setTimeout(function(){b.textContent=b.getAttribute('data-'+r.lang)},1600)};
function sel(){var s=getSelection(),g=d.createRange();g.selectNodeContents(pre);s.removeAllRanges();s.addRange(g);try{if(d.execCommand('copy'))done()}catch(e){}}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(pre.textContent).then(done,sel);else sel()})});
var st={};function apply(){var n=0,k=(st.search||'').toLowerCase();q('[data-pub]').forEach(function(e){var ok=['key','role','year','area'].every(function(f){return !st[f]||st[f].split(' ').indexOf(e.getAttribute('data-'+f))>=0});
if(ok&&k){var t=(e.textContent+' '+q('[data-ja]',e).map(function(x){return x.getAttribute('data-ja')+' '+x.getAttribute('data-en')}).join(' ')).toLowerCase();ok=k.split(/\s+/).every(function(w){return t.indexOf(w)>=0})}
e.hidden=!ok;if(ok)n++});q('[data-count]').forEach(function(e){e.textContent=n});q('[data-empty]').forEach(function(e){e.hidden=n>0});
q('[data-group]').forEach(function(g){g.hidden=!q('[data-pub]',g).some(function(e){return !e.hidden})})}
function choose(f,v){st[f]=v;q('[data-f="'+f+'"]').forEach(function(b){b.setAttribute(b.getAttribute('role')==='tab'?'aria-selected':'aria-pressed',String(b.getAttribute('data-v')===v))});apply()}
q('button[data-f]').forEach(function(b){b.addEventListener('click',function(){choose(b.getAttribute('data-f'),b.getAttribute('data-v'))})});
q('select[data-f]').forEach(function(s){s.addEventListener('change',function(){st[s.getAttribute('data-f')]=s.value;apply()})});
q('[data-search]').forEach(function(i){i.addEventListener('input',function(){st.search=i.value.trim();apply()})});
q('a[data-pick]').forEach(function(a){a.addEventListener('click',function(){choose('area',a.getAttribute('data-pick'))})});
var l='ja';try{l=localStorage.getItem('ando-lang')||'ja'}catch(e){}var m=/[?&]lang=(ja|en)/.exec(location.search);if(m)l=m[1];setLang(l==='en'?'en':'ja')})();;
(function(){var d=document,P=[].slice.call(d.querySelectorAll('.v .pg')),N=[].slice.call(d.querySelectorAll('.hd nav a[href^="#"]'));

function go(e){var h=location.hash.slice(1)||'home';if(P.length){if(!P.some(function(p){return p.id===h}))h='home';P.forEach(function(p){p.hidden=p.id!==h});if(e)scrollTo(0,0)}
N.forEach(function(a){if(P.length&&a.getAttribute('href')==='#'+h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
addEventListener('hashchange',go);go();if(P.length&&location.hash)addEventListener('load',function(){setTimeout(function(){scrollTo(0,0)},0)})})();
;
if(document.querySelector('#home')&&location.hash){document.documentElement.style.overflowAnchor='none';addEventListener('load',function(){[0,60,200].forEach(function(t){setTimeout(function(){if(!window.__s)scrollTo(0,0)},t)})});['wheel','touchstart','keydown','mousedown'].forEach(function(e){addEventListener(e,function(){window.__s=1},{once:true,passive:true})})}