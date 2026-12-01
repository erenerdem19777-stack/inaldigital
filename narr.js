/* Lansman filmleri için sesli anlatım.
   Coach Board Pro ile aynı yöntem: cihazın kendi Türkçe (veya İngilizce) sesi
   konuşur (speechSynthesis). Video oynarken, sahne sahne metni okur. */
{
const CUES={
  ajanda:{
    tr:[[3.2,"Ajanda. Yapay zekâ seni bulsun."],
        [6.9,"Müşteriler artık yapay zekâya soruyor. Ama yapay zekâ menünü okuyamazsa, seni atlıyor."],
        [13.5,"Menünü, fiyatlarını ve saatlerini iki dakikada gir. Yapay zekâ seni görsün."],
        [20.3,"Artık yapay zekâ seni buluyor. Sipariş, tutarıyla birlikte WhatsApp’ına düşüyor."],
        [27.8,"Ajanda. İNAL Digital. Dijital hayat, özgür zaman."]],
    en:[[3.2,"Ajanda. Let AI find you."],
        [6.9,"Customers now ask AI. But if it can't read your menu, it skips you."],
        [13.5,"Add your menu, prices and hours in two minutes. Let AI see you."],
        [20.3,"Now AI finds you, and every order lands in your WhatsApp."],
        [27.8,"Ajanda, by İNAL Digital. Free your time."]]
  }
};
const KEY='inal.narr';
let on=true;try{on=localStorage.getItem(KEY)!=='0'}catch(e){}
const ok='speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
let voices=[];const load=()=>{try{voices=speechSynthesis.getVoices()}catch(e){}};
if(ok){load();speechSynthesis.onvoiceschanged=load}
const lang=()=>document.documentElement.lang==='en'?'en':'tr';
const pick=l=>voices.find(v=>new RegExp('^'+l,'i').test(v.lang))||null;
function say(text,v){
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);const l=lang();
    u.lang=l==='en'?'en-US':'tr-TR';const vc=pick(l);if(vc)u.voice=vc;u.rate=1.02;
    const base=v.dataset.vol?+v.dataset.vol:v.volume;v.dataset.vol=base;v.volume=Math.min(base,.35);
    u.onend=u.onerror=()=>{v.volume=+v.dataset.vol};speechSynthesis.speak(u)}catch(e){}
}
document.querySelectorAll('video[data-narr]').forEach(v=>{
  const set=CUES[v.dataset.narr];if(!set)return;
  let last=-1;
  const box=v.closest('.vid');
  if(ok&&box){
    const b=document.createElement('button');b.type='button';b.className='narr';
    const lab=()=>{const en=lang()==='en';b.textContent=(on?'🔊 ':'🔇 ')+(en?(on?'Voice narration: on':'Voice narration: off'):(on?'Sesli anlatım: açık':'Sesli anlatım: kapalı'));b.setAttribute('aria-pressed',on)};
    lab();b.onclick=()=>{on=!on;try{localStorage.setItem(KEY,on?'1':'0')}catch(e){}if(!on){try{speechSynthesis.cancel()}catch(e){}v.volume=v.dataset.vol?+v.dataset.vol:v.volume}lab()};
    box.insertAdjacentElement('afterend',b);
    const lb=document.getElementById('lang');if(lb)lb.addEventListener('click',()=>setTimeout(lab,0));
  }
  v.addEventListener('timeupdate',()=>{
    if(!ok||!on||v.paused)return;
    const cues=set[lang()],t=v.currentTime;
    let k=-1;cues.forEach((c,i)=>{if(t>=c[0])k=i});
    if(k!==last){last=k;if(k>=0&&t-cues[k][0]<0.8)say(cues[k][1],v)}
  });
  const stop=()=>{try{speechSynthesis.cancel()}catch(e){}};
  v.addEventListener('pause',stop);v.addEventListener('ended',()=>{stop();last=-1});
  v.addEventListener('seeking',()=>{stop();last=-1});
});
}
