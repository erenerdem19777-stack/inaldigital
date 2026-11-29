{
const KEY='inal.lang';let lang='tr';
try{const s=localStorage.getItem(KEY);if(s)lang=s;else lang=(navigator.language||'tr').toLowerCase().startsWith('tr')?'tr':'en'}catch(e){}
const nodes=[...document.querySelectorAll('[data-en],[data-en-html]')];
nodes.forEach(n=>{n.dataset.tr=n.dataset.enHtml!=null?n.innerHTML:n.textContent});
function apply(){document.documentElement.lang=lang;nodes.forEach(n=>{if(n.dataset.enHtml!=null)n.innerHTML=lang==='en'?n.dataset.enHtml:n.dataset.tr;else n.textContent=lang==='en'?n.dataset.en:n.dataset.tr});const b=document.getElementById('lang');b.textContent=lang==='en'?'TR':'EN';b.setAttribute('aria-label',lang==='en'?'Türkçeye geç':'Switch to English')}
document.getElementById('lang').addEventListener('click',()=>{lang=lang==='en'?'tr':'en';try{localStorage.setItem(KEY,lang)}catch(e){}apply()});
apply();
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15}):null;
document.querySelectorAll('.rv').forEach(el=>io?io.observe(el):el.classList.add('in'));
}
