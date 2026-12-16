'use strict';
const KEY='zikrpro.v1', $=s=>document.querySelector(s);
const uid=()=>'x'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const iso=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const ago=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return iso(d)};
const Z=(id,n,ar,t,g,fav=true)=>({id,n,ar,t,g,fav});
const CH=['sub','ham','akb','lai'];
function mig(d){if(d.ver===4)return d;
  const up=()=>{const z=d.z.find(z=>z.id==='lai');if(z){z.ar='لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ';z.t='Es gibt keinen Gott außer Allah, allein, ohne Teilhaber. Ihm gehören Herrschaft und Lob, und Er hat Macht über alles.'}d.ver=4;return d};
  if(d.ver===3)return up();
  const def=[Z('sub','SubhanAllah','سُبْحَانَ اللّٰه','Gepriesen sei Allah',33),Z('ham','Alhamdulillah','اَلْحَمْدُ لِلّٰه','Alles Lob gebührt Allah',33),Z('akb','Allahu Akbar','اَللّٰهُ أَكْبَر','Allah ist am größten',33),Z('lai','La ilaha illallah','لَا إِلٰهَ إِلَّا اللّٰه','Es gibt keinen Gott außer Allah',1),Z('sal','Salawat','اَللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّد','O Allah, segne Muhammad',100),Z('ist','Astaghfirullah','أَسْتَغْفِرُ اللّٰه','Ich bitte Allah um Vergebung',100),Z('haw','La hawla wa la quwwata illa billah','لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰه','Es gibt keine Macht und keine Kraft außer durch Allah',100)];
  d.z=[...def.map(x=>({...(d.z.find(z=>z.id===x.id)||x),g:x.g,fav:true})),...d.z.filter(z=>!def.some(x=>x.id===z.id))];
  d.set.lang??='de';d.set.sound??=true;return up()}
const BS={'Begrüßung beim Öffnen':'Selam pri otvaranju','Bukhari 5017: in die Hände hauchen, über den Körper streichen, 3×':'Bukhari 5017: puhni u dlanove i potari tijelo, 3×','Bukhari 5016: Bei Krankheit las er Al-Falaq und An-Nas.':'Bukhari 5016: u bolesti je učio Felek i Nas.','an-Nasa’i (as-Sunan al-Kubra), sahih nach al-Albani. Nicht bei Bukhari/Muslim.':'an-Nesai (es-Sunen el-Kubra), sahih po Albaniju. Nije kod Buharije/Muslima.','Bukhari 5010 (vor dem Schlafen)':'Bukhari 5010 (prije spavanja)','Duas':'Dove','Es gibt keinen Gott außer Allah, allein, ohne Teilhaber. Ihm gehören Herrschaft und Lob, und Er hat Macht über alles.':'Nema boga osim Allaha, Jedinog, koji nema sudruga. Njemu pripada vlast i hvala i On sve može.','Zählen':'Brojač','Adhkar':'Zikrovi','Statistik':'Statistika','Mehr':'Više','Rückgängig':'Poništi','Zurücksetzen':'Resetuj','heute':'danas','Tage in Folge':'dana zaredom','Ziele':'ciljevi','von':'od','noch übrig':'preostalo','Runde':'Krug','Tasbih':'Tesbih',
'Gepriesen sei Allah':'Slavljen neka je Allah','Alles Lob gebührt Allah':'Hvala pripada Allahu','Allah ist am größten':'Allah je najveći','Es gibt keinen Gott außer Allah':'Nema boga osim Allaha','O Allah, segne Muhammad':'Allahu, blagoslovi Muhammeda','Ich bitte Allah um Vergebung':'Molim Allaha za oprost','Es gibt keine Macht und keine Kraft außer durch Allah':'Nema snage ni moći osim uz Allaha',
'SubhanAllah':'Subhanallah','Alhamdulillah':'Elhamdulillah','Allahu Akbar':'Allahu ekber','La ilaha illallah':'La ilahe illallah','Salawat':'Salavat','Astaghfirullah':'Estagfirullah','La hawla wa la quwwata illa billah':'La havle ve la kuvvete illa billah',
'Fortschritt heute':'Današnji napredak','Eigenen Zikr hinzufügen':'Dodaj svoj zikr','Alle zurücksetzen':'Resetuj sve','Deine Statistik':'Tvoja statistika','Tag':'Dan','Woche':'Sedmica','Monat':'Mjesec','Ø pro Tag':'Ø dnevno','aktive Tage':'aktivni dani','Verlauf':'Tok','Nach Zikr':'Po zikru','Gesamt':'Ukupno','insgesamt':'ukupno','Serie':'niz','beste Serie':'najbolji niz',
'Zählmodus':'Način brojanja','Tagesziel':'Dnevni cilj','Runden':'Krugovi','Countdown':'Odbrojavanje','Gebetsfolge: Favoriten nacheinander':'Favoriti redom','Tasbih-Design':'Izgled tesbiha','Perlenkette':'Perle','Ring':'Prsten','Große Tippfläche':'Velika površina','Erscheinungsbild':'Tema','Wie das Gerät':'Kao uređaj','Hell':'Svijetla','Dunkel':'Tamna','Vibration':'Vibracija','Ton':'Zvuk','An':'Uključeno','Aus':'Isključeno','Sprache':'Jezik','Ramadan-Modus':'Ramazanski način','Automatisch':'Automatski',
'Tägliche Erinnerung':'Dnevni podsjetnik','Uhrzeit':'Vrijeme','In den Kalender eintragen':'Dodaj u kalendar','Mitteilungen erlauben':'Dozvoli obavijesti','Personen auf diesem Gerät':'Osobe na ovom uređaju','Hinzufügen':'Dodaj','Umbenennen':'Preimenuj','Entfernen':'Ukloni','Datensicherung':'Sigurnosna kopija','Sichern':'Sačuvaj','Wiederherstellen':'Vrati','Auf dem iPhone installieren':'Instalacija na iPhone',
'Die App selbst erinnert nur, solange sie geöffnet ist. Für einen Alarm bei geschlossener App den Kalendereintrag nutzen.':'Aplikacija podsjeća samo dok je otvorena. Za alarm kad je zatvorena koristi kalendar.',
'In Safari auf „Teilen“ tippen, dann „Zum Home-Bildschirm“. Alle Daten bleiben nur auf diesem Gerät. Die installierte App hat unter iOS einen eigenen Speicher.':'U Safariju dodirni „Podijeli“, zatim „Dodaj na početni ekran“. Podaci ostaju samo na ovom uređaju. Instalirana aplikacija na iOS-u ima vlastitu memoriju.',
'Dieses Gerät erlaubt Web-Apps keine Vibration (z. B. iPhone).':'Ovaj uređaj ne dozvoljava vibraciju web aplikacijama (npr. iPhone).','Ramadan-Duas hinzufügen':'Dodaj ramazanske dove','Markiert sind Tage mit Zikr. Das Datum folgt dem Umm-al-Qura-Kalender und kann von der Mondsichtung abweichen.':'Označeni su dani sa zikrom. Datum prati Umm al-Qura kalendar i može odstupati od viđenja mlađaka.',
'Name':'Naziv','Arabisch (optional)':'Arapski (neobavezno)','Bedeutung (optional)':'Značenje (neobavezno)','Speichern':'Spremi','Abbrechen':'Odustani','Zikr bearbeiten':'Uredi zikr','Neuer Zikr':'Novi zikr',
'Ziel erreicht':'Cilj ostvaren','Der Zähler steht auf 0':'Brojač je na 0','Nichts rückgängig zu machen':'Nema se šta poništiti','Ein Zikr muss bleiben':'Mora ostati bar jedan zikr','Eine Person muss bleiben':'Mora ostati bar jedna osoba','Name der Person':'Ime osobe','Neuer Name':'Novo ime','Diesen Zikr und seine Statistik löschen?':'Obrisati ovaj zikr i statistiku?','Diese Person mit allen Daten entfernen?':'Ukloniti osobu i sve podatke?','Alle heutigen Zähler auf 0 setzen? Die Statistik bleibt erhalten.':'Resetovati sve današnje brojače? Statistika ostaje.'};
const t=x=>D?.set.lang==='bs'&&BS[x]||x;
function translate(){const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){n.de??=n.nodeValue;const k=n.de.trim(),v=k?n.de.replace(k,()=>t(k)):n.de;if(n.nodeValue!==v)n.nodeValue=v}document.documentElement.lang=D.set.lang}
let AC;
function chime(big){if(!D.set.sound)return;try{AC??=new(window.AudioContext||window.webkitAudioContext)();AC.resume();(big?[523,659,784,1047]:[659,988]).forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),at=AC.currentTime+i*.12;o.frequency.value=f;g.gain.setValueAtTime(.15,at);g.gain.exponentialRampToValueAtTime(.001,at+.7);o.connect(g).connect(AC.destination);o.start(at);o.stop(at+.7)})}catch(e){}}
function party(z,big){$('.fx')?.remove();const d=document.createElement('div');d.className='fx'+(big?' big':'');
  d.innerHTML=Array.from({length:big?40:18},(_,i)=>{const a=i*2.4,l=90+(i*37)%130;return`<i style="--x:${Math.cos(a)*l}px;--y:${Math.sin(a)*l}px"></i>`}).join('')+`<div><b>${big?'100':z.g}</b><span>${esc(t(big?'Tasbih':z.n))}</span><em>✓ ${esc(t('Ziel erreicht'))}</em></div>`;
  document.body.append(d);setTimeout(()=>d.remove(),big?2600:1500);chime(big)}
const fresh=()=>mig({z:[Z('sub','SubhanAllah','سُبْحَانَ اللّٰه','Gepriesen sei Allah',33),Z('ham','Alhamdulillah','اَلْحَمْدُ لِلّٰه','Alles Lob gebührt Allah',33),Z('akb','Allahu Akbar','اَللّٰهُ أَكْبَر','Allah ist am größten',34),Z('ist','Astaghfirullah','أَسْتَغْفِرُ اللّٰه','Ich bitte Allah um Vergebung',100),Z('lai','La ilaha illallah','لَا إِلٰهَ إِلَّا اللّٰه','Es gibt keinen Gott außer Allah',100,false),Z('sal','Salawat','اَللّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّد','O Allah, segne Muhammad',100,false)],
sel:'sub',days:{},off:{},undo:[],set:{theme:'auto',vib:true,design:'beads',mode:'goal',ramadan:'auto',rem:'',seen:''}});
let S,D,tab='home',range=7,editId=null;

function load(){
  let raw=null;try{raw=localStorage.getItem(KEY);S=JSON.parse(raw)}catch(e){S=null;if(raw)try{localStorage.setItem(KEY+'.defekt',raw)}catch(_){}}
  if(!valid(S)){const id=uid();S={cur:id,p:[{id,name:'Ich',d:fresh()}]}}
  S.p.forEach(p=>mig(p.d));
  D=(S.p.find(p=>p.id===S.cur)||S.p[0]).d;
}
function valid(s){const ok=i=>/^[a-z0-9]+$/i.test(i);
  return !!s&&Array.isArray(s.p)&&s.p.length>0&&s.p.every(p=>ok(p.id)&&p.d&&Array.isArray(p.d.z)&&p.d.z.length&&p.d.z.every(z=>ok(z.id)&&z.g>0)&&p.d.days&&p.d.off&&Array.isArray(p.d.undo)&&p.d.set)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('Speichern nicht möglich. Privatmodus oder Speicher voll?')}}
function toast(m){const t=$('#toast');t.textContent=t(m);t.classList.add('show');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('show'),2800)}

const zik=()=>D.z.find(z=>z.id===D.sel)||D.z[0];
const done=(day,id)=>D.days[day]?.[id]||0;                       // Statistik
const cur=(id,day=iso())=>Math.max(0,done(day,id)-(D.off[day]?.[id]||0)); // Zählerstand
const put=(o,day,id,v)=>{(o[day]??={})[id]=v};
const sum=day=>Object.values(D.days[day]||{}).reduce((a,b)=>a+b,0);
const push=u=>{D.undo.push(u);if(D.undo.length>100)D.undo.shift()};
const buzz=p=>{if(D.set.vib&&navigator.vibrate)navigator.vibrate(p)};

function count(){
  const z=zik(),day=iso();
  if(D.set.mode==='down'&&!CH.includes(z.id)&&cur(z.id)>=z.g){toast('Ziel erreicht');return}
  put(D.days,day,z.id,done(day,z.id)+1);push({k:'c',day,id:z.id});
  const n=cur(z.id),hit=n%z.g===0;
  const i=CH.indexOf(z.id),big=i===3;
  buzz(hit?(big?[200,80,200,80,400]:[150,60,150]):15);
  if(hit){party(z,big);
    const nx=i>=0?CH[(i+1)%4]:null;
    if(nx&&D.z.some(x=>x.id===nx))D.sel=nx;
    else if(D.set.mode==='seq'){const f=D.z.filter(x=>x.fav),l=f.length?f:D.z;D.sel=l[(l.findIndex(x=>x.id===z.id)+1)%l.length].id}}
  save();render();
}
function minus(){const z=zik(),day=iso();if(!cur(z.id))return toast('Der Zähler steht auf 0');
  put(D.days,day,z.id,done(day,z.id)-1);push({k:'m',day,id:z.id});save();render()}
function undo(){const u=D.undo.pop();if(!u)return toast('Nichts rückgängig zu machen');
  if(u.k==='r')u.list.forEach(([id,v])=>put(D.off,u.day,id,v));
  else{put(D.days,u.day,u.id,Math.max(0,done(u.day,u.id)+(u.k==='c'?-1:1)));D.sel=u.id}
  save();render()}
function reset(all){const day=iso(),ids=all?D.z.map(z=>z.id):CH.includes(zik().id)?CH:[zik().id];
  if(all&&!confirm(t('Alle heutigen Zähler auf 0 setzen? Die Statistik bleibt erhalten.')))return;
  push({k:'r',day,list:ids.map(id=>[id,D.off[day]?.[id]||0])});ids.forEach(id=>put(D.off,day,id,done(day,id)));if(!all&&ids===CH&&D.z.some(z=>z.id==='sub'))D.sel='sub';save();render()}

function streak(){let n=0,i=sum(ago(0))?0:1;while(sum(ago(i))){n++;i++}
  let best=0,run=0,prev=0;Object.keys(D.days).filter(sum).sort().forEach(k=>{const t=Date.parse(k);run=t-prev===864e5?run+1:1;prev=t;best=Math.max(best,run)});return[n,best]}
function hijri(d=new Date()){try{const p=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric'}).formatToParts(d);
  return{d:+p.find(x=>x.type==='day').value,m:+p.find(x=>x.type==='month').value}}catch(e){return{d:0,m:0}}}
const isRam=()=>D.set.ramadan==='on'||(D.set.ramadan==='auto'&&hijri().m===9);

const tiles=a=>'<div class="tiles">'+a.map(([v,l])=>`<div><b class="num" style="font-size:24px">${v}</b><span class="mute">${l}</span></div>`).join('')+'</div>';
const btn=(a,l,v='',c='')=>`<button data-a="${a}" data-v="${v}" class="${c}">${l}</button>`;
const sel=(k,l,o)=>`<label>${l}<select data-s="${k}">${o.map(([v,t])=>`<option value="${v}"${String(D.set[k])===v?' selected':''}>${t}</option>`).join('')}</select></label>`;

function ring(z,n){
  const g=z.g,r=CH.includes(z.id)?n%g:n&&n%g===0?g:n%g,p=D.set.mode==='down'?Math.min(n/g,1):r/g;
  if(D.set.design==='plain')return'';
  if(D.set.design==='ring')return`<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="90" fill="none" stroke="var(--line)" stroke-width="8"/><circle cx="100" cy="100" r="90" fill="none" stroke="var(--acc)" stroke-width="8" stroke-linecap="round" transform="rotate(-90 100 100)" stroke-dasharray="565.5" stroke-dashoffset="${565.5*(1-p)}"/></svg>`;
  let s='';for(let i=0;i<33;i++){const a=i/33*2*Math.PI-Math.PI/2;s+=`<circle cx="${100+90*Math.cos(a)}" cy="${100+90*Math.sin(a)}" r="7" fill="var(${i<Math.round(p*33)?'--acc':'--line'})"/>`}
  return`<svg viewBox="0 0 200 200">${s}</svg>`;
}
const views={
home(){const z=zik(),n=cur(z.id),m=D.set.mode,ch=CH.indexOf(z.id),c=ch<0?n:n%z.g,shown=m==='down'?Math.max(0,z.g-c):m==='round'&&ch<0?(n&&n%z.g===0?z.g:n%z.g):c;
  const steps=CH.map(id=>D.z.find(x=>x.id===id)).filter(Boolean);
  const sub=m==='down'?'noch übrig':m==='round'?`${t('Runde')} ${Math.max(1,Math.ceil(n/z.g))}`:`${t('von')} ${z.g}`;
  const list=[...D.z].sort((a,b)=>b.fav-a.fav);
  return`<div class="chips">${list.map(x=>btn('sel',esc(x.n),x.id,x.id===z.id?'on':'')).join('')}</div>
  ${ch<0?'':`<div class="steps">${steps.map((x,i)=>`<button data-a="sel" data-v="${x.id}" class="${i<ch?'full':i===ch?'on':''}" style="flex:${Math.max(x.g,9)}">${i<ch?'✓':x.g}</button>`).join('')}</div>`}
  <section class="hero"><p class="ar" lang="ar" dir="rtl">${esc(z.ar)}</p>${trP(ZTR[z.id])}<p class="c mute">${esc(z.t)}</p>
  <button id="tap" data-a="count" class="${D.set.design==='plain'?'flat':''}" aria-label="Zählen">${ring(z,n)}<span class="mid"><span class="num">${shown}</span><span class="mute">${sub}</span></span></button>
  </section>
  <div class="row">${btn('minus','− 1')}${btn('undo','Rückgängig')}${btn('reset','Zurücksetzen')}</div>
  ${tiles([[sum(iso()),'heute'],[streak()[0],'Tage in Folge'],[D.z.filter(x=>cur(x.id)>=x.g).length+'/'+D.z.length,'Ziele']])}`},
list(){const ram=isRam(),h=hijri();
  let top='';if(ram){const day=h.m===9?h.d:0;top=`<h2>Ramadan${day?', '+t('Tag')+' '+day:''}</h2>`;
    if(day)top+=`<div class="moon">${Array.from({length:30},(_,i)=>`<span class="${i<day&&sum(ago(day-1-i))?'hit':''}">${i+1}</span>`).join('')}</div>`;
    top+=`<p class="mute">Markiert sind Tage mit Zikr. Das Datum folgt dem Umm-al-Qura-Kalender und kann von der Mondsichtung abweichen.</p><div class="row">${btn('ramadd','Ramadan-Duas hinzufügen')}</div>`}
  return top+`<h2>Fortschritt heute</h2>${[...D.z].sort((a,b)=>b.fav-a.fav).map(z=>`<div class="item"><div class="row">
  <button data-a="open" data-v="${z.id}" class="grow">${esc(z.n)}<br><span class="mute">${cur(z.id)} / ${z.g}</span></button>
  <button data-a="fav" data-v="${z.id}" aria-label="Favorit" aria-pressed="${z.fav}">${z.fav?'★':'☆'}</button>${btn('edit','✎',z.id)}${btn('del','✕',z.id)}</div>
  <progress max="${z.g}" value="${Math.min(cur(z.id),z.g)}"></progress></div>`).join('')}
  <div class="row">${btn('edit','Eigenen Zikr hinzufügen','','pri')}${btn('resetall','Alle zurücksetzen')}</div>`},
stats(){const days=Array.from({length:range},(_,i)=>ago(range-1-i)),vals=days.map(sum),tot=vals.reduce((a,b)=>a+b,0),max=Math.max(1,...vals),[s,b]=streak();
  const by=ks=>D.z.map(z=>[z.n,ks.reduce((a,k)=>a+done(k,z.id),0)]).sort((a,b)=>b[1]-a[1]),rows=by(days),top=Math.max(1,...rows.map(r=>r[1]));
  return`<h2>Deine Statistik</h2><div class="row">${[[1,'Tag'],[7,'Woche'],[30,'Monat']].map(([v,l])=>btn('range',l,v,range===v?'on':'')).join('')}</div>
  ${tiles([[tot,'Zikr'],[Math.round(tot/range),'Ø pro Tag'],[vals.filter(Boolean).length,'aktive Tage']])}
  ${range>1?`<h2>Verlauf</h2><div class="bars">${vals.map((v,i)=>`<i style="height:${v/max*100}%" title="${days[i]}: ${v}"></i>`).join('')}</div><div class="row mute"><span>${days[0].slice(5).split('-').reverse().join('.')}.</span><span style="text-align:right">heute</span></div>`:''}
  <h2>Nach Zikr</h2>${rows.map(([n,v])=>`<p>${esc(n)}: ${v}</p><progress max="${top}" value="${v}"></progress>`).join('')}
  <h2>Gesamt</h2>${tiles([[Object.keys(D.days).reduce((a,k)=>a+sum(k),0),'insgesamt'],[s,'Serie'],[b,'beste Serie']])}`},
duas(){return duasView()},more(){return`<h2>Zählen</h2>${sel('lang','Sprache',[['de','Deutsch'],['bs','Bosanski']])}${sel('greet','Begrüßung beim Öffnen',[['true','An'],['false','Aus']])}${sel('sound','Ton',[['true','An'],['false','Aus']])}${sel('mode','Zählmodus',[['goal','Tagesziel'],['round','Runden'],['down','Countdown'],['seq','Gebetsfolge: Favoriten nacheinander']])}
  ${sel('design','Tasbih-Design',[['beads','Perlenkette'],['ring','Ring'],['plain','Große Tippfläche']])}
  ${sel('theme','Erscheinungsbild',[['auto','Wie das Gerät'],['light','Hell'],['dark','Dunkel']])}
  ${sel('vib','Vibration',[['true','An'],['false','Aus']])}
  ${navigator.vibrate?'':'<p class="mute">Dieses Gerät erlaubt Web-Apps keine Vibration (z. B. iPhone).</p>'}
  ${sel('ramadan','Ramadan-Modus',[['auto','Automatisch'],['on','An'],['off','Aus']])}
  <h2>Tägliche Erinnerung</h2><label>Uhrzeit<input type="time" data-s="rem" value="${esc(D.set.rem)}"></label>
  <div class="row">${btn('ics','In den Kalender eintragen')}${btn('notify','Mitteilungen erlauben')}</div>
  <p class="mute">Die App selbst erinnert nur, solange sie geöffnet ist. Für einen Alarm bei geschlossener App den Kalendereintrag nutzen.</p>
  <h2>Personen auf diesem Gerät</h2><div class="chips">${S.p.map(p=>btn('person',esc(p.name),p.id,p.id===S.cur?'on':'')).join('')}</div>
  <div class="row">${btn('padd','Hinzufügen')}${btn('pren','Umbenennen')}${btn('pdel','Entfernen')}</div>
  <h2>Datensicherung</h2><div class="row">${btn('export','Sichern')}${btn('import','Wiederherstellen')}</div>
  <h2>Auf dem iPhone installieren</h2><p class="mute">In Safari auf „Teilen“ tippen, dann „Zum Home-Bildschirm“. Alle Daten bleiben nur auf diesem Gerät. Die installierte App hat unter iOS einen eigenen Speicher.</p>`}
};
function render(){
  const t=D.set.theme,dark=t==='dark'||(t==='auto'&&matchMedia('(prefers-color-scheme:dark)').matches),h=document.documentElement;
  h.dataset.theme=dark?'dark':'light';h.classList.toggle('ramadan',isRam());$('meta[name=theme-color]').content=dark?'#0d2420':'#eef2ec';
  const x=$('.chips')?.scrollLeft||0;
  $('#view').innerHTML=views[tab]();if($('.chips'))$('.chips').scrollLeft=x;
  $('#who').textContent=S.p.find(p=>p.id===S.cur)?.name||S.p[0].name;
  const on=$('.chips .on');if(on&&tab==='home')$('.chips').scrollLeft=on.offsetLeft-$('.chips').offsetLeft-100;
  $('#lang').textContent=D.set.lang==='bs'?'BS':'DE';translate();
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===tab));
}
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
const acts={
  lang:()=>{D.set.lang=D.set.lang==='bs'?'de':'bs'},tab:v=>{tab=v;scrollTo(0,0)},count,minus,undo,reset:()=>reset(false),resetall:()=>reset(true),
  sel:v=>D.sel=v,open:v=>{D.sel=v;tab='home'},range:v=>range=+v,cat:v=>{duaCat=v;scrollTo(0,0)},
  fav:v=>{const z=D.z.find(z=>z.id===v);z.fav=!z.fav},
  edit:v=>{editId=v;const f=$('#form'),z=D.z.find(z=>z.id===v)||{n:'',ar:'',t:'',g:33};f.reset();['n','ar','t','g'].forEach(k=>f.elements[k].value=z[k]);$('#dt').textContent=v?'Zikr bearbeiten':'Neuer Zikr';translate();$('#dlg').returnValue='';$('#dlg').showModal()},
  del:v=>{if(D.z.length<2)return toast('Ein Zikr muss bleiben');if(confirm(t('Diesen Zikr und seine Statistik löschen?'))){D.z=D.z.filter(z=>z.id!==v);[D.days,D.off].forEach(o=>Object.values(o).forEach(d=>delete d[v]));D.undo=[];if(D.sel===v)D.sel=D.z[0].id}},
  ramadd:()=>{[Z('iftar','Dua zum Fastenbrechen','ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللّٰه','Der Durst ist gegangen, die Adern sind befeuchtet, der Lohn steht fest, so Allah will',1),Z('qadr','Laylat al-Qadr','اَللّٰهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي','O Allah, Du bist vergebend und liebst die Vergebung, so vergib mir',100)].forEach(z=>{if(!D.z.some(x=>x.id===z.id))D.z.push(z)});toast('Ramadan-Duas sind in deiner Liste')},
  person:v=>S.cur=v,
  padd:()=>{const n=prompt(t('Name der Person'))?.trim();if(n){const id=uid();S.p.push({id,name:n.slice(0,30),d:fresh()});S.cur=id}},
  pren:()=>{const p=S.p.find(p=>p.id===S.cur),n=prompt(t('Neuer Name'),p.name)?.trim();if(n)p.name=n.slice(0,30)},
  pdel:()=>{if(S.p.length<2)return toast('Eine Person muss bleiben');if(confirm(t('Diese Person mit allen Daten entfernen?'))){S.p=S.p.filter(p=>p.id!==S.cur);S.cur=S.p[0].id}},
  ics:()=>{if(!D.set.rem)return toast('Zuerst eine Uhrzeit wählen');const t=D.set.rem.replace(':','')+'00',d=iso().replace(/-/g,'');
    download('zikr-erinnerung.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Zikr//DE','BEGIN:VEVENT','UID:'+uid()+'@zikr','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART:'+d+'T'+t,'DURATION:PT5M','RRULE:FREQ=DAILY','SUMMARY:Zeit für Zikr','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Zeit für Zikr','TRIGGER:PT0S','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n'),'text/calendar')},
  notify:async()=>{if(!('Notification'in window))return toast('Mitteilungen werden hier nicht unterstützt');toast(await Notification.requestPermission()==='granted'?'Mitteilungen erlaubt':'Mitteilungen nicht erlaubt')},
  export:()=>download('zikr-sicherung-'+iso()+'.json',JSON.stringify(S),'application/json'),
  import:()=>{const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{try{const s=JSON.parse(await i.files[0].text());if(!valid(s))throw 0;if(!confirm('Alle Daten auf diesem Gerät durch die Sicherung ersetzen?'))return;S=s;save();load();render();toast('Wiederhergestellt')}catch(e){toast('Diese Datei ist keine gültige Zikr-Sicherung')}};i.click()}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;
  const a=b.dataset.a;acts[a](b.dataset.v);
  if(!['count','minus','undo','reset','resetall','ics','notify','export','import','edit'].includes(a)){D=(S.p.find(p=>p.id===S.cur)||S.p[0]).d;save();render()}});
document.addEventListener('change',e=>{const k=e.target.dataset.s;if(!k)return;D.set[k]=k==='vib'||k==='sound'||k==='greet'?e.target.value==='true':e.target.value;if(k==='rem')D.set.seen='';save();render()});
$('#dlg').addEventListener('close',()=>{if($('#dlg').returnValue!=='ok')return;const f=$('#form').elements,o={n:f.n.value.trim(),ar:f.ar.value.trim(),t:f.t.value.trim(),g:Math.max(1,Math.floor(+f.g.value)||33)};
  if(!o.n)return;if(editId)Object.assign(D.z.find(z=>z.id===editId),o);else{const id=uid();D.z.push({id,fav:true,...o});D.sel=id}save();render()});
document.addEventListener('keydown',e=>{if(e.code==='Space'&&tab==='home'&&!e.repeat&&!e.target.closest('button,input,select,dialog')){e.preventDefault();count()}});
function remind(){const n=new Date(),t=n.toTimeString().slice(0,5);if(!D.set.rem||t<D.set.rem||D.set.seen===iso())return;
  D.set.seen=iso();save();toast('Zeit für Zikr');
  if(window.Notification?.permission==='granted')navigator.serviceWorker?.ready.then(r=>r.showNotification('Zeit für Zikr',{icon:'icon-192.png'}))}
let today=iso();
function tick(){if(today!==iso()){today=iso();render()}remind()}
setInterval(tick,20000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){load();tick();render()}});
addEventListener('storage',e=>{if(e.key===KEY){load();render()}});
load();save();render();remind();
navigator.storage?.persist?.();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

// Begrüßung: höchstens einmal am Tag, Ton erst nach Berührung (Vorgabe der Browser)
function welcome(){const K='zikrpro.greet';let seen;try{seen=localStorage.getItem(K)}catch(e){}
  if(D.set.greet===false||seen===iso())return;
  const d=document.createElement('div'),bs=D.set.lang==='bs';d.id='welcome';d.setAttribute('role','dialog');
  d.innerHTML=`<div class="arch"><div class="star">۞</div><p class="ar" lang="ar" dir="rtl">السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ</p>
  <p class="tr">${bs?'Es-selâmu alejkum ve rahmetullâhi ve berekâtuhu':'As-salâmu alaikum wa rahmatullâhi wa barakâtuh'}</p>
  <p class="s">${bs?'Mir neka je s tobom, Allahova milost i Njegov blagoslov':'Friede sei mit dir, die Barmherzigkeit Allahs und Sein Segen'}</p>
  <button class="go">▶ ${bs?'Poslušaj selam i počni':'Gruß hören und starten'}</button><button class="skip">${bs?'Počni bez zvuka':'Ohne Ton starten'}</button></div>`;
  document.body.append(d);
  // als Blob laden, damit es auch offline und auf dem iPhone abspielt
  const a=new Audio();fetch('gruss.m4a').then(r=>r.ok?r.blob():Promise.reject()).then(b=>a.src=URL.createObjectURL(b)).catch(()=>{});
  const close=()=>{try{localStorage.setItem(K,iso())}catch(e){}d.classList.add('out');setTimeout(()=>d.remove(),400)};
  d.querySelector('.skip').onclick=()=>{a.pause();close()};
  d.querySelector('.go').onclick=e=>{e.target.disabled=true;if(!a.src)a.src='gruss.m4a';a.onended=a.onerror=close;a.play().catch(close);setTimeout(close,12000)}}
welcome();
