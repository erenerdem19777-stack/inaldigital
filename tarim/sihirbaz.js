(()=>{
const PLAY='https://play.google.com/store/search?q=Tar%C4%B1m%20Dilek%C3%A7em&c=apps';
const D={1:['Genel Başvuru Dilekçesi','General Application Petition','Tescil belgesi, hayvan varlığı listesi, sevk raporu gibi farklı talepler için genel dilekçe.','A general petition for requests such as registration papers, livestock lists or transfer reports.'],
 2:['Hayvancılık İşletmesi Açma','Opening a Livestock Holding','Hayvancılık işletmenizi TÜRKVET’e kayıt altına aldırmak için.','To have your livestock holding registered in TÜRKVET.'],
 3:['İşletme Tescil Belgesi Talebi','Holding Registration Certificate','TÜRKVET’te kayıtlı hayvancılık işletmeniz için tescil belgesi istemek için.','To request a registration certificate for your holding already in TÜRKVET.'],
 4:['Büyükbaş Hayvan Pasaportu Talebi','Cattle Passport Request','İşletmenizde kayıtlı sığır ve manda için hayvan pasaportu istemek için.','To request passports for cattle and buffalo registered at your holding.'],
 5:['İşletme Hayvan Varlığı Belgesi','Holding Livestock Certificate','İşletmenizdeki hayvan sayısını gösteren belgeyi istemek için.','To request the certificate showing the number of animals at your holding.'],
 6:['Bir Sürü Olsun Projesi','“Bir Sürü Olsun” Project','Proje başvurusu, dilekçe ve taahhütname tek çıktıda.','Project application, petition and commitment in a single printout.']};
const S={
 start:{q:['Ne yapmak istiyorsun?','What do you want to do?'],o:[
  [['Yeni bir hayvancılık işletmesi kaydettireceğim','I want to register a new livestock holding'],'yapi'],
  [['Kayıtlı işletmem için bir belge istiyorum','I need a document for my registered holding'],'belge'],
  [['Bir Sürü Olsun projesine başvuracağım','I am applying to the “Bir Sürü Olsun” project'],6],
  [['Başka bir konuda dilekçe yazacağım','I need a petition for something else'],1]]},
 yapi:{q:['İşletme için ahır veya ağıl gibi bir yapı hazır mı?','Is a barn or pen already built for the holding?'],o:[
  [['Evet, yapı hazır','Yes, it is built'],2],[['Hayır, henüz yok','No, not yet'],'once']]},
 belge:{q:['Hangi belgeye ihtiyacın var?','Which document do you need?'],o:[
  [['İşletme tescil belgesi','Holding registration certificate'],3],
  [['Hayvan sayısını gösteren belge','Certificate showing animal numbers'],5],
  [['Sığır veya manda için hayvan pasaportu','Passport for cattle or buffalo'],4],
  [['Listede yok (sevk raporu vb.)','Not listed (transfer report, etc.)'],1]]}};
const L=()=>document.documentElement.lang==='en'?1:0,t=a=>a[L()];
const box=document.getElementById('sbx');if(!box)return;let hist=[];
function step(k){hist.push(k);draw()}
function draw(){const k=hist[hist.length-1];let h='';
 const back=hist.length>1?`<button class="sback" type="button">← ${L()?'Back':'Geri'}</button>`:'';
 if(S[k]){h=`<div class="sk">${L()?'Step':'Adım'} ${hist.length}</div><h3>${t(S[k].q)}</h3><div class="sopts">`+S[k].o.map((o,i)=>`<button type="button" data-i="${i}">${t(o[0])}<i>›</i></button>`).join('')+'</div>'+back}
 else if(k==='once'){h=`<div class="sk">${L()?'Good to know':'Bilmen gereken'}</div><h3>${L()?'Build the structure first':'Önce yapının tamamlanması gerekiyor'}</h3><p>${L()?'The “Opening a Livestock Holding” petition is for holdings whose barn or pen is already built. Once it is ready, come back and use petition no. 2 in the app. For details, ask your provincial or district agriculture directorate.':'“Hayvancılık İşletmesi Açma” başvurusu, ahırı veya ağılı kurulmuş işletmeler içindir. Yapı hazır olduğunda uygulamadaki 2 numaralı dilekçeyi kullanabilirsin. Ayrıntılar için il veya ilçe tarım müdürlüğüne danışabilirsin.'}</p><div class="sacts"><button class="btn" type="button" data-r>${L()?'Start over':'Baştan başla'}</button></div>`+back}
 else{const d=D[k];h=`<div class="sk">${L()?'Your petition':'Senin dilekçen'}</div><div class="sres"><b>${k}</b><div><h3>${L()?d[1]:d[0]}</h3><p>${L()?d[3]:d[2]}</p></div></div>
 <ol class="ssteps"><li>${L()?'Open Tarım Dilekçem':'Tarım Dilekçem’i aç'}</li><li>${L()?`Choose petition no. ${k}`:`“Başvurunu seç” ekranında ${k} numarayı seç`}</li><li>${L()?'Answer a few simple questions':'Birkaç basit soruyu yanıtla'}</li><li>${L()?'Save the PDF, print, sign and submit':'PDF’i kaydet, çıktı al, imzala ve teslim et'}</li></ol>
 <div class="sacts"><a class="btn pri" href="${PLAY}" target="_blank" rel="noopener">${L()?'Open on Google Play':'Google Play’de aç'}</a><button class="btn" type="button" data-r>${L()?'Start over':'Baştan başla'}</button></div>`+back;
 try{window.goatcounter&&goatcounter.count({path:'/tarim/sihirbaz-'+k,event:true})}catch(e){}}
 box.innerHTML=`<div class="sbody">${h}</div>`;
 box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>step(S[k].o[+b.dataset.i][1]));
 box.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{hist=[];step('start')});
 const sb=box.querySelector('.sback');if(sb)sb.onclick=()=>{hist.pop();draw()}}
step('start');
document.getElementById('lang').addEventListener('click',()=>setTimeout(draw,0));
})();
