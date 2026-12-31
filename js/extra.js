// Abwechslung: Sonderregeln, besondere Matches, Überraschungen vor dem Match, Entscheidungen im Alltag und Gegner, die sich anpassen.
const REGELN={
 '301':{name:'301',start:[301,301],text:'Sonderregel 301: Jedes Leg startet bei 301 statt 501. Schnell und gefährlich!'},
 '701':{name:'701',start:[701,701],text:'Sonderregel 701: Jedes Leg startet bei 701. Hier zählt Ausdauer!'},
 doppel:{name:'Doppel-Start',rein:1,text:'Sonderregel Doppel-Start: Deine Punkte zählen erst, wenn du ein Doppel getroffen hast.'},
 blitz:{name:'Blitz',blitz:6,text:'Sonderregel Blitz: Du hast nur 6 Sekunden für jeden Dart. Sonst ist er weg!'},
 vorsprung:{name:'Vorsprung',start:[301,501],text:'Du startest bei 301, dein Gegner bei 501.'}};
// Welche Turniere im Jahr eine Sonderregel haben (0 = Januar)
const SONDER={grandprix:{9:'doppel'},tour:{3:'301',5:'blitz',8:'doppel',10:'301'},regio:{2:'blitz',4:'301',6:'doppel',8:'blitz'},kneipe:{2:'301',5:'blitz',8:'701'}};
const sonderregel=(K,ev)=>ev==='eigen'?eigenes(K)?.regel||null:SONDER[ev]?.[K.termin]||null;
// ----- Gegner passen sich an -----
const ANPASS={leicht:[.032,.26],mittel:[.036,.19],schwer:[.04,.14],legende:[.042,.1]};// so viel stärker nach Sieg, so viel leichter nach Niederlage
const GRENZE={kneipe:11,regio:9.5,karte:9,wmq:8,tour:6.5,extra:7};// besser als so wird dort niemand
function anpassen(K,sieg,klar){const[a,b]=ANPASS[K.stufe]||ANPASS.mittel,m=K.m;m.druck=+kl(m.druck*(sieg?1-a*(klar?1.4:1):1+b*(klar?1.25:1)),.2,1.2).toFixed(4)}
const gegnerStreu=(K,s,ev)=>{const x=streuung(s,K.stufe);return Math.min(32,Math.max(Math.min(x,GRENZE[ev]||5.6),x*K.m.druck))};
// ----- Überraschungen vor einem Match im Turnier -----
const UEBER={
 glueck:{t:'Ein kleiner Fan schenkt dir seinen Glücksbringer. Deine Hand ist heute 7 % ruhiger.',hand:.93},
 buh:{t:'Die Halle ist für deinen Gegner und pfeift dich aus. Deine Hand ist 6 % unruhiger. Gewinnst du, bekommst du 12 % Energie zurück.',hand:1.06,energie:12},
 topform:{t:'Dein Gegner hat gestern einen 9-Darter geworfen und ist in Topform.',gegner:.86,bonus:1.5},
 tv:{t:'Dein Match läuft live im Fernsehen!',bonus:1},
 flight:{t:'Beim Einwerfen ist dein Lieblings-Flight gerissen. Mit dem Ersatz ist deine Hand 4 % unruhiger.',hand:1.04},
 muede:{t:'Dein Gegner stand stundenlang im Stau und ist müde.',gegner:1.12}};
const bonusVon=ev=>({kneipe:30,regio:150,karte:200,wmq:300,tour:1500})[ev]||8000;
function ueberraschung(K,T){if(T.ueber?.r!==T.runde){const alt=T.ueber?.id,L=Object.keys(UEBER).filter(x=>x!==alt);T.ueber={r:T.runde,id:Math.random()<.34?L[zufall(L.length)]:null}}return T.ueber.id?UEBER[T.ueber.id]:null}
// ----- Besondere Matches im Kalender -----
const preisgeld=K=>{const r=rang(K);return r<=32?20000:r<=64?6000:r<=128?1200:hatKarte(K)?400:120};
const EXTRA={
 revanche:{name:'Die Revanche',halle:'kneipe',legs:3,geht:()=>false,text:e=>`${e.n} hat dich zuletzt geschlagen und stellt sich noch einmal. Zeigst du allen, wer besser ist?`},
 wette:{name:'Wette gegen deinen Rivalen',halle:'kneipe',legs:2,geht:K=>K.m.rivale&&K.konto>=20,text:e=>`${e.n} sagt, du traust dich nicht. Ihr setzt beide ${euroText(e.preis)}. Wer gewinnt, bekommt alles.`},
 goliath:{name:'David gegen Goliath',halle:'tour',legs:2,regel:'vorsprung',text:e=>`${e.n} gehört zu den fünf Besten der Welt und gibt dir 200 Punkte Vorsprung. Schaffst du die Sensation?`},
 blitz:{name:'Blitz-Pokal',halle:'regio',legs:2,regel:'blitz',text:e=>`Sechs Sekunden pro Dart, mehr nicht. ${e.n} ist schon bereit.`},
 marathon:{name:'Marathon-Match',halle:'kneipe',legs:1,regel:'701',text:e=>`Ein einziges langes Leg gegen ${e.n}, von 701 herunter.`},
 schnell:{name:'Schnelles Showmatch',halle:'regio',legs:3,regel:'301',text:e=>`Das Stadtfest will Action: 301, drei Gewinnlegs gegen ${e.n}.`},
 doppel:{name:'Doppel-Duell',halle:'tour',legs:2,regel:'doppel',text:e=>`Nur wer Doppel trifft, darf losspielen. ${e.n} übt das seit Wochen.`}};
const euroText=x=>x.toLocaleString('de-DE')+' €';
function neuesExtra(K){
  const L=Object.keys(EXTRA).filter(a=>a!==K.m.letztesExtra&&(!EXTRA[a].geht||EXTRA[a].geht(K))),art=L[zufall(L.length)],W=liste(K).filter(p=>p.id),g=preisgeld(K);let p,preis=g;
  if(art==='wette'){const d=K.m.duelle[K.m.rivale];p={id:d.id,n:K.m.rivale,s:d.id<1000?K.welt.find(w=>w.id===d.id)?.s??d.s:d.s};preis=Math.max(20,Math.min(g*2,Math.round(K.konto*.15/10)*10))}
  else if(art==='goliath'){p=W[zufall(5)];preis=g*2}
  else if(rang(K)<=128){const i=rang(K)-1;p=W[kl(i-12+zufall(24),0,W.length-1)]}
  else{const i=zufall(700);p={id:1000+zufall(500),n:nameVon(200+i%690),s:14+Math.random()*4}}
  K.m.letztesExtra=art;K.m.extra={art,id:p.id,n:p.n,s:+p.s.toFixed(2),preis:Math.round(preis/5)*5}}
// Wer dich knapp geschlagen hat, stellt sich im nächsten Monat noch einmal, aber nicht zweimal hintereinander
function gibRevanche(K,id,n,s){const m=K.m;if(m.revanche||m.revPause>0||kapitel(K)>=3)return false;m.revanche={id,n,s};return true}
function extraErgebnis(K,sieg){// Geld verbuchen, liefert den Satz fürs Ergebnis
  const e=K.m.extra;K.m.extra=null;K.m.wochen=Math.max(0,K.m.wochen-1);nachDuell(K,{leute:{[e.id]:{n:e.n,s:e.s}}},e.id,sieg);
  if(e.art==='finale'){storyEnde(K,sieg,e.n);if(sieg)K.konto+=e.preis;return sieg?`Du bekommst ${euroText(e.preis)}.`:'Diesmal gibt es kein Geld.'}
  if(sieg&&e.art==='revanche'){K.konto+=e.preis;K.m.extraSiege=(K.m.extraSiege||0)+1;return`Revanche geglückt! Du bekommst ${euroText(e.preis)}.`}
  if(sieg){K.konto+=e.preis;K.m.extraSiege=(K.m.extraSiege||0)+1;return`Du bekommst ${euroText(e.preis)}.`}
  if(e.art==='wette'){const v=Math.min(K.konto,e.preis);K.konto-=v;return`Du verlierst deinen Einsatz von ${euroText(v)}.`}return'Diesmal gibt es kein Geld. Aber Spaß gemacht hat es!'}
// ----- Entscheidungen im Alltag: [Knopf, Wirkung, Antwort] -----
const plus=(K,w,x)=>{K.m.w[w]=Math.min(10,+(K.m.w[w]+x).toFixed(2))},kraft=(K,x)=>{K.m.energie=kl(K.m.energie+x,0,100)},zahl=(K,x)=>{K.konto=Math.max(0,K.konto-x)};
const kosten=K=>Math.min(K.konto,Math.max(20,Math.round(Math.min(20000,K.konto*.04)/10)*10));
const FRAGEN={
 schule:{t:'Eine Schulklasse fragt, ob du ihr Darts zeigst.',a:['Klar, ich komme',K=>{kraft(K,-10);plus(K,'nerven',.35);return'30 Kinder schauen dir auf die Finger. Danach macht dich nichts mehr nervös: Nerven besser, 10 % Energie weg.'}],b:['Keine Zeit',()=>'Schade, sagen die Kinder. Es ändert sich nichts.']},
 auto:{geht:K=>K.m.besitz.auto>0,t:'Dein Fahrzeug springt nicht mehr an.',a:['Reparieren lassen',K=>{const x=kosten(K);zahl(K,x);return`Das kostet ${euroText(x)}, aber es fährt wieder.`}],b:['Mit dem Zug fahren',K=>{kraft(K,-12);return'Dreimal umsteigen und kein Sitzplatz. 12 % Energie weg.'}]},
 wunder:{t:'Ein Mann mit Sonnenbrille verkauft dir „Wunder-Griffwachs“.',a:['Kaufen',K=>{const x=kosten(K);zahl(K,x);if(Math.random()<.5){plus(K,'score',.6);return`${euroText(x)} bezahlt, und es klebt wirklich perfekt! Scoring besser.`}return`${euroText(x)} bezahlt. Es ist einfach nur Kerzenwachs.`}],b:['Nein danke',()=>'Gute Entscheidung? Das wirst du nie erfahren.']},
 zeitung:{t:'Eine Zeitung will wissen, was du von deinen Gegnern hältst.',a:['„Die putze ich alle weg!“',K=>{const x=Math.round(preisgeld(K)*.4);K.konto+=x;K.m.druck=+Math.max(.2,K.m.druck*.95).toFixed(4);return`Die Schlagzeile bringt dir ${euroText(x)}. Aber jetzt strengen sich deine Gegner mehr an.`}],b:['„Alle sind richtig gut.“',K=>{kraft(K,10);return'Die Leser mögen dich. Das gibt dir 10 % Energie.'}]},
 party:{t:'Dein bester Freund feiert Geburtstag, bis spät in die Nacht.',a:['Mitfeiern',K=>{kraft(K,-14);plus(K,'nerven',.4);return'Was für ein Abend! Nerven besser, 14 % Energie weg.'}],b:['Früh schlafen',K=>{kraft(K,12);return'Ausgeschlafen! 12 % mehr Energie.'}]},
 lager:{t:'Ein alter Profi bietet dir einen Tag Doppel-Training an.',a:['Bezahlen und hingehen',K=>{const x=kosten(K);zahl(K,x);plus(K,'doppel',.6);return`${euroText(x)} gut angelegt. Doppel deutlich besser.`}],b:['Allein üben',K=>{kraft(K,-6);plus(K,'doppel',.2);return'Du übst allein im Keller. Doppel ein bisschen besser, 6 % Energie weg.'}]},
 hund:{t:'Ein Fan möchte ein Autogramm. Auf seinem Hund!',a:['Auf das Halsband schreiben',K=>{kraft(K,10);return'Der Hund wedelt, alle lachen. 10 % mehr Energie.'}],b:['Lieber auf Papier',()=>'Auch gut. Der Hund frisst das Papier.']},
 quiz:{t:'Du sollst in einer Quizshow im Fernsehen mitmachen.',a:['Mitmachen',K=>{if(Math.random()<.5){const x=Math.round(preisgeld(K)*1.2);K.konto+=x;return`Letzte Frage richtig! Du gewinnst ${euroText(x)}.`}kraft(K,-8);return'Du sagst, Dreifach-20 sei 50. Ganz Deutschland lacht. 8 % Energie weg.'}],b:['Absagen',()=>'Du schaust es lieber vom Sofa aus.']},
 nachbar:{t:'Dein Nachbar beschwert sich über das Klopfen beim Üben.',a:['Kuchen vorbeibringen',K=>{kraft(K,9);return'Jetzt schaut er sogar deine Matches. 9 % mehr Energie.'}],b:['Einfach weiterüben',K=>{kraft(K,-8);plus(K,'score',.35);return'Er klopft jetzt zurück. Scoring besser, 8 % Energie weg.'}]},
 flug:{t:'Dein Koffer ist auf dem Flug verloren gegangen, mit deinen Darts!',a:['Neue kaufen',K=>{const x=kosten(K);zahl(K,x);return`${euroText(x)} für Ersatz. Zwei Tage später ist der Koffer wieder da.`}],b:['Mit Leih-Darts üben',K=>{plus(K,'score',.25);kraft(K,-7);return'Ungewohnt, aber du lernst viel. Scoring besser, 7 % Energie weg.'}]}};
function abwechslungMonat(K){
  const m=K.m;m.extra=null;m.frage=null;m.antwort=null;
  if(typeof storyMonat==='function'){storyMonat(K);storyAngebot(K)}
  if(m.extra);else if(m.revanche){const r=m.revanche,w=K.welt.find(p=>p.id===r.id&&p.n===r.n);m.extra={art:'revanche',id:r.id,n:r.n,s:+(w?.s??r.s).toFixed(2),preis:preisgeld(K),halle:w?'tour':'kneipe'};m.revanche=null;m.revPause=2}else if(m.revPause>0)m.revPause--;
  if(K.spiele<3)return;
  if(m.extra);else if(m.extraPause>0)m.extraPause--;else if(Math.random()<.65){neuesExtra(K);m.extraPause=Math.random()<.5?1:0}
  if(!m.frage&&Math.random()<.55){m.fragenAlt=m.fragenAlt||[];let L=Object.keys(FRAGEN).filter(f=>!m.fragenAlt.includes(f)&&(!FRAGEN[f].geht||FRAGEN[f].geht(K)));if(!L.length){m.fragenAlt=[];L=Object.keys(FRAGEN).filter(f=>!FRAGEN[f].geht)}m.frage=L[zufall(L.length)];m.fragenAlt.push(m.frage)}}
if(typeof module!=='undefined')module.exports={REGELN,SONDER,EXTRA,FRAGEN,UEBER,anpassen,gegnerStreu,neuesExtra,extraErgebnis,abwechslungMonat,ueberraschung,sonderregel};
