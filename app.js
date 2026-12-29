const $=s=>document.querySelector(s),app=$('#app'),all=lessons.map((_,i)=>i),storage='ma8_v1';
let state={done:[],tries:{},review:[],plan:null,last:null,tour:false,quiz:null};
try{Object.assign(state,JSON.parse(localStorage.getItem(storage)))}catch{}
function save(){try{localStorage.setItem(storage,JSON.stringify(state))}catch{$('#privacy').textContent='Kayıt kapalı. İlerleme bu sekmede geçici olarak tutuluyor.'}}
const icons={
ana:'M3 10 12 3 21 10V21H15V14H9V21H3Z',ders:'M2 5Q7 3 12 6Q17 3 22 5V20Q17 18 12 21Q7 18 2 20ZM12 6V21',
coz:'M4 16 16 4Q18 2 20 4T20 8L8 20 3 21ZM14 6 18 10',tekrar:'M4 10A8.5 8.5 0 1 1 5 17M4 4V10H10M12 8V13L15 15',
durum:'M4 20V13H8V20ZM10 20V4H14V20ZM16 20V9H20V20Z',ok:'M5 12H20M13 5L20 12L13 19',tick:'M4 12L10 18L21 6',
go:'M6 3L21 12L6 21Z',bulb:'M9 17H15C15 13 19 13 19 9A7 7 0 1 0 5 9C5 13 9 13 9 17ZM10 21H14',back:'M19 12H4M11 5L4 12L11 19'};
const ic=k=>'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
const link=(url,t,c='btn')=>'<a class="'+c+'" href="#'+url+'">'+t+'</a>',btn=(act,t,c='btn')=>'<button class="'+c+'" onclick="'+act+'">'+t+'</button>',
title=(sub,t,p='')=>'<div class="eyebrow">'+sub+'</div><h1>'+t+'</h1>'+(p?'<p>'+p+'</p>':''),
unit=i=>i<8?0:1,ids=j=>all.filter(i=>unit(i)===j),count=j=>ids(j).filter(i=>state.done.includes(i)).length,
meter=(n,d)=>'<div class="track"><i style="width:'+100*n/d+'%"></i></div>',
part=(a,b)=>'<div class="row spread">'+a+b+'</div>',
steps=a=>'<ol>'+a.map(s=>'<li>'+s+'</li>').join('')+'</ol>',
section=(k,t)=>'<h2>'+ic(k)+t+'</h2>';
function navigate(to){if(location.hash==='#'+to)render();else location.hash=to}
function pathCard(j,expand=false){
 const n=count(j),next=ids(j).find(i=>!state.done.includes(i))??j*8;
 return '<article class="path u'+j+'">'+part('<div class="symbol">'+(j?'(x + a)²':'√25')+'</div>','<b class="pill">'+n+' / 8 ders</b>')+
 '<h2>'+units[j]+'</h2><p>'+(j?'Harflerden alan modellerine ve çarpanlara ayırmaya.':'Tam karelerden köklü işlemlere ve sayı kümelerine.')+'</p>'+meter(n,8)+
 (expand?ids(j).map(i=>link('konu/'+i,'<b>'+(state.done.includes(i)?ic('tick'):i%8+1)+'</b>'+lessons[i][0]+ic('ok'),'item')).join(''):
 '<div class="row spread">'+link('konu/'+next,(n===8?'Yeniden çalış':n?'Devam et':'İlk derse başla')+ic('ok'),'action')+link('ders/'+j,'8 dersi gör','muted')+'</div>')+'</article>'
}
function resume(){return state.quiz?'<div class="panel row spread resume"><b>Yarım kalan çalışma · '+state.quiz.name+' ('+(state.quiz.at+1)+'/'+state.quiz.list.length+')</b>'+link('soru','Devam et '+ic('ok'),'btn sm')+'</div>':''}
function home(){
 const i=state.plan??state.last,ready=Number.isInteger(i),finished=state.done.length===16,challenge=state.summary?.mode==='tour'&&state.summary.passed&&!state.last;
 return resume()+'<section class="hero"><div><span class="tag">8. SINIF　✦　LGS MATEMATİK</span><h1>'+(finished?'İki konuyu da <em>bitirdin!</em>':challenge?'Problemlere <em>hazırsın!</em>':ready?'Sıradaki dersin<br><em>'+lessons[i][0]+'</em>':'Nereden <em>başlayalım?</em>')+'</h1><p>'+(finished||challenge?'Şimdi iki konuyu karıştırıp problem çözmeyi dene.':ready?'Modeli değiştir, örneği adım adım incele ve 3 soruyla kendini dene.':'6 kısa soruyla hangi dersten başlamanın sana en çok yardımcı olacağını bulalım. Puan ve süre yok.')+'</p>'+
 (finished||challenge?link('coz','Soru çöz '+ic('ok')):ready?link('konu/'+i,'Derse git '+ic('ok')):btn('tour()','Başlangıç turuna çık '+ic('ok')))+'</div><img src="hero.svg" alt=""></section>'+
 part('<h2>Konularım</h2>',link('ders','Tüm dersler '+ic('ok'),'action'))+'<div class="columns">'+pathCard(0)+pathCard(1)+'</div>'+
 '<div class="panel row spread"><div>'+section('coz','Biraz pratik yapalım')+'<p>Temel işlemler ya da LGS tarzı problemler arasından seç.</p></div>'+link('coz','Soru seç '+ic('ok'),'btn light')+'</div>'
}
function lesson(i){
 const [t,intro,rule,,q,s,tip]=lessons[i];
 state.last=i;save();
 return link('ders/'+unit(i),ic('back')+units[unit(i)],'action')+'<section class="intro">'+title('DERS '+(i%8+1)+' / 8',t,intro)+'</section>'+
 '<div class="columns study"><article class="panel">'+lab(i)+'</article><article class="panel"><div class="rule"><b>Aklında kalsın</b><div>'+rule+'</div></div><h3>Birlikte çözelim</h3><p class="question">'+q+'</p><ol id="worked"></ol>'+btn('step('+i+')','İlk adımı gör '+ic('ok'),'btn light sm step')+'<div class="hint">'+ic('bulb')+'<div>'+tip+'</div></div></article></div>'+
 '<div class="panel row spread"><div><h3>Sıra sende</h3>3 soruyu da doğru çözerek dersi tamamla. Tekrar deneyebilirsin.</div>'+btn('train('+i+')','3 soruyu çöz '+ic('ok'))+'</div>'
}
function step(i){
 const list=$('#worked');list.insertAdjacentHTML('beforeend','<li>'+lessons[i][5][list.children.length]+'</li>');
 if(list.children.length===3)$('.step').remove();else $('.step').innerHTML='Sonraki adım '+ic('ok')
}
const options=[['Konu',['İki konu da','Kareköklü ifadeler','Cebirsel ifadeler']],['Soru türü',['Temel alıştırmalar','LGS tarzı problemler','Karışık']],['Soru sayısı',[5,8,10]]];
function practice(){
 return '<div class="narrow">'+title('ALIŞTIRMA','Soru çöz','Her soruda ipucu alabilir, modeli açabilir veya çözümü inceleyebilirsin.')+resume()+'<form class="panel" onsubmit="event.preventDefault();startPractice(this)">'+options.map(([t,opts],i)=>'<fieldset><legend>'+t+'</legend><div class="select">'+opts.map((v,j)=>'<label><input name="g'+i+'" type="radio" value="'+j+'" '+(!j?'checked':'')+'><span>'+v+'</span></label>').join('')+'</div></fieldset>').join('')+
 '<button class="btn">Çalışmaya başla '+ic('ok')+'</button></form>'+btn('tour()','6 soruluk başlangıç turu','action')+'</div>'
}
function startPractice(form){
 let [u,d,k]=[...new FormData(form).values()].map(Number),bag=[],pool=u?ids(u-1):all;
 while(bag.length<10)bag.push(...shuffle(pool));
 const seen=new Set();
 const list=bag.slice(0,[5,8,10][k]).map((i,j)=>{
  let story=d===1||d===2&&j%2===1,limit=story?5:8,n=Math.floor(Math.random()*limit);
  while(seen.has([i,n,+story].join('-')))n=(n+1)%limit;
  const t=task(i,n,story);seen.add(t.key);return t
 });
 start(options[1][1][d],list)
}
function fromKey(k){let [i,n,s]=k.split('-').map(Number);return task(i,n,!!s)}
function tour(){start('Başlangıç turu',[[0,1],[2,0],[4,0],[8,0],[10,1],[12,1]].map(([i,n])=>task(i,n)), 'tour')}
function train(i){
 const recent=state.summary?.list.filter(t=>t.id===i&&!t.story).map(t=>t.n)??[];
 const pool=[0,1,2,3,4,5,6,7].filter(n=>!recent.includes(n));
 const fresh=pool.length>=3?pool:[0,1,2,3,4,5,6,7];
 start(legend[i],shuffle(fresh).slice(0,3).map(n=>task(i,n)),'lesson')
}
function repeat(){start('Tekrarım',shuffle(state.review).slice(0,8).map(fromKey),'repeat')}
function start(name,list,mode='practice'){
 if(state.quiz&&!confirm('Yeni çalışma açılırsa yarım kalan tur kapanacak. Kaydedilen sonuçların korunacak. Devam edelim mi?'))return;
 state.quiz={name,list,mode,at:0,results:[],bad:[],help:false};save();navigate('soru')
}
function quiz(){
 let {name,list,mode,at,results,bad,help}=state.quiz,t=list[at],diagnostic=mode==='tour',result=results[at],last=bad.at(-1);
 return '<div class="narrow">'+part('<b>'+name+'</b>','<b>'+(at+1)+' / '+list.length+'</b>')+meter(at+(result?1:0),list.length)+
 '<section class="panel quiz"><div class="eyebrow">'+(diagnostic?'PUANSIZ · İSTERSEN GEÇEBİLİRSİN':t.story?'LGS TARZI PROBLEM':'TEMEL ALIŞTIRMA')+'</div><h2>'+t.q+'</h2>'+figure(t.fig)+
 '<div class="answers">'+t.choices.map(({v},j)=>'<button onclick="pick('+j+')" '+(bad.includes(j)||result?'disabled':'')+' class="choice '+(result&&v===t.answer?'yes':bad.includes(j)?'no':'')+'"><b>'+'ABCD'[j]+'</b>'+v+(result&&v===t.answer?' ✓':bad.includes(j)?' ✕':'')+'</button>').join('')+'</div>'+
 '<div id="feedback" aria-live="polite">'+(result?
 '<div class="rule '+(result==='show'?'orange':'good')+'"><h3>'+(result==='show'?'Doğru cevap '+t.answer:result==='solo'?'Doğru, kendi başına çözdün!':'Doğru, şimdi adımlara bak.')+'</h3>'+steps(t.steps)+'</div>'+btn('advance()',at+1===list.length?'Turu tamamla '+ic('tick'):'Sıradaki soru '+ic('ok')):
 diagnostic?btn('finishOne(false)','Henüz bilmiyorum, geç','btn light'):
 (bad.length?'<div class="rule orange"><b>Bir daha dene</b><div>'+t.choices[last].why+'</div></div>':'')+
 (help?'<div class="hint">'+ic('bulb')+'<div>'+t.tip+'</div></div>':'')+
 '<div class="row spread">'+(help?'':btn('assist()','İpucu '+ic('bulb'),'btn light sm'))+btn('finishOne(false)','Adım adım çözümü gör','action')+'</div>'+
 '<details '+(bad.length&&t.id===12?'open ':'')+'ontoggle="if(this.open) assistModel()"><summary>Model üzerinde dene</summary>'+lab(t.id,t.id===12?t.n+2:null)+'</details>')+'</div></section>'+
 link('ana',ic('back')+'Ara ver ve ana sayfaya dön','muted')+'</div>'
}
function assistModel(){if(state.quiz){state.quiz.help=true;save()}}
function assist(){assistModel();refreshQuiz()}
function refreshQuiz(){
 app.innerHTML=quiz();const f=$('#feedback');if(f.getBoundingClientRect().top>innerHeight-140)f.scrollIntoView({block:'center'})
}
function pick(j){
 const s=state.quiz,t=s.list[s.at];if(s.results[s.at]||s.bad.includes(j))return;
 if(t.choices[j].v===t.answer)return finishOne(true);
 s.bad.push(j);
 if(s.mode==='tour')return finishOne(false);
 save();refreshQuiz()
}
function finishOne(ok){
 const s=state.quiz,t=s.list[s.at],result=ok?(s.bad.length||s.help?'help':'solo'):'show';
 if(s.results[s.at])return;
 t.misses=s.bad.map(j=>t.choices[j]);s.results.push(result);
 state.review=state.review.filter(k=>k!==t.key);
 if(result!=='solo')state.review.push(t.key);
 if(s.mode!=='tour'){
  const data=state.tries[t.id]??={total:0,solo:0};data.total++;if(result==='solo')data.solo++
 }
 save();if(s.mode==='tour')advance();else refreshQuiz()
}
function advance(){
 const s=state.quiz;
 if(s.at+1<s.list.length){s.at++;s.bad=[];s.help=false;save();render();return}
 const id=s.list[0].id,weak=s.list.find((t,j)=>s.results[j]!=='solo'),passed=!s.results.includes('show');
 if(s.mode==='tour'){state.tour=true;state.plan=weak?.id??(all.find(i=>!state.done.includes(i))??0)}
 if(s.mode==='lesson'){
  if(passed&&!state.done.includes(id))state.done.push(id);
  state.plan=passed?([...all.slice(id+1),...all.slice(0,id)].find(i=>!state.done.includes(i))??null):id
 }
 state.summary={...s,passed,next:s.mode==='lesson'||s.mode==='tour'?state.plan:weak?.id};
 state.quiz=null;save();navigate('sonuc')
}
function report(){
 const {name,list,results,mode,passed,next}=state.summary,tour=mode==='tour',learn=mode==='lesson',n=results.filter(r=>r==='solo').length;
 return '<div class="narrow">'+title(name,tour?'Başlangıç planın hazır':learn?(passed?'Dersi tamamladın!':'Bir kez daha deneyelim'):'Çalışma tamamlandı',
 tour?(results.every(r=>r==='solo')?'Altı soruyu da yardımsız çözdün. LGS tarzı problemleri deneyebilirsin.':'İlk zorlandığın konuyla başlayalım. Aşağıda tüm soruların çözümlerini inceleyebilirsin.'):n+' soruyu kendi başına, '+results.filter(r=>r==='help').length+' soruyu destekle çözdün. Çözümünü açtığın soru sayısı '+results.filter(r=>r==='show').length+'.')+
 '<div class="panel"><div class="row">'+(tour&&n===list.length?link('coz','Problem çöz '+ic('ok')):next!=null?link('konu/'+next,lessons[next][0]+ic('ok')):link('ders','Derslere dön'))+(learn&&!passed?btn('train('+list[0].id+')','3 yeni soru','btn light'):link('tekrar','Tekrarım','btn light'))+'</div></div>'+
 '<h2>Çözümleri incele</h2>'+list.map((t,j)=>'<details class="panel"><summary>'+ (j+1)+'. '+legend[t.id]+' · '+({solo:'Doğru',help:'Destekle doğru',show:'Tekrar bak'})[results[j]]+'</summary><p>'+t.q+'</p>'+figure(t.fig)+(t.misses||[]).map(c=>'<div class="rule orange"><b>Denediğin cevap '+c.v+'</b><div>'+c.why+'</div></div>').join('')+'<b>Doğru cevap '+t.answer+'</b>'+steps(t.steps)+link('konu/'+t.id,'Derse git '+ic('ok'),'action')+'</details>').join('')+'</div>'
}
function review(){
 const keys=state.review;
 return '<div class="narrow">'+title('KİŞİSEL LİSTEM','Tekrarım',keys.length?'İpucu aldığın, geçtiğin veya yanlış denediğin '+keys.length+' soru var. Yardımsız çözdüğünde buradan çıkacak.':'Şu anda tekrar bekleyen sorun yok. Takıldığın sorular burada birikecek.')+resume()+
 (keys.length?btn('repeat()',Math.min(8,keys.length)+' soruyu yeniden çöz '+ic('ok')):link('coz','Soru çöz '+ic('ok')))+
 all.map(i=>{const n=keys.filter(k=>k.startsWith(i+'-')).length;return n?'<div class="panel">'+part('<b>'+legend[i]+' · '+n+' soru</b>',link('konu/'+i,'Dersi incele','action'))+'</div>':''}).join('')+'</div>'
}
function progress(){
 let a=Object.values(state.tries);
 return '<div class="narrow">'+title('ÇALIŞMA DEFTERİ','İlerlemem','Başlangıç turu soru sayısına katılmaz. Her tekrar yeni bir denemedir.')+
 '<div class="panel stats">'+[[state.done.length+'/16','Biten ders'],[a.reduce((v,o)=>v+o.total,0),'Deneme'],[a.reduce((v,o)=>v+o.solo,0),'Yardımsız doğru']].map(([n,t])=>'<div><strong>'+n+'</strong>'+t+'</div>').join('')+'</div>'+
 (state.summary?link('sonuc','Son çalışmamı incele '+ic('ok'),'action'):'')+units.map((u,j)=>'<div class="panel"><h3>'+u+'</h3>'+meter(count(j),8)+ids(j).map(i=>link('konu/'+i,legend[i]+'<span>'+(state.done.includes(i)?'✓ ':'')+(state.tries[i]?state.tries[i].solo+' / '+state.tries[i].total:'—')+'</span>','item')).join('')+'</div>').join('')+'<p>Her satırda yardımsız doğru / toplam deneme gösterilir. ✓ işareti dersin üç sorusunu da çözdüğünü belirtir.</p>'+btn('tour()','Başlangıç turunu yeniden yap','btn light')+'</div>'
}
function render(){
 const [page,arg]=location.hash.slice(1).split('/'),i=Number(arg);
 let content,active=page||'ana';
 if(page==='ders')content=title('16 KISA DERS','Dersler','İstediğin konudan başla. Her derste bir model, çözümlü örnek ve üç soru var.')+'<div class="columns">'+pathCard(i===1?1:0,true)+pathCard(i===1?0:1,true)+'</div>';
 else if(page==='konu'&&all.includes(i)){content=lesson(i);active='ders'}
 else if(page==='coz')content=practice();
 else if(page==='tekrar')content=review();
 else if(page==='durum')content=progress();
 else if(page==='soru'&&state.quiz){content=quiz();active='coz'}
 else if(page==='sonuc'&&state.summary){content=report();active='durum'}
 else{active='ana';content=home()}
 $('nav').innerHTML=Object.entries({ana:'Ana sayfa',ders:'Dersler',coz:'Soru çöz',tekrar:'Tekrarım',durum:'İlerlemem'}).map(([k,v])=>link(k,ic(k)+v,active===k?'active':'')).join('');
 app.innerHTML=content;app.focus({preventScroll:true});scrollTo(0,0)
}
window.addEventListener('hashchange',render);save();render();
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});

