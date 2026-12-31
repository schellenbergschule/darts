// Manager-Teil: Wochen, Training, Energie, Ausrüstung, Sponsoren, Rivale. Keine Grafik.
const WERTE={score:{name:'Scoring',text:'Alle Würfe werden genauer'},doppel:{name:'Doppel',text:'Mehr Treffer beim Auschecken'},nerven:{name:'Nerven',text:'Weniger Zittern bei Matchdarts'},kondi:{name:'Fitness',text:'Matches kosten weniger Energie, der Arm wird später müde'}};
const DARTS=[{name:'Messing-Darts',preis:0,f:1,text:'Damit fängt jeder an'},{name:'Wolfram 80',preis:300,f:.9,text:'10 % ruhigere Hand, weniger Bouncer'},{name:'Wolfram 90',preis:2500,f:.8,text:'20 % ruhigere Hand, noch weniger Bouncer'},{name:'Meister-Set',preis:25000,f:.7,text:'30 % ruhigere Hand, kaum Bouncer'}];
const TRAINER=[{name:'Kein Trainer',lohn:0,f:1,text:'Du übst allein'},{name:'Vereinstrainer',lohn:80,f:1.25,text:'Training bringt 25 % mehr'},{name:'Profitrainer',lohn:2500,f:1.6,text:'Training bringt 60 % mehr'}];
const RAUM={name:'Übungsraum zu Hause',preis:4000,text:'Training kostet nur halb so viel Energie'};
const MARKEN=['Brezel-Bernd','Nordlicht Akkus','Schrauben-König','Kaffeehaus Kolibri','Möbel Mammut','Fahrrad Falke','Pizza Pronto Paul','Blitzblank Reinigung','Zelte & Mehr','Radio Rakete'];
const SPRUECHE=['Schon wieder du? Such dir doch ein Hobby, das du kannst.','Ich hab mein Hotel schon bis zum Finale gebucht.','Zitterst du, oder ist das der Boden?','Letztes Mal war Glück. Heute zeig ich dir, wie das geht.','Pack deine Pfeile am besten gar nicht erst aus.','Dein Walk-On war gut. Schade, dass danach das Match kommt.'];
const KOSTEN={kneipe:1,regio:1,karte:1,wmq:1,tour:2,masters:2,matchplay:2,grandprix:2,eigen:2,wm:3,liga:3};
// Alte Spielstände bekommen die neuen Felder dazu
function managerFelder(K){K.m={wochen:4,energie:100,w:{score:0,doppel:0,nerven:0,kondi:0},darts:0,trainer:0,raum:false,sponsoren:[],angebote:[],duelle:{},rivale:null,talent:null,talentPause:2,meldung:[],krank:null,gesund:0,extra:null,frage:null,turnier:null,story:null,storyEnde:null,woche:null,wocheText:'',rivalPause:0,besiegt:[],zeitung:null,rangAlt:0,// Wer schon sehr oft gewonnen hat, bekommt gleich stärkere Gegner
 druck:K.spiele>20&&K.siege/K.spiele>.85?.75:1,...(K.m||{})};K.m.besitz={haus:0,auto:0,halle:0,...(K.m.besitz||{})};K.start??=K.jahr;// Wildcard: auch wer dieses Jahr schon ein Turnier der Profi-Tour gewonnen hat, bekommt sie
  K.wild??=K.titel.some(t=>t.ev==='tour'&&t.jahr===K.jahr);return K}
const kl=(v,a,b)=>Math.max(a,Math.min(b,v));
const spielWerte=K=>({...K.m.w,mat:DARTS[K.m.darts].f,energie:K.m.energie,krank:krankFaktor(K)});
// Krankheiten: f = wie viel unruhiger die Hand wird, je nachdem wie viele Ruhewochen noch fehlen
const KRANK={kalt:{name:'Erkältung',ruhe:1,f:[0,.08],text:'Du hast dir eine Erkältung eingefangen. Eine freie Woche und 20 % Energie sind schon weg.'},arm:{name:'Dartarm',ruhe:2,f:[0,.07,.15],text:'Dein Wurfarm tut weh, das kommt vom vielen Werfen.'}};
const krankFaktor=K=>K.m.krank?KRANK[K.m.krank.art].f[K.m.krank.ruhe]:0;
// Wie wahrscheinlich wird man nächsten Monat krank? Im November und Dezember nie, damit niemand die WM verpasst.
function krankRisiko(K){const m=K.m;if(K.termin===9||K.termin===10||K.spiele<4||m.gesund<3)return 0;const e=m.energie+10*m.wochen;return e>=70?.01:e>=50?.05:e>=30?.13:.24}
function krankWerden(K,p){const m=K.m;m.krank=null;m.gesund++;if(Math.random()>=p)return;const art=Math.random()<.55?'kalt':'arm';m.krank={art,ruhe:KRANK[art].ruhe};m.gesund=0;if(art==='kalt'){m.wochen--;m.energie=kl(m.energie-20,0,100)}m.meldung.unshift(art==='kalt'?'Du bist erkältet':'Dein Wurfarm tut weh')}
// Dein Darts-Reich: jede Reihe wird Stufe für Stufe ausgebaut
const BESITZ={
 haus:{name:'Zuhause',stufen:[{name:'Kleine Wohnung',text:'Zweiter Stock, dünne Wände'},{name:'Haus mit Dartskeller',preis:150000,text:'Training bringt 30 % mehr'},{name:'Villa mit Pool',preis:1000000,text:'Ausruhen bringt 45 % statt 28 % Energie, das Training bleibt 30 % besser'}]},
 auto:{name:'Fahrzeug',stufen:[{name:'Altes Fahrrad',text:'Quietscht, aber fährt'},{name:'Altes Auto',preis:5000,text:'Matches kosten 15 % weniger Energie'},{name:'Tourbus',preis:200000,text:'Matches kosten nur noch halb so viel Energie, dein Name steht groß drauf'}]},
 halle:{name:'Eigene Halle',stufen:[{name:'Leere Wiese',text:'Hier könnte etwas Großes stehen'},{name:'Kleine Dartshalle',preis:500000,text:'Bringt jeden Monat Geld. Je besser dein Platz in der Weltrangliste, desto mehr Zuschauer kommen'},{name:'Arena',preis:3000000,text:'Hier steigt jeden September dein eigenes Turnier. Du bestimmst Name, Farbe und Regel. Dazu gibt es mehr als doppelt so viel Geld wie mit der kleinen Halle'}]}};
const EINTRITT=K=>Math.min(400000,150000+50000*(K.m.turnier?.auflage||0));
const ruheKraft=K=>K.m.besitz.haus>1?45:28,reiseKraft=K=>[1,.85,.5][K.m.besitz.auto]??1,trainKraft=K=>K.m.besitz.haus>0?1.3:1;
const hallenGeld=K=>{const r=rang(K);return(K.m.besitz.halle?r<=8?30000:r<=32?20000:r<=64?14000:9000:0)*(K.m.besitz.halle>1?2.5:1)};
function baueAus(K,was){const b=K.m.besitz,s=BESITZ[was].stufen[b[was]+1];if(!s||K.konto<s.preis)return false;K.konto-=s.preis;b[was]++;if(was==='halle'&&b.halle>1)K.m.turnier??={name:'Dein Turnier',h:200,regel:'',auflage:0,sieger:[]};return s}
function trainiere(K,art,q){// q = 0..1, wie gut die Übung lief
  const m=K.m;if(m.wochen<1)return 0;m.wochen--;m.energie=kl(m.energie-(m.raum?6:12),0,100);
  const g=.62*(.35+.65*kl(q,0,1))*TRAINER[m.trainer].f*trainKraft(K)*(1-m.w[art]/11);m.w[art]=Math.min(10,+(m.w[art]+g).toFixed(2));return g}
function ausruhen(K){if(K.m.wochen<1)return;K.m.wochen--;K.m.energie=kl(K.m.energie+ruheKraft(K),0,100);const k=K.m.krank;if(k&&--k.ruhe<1)K.m.krank=null}
function kaufe(K,was,i){const m=K.m;if(was==='darts'){const p=DARTS[i].preis;if(K.konto<p||i<=m.darts)return false;K.konto-=p;m.darts=i}else if(was==='raum'){if(m.raum||K.konto<RAUM.preis)return false;K.konto-=RAUM.preis;m.raum=true}else{if(K.konto<TRAINER[i].lohn)return false;m.trainer=i}return true}
function angebot(K){
  const r=rang(K),st=r<=16?14000:r<=32?5000:r<=64?1600:r<=128?450:hatKarte(K)?180:60,b=.75+Math.random()*.6,frei=MARKEN.filter(n=>![...K.m.sponsoren,...K.m.angebote].some(s=>s.n===n)),rund=x=>x>999?Math.round(x/100)*100:Math.round(x/5)*5;
  if(!frei.length)return null;const siege=4+zufall(5);return{n:frei[zufall(frei.length)],monat:rund(st*b),monate:6,ziel:siege,siege:0,bonus:rund(st*b*(1.5+siege*.35))}}
function nimmSponsor(K,i){if(K.m.sponsoren.length>=2)return false;K.m.sponsoren.push(...K.m.angebote.splice(i,1));return true}
// Nach jedem eigenen Match
function nachDuell(K,T,id,sieg){
  const m=K.m;m.energie=kl(m.energie-(6.5-.4*m.w.kondi)*reiseKraft(K),0,100);
  if(sieg)for(const s of m.sponsoren){s.siege++;if(s.siege===s.ziel){K.konto+=s.bonus;m.meldung.unshift(`${s.n}: Ziel erreicht, ${s.bonus.toLocaleString('de-DE')} € Bonus`)}}
  const n=T.leute[id].n,kraft=T.leute[id].s,welt=K.welt.find(p=>p.n===n);if(welt)id=welt.id;const d=m.duelle[n]=m.duelle[n]||{du:0,er:0,s:kraft,id};d[sieg?'du':'er']++;if(d.id>=1000)d.id=id;
  if(!m.rivale&&!(m.rivalPause>0)&&(d.er>=2||d.du+d.er>=3&&d.er)){m.rivale=n;m.meldung.unshift(`${n} ist jetzt dein Rivale`);return'neu'}
  const k=Object.keys(m.duelle);if(k.length>70)for(const x of k.slice(0,20))if(x!==m.rivale&&!m.duelle[x].er)delete m.duelle[x];
  return m.rivale===n?'rivale':null}
// Wer dich in der Gegend geschlagen hat, taucht dort wieder auf
function alteBekannte(K,T){
  if(EVENTS[T.ev].welt)return;const m=K.m,riv=m.rivale,da=Object.entries(m.duelle).filter(([n,d])=>d.er&&d.id>=1000),wer=[];
  if(riv&&m.duelle[riv]&&Math.random()<.75)wer.push([riv,m.duelle[riv]]);for(const x of misch(da))if(x[0]!==riv&&wer.length<3&&Math.random()<.6)wer.push(x);
  const J=m.talent,jp=J&&K.welt.find(p=>p.id===J.id);if(jp&&T.ev!=='kneipe'&&J.monate<8&&!wer.some(x=>x[0]===J.n)&&Math.random()<.55)wer.unshift([J.n,{id:J.id,s:jp.s}]);
  const plaetze=misch(T.feld.filter(i=>i));wer.forEach(([n,d],i)=>{if(d.id<1000&&T.ev==='kneipe')return;const alt=plaetze[i];if(Object.values(T.leute).some(l=>l.n===n))return;T.leute[alt]={n,s:d.id<1000?K.welt.find(p=>p.id===d.id)?.s??d.s:Math.max(13,d.s-.3)};d.s=T.leute[alt].s})}
// Mit der Tourkarte steigt auch der Rivale auf
function rivaleSteigtAuf(K){const m=K.m,d=m.rivale&&m.duelle[m.rivale];if(!d||d.id<1000||K.welt.some(p=>p.n===m.rivale))return;const L=liste(K).filter(p=>p.id),p=L[Math.min(L.length-1,105)];p.n=m.rivale;p.s=Math.min(p.s,13.6);p.g=Math.max(p.g,K.geld+1500);d.id=p.id;d.s=p.s;m.meldung.unshift(`${m.rivale} hat auch eine Tourkarte`)}
// Junges Talent: kommt aus dem Nichts, wird jeden Monat besser und mischt nach ein, zwei Jahren ganz oben mit
const JUNG='Milo Finley Emil Jonte Levi Oskar Mika Ida Matteo Lotte Arlo Runa'.split(' '),STURM='Sturmfeld Ashbrook Adlerkamp Whitlock-Rae Donnerbach Vandersteen Lindqvistson Morgenrot Falkner Brightmoor'.split(' ');
const TALENTSPRUECHE=['Ich bin nicht zum Hallosagen hier. Ich will gewinnen.','Ich bin erst seit einem Jahr dabei. Macht Spaß hier!','Meine Mama hat gesagt, ich soll nett sein. Aber nicht am Oche.','Alle sagen, ich sei zu jung. Mal sehen.'];
const talentAlter=K=>K.m.talent?K.jahr-K.m.talent.geboren:0;
function talentMonat(K){
  const m=K.m,J=m.talent;
  if(J){const p=K.welt.find(p=>p.id===J.id&&p.n===J.n);if(!p){m.talent=null;m.talentPause=6;return}
    J.monate++;p.s=+Math.max(J.ziel,p.s-.17).toFixed(2);// Talente werden überall eingeladen und sammeln so schneller Preisgeld
    p.g+=Math.round(6000+J.monate*900+Math.random()*4000);const r=liste(K).findIndex(q=>q.id===J.id)+1;
    if(r<=32&&!J.top32){J.top32=1;m.meldung.push(`${J.n} steht schon unter den besten 32 der Welt`)}
    if(talentAlter(K)>=20||J.monate>=30){m.meldung.push(`${J.n} ist kein Talent mehr, sondern ein gestandener Profi`);m.talent=null;m.talentPause=5+zufall(9)}
    return}
  if(m.talentPause-->0)return;
  const da=new Set([...K.welt.map(p=>p.n),...Object.keys(m.duelle)]);let n,i=0;do n=JUNG[zufall(JUNG.length)]+' '+STURM[zufall(STURM.length)];while(da.has(n)&&i++<60);if(da.has(n))return;
  const L=liste(K).filter(p=>p.id&&p.n!==m.rivale&&!GEGNER.some(g=>g.name===p.n)),p=L[Math.min(L.length-1,98)],alter=16+zufall(2);
  p.n=n;p.s=+(11.9+Math.random()*.8).toFixed(2);m.talent={id:p.id,n,geboren:K.jahr-alter,ziel:+(7.4+Math.random()*.7-Math.min(.6,.08*saisons(K))).toFixed(2),monate:0};
  m.meldung.unshift(`${n}, erst ${alter} Jahre alt, mischt die Dartswelt auf`)}
function monatsende(K){
  const m=K.m,risiko=krankRisiko(K);m.meldung=[];m.energie=kl(m.energie+8+ruheKraft(K)*m.wochen,0,100);m.wochen=4;
  for(const s of m.sponsoren){K.konto+=s.monat;s.monate--}
  for(const s of m.sponsoren.filter(s=>s.monate<=0))m.meldung.push(`Vertrag mit ${s.n} ist ausgelaufen`);m.sponsoren=m.sponsoren.filter(s=>s.monate>0);
  {const g=Math.round(hallenGeld(K)*(.8+Math.random()*.4)/100)*100;if(g){K.konto+=g;m.meldung.push(`Deine ${K.m.besitz.halle>1?'Arena':'Halle'} war gut besucht: ${g.toLocaleString('de-DE')} € Einnahmen`)}}
  // Beim eigenen Turnier kommt der Eintritt dazu, jedes Jahr wird es bekannter
  if(K.termin===EIGEN_TERMIN&&eigenes(K)){const e=EINTRITT(K);K.konto+=e;m.meldung.unshift(`${m.turnier.name}: ${e.toLocaleString('de-DE')} € Eintrittsgeld für dich`)}
  const t=TRAINER[m.trainer];if(t.lohn){if(K.konto>=t.lohn)K.konto-=t.lohn;else{m.trainer=0;m.meldung.push('Dein Trainer geht, das Geld reicht nicht')}}
  m.angebote=m.angebote.filter(()=>Math.random()<.6);if(K.spiele>0&&m.angebote.length<2&&Math.random()<.75){const a=angebot(K);if(a){m.angebote.push(a);m.meldung.push(`${a.n} will dein Sponsor werden`)}}
  talentMonat(K);krankWerden(K,risiko);abwechslungMonat(K)}
if(typeof module!=='undefined')module.exports={BESITZ,baueAus,hallenGeld,ruheKraft,talentMonat,talentAlter,managerFelder,trainiere,ausruhen,kaufe,nimmSponsor,nachDuell,alteBekannte,rivaleSteigtAuf,monatsende,KOSTEN,spielWerte,krankRisiko,krankWerden,krankFaktor,KRANK};
