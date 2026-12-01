{
const Q=[
 {k:['Soğuk zincir','Cold chain'],q:['Buzdolabı ve dondurucu sıcaklıkları her gün ölçülüp kayda geçiyor mu?','Are fridge and freezer temperatures measured and recorded every day?'],
  h:['Sadece “bakıyoruz” yetmez; ölçüm saati ve değeri yazılı olmalı.','Looking is not enough; the time and the reading must be written down.'],
  fix:['Her soğutucu için günde en az iki ölçüm saati belirleyin ve değeri kim ölçtüyse onun adıyla kaydedin.','Set at least two fixed reading times a day for each unit and record each value with the name of whoever took it.'],
  qp:['Sıcaklık haritasında her noktaya dokunup ölçümü girersiniz; limit dışıysa anında kırmızı yanar.','Tap each point on the temperature map to log a reading; anything out of limit turns red instantly.']},
 {k:['Kritik kontrol noktaları','Critical control points'],q:['Kritik kontrol noktalarınız (pişirme, soğutma, sıcak tutma vb.) ve limitleri yazılı olarak belirlenmiş mi?','Are your critical control points (cooking, cooling, hot holding, etc.) and their limits defined in writing?'],
  h:['HACCP planının kalbi budur.','This is the heart of a HACCP plan.'],
  fix:['Ürün akışınızı çıkarın, tehlikenin kontrol edildiği adımları KKN olarak tanımlayın ve her birine ölçülebilir bir limit yazın.','Map your product flow, define the steps where hazards are controlled as CCPs and give each one a measurable limit.'],
  qp:['KKN’ler limitleriyle birlikte tanımlıdır; her ölçüm hangi KKN’ye ait olduğuyla kaydedilir.','CCPs are set up with their limits, and every reading is stored against its CCP.']},
 {k:['Pişirme','Cooking'],q:['Pişirilen ürünlerin iç sıcaklığı termometreyle ölçülüp kaydediliyor mu?','Is the core temperature of cooked products measured with a thermometer and recorded?'],
  h:['“Göz kararı pişti” denetimde kanıt sayılmaz.','“It looked done” is not evidence at an audit.'],
  fix:['Kalibre edilmiş bir prob termometre kullanın; her parti için iç sıcaklığı ve saati kaydedin.','Use a calibrated probe thermometer and record the core temperature and time for every batch.'],
  qp:['Pişirme KKN’si için ölçüm tek dokunuşla girilir, lot numarasıyla saklanır.','Cooking CCP readings are logged in one tap and stored with the lot number.']},
 {k:['Düzeltici faaliyet','Corrective action'],q:['Bir limit aşıldığında ne yapıldığı, nedeni ve kimin yaptığı kayda geçiyor mu?','When a limit is exceeded, do you record what was done, why it happened and who did it?'],
  h:['Denetçiler en çok “sapma olunca ne yaptınız?” diye sorar.','Auditors most often ask: “what did you do when it went wrong?”'],
  fix:['Her sapma için yapılan işlemi (ayırma, yeniden ölçme, imha), kök nedeni ve sorumluyu yazan basit bir form kullanın.','Use a simple form for every deviation: the action taken (hold, re-check, discard), the root cause and the person responsible.'],
  qp:['Limit aşılınca uygulama düzeltici faaliyet ekranını kendisi açar; işlem, kök neden ve sorumlu birlikte kaydedilir.','When a limit is exceeded the app opens the corrective action form itself; the action, root cause and owner are all recorded.']},
 {k:['Mal kabul','Goods receiving'],q:['Gelen ürünlerde sıcaklık, son kullanma tarihi ve ambalaj kontrol edilip kaydediliyor mu?','Do you check and record temperature, use-by date and packaging for incoming goods?'],
  h:['Sorunlu ürünü kapıda durdurmak, içeride yakalamaktan ucuzdur.','Stopping a bad delivery at the door costs less than finding it inside.'],
  fix:['Her teslimatta sıcaklık, tarih ve ambalaj kontrolü yapın; uygun olmayanı reddedip nedenini yazın.','Check temperature, date and packaging on every delivery; reject what fails and write down why.'],
  qp:['Mal kabul kayıtları tedarikçi, sıcaklık ve lot bilgisiyle tek yerde tutulur.','Receiving records are kept in one place with supplier, temperature and lot.']},
 {k:['İzlenebilirlik','Traceability'],q:['Bir ürünü lot/parti numarasıyla tedarikçisine kadar geriye doğru izleyebiliyor musunuz?','Can you trace a product back to its supplier by lot or batch number?'],
  h:['Bir geri çağırmada ilk istenen bilgi budur.','This is the first thing asked for in a recall.'],
  fix:['Gelen her partiye bir lot numarası verin ve bu numarayı üretim ile sevkiyat kayıtlarında da kullanın.','Give every incoming batch a lot number and carry it through your production and dispatch records.'],
  qp:['Ölçümler ve sevkiyatlar lot numarasıyla bağlanır; bir ürünün geçmişi saniyeler içinde bulunur.','Readings and shipments are linked by lot number, so a product’s history is found in seconds.']},
 {k:['Temizlik ve dezenfeksiyon','Cleaning and disinfection'],q:['Yazılı bir temizlik planınız var mı ve uygulandığı her gün kayda geçiyor mu?','Do you have a written cleaning plan, and is it recorded as done every day?'],
  h:['Plan var ama kayıt yoksa, denetimde temizlik yapılmamış sayılır.','A plan without records counts as cleaning not done.'],
  fix:['Alan, sıklık, kullanılan ürün ve sorumluyu gösteren bir temizlik planı yazın; her uygulamayı imza ya da kayıtla doğrulayın.','Write a plan showing area, frequency, product used and owner, and confirm each clean with a signature or record.'],
  qp:['Günlük hijyen kontrol listesi telefondan işaretlenir, kimin ne zaman yaptığı otomatik kaydedilir.','The daily hygiene checklist is ticked off on the phone, with who and when saved automatically.']},
 {k:['Personel hijyeni','Staff hygiene'],q:['Personel hijyen kontrolleri ve hijyen eğitimleri kayıt altında mı?','Are staff hygiene checks and hygiene training on record?'],
  h:['El hijyeni, kıyafet, sağlık durumu ve eğitim belgeleri sorulur.','Hand hygiene, workwear, fitness to work and training records are checked.'],
  fix:['Vardiya başında kısa bir personel hijyen kontrolü yapın; eğitim katılım listelerini ve belgeleri bir dosyada toplayın.','Run a short hygiene check at the start of each shift and keep training attendance and certificates in one file.'],
  qp:null},
 {k:['Haşere kontrolü','Pest control'],q:['İlaçlama ve haşere kontrol raporlarınız güncel ve elinizin altında mı?','Are your pest control reports up to date and to hand?'],
  h:['Yetkili firmanın raporları ve istasyon krokisi istenir.','Reports from a licensed contractor and a bait-station map are requested.'],
  fix:['Yetkili bir firmayla çalışın; ziyaret raporlarını, kullanılan ürünlerin belgelerini ve istasyon krokisini tek bir dosyada tutun.','Work with a licensed contractor and keep visit reports, product data sheets and the station map in one file.'],
  qp:null},
 {k:['Kayıtlara erişim','Access to records'],q:['Denetçi geldiğinde son 30 günün kayıtlarını birkaç dakika içinde gösterebilir misiniz?','When an auditor arrives, can you show the last 30 days of records within minutes?'],
  h:['Kayıt tutmak kadar, onu hızlıca bulabilmek de önemlidir.','Finding records quickly matters as much as keeping them.'],
  fix:['Kayıtları tarih ve konuya göre tek bir yerde toplayın; dağınık defter ve klasörlerden kurtulun.','Keep all records in one place, sorted by date and topic, instead of scattered notebooks and folders.'],
  qp:['116 maddelik denetim listesi ve tek dokunuşla PDF denetim raporu hazırdır.','The 116-item audit checklist and a one-tap PDF audit report are always ready.']}
];
const T={yes:['Evet, düzenli','Yes, regularly'],part:['Kısmen','Partly'],no:['Hayır','No'],
 q:['Soru','Question'],
 r:[[85,['Denetime hazırsınız','You are audit-ready'],['Temel kayıtlarınız yerinde. Şimdi hedef, bu düzeni her gün zahmetsizce sürdürmek.','Your core records are in place. The goal now is to keep it up every day without the effort.']],
    [60,['İyi yoldasınız, ama açıklar var','On the right track, with gaps'],['Temeller var, ancak bazı eksikler denetimde uygunsuzluk yazılmasına yol açabilir. Aşağıdaki maddelerden başlayın.','The basics are there, but some gaps could lead to non-conformities at an audit. Start with the items below.']],
    [0,['Denetimde risk yüksek','High risk at an audit'],['Birkaç temel kayıt eksik. İyi haber: hepsi düzeltilebilir ve çoğu için ilk adım bugün atılabilir.','Several core records are missing. The good news: all of it can be fixed, and most of it can start today.']]],
 gaps:['Önce bunları düzeltin','Fix these first'],ok:['Eksik yok','Nothing missing'],
 miss:['EKSİK','MISSING'],partial:['KISMEN','PARTLY'],
 ctah:['Bu açıkları Quality Pro ile kapatın','Close these gaps with Quality Pro'],
 ctap:['Size işletmenize uygun bir demo gösterelim. Sonucunuzu e-postaya ekledik.','Let us show you a demo set up for your business. Your result is already in the email.'],
 demo:['Demo iste','Request a demo'],share:['Bir meslektaşına gönder','Send to a colleague'],again:['Testi yeniden yap','Retake the test'],
 disc:['Bu test bilgilendirme amaçlıdır; resmî denetim, belgelendirme ya da danışmanlık yerine geçmez.','This test is for guidance only and does not replace an official audit, certification or consultancy.']};
const L=()=>document.documentElement.lang==='en'?1:0,t=a=>a[L()];
const $=s=>document.querySelector(s);let i=0,A=[];
function show(id){['intro','quiz','result'].forEach(x=>$('#'+x).hidden=x!==id);window.scrollTo({top:0,behavior:'smooth'})}
function draw(){const q=Q[i];$('#pfill').style.width=(i/Q.length*100)+'%';$('#pnum').textContent=(i+1)+' / '+Q.length;$('#back').disabled=i===0;
 const c=$('#qcard');c.style.animation='none';c.offsetHeight;c.style.animation='';
 c.innerHTML=`<div class="qk">${t(T.q)} ${i+1} · ${t(q.k)}</div><h2>${t(q.q)}</h2><p class="qh">${t(q.h)}</p><div class="ans">`+
 [['y',2,'✓',T.yes],['p',1,'~',T.part],['n',0,'✕',T.no]].map(([c2,v,ic,lb])=>`<button type="button" class="${c2}${A[i]===v?' sel':''}" data-v="${v}"><i>${ic}</i>${t(lb)}</button>`).join('')+'</div>';
 c.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{A[i]=+b.dataset.v;b.classList.add('sel');setTimeout(()=>{if(i<Q.length-1){i++;draw()}else result()},220)})}
function result(){const sc=Math.round(A.reduce((a,b)=>a+b,0)/(Q.length*2)*100);const tier=T.r.find(r=>sc>=r[0]);
 const col=sc>=85?'#34d399':sc>=60?'#facc15':'#f87171';
 const gaps=Q.map((q,j)=>({q,j,v:A[j]})).filter(g=>g.v<2).sort((a,b)=>a.v-b.v);
 const C=2*Math.PI*62;
 const mailGaps=gaps.map(g=>'- '+t(g.q.k)+' ('+(g.v===0?t(T.miss):t(T.partial))+')').join('\n');
 const body=encodeURIComponent((L()?'Hello, I took the audit-readiness test.\nScore: ':'Merhaba, denetime hazırlık testini çözdüm.\nPuanım: ')+sc+'/100\n\n'+(gaps.length?(L()?'Gaps:\n':'Eksikler:\n')+mailGaps+'\n\n':'')+(L()?'I would like a Quality Pro demo.\nBusiness name:\nPhone:':'Quality Pro demosu almak istiyorum.\nİşletme adı:\nTelefon:'));
 const subj=encodeURIComponent('Quality Pro demo · '+(L()?'Test score ':'Test puanı ')+sc);
 const shareTxt=encodeURIComponent((L()?'Is your food business audit-ready? 2-minute HACCP test: ':'İşletmen denetime ne kadar hazır? 2 dakikalık HACCP testi: ')+'https://inaldigital.com/denetim-testi/');
 $('#result').innerHTML=`<div class="eyebrow">${L()?'Your result':'Sonucun'}</div><div class="rhead"><div class="ring"><svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="62" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="14"/><circle id="arc" cx="75" cy="75" r="62" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" style="transition:stroke-dashoffset 1.1s ease"/></svg><b><span id="scn">0</span><small>/100</small></b></div><div><h2>${t(tier[1])}</h2><p>${t(tier[2])}</p></div></div>`+
 `<div class="rsec">${gaps.length?t(T.gaps):t(T.ok)}</div><ul class="gaps">`+gaps.map(g=>`<li class="${g.v===0?'n':'p'}"><b><span>${g.v===0?t(T.miss):t(T.partial)}</span>${t(g.q.k)}</b><p>${t(g.q.fix)}</p>${g.q.qp?`<p class="qp">${t(g.q.qp)}</p>`:''}</li>`).join('')+'</ul>'+
 `<div class="rcta"><h3>${t(T.ctah)}</h3><p>${t(T.ctap)}</p><div class="ctas"><a class="btn pri" href="mailto:inaldigitaltr@gmail.com?subject=${subj}&body=${body}">${t(T.demo)}</a><a class="btn" href="https://wa.me/?text=${shareTxt}" target="_blank" rel="noopener">${t(T.share)}</a><button class="btn" type="button" id="again">${t(T.again)}</button></div></div><p class="disc">${t(T.disc)}</p>`;
 show('result');$('#pfill').style.width='100%';
 requestAnimationFrame(()=>requestAnimationFrame(()=>{$('#arc').style.strokeDashoffset=C*(1-sc/100)}));
 let n=0;const st=performance.now();(function f(now){const p=Math.min(1,(now-st)/1100);$('#scn').textContent=Math.round(sc*p);if(p<1)requestAnimationFrame(f)})(st);
 $('#again').onclick=()=>{i=0;A=[];show('quiz');draw()};
 try{window.goatcounter&&goatcounter.count({path:'/denetim-testi/sonuc-'+(sc>=85?'hazir':sc>=60?'orta':'risk'),event:true})}catch(e){}}
$('#start').onclick=()=>{i=0;A=[];show('quiz');draw()};
$('#back').onclick=()=>{if(i>0){i--;draw()}};
document.getElementById('lang').addEventListener('click',()=>setTimeout(()=>{if(!$('#quiz').hidden)draw();else if(!$('#result').hidden)result()},0));
}
