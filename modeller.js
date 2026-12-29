const knobs=[
[['Kenar',1,10,6]],[['Kök içi',1,80,28]],[['Çarpanın karekökü',2,9,6]],[['İlk kök içi',1,12,2],['İkinci kök içi',1,12,8]],
[['Mavi parçalar',1,6,3]],[['İkinci kök içi',1,12,2]],[['Payın karekökü',1,15,7]],[['Kök içi',0,36,8]],
[['Her kutudaki kalem',1,6,4]],[['Mavi parçalar',1,6,3],['Turuncu parçalar',1,6,2]],[['Satır sayısı',1,5,3]],
[['İlk kenara ekle',2,6,3],['İkinci kenara ekle',2,6,4]],[['Eklenen uzunluk',2,6,3]],[['Kesilen genişlik',1,6,3]],[['Çıkan kenar',1,8,4]],[['Grup sayısı',2,5,3]]
];
function lab(i,initial=null){
 const controls=knobs[i].map(([label,min,max,n])=>[label,min,initial?9:max,initial||n]);
 const values=controls.map(k=>k[3]);
 return '<div class="lab"><h3>Sen dene</h3><p>'+lessons[i][3]+'</p><div class="demo">'+model(i,...values)+'</div>'+controls.map(([label,min,max,n])=>'<label>'+label+' <b>'+n+'</b><input aria-label="'+label+'" type="range" min="'+min+'" max="'+max+'" value="'+n+'" oninput="slide(this,'+i+')"></label>').join('')+'</div>'
}
function slide(el,i){
 el.previousElementSibling.textContent=el.value;
 const box=el.closest('.lab');
 box.querySelector('.demo').innerHTML=model(i,...Array.from(box.querySelectorAll('input'),x=>+x.value))
}
const svg=(w,h,body)=>'<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'" style="max-width:'+w+'px">'+body+'</svg>',
rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" stroke="#363661" stroke-width="1.5"/>',
txt=(x,y,v)=>'<text x="'+x+'" y="'+y+'" fill="#1f234b" text-anchor="middle" dominant-baseline="central" font-weight="900" font-size="16">'+v+'</text>',
tile=(x,y,w,h,c,v)=>rect(x,y,w,h,c)+txt(x+w/2,y+h/2,v),
vio='#c8c0ff',mint='#92e4cf',sun='#ffcf84',sky='#abcfff';
function figure(f){
 if(!f)return '';
 let body='',w=140;
 if(f.type==='triple'){for(let j=0;j<3;j++)body+=rect(37+j*80,10,80,80,mint);body+=txt(77,109,f.x)}
 else if(f.type==='frame')body=rect(100,5,110,110,sun)+rect(121,26,68,68,'white')+txt(155,131,f.x)+txt(244,55,f.y)+'<path d="M189 55H210" stroke="#242641" stroke-width="3"/>';
 else{if(f.x!==f.y)w=178;body=rect(35,10,w, w===140?140:90,vio)+txt(35+w/2,w===140?168:120,f.x)+txt(35+w+49,w===140?80:55,f.y)}
 return '<figure>'+svg(320,f.type==='rect'&&w===140?188:145,body)+'<figcaption>Şekil temsilîdir.</figcaption></figure>'
}
const chips=(n,v,c='')=>('<span class="chip '+c+'">'+v+'</span>').repeat(n);
function model(i,n,b=2){
 let v='',line='',hint='',a=Math.floor(Math.sqrt(n)),p=n*n;
 if(i===0){
  for(let x=0;x<n;x++)for(let y=0;y<n;y++)v+=rect(24+x*17,24+y*17,17,17,y?sky:sun);
  v=svg(48+17*n,35+17*n,v+txt(24+8.5*n,11,n)+txt(11,24+8.5*n,n));
  line=n+' × '+n+' = '+p+'　→　√'+p+' = '+n
 }else if(i===1){
  let x=40+240*(Math.sqrt(n)-a);
  v=svg(320,95,'<path d="M40 50H280 M40 40v20 M280 40v20" stroke="#32365f" stroke-width="3"/><circle cx="'+x+'" cy="50" r="8" fill="#6945ea"/>'+txt(x,20,'√'+n)+txt(40,77,a)+txt(280,77,a+1));
  line=n===a*a?'√'+n+' = '+a:a+' < √'+n+' < '+(a+1);
  hint=a+'² = '+a*a+'　·　'+(a+1)+'² = '+sq(a+1)
 }else if(i===2){
  v=chips(1,'√'+(p*2))+' = '+chips(1,'√'+p,'warm')+' × '+chips(1,'√2');
  line='√'+p+' × √2 = '+n+'√2';hint='Tam kare çarpan '+p+' çünkü '+n+' × '+n+' = '+p+'.'
 }else if(i===3||i===5){
  if(i===5){b=n;n=12}
  let z=n*b,k=Math.floor(Math.sqrt(z));while(z%(k*k))k--;
  v=chips(1,'√'+n)+' × '+chips(1,'√'+b,'warm')+' = '+chips(1,'√'+z);
  line=z===k*k?'√'+z+' = '+k:'√'+z+(k>1?' = '+root(k,z/(k*k)):'');
  hint=z===k*k?'Çarpım tam kare. Sonuç bir doğal sayı.':'Kök içi tam kare değil. Başka bir çarpan dene.'
 }else if(i===4||i===9){
  let u=i===4?'√2':'x';v=chips(n,u)+' + '+chips(b,u,'warm');
  line=(n===1?'':n)+u+' + '+(b===1?'':b)+u+' = '+(n+b)+u
 }else if(i===6){
  v=chips(1,'√'+p)+' ÷ '+chips(1,'√100','warm');line='√'+dec(p/100)+' = '+n+'/10 = '+dec(n/10)
 }else if(i===7){
  v=chips(1,'√'+n);line=n===a*a?a+' ∈ ℕ ⊂ ℚ':'√'+n+' ≈ '+dec(+Math.sqrt(n).toFixed(3));
  hint=n===a*a?'Doğal sayı, dolayısıyla rasyonel.':'Tam kare olmadığı için karekökü irrasyonel. Yaklaşık değer yuvarlandı.'
 }else if(i===8){
  v=('<span class="box">'+'<i></i>'.repeat(n)+'</span>').repeat(3)+' + <i></i><i></i>';
  line='3x + 2 = 3 × '+n+' + 2 = '+(3*n+2)
 }else if(i===10||i===15){
  let k=i===10?1:2;v=('<div class="group">'+chips(k,'x')+chips(k+1,'1','warm')+'</div>').repeat(n);
  line=n+'('+(k===1?'x':'2x')+' + '+(k+1)+') = '+poly(0,n*k,n*(k+1))
 }else if(i===11||i===12){
  if(i===12)b=n;
  const w=n*16,h=b*16;
  v=svg(150+w,150+h,txt(84,13,'x')+txt(140+w/2,13,n)+txt(13,84,'x')+txt(13,140+h/2,b)+tile(28,28,112,112,vio,'x²')+tile(140,28,w,112,sky,n+'x')+tile(28,140,112,h,mint,b+'x')+tile(140,140,w,h,sun,b*n));
  line='(x + '+n+')'+(n===b?'²':'(x + '+b+')')+' = '+poly(1,n+b,n*b);
  hint='İki dikdörtgenin alanları toplamı '+n+'x + '+b+'x = '+(n+b)+'x.'
 }else if(i===13){
  let k=18*n,t=180-k;
  v=svg(222,222,txt(30+t/2,14,10-n)+txt(30+t+k/2,14,n)+txt(14,30+t/2,10-n)+txt(14,30+t+k/2,n)+tile(30,30,t,t,mint,sq(10-n))+rect(30+t,30,k,t,sun)+rect(30,30+t,t,k,sun)+rect(30+t,30+t,k,k,'#fe947d')+'<path stroke="#732e3b" stroke-width="2" d="M'+(30+t)+' '+(30+t)+'L210 210M210 '+(30+t)+'L'+(30+t)+' 210"/>');
  line='(10 − '+n+')² = 100 − '+20*n+' + '+p+' = '+sq(10-n);
  hint='İki şeridi çıkarınca köşeyi iki kez saydın. '+p+' birimkareyi geri ekle.'
 }else{
  let k=9*n,t=90-k;
  v=svg(320,138,rect(6,22,90,t,mint)+rect(6,22+t,t,k,sky)+rect(6+t,22+t,k,k,'white')+txt(51,10,10)+txt(51,126,'100 − '+p)+txt(118,66,'=')+rect(140,22,90,t,mint)+rect(230,22,k,t,sky)+txt(140+(90+k)/2,10,10+n)+txt(140+(90+k)/2,125,(10+n)+' × '+(10-n)));
  line='10² − '+n+'² = (10 + '+n+')(10 − '+n+') = '+(100-p);hint='Mavi parçayı döndürüp sağa taşı. Alan değişmez.'
 }
 return '<div class="pieces">'+v+'</div><strong aria-live="polite">'+line+'</strong>'+(hint?'<div>'+hint+'</div>':'')
}
