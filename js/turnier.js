// Karriere-Kern: Spielerwelt, Rangliste, Kalender, Turnierbäume. Keine Grafik.
const GEGNER=[
 {name:'Barry Thornwick',spitz:'The Kettle',haut:0,haar:5,frisur:'glatze',shirt:'#6c3fd1',shirt2:'#f6d743',muster:'halb'},
 {name:'Sven Lindqvar',spitz:'Eiskalt',haut:0,haar:3,frisur:'kurz',shirt:'#1f8fe0',shirt2:'#f4f4f0',muster:'zacken'},
 {name:'Joris van Hekkel',spitz:'De Molen',haut:1,haar:1,frisur:'kurz',shirt:'#f39a1f',shirt2:'#1b1d22',muster:'streifen'},
 {name:'Mick O’Dravey',spitz:'Thunderboots',haut:0,haar:4,frisur:'lang',shirt:'#1b1d22',shirt2:'#17b8a6',muster:'zacken'},
 {name:'Kenji Moriuda',spitz:'Silent Point',haut:1,haar:0,frisur:'kurz',shirt:'#f4f4f0',shirt2:'#e2372b',muster:'halb'},
 {name:'Rolf Kammholz',spitz:'Das Brett',haut:1,haar:5,frisur:'kappe',shirt:'#8c1d2f',shirt2:'#f6d743',muster:'uni'}];
const VOR='Arne Bo Callum Dirk Eryk Finn Gareth Hugo Ivo Jasper Kees Lasse Marek Niall Otto Piet Quinn Ruben Stig Theo Ugo Viktor Wim Yannick Zoltan Emma Lena Nora Femke Siobhan'.split(' ');
const NACH='Ackermoor Brandvoll Cobblewick Drosselhoff Eikenbroek Falkenried Grimsdale Haverkist Jarnholm Kesselbring Lindenau Moorcastle Nachtweg Oosterveld Pfeilmann Quistholm Ravensby Steenwinkel Tannhofer Umbermoor Vosskamp Wintersby Zapfinger Birkelund Dunmorrow Hollerbach Kwiatosz Marchetto Novotrzy Seabright'.split(' ');
const zufall=n=>Math.random()*n|0,misch=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=zufall(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
// Ein paar Frauen spielen mit, ungefähr eine unter dreißig. Die übrigen Plätze bekommen Männernamen.
const VORM=['Anders','Bram','Conor','Dennis','Elias'];
const vorVon=i=>{const f=i%30-25;return f<0||f===(i/30|0)%5?VOR[i%30]:VORM[f]};
const nachVon=i=>NACH[(i*7+(i/30|0)*11+3)%30],nameVon=i=>vorVon(i)+' '+nachVon(i);
// Laufende Karrieren umbenennen. Wer gerade Rivale oder Talent ist, behält den Namen.
function neueNamen(K){
  if(K.namen===2)return K;const M={},fest=[K.m?.rivale,K.m?.talent?.n];for(let i=0;i<900;i++){const a=VOR[i%30]+' '+nachVon(i),b=nameVon(i);if(a!==b&&!fest.includes(a))M[a]=b}
  K=JSON.parse(JSON.stringify(K).replace(new RegExp(`(?:${VOR.slice(25).join('|')}) (?:${NACH.join('|')})`,'g'),n=>M[n]||n));K.namen=2;return K}
// Wie viel ungenauer die Computergegner je Stufe werfen
const FAKTOR={leicht:1.9,mittel:1.4,schwer:1.1,legende:.95};
// Auf „Leicht“ wird sanft begrenzt, damit Kneipe, Regional und Qualifikation spürbar verschieden bleiben
const streuung=(s,stufe)=>{const x=s*FAKTOR[stufe];return stufe==='leicht'?(x>22?Math.min(30,22+(x-22)*.4):x):Math.min(27,x)};
// Mit jeder Saison wird das ganze Feld ein kleines bisschen besser
const saisons=K=>Math.max(0,K.jahr-(K.start||K.jahr));

const KNEIPEN=['Zum goldenen Anker','Zur schiefen Scheibe','Kupferkessel','Beim langen Hannes','Zum letzten Pfeil','Die Dachluke','Alte Schmiede','Zur blauen Laterne','Moorhuhn-Stube','Zum Doppelwirt','Kellerkind','Weihnachtsstube'];
const L=(a,b=a)=>({legs:[a,b]}),S=(...s)=>({saetze:s});
// geld[i] = Preisgeld nach i Siegen
const EVENTS={
 kneipe:{name:'Kneipenturnier',halle:'kneipe',n:16,rund:4,geld:[0,20,50,100,250],f:{kurz:L(2),mittel:L(3),echt:L(4)},wer:'Jeder darf mitmachen'},
 regio:{name:'Regionales Turnier',halle:'regio',n:32,rund:5,geld:[0,100,250,500,900,2000],f:{kurz:L(2,3),mittel:L(3,4),echt:L(5,6)},wer:'Nach einem Halbfinale in der Kneipe'},
 karte:{name:'Tourkarten-Qualifikation',halle:'quali',n:32,rund:3,geld:[0,0,0,0],f:{kurz:L(2),mittel:L(4),echt:L(5)},wer:'Nach einem Sieg bei einem regionalen Turnier',preis:'3 Siege bringen die Tourkarte'},
 tour:{name:'Profi-Tour',halle:'tour',n:64,rund:6,geld:[750,1500,3000,5000,7500,10000,15000],f:{kurz:L(2,3),mittel:L(4,5),echt:L(6,7)},wer:'Nur mit Tourkarte',welt:1},
 masters:{name:'Frühjahrs-Masters',halle:'masters',n:32,rund:5,geld:[10000,20000,35000,60000,90000,160000],f:{kurz:L(3,4),mittel:L(6,8),echt:L(10,11)},wer:'Top 32 der Rangliste oder Wildcard',welt:1,gross:1},
 matchplay:{name:'Sommer-Matchplay',halle:'matchplay',n:32,rund:5,geld:[10000,20000,35000,60000,90000,200000],f:{kurz:L(3,4),mittel:L(6,8),echt:L(10,13)},wer:'Top 32 der Rangliste',welt:1,gross:1},
 grandprix:{name:'Herbst-Grand-Prix',halle:'grandprix',n:32,rund:5,geld:[10000,20000,35000,60000,90000,150000],f:{kurz:S(1,1,1,2,2),mittel:S(2,2,2,3,3),echt:S(2,3,3,4,5)},wer:'Top 32 der Rangliste',welt:1,gross:1},
 wmq:{name:'WM-Qualifikation',halle:'quali',n:32,rund:3,geld:[0,0,0,0],f:{kurz:L(3),mittel:L(5),echt:L(6)},wer:'Nach einem Sieg bei einem regionalen Turnier',preis:'3 Siege bringen dich zur WM'},
 wm:{name:'Darts-WM',halle:'wm',n:128,rund:7,geld:[15000,25000,35000,60000,100000,200000,400000,1000000],f:{kurz:S(1,1,2,2,2,3,3),mittel:S(2,2,2,3,3,4,5),echt:S(3,3,4,4,5,6,7)},wer:'Top 64 oder Qualifikation',welt:1,gross:1},
 eigen:{name:'Dein Turnier',halle:'eigen',n:32,rund:5,geld:[10000,20000,35000,60000,100000,250000],f:{kurz:L(3,4),mittel:L(6,8),echt:L(10,12)},wer:'Du bist der Gastgeber',welt:1,gross:1},
 liga:{name:'Premier League',halle:'liga',n:8,rund:9,geld:[60000,65000,70000,80000,110000,110000,170000,350000],f:{kurz:L(3),mittel:L(4,6),echt:L(6,10)},wer:'Die besten acht nach der WM',welt:1,gross:1}};
const TERMINE=[
 {m:'Januar',e:['karte','tour','regio','kneipe']},{m:'Februar',e:['liga','tour','regio','kneipe']},{m:'März',e:['karte','tour','regio','kneipe']},{m:'April',e:['tour','regio','kneipe']},
 {m:'Mai',e:['masters','karte','tour','regio','kneipe']},{m:'Juni',e:['tour','regio','kneipe']},{m:'Juli',e:['matchplay','tour','regio','kneipe']},{m:'August',e:['karte','tour','regio','kneipe']},
 {m:'September',e:['tour','regio','kneipe']},{m:'Oktober',e:['grandprix','karte','tour','regio','kneipe']},{m:'November',e:['wmq','tour','regio','kneipe']},{m:'Dezember',e:['wm','kneipe']}];
// Das eigene Turnier gibt es jeden September, sobald die Arena steht
const EIGEN_TERMIN=8,eigenes=K=>K.m?.besitz?.halle>1?K.m.turnier:null;
const eventsJetzt=K=>[...(K.termin===EIGEN_TERMIN&&eigenes(K)?['eigen']:[]),...TERMINE[K.termin].e];
// Die fünf Majors, in der Reihenfolge des Jahres
const MAJORS=['liga','masters','matchplay','grandprix','wm'];
const slamStand=(K,j=K.jahr)=>MAJORS.filter(e=>K.titel.some(t=>t.ev===e&&t.jahr===j));
const wmTitel=K=>K.titel.filter(t=>t.ev==='wm').length;
// Wer das Turnier letztes Jahr gewonnen hat, verteidigt jetzt den Titel
const verteidigt=(K,ev)=>(MAJORS.includes(ev)||ev==='eigen')&&K.titel.some(t=>t.ev===ev&&t.jahr===K.jahr-1);
const SLAMGELD=1000000,STATUE=5;
function rundenName(ev,r){
  if(ev==='liga')return r<7?`Spieltag ${r+1}`:r===7?'Halbfinale':'Finale';
  const E=EVENTS[ev],n=E.n>>r;if(ev==='karte'||ev==='wmq')return r===2?'Entscheidungsspiel':`${r+1}. Runde`;
  return n===2?'Finale':n===4?'Halbfinale':n===8?'Viertelfinale':n===16?'Achtelfinale':`${r+1}. Runde`}
function format(ev,r,laenge){const E=EVENTS[ev],f=E.f[laenge]||E.f.kurz;return f.saetze?{saetze:f.saetze[r],legs:3}:{saetze:1,legs:f.legs[r>=E.rund-2?1:0]}}
const formatText=f=>f.saetze>1?`${f.saetze} Gewinnsätze`:f.legs===1?'1 Leg':f.legs===3&&f.satz?'1 Gewinnsatz':`${f.legs} Gewinnlegs`;

function neueKarriere(laenge,stufe,jahr){
  const welt=[],fest={3:0,9:1,20:2,34:3,61:4,102:5};
  for(let r=0;r<159;r++){const g=fest[r]!=null?GEGNER[fest[r]]:null;welt.push({id:r+1,n:g?g.name:nameVon(r),s:+(8.4+8.6*(r/158)**.75+(Math.random()-.5)*.8).toFixed(2),g:Math.round(1.2e6*Math.exp(-r/22)+1500*(1-r/170))})}
  return{v:1,laenge,stufe,jahr,start:jahr,termin:0,welt,geld:0,konto:0,karteBis:0,best:{},titel:[],wmPlatz:false,liga:null,m:null,news:[],turnier:null,spiele:0,siege:0};
}
const liste=K=>[{id:0,g:K.geld,du:1},...K.welt].sort((a,b)=>b.g-a.g||b.id-a.id);
const rang=K=>1+K.welt.filter(p=>p.g>=K.geld).length;
const hatKarte=K=>K.karteBis>=K.jahr;
// null = erlaubt, sonst der Grund
function gesperrt(K,ev){const r=rang(K),b=K.best;
  if(ev==='kneipe'||ev==='eigen')return null;
  if(ev==='regio')return(b.kneipe||0)>=2||(b.regio!=null)?null:'Erreiche zuerst ein Halbfinale in der Kneipe';
  if(ev==='karte')return hatKarte(K)?'Du hast schon eine Tourkarte':(b.regio||0)>=1?null:'Gewinne zuerst ein Match bei einem regionalen Turnier';
  if(ev==='tour')return hatKarte(K)?null:'Dafür brauchst du die Tourkarte';
  if(ev==='wmq')return r<=64||K.wmPlatz?'Du bist schon direkt für die WM qualifiziert':(b.regio||0)>=1?null:'Gewinne zuerst ein Match bei einem regionalen Turnier';
  if(ev==='wm')return r<=64||K.wmPlatz?null:`Nicht qualifiziert, du bist auf Platz ${r}`;
  if(ev==='liga')return K.liga&&K.liga.includes(0)?null:'Nur die besten acht nach der letzten WM';
  return r<=32||K.wild?null:`Nur Top 32 oder mit Wildcard, du bist auf Platz ${r}`}
// Diese Majors laden Sieger der Profi-Tour ein, auch wenn sie nicht unter den besten 32 sind
const WILD=['masters','matchplay','grandprix'];

// Gesetzte so verteilen, dass sich die Besten erst spät treffen
function baum(sortiert){const n=sortiert.length;let o=[0];while(o.length<n/2){const l=o.length*2;o=o.flatMap(x=>[x,l-1-x])}const u=misch(sortiert.slice(n/2));return o.flatMap((x,i)=>[sortiert[x],u[i]])}
function neuesTurnier(K,ev,mitDir=true){
  const E=EVENTS[ev],du={id:0,n:'',s:13},L0=liste(K).map(p=>p.du?du:p),leute={};let feld;
  if(ev==='liga')feld=misch(K.liga.map(i=>i?K.welt.find(p=>p.id===i):du));
  else if(ev==='wm'){const r=L0.filter(p=>p.id||mitDir),a=r.slice(0,64);let b=misch(r.slice(64).filter(p=>p.id)).slice(0,64);if(mitDir&&!a.includes(du)){b.pop();b.push(du)}feld=baum([...a,...b])}
  else if(E.gross){const f=L0.filter(p=>p.id||mitDir).slice(0,E.n);if(mitDir&&!f.includes(du)){f.pop();f.push(du)}feld=baum(f)}
  else if(ev==='tour'){const w=L0.filter(p=>p.id).slice(0,110),t=misch(w).slice(0,mitDir?63:64);if(mitDir)t.push(du);feld=baum(t.sort((a,b)=>(b.g??K.geld)-(a.g??K.geld)))}
  else{const von={kneipe:[17.5,22],regio:[14.8,19],karte:[13.8,17.2],wmq:[13,16.4]}[ev].map(x=>x-Math.min(2,.1*saisons(K))),n0=zufall(700);feld=baum(misch([...Array(E.n-1)].map((_,i)=>({id:1000+i,n:nameVon(200+(n0+i)%690),s:+(von[0]+Math.random()*(von[1]-von[0])).toFixed(2)})).concat(du)))}
  for(const p of feld)leute[p.id]={n:p.n,s:p.s};
  return{ev,runde:0,feld:feld.map(p=>p.id),leute,erg:[],siege:0,raus:!mitDir,fertig:false,ort:ev==='kneipe'?KNEIPEN[K.termin]:ev==='eigen'?eigenes(K).name:''}
}
const PLAN=[[[0,7],[1,6],[2,5],[3,4]],[[7,4],[5,3],[6,2],[0,1]],[[1,7],[2,0],[3,6],[4,5]],[[7,5],[6,4],[0,3],[1,2]],[[2,7],[3,1],[4,0],[5,6]],[[7,6],[0,5],[1,4],[2,3]],[[3,7],[4,2],[5,1],[6,0]]];
function ligaTabelle(T){const t=T.feld.map(id=>({id,sp:0,pkt:0,diff:0}));T.erg.slice(0,7).flat().forEach(([a,b,x,y])=>{const A=t.find(p=>p.id===a),B=t.find(p=>p.id===b);A.sp++;B.sp++;A.diff+=x-y;B.diff+=y-x;(x>y?A:B).pkt+=2});return t.sort((a,b)=>b.pkt-a.pkt||b.diff-a.diff||a.id-b.id)}
function paare(T){
  if(T.ev==='liga'){if(T.runde<7)return PLAN[T.runde].map(([a,b])=>[T.feld[a],T.feld[b]]);if(T.runde===7){const t=ligaTabelle(T);return[[t[0].id,t[3].id],[t[1].id,t[2].id]]}return[T.erg[7].map(sieger)]}
  const f=T.runde?T.erg[T.runde-1].map(sieger):T.feld,r=[];for(let i=0;i<f.length;i+=2)r.push([f[i],f[i+1]]);return r}
const sieger=m=>m[2]>m[3]?m[0]:m[1];
const meinGegner=T=>{if(T.raus||T.fertig)return null;const p=paare(T).find(p=>p.includes(0));return p?p[0]===0?p[1]:p[0]:null};
// Eine Runde abschließen. mein = [meine Sätze/Legs, die des Gegners]
function rundeSpielen(K,T,mein){
  const f=format(T.ev,T.runde,K.laenge),ziel=f.saetze>1?f.saetze:f.legs;
  T.erg.push(paare(T).map(([a,b])=>{
    if(mein&&(a===0||b===0))return a===0?[a,b,...mein]:[a,b,mein[1],mein[0]];
    const p=1/(1+Math.exp(.42*(T.leute[a].s-T.leute[b].s))),v=Math.min(ziel-1,zufall(ziel)),w=Math.random()<p;return[a,b,w?ziel:v,w?v:ziel]}));
  if(mein){if(mein[0]>mein[1])T.siege++;else if(T.ev!=='liga'||T.runde>6)T.raus=true}
  T.runde++;
  if(T.ev==='liga'&&T.runde===7&&!T.raus&&!ligaTabelle(T).slice(0,4).some(p=>p.id===0))T.raus=true;
  if(T.runde>=EVENTS[T.ev].rund)T.fertig=true;
}
const quali=ev=>ev==='karte'||ev==='wmq';
function champion(T){return quali(T.ev)?null:sieger(T.erg.at(-1)[0])}
function preise(T){// id -> Preisgeld
  const E=EVENTS[T.ev],r={};
  if(T.ev==='liga'){const t=ligaTabelle(T);t.slice(4).forEach((p,i)=>r[p.id]=E.geld[3-i]);T.erg[7].forEach(m=>r[m[0]===sieger(m)?m[1]:m[0]]=E.geld[4]);const F=T.erg[8][0],s=sieger(F);r[s]=E.geld[7];r[F[0]===s?F[1]:F[0]]=E.geld[6];return r}
  for(const id of T.feld)r[id]=E.geld[0];T.erg.forEach((R,i)=>R.forEach(m=>r[sieger(m)]=E.geld[i+1]));return r}
// Turnier zu Ende spielen lassen und Geld verteilen
function abschluss(K,T){
  while(!T.fertig)rundeSpielen(K,T);
  const p=preise(T),E=EVENTS[T.ev];if(E.welt)for(const w of K.welt)if(p[w.id])w.g+=p[w.id];
  const c=champion(T);if(E.gross)K.news.unshift({j:K.jahr,m:TERMINE[K.termin].m,ev:T.ev,c:c||0,n:c?T.leute[c].n:'',...(T.ev==='eigen'?{ort:T.ort}:{})});if(T.ev==='eigen'){const e=eigenes(K);e.auflage++;e.sieger.unshift({jahr:K.jahr,n:c?T.leute[c].n:'',du:c?0:1});e.sieger.length=Math.min(e.sieger.length,12)}K.news.length=Math.min(K.news.length,12);
  return p}
function meinAbschluss(K,T){// einmal pro Turnier, liefert die Zusammenfassung
  const p=abschluss(K,T),ev=T.ev,g=p[0]||0;K.geld+=g;K.konto+=g;K.best[ev]=Math.max(K.best[ev]??0,T.siege);
  const z={geld:g,titel:champion(T)===0,karte:false,wm:false};
  if(ev==='karte'&&!T.raus){K.karteBis=K.jahr+1;z.karte=true}if(ev==='wmq'&&!T.raus){K.wmPlatz=true;z.wm=true}
  if(WILD.includes(ev)&&rang({...K,geld:K.geld-g})>32&&K.wild)K.wild=false;if(z.titel&&ev==='tour'&&!K.wild&&rang(K)>32){K.wild=true;z.wild=true}
  if(z.titel&&verteidigt(K,ev)){z.verteidigt=Math.round(EVENTS[ev].geld.at(-1)/2);K.konto+=z.verteidigt}
  const slamVor=slamStand(K).length,wmVor=wmTitel(K);if(z.titel)K.titel.push({ev,jahr:K.jahr,ort:T.ort});if(slamVor<5&&slamStand(K).length===5){z.slam=SLAMGELD;K.konto+=SLAMGELD;K.slams=[...(K.slams||[]),K.jahr]}if(wmVor<STATUE&&wmTitel(K)>=STATUE)z.statue=true;K.gespielt=ev;T.zus=z;return z}
function terminWeiter(K){// der Rest der Welt spielt mit, dann kommt der nächste Monat
  for(const ev of eventsJetzt(K))if(EVENTS[ev].welt&&ev!==K.gespielt){if(ev==='liga'&&!K.liga)continue;const T=neuesTurnier(ev==='liga'?{...K,liga:K.liga.map((id,i)=>id||(K.welt.find(p=>!K.liga.includes(p.id)).id))}:K,ev,false);abschluss(K,T)}
  K.gespielt=null;K.turnier=null;K.termin++;
  if(K.termin>=TERMINE.length){
    K.termin=0;K.liga=liste(K).slice(0,8).map(p=>p.id);const wm=K.news.find(n=>n.ev==='wm');if(wm&&!K.liga.includes(wm.c))K.liga[7]=wm.c;const r=rang(K);if(K.karteBis===K.jahr&&r<=64)K.karteBis++;
    K.jahr++;K.wmPlatz=false;K.geld=Math.round(K.geld*.55);for(const w of K.welt){w.g=Math.round(w.g*.55);if(!K.m||K.m.talent?.id!==w.id)w.s=+Math.max(7.2,Math.min(17.5,w.s-.12+(Math.random()-.5)*.7)).toFixed(2)}return'jahr'}
  return'monat'}
if(typeof module!=='undefined')module.exports={eventsJetzt,slamStand,wmTitel,verteidigt,eigenes,neueNamen,nameVon,EVENTS,TERMINE,neueKarriere,liste,rang,gesperrt,neuesTurnier,paare,meinGegner,rundeSpielen,meinAbschluss,terminWeiter,champion,format,formatText,rundenName,hatKarte,ligaTabelle,streuung};
