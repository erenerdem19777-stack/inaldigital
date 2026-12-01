/* Lansman filmleri için sesli anlatım.
   Coach Board Pro ile aynı yöntem: cihazın kendi sesi konuşur (speechSynthesis).
   - data-narr="oncu": filmde konuşma yok; anlatım her zaman açık (TR/EN, sitenin diline göre).
   - data-narr="quality|tarim|coach" + data-narr-opt: filmin kendi seslendirmesi var;
     "Türkçe anlatım" seçeneği açılınca film sesi kısılır, Türkçe anlatım okunur. */
{
const END_TR="İNAL Digital. Dijital hayat, özgür zaman.";
const CUES={
  oncu:{
    tr:[[3.3,"Bugün sipariş için uygulama açıyoruz, menü kaydırıyoruz, sepete ekliyoruz."],
        [9.0,"Yarın sadece söyleyeceğiz; siparişi yapay zekâ verecek. Okuyamadığı işletmeyi atlayacak."],
        [14.8,"İşte burada Öncü AI devreye giriyor. Yapay zekâ çağına bugünden hazır ol."],
        [19.6,"Öncü AI, işletmeni Google’a, Bing’e ve web sitene sade adımlarla ekletir. Yazacağın her şey hazır."],
        [26.4,"Artık yapay zekâ seni de görüyor. Bugün öneriyor, yarın senden sipariş veriyor."],
        [33.4,"Öncü AI. "+END_TR]],
    en:[[3.3,"Today, we open an app, scroll the menu and fill the basket."],
        [9.0,"Tomorrow, we'll just say it, and AI will place the order. It will skip the businesses it can't read."],
        [14.8,"That's where Öncü AI comes in. Get ready for the AI era today."],
        [19.6,"Öncü AI walks you through adding your business to Google, Bing and your website, in plain steps."],
        [26.4,"Now AI sees you too. Today it recommends you; tomorrow it orders from you."],
        [33.4,"Öncü AI, by İNAL Digital. Free your time."]]
  },
  quality:{tr:[[0.8,"İNAL Digital sunar."],
        [3.6,"Quality Pro. Gıda güvenliği artık dijital."],
        [7.0,"Her kontrol, tek dokunuşla. Sıcaklık haritası, LOT takibi, hijyen ve mal kabul."],
        [13.8,"Limit mi aşıldı? Quality Pro hemen uyarır; düzeltici faaliyet anında kayda geçer."],
        [19.8,"Her gün denetime hazır. Yüz on altı maddelik liste, tek dokunuşla PDF rapor."],
        [27.4,END_TR]]},
  tarim:{tr:[[0.8,"İNAL Digital sunar."],
        [3.6,"Tarım Dilekçem. Dilekçen dakikalar içinde hazır."],
        [7.0,"Önce başvurunu seç. Hayvancılık, tarım, gıda ve su; resmî dilekçe formatlarıyla."],
        [13.8,"Sonra birkaç soruyu yanıtla. Adım adım, sade Türkçe."],
        [19.8,"Kaydet, çıktı al, başvur. İmzaya hazır PDF, telefonunda saklı."],
        [27.4,END_TR]]},
  coach:{tr:[[3.2,"Oyun değişiyor."],
        [7.0,"Tanıtıyoruz: Coach Board Pro. Futbol antrenörleri için yapılmış taktik tahtası."],
        [12.0,"Elli yedi taktik. Üç boyutlu animasyon ve sesli anlatım."],
        [19.5,"Planı maçtan önce, takımınla sahada izle."],
        [25.5,"Dünyanın önde gelen akademilerinden esinlenen altmış dokuz egzersiz."],
        [32.0,"Planla. Sun. Çalıştır."],
        [37.8,"Sekiz yaştan on dokuz yaşa, her antrenör için ücretsiz. Web’de yayında, Android yakında."],
        [44.5,END_TR]]}
};
const ok='speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
let voices=[];const load=()=>{try{voices=speechSynthesis.getVoices()}catch(e){}};
if(ok){load();speechSynthesis.onvoiceschanged=load}
const siteLang=()=>document.documentElement.lang==='en'?'en':'tr';
const pick=l=>voices.find(v=>new RegExp('^'+l,'i').test(v.lang))||null;
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
let current=null;
function say(text,l,v){
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);
    u.lang=l==='en'?'en-US':'tr-TR';const vc=pick(l);if(vc)u.voice=vc;u.rate=1.02;
    current=v;speechSynthesis.speak(u)}catch(e){}
}
document.querySelectorAll('video[data-narr]').forEach(v=>{
  const set=CUES[v.dataset.narr];if(!set||!ok)return;
  const opt=v.hasAttribute('data-narr-opt');           // filmin kendi sesi var, Türkçe anlatım seçmeli
  const box=v.closest('.vid');
  let last=-1, on, mode;
  const base=()=>v.dataset.vol?+v.dataset.vol:(v.dataset.vol=v.volume,v.volume);
  let applyAudio, lang;
  if(opt){
    const key='inal.narr.tr'; on=store(key)==='1';
    lang=()=>'tr';
    applyAudio=()=>{v.muted=on};
    const b=document.createElement('button');b.type='button';b.className='narr';
    const lab=()=>{const en=siteLang()==='en';b.textContent=(on?'🇹🇷 ':'🔈 ')+(en?(on?'Turkish narration: on':'Turkish narration'):(on?'Türkçe anlatım: açık':'Türkçe anlatım'));b.setAttribute('aria-pressed',on)};
    b.onclick=()=>{on=!on;store(key,on?'1':'0');if(!on){try{speechSynthesis.cancel()}catch(e){}}else last=-1;applyAudio();lab()};
    lab();(box||v).insertAdjacentElement('afterend',b);
    const lb=document.getElementById('lang');if(lb)lb.addEventListener('click',()=>setTimeout(lab,0));
  }else{
    // Ajanda: anlatım dili seçilebilir (Türkçe / English / kapalı)
    const key='inal.narr.'+v.dataset.narr; mode=store(key)||'auto';
    lang=()=>mode==='en'||mode==='tr'?mode:siteLang();
    applyAudio=()=>{v.volume=mode!=='off'?Math.min(base(),.45):base()};
    const g=document.createElement('div');g.className='narrg';g.setAttribute('role','group');
    const opts=[['tr','🇹🇷 Türkçe','🇹🇷 Turkish'],['en','🇬🇧 English','🇬🇧 English'],['off','🔇 Kapalı','🔇 Off']];
    const render=()=>{const en=siteLang()==='en';const cur=mode==='auto'?siteLang():mode;
      g.setAttribute('aria-label',en?'Narration':'Anlatım');
      g.innerHTML='<span>'+(en?'Narration':'Anlatım')+'</span>'+opts.map(o=>`<button type="button" class="narr" data-m="${o[0]}" aria-pressed="${cur===o[0]}">${en?o[2]:o[1]}</button>`).join('')};
    g.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;mode=b.dataset.m;store(key,mode);
      try{speechSynthesis.cancel()}catch(x){}last=-1;applyAudio();render()});
    render();(box||v).insertAdjacentElement('afterend',g);
    const lb=document.getElementById('lang');if(lb)lb.addEventListener('click',()=>setTimeout(render,0));
  }
  const active=()=>opt?on:mode!=='off';
  v.addEventListener('play',()=>{document.querySelectorAll('video').forEach(o=>{if(o!==v&&!o.paused)o.pause()});applyAudio()});
  v.addEventListener('timeupdate',()=>{
    if(!active()||v.paused)return;
    const cues=set[lang()],t=v.currentTime;
    let k=-1;cues.forEach((c,i)=>{if(t>=c[0])k=i});
    if(k!==last){last=k;if(k>=0&&t-cues[k][0]<0.8)say(cues[k][1],lang(),v)}
  });
  const stop=()=>{if(current===v){try{speechSynthesis.cancel()}catch(e){}}};
  v.addEventListener('pause',stop);v.addEventListener('ended',()=>{stop();last=-1});
  v.addEventListener('seeking',()=>{stop();last=-1});
});
}
