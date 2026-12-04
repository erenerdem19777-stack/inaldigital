/* Lansman filmleri için sesli anlatım — Coach Board Pro ile aynı ses ve seçenekler.
   Cihazın kendi sesi konuşur (speechSynthesis). Seçenekler: anlatım dili / kapalı,
   ses (cihazdaki seslerden), hız. Seçimler yalnızca tarayıcıda saklanır. */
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
  coachfull:{tr:[[0.4,"Coach Board Pro. Bir antrenörün ihtiyacı olan her şey, tek uygulamada."],
        [4.2,"Söyle, taktik tahtada oynasın."],
        [9.8,"Ya da kendin çiz. Oyuncuları sürükle, kare ekle, oynat."],
        [17.8,"Kendi sesinle anlat, takımına video olarak gönder."],
        [24.3,"Elli yedi hazır taktik; ünlü maçlardan gerçek anlarla."],
        [30.8,"Her taktiği üç boyutlu stadyumda izle."],
        [35.7,"Oyunu arkadan takip et,"],
        [39.6,"ya da oyuncunun gözünden gör."],
        [43.2,"Her pas. Her vuruş."],
        [46.3,"Dünyanın önde gelen akademilerinden esinlenen altmış dokuz animasyonlu egzersiz."],
        [52.3,"Günün antrenmanını tek dokunuşla planla, sahada sun."],
        [58.2,"Akademilerin gerçek antrenman videolarından öğren."],
        [63.3,"Maç videonu yükle. Durdur, çiz, analiz videosuna dönüştür."],
        [70.2,"Tek linkle paylaş. Oyuncu tıklar, taktik oynar."],
        [74.4,"Her antrenöre ücretsiz."],
        [78.9,END_TR]],
    en:[[0.4,"Coach Board Pro. Everything a coach needs, in one app."],
        [4.2,"Just say it, and the tactic plays on the board."],
        [9.8,"Or draw your own. Drag your players, add a frame, and press play."],
        [17.8,"Record it in your own voice, and send it to your team as a video."],
        [24.3,"Fifty-seven ready-made tactics, with famous moments from real matches."],
        [30.8,"Watch every tactic in a 3D stadium."],
        [35.7,"Follow the play from behind,"],
        [39.6,"or through your player's eyes."],
        [43.2,"Every pass. Every strike."],
        [46.3,"Sixty-nine animated drills, inspired by the world's top academies."],
        [52.3,"Build today's session in one tap, and present it on the pitch."],
        [58.2,"Learn from real academy training videos."],
        [63.3,"Upload your match video. Pause, draw, and turn it into an analysis film."],
        [70.2,"Share it with one link. Players tap, and the tactic plays."],
        [74.4,"Free for every coach."],
        [78.9,"İNAL Digital. Free your time."]]},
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
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const siteLang=()=>document.documentElement.lang==='en'?'en':'tr';
let voices=[];const listeners=[];
const load=()=>{try{voices=speechSynthesis.getVoices()||[]}catch(e){voices=[]}listeners.forEach(f=>f())};
if(ok){load();try{speechSynthesis.addEventListener('voiceschanged',load)}catch(e){speechSynthesis.onvoiceschanged=load}}
const EN_PREF=/google us english|samantha|zira|aria|jenny|ava|allison|female/i;
const vfor=l=>{const all=voices.filter(v=>new RegExp('^'+l,'i').test(v.lang));if(l!=='en')return all;
  const sc=x=>(/^en[-_]us/i.test(x.lang)?0:2)+(EN_PREF.test(x.name)?0:1);return all.slice().sort((a,b)=>sc(a)-sc(b))};
// Coach Board Pro ile aynı seçim: dildeki ilk ses; kullanıcı başka bir ses seçtiyse o
const pickVoice=l=>vfor(l)[0]||null;
const rate=()=>+(store('inal.rate')||'1');
let current=null;
function say(text,l,v){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=l==='en'?'en-US':'tr-TR';const vc=pickVoice(l);if(vc){try{u.voice=vc}catch(e){}}u.rate=rate();current=v;speechSynthesis.speak(u)}catch(e){}}
const T={tr:{nar:'Anlatım',orig:'Orijinal ses',tr:'🇹🇷 Türkçe',en:'🇬🇧 English',off:'🔇 Kapalı',voice:'Ses',speed:'Hız',none:'Cihazında bu dilde ses yok; cihaz sesi kullanılacak',test:'Dene'},
         en:{nar:'Narration',orig:'Original audio',tr:'🇹🇷 Turkish',en:'🇬🇧 English',off:'🔇 Off',voice:'Voice',speed:'Speed',none:'No voice for this language on your device; the default voice will be used',test:'Try'}};
document.querySelectorAll('video[data-narr]').forEach(v=>{
  const set=CUES[v.dataset.narr];if(!set)return;
  const opt=v.hasAttribute('data-narr-opt');   // filmin kendi seslendirmesi var
  const key='inal.narr.'+(opt?'tr':v.dataset.narr);
  let mode=store(key)||(opt?'orig':'auto');
  if(opt&&mode==='1')mode='tr'; if(opt&&mode==='0')mode='orig';
  const lang=()=>mode==='en'||mode==='tr'?mode:(opt?'tr':siteLang());
  const active=()=>opt?mode==='tr':mode!=='off';
  const box=v.closest('.vid');
  const g=document.createElement('div');g.className='narrg';
  if(!ok){g.innerHTML='<span>'+(siteLang()==='en'?'Voice narration is not supported in this browser.':'Bu tarayıcı sesli anlatımı desteklemiyor.')+'</span>';(box||v).insertAdjacentElement('afterend',g);return}
  const modes=opt?['orig','tr']:['tr','en','off'];
  const render=()=>{const L=T[siteLang()];const cur=mode==='auto'?siteLang():mode;
    const list=active()?vfor(lang()):[];const pv=pickVoice(lang());
    g.innerHTML='<span>'+L.nar+'</span>'+modes.map(m=>`<button type="button" class="narr" data-m="${m}" aria-pressed="${cur===m}">${m==='orig'?'🔈 '+L.orig:L[m]}</button>`).join('')+
      (active()?`<label class="nsel"><span>${L.speed}</span><select data-k="rate">${['0.75','1','1.25','1.5'].map(r=>`<option value="${r}"${+r===rate()?' selected':''}>${r}x</option>`).join('')}</select></label>
       <button type="button" class="narr" data-test>▶ ${L.test}</button>`+(list.length?'':`<small class="nnote">${L.none}</small>`):'')};
  const applyAudio=()=>{if(opt){v.muted=mode==='tr'}else{const b=v.dataset.vol?+v.dataset.vol:(v.dataset.vol=v.volume,v.volume);v.volume=active()?Math.min(b,.45):b}};
  let last=-1;
  g.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b){mode=b.dataset.m;store(key,mode);try{speechSynthesis.cancel()}catch(x){}last=-1;applyAudio();render();return}
    if(e.target.closest('[data-test]')){const c=set[lang()]||set.tr;say(c[0][1],lang(),null)}});
  g.addEventListener('change',e=>{const s=e.target.closest('select');if(!s)return;
    store('inal.rate',s.value);
    try{speechSynthesis.cancel()}catch(x){}last=-1});
  listeners.push(render);render();(box||v).insertAdjacentElement('afterend',g);
  const lb=document.getElementById('lang');if(lb)lb.addEventListener('click',()=>setTimeout(render,0));
  v.addEventListener('play',()=>{document.querySelectorAll('video').forEach(o=>{if(o!==v&&!o.paused)o.pause()});applyAudio()});
  v.addEventListener('timeupdate',()=>{if(!active()||v.paused)return;const cues=set[lang()]||set.tr,t=v.currentTime;let k=-1;cues.forEach((c,i)=>{if(t>=c[0])k=i});
    if(k!==last){last=k;if(k>=0&&t-cues[k][0]<0.8)say(cues[k][1],lang(),v)}});
  const stop=()=>{if(current===v){try{speechSynthesis.cancel()}catch(e){}}};
  v.addEventListener('pause',stop);v.addEventListener('ended',()=>{stop();last=-1});v.addEventListener('seeking',()=>{stop();last=-1});
});
}
