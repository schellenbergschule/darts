// Die Geschichte mit dem Rivalen in vier Kapiteln und die Zeitung zum Monatsstart. Oben Logik, unten Anzeige.
const KAPITEL=['Der erste Streit','Es wird ernster','Alle reden darüber','Das Entscheidungsmatch'];
// Was der Rivale in jedem Kapitel sagt, passend zu seinem Charakter. Danach: verloren, gewonnen
const STICHEL={
 freundlich:['Ich mag dich wirklich. Gewinnen will ich trotzdem.','Ich übe jetzt doppelt so viel. Nur wegen dir!','Alle fragen mich nach dir. Ich sage: Bald seht ihr, wer besser ist.','Komm, wir klären das. Danach lade ich dich zum Essen ein.','Du warst einfach besser. Glückwunsch, Freund!','Das war knapp! Nicht traurig sein, du bekommst noch eine Chance.'],
 frech:['Den da? Den schlage ich mit links!','Ich werde immer besser. Und du? Du wirst nur älter.','Stimmt es, dass du vor mir Angst hast? Sag ruhig ja!','Du gegen mich. Einmal. Und dann ist Ruhe!','Na gut. Du hast gewonnen. Aber sag es keinem weiter!','Hab ich doch gesagt! Mit links!'],
 nervoes:['Ich träume schon von unseren Matches. Keine guten Träume.','Ich habe die ganze Nacht geübt. Und die davor auch.','Bitte hört auf zu fragen! Ja, ich will gegen dich gewinnen!','Bringen wir es hinter uns. Meine Hände zittern jetzt schon.','Endlich vorbei! Du hast es verdient. Ich gehe schlafen.','Ich habe gewonnen? Wirklich? Kann das jemand nachzählen?'],
 still:['Wir sehen uns.','Ich übe.','Keine Worte. Nur Darts.','Es ist Zeit.','Gut gespielt.','Das war es.'],
 angeber:['Ein Rivale? Ich sehe nur jemanden, der mich bewundert.','Mein neuer Trainer sagt, ich bin der Beste, den er je hatte.','Mein Gesicht ist auf drei Titelseiten. Deins auf keiner.','Ich habe den Siegertanz schon einstudiert. Komm ruhig vorbei.','Meine Schuhe waren zu glatt. Aber gut, der Sieg gehört dir.','War je etwas anderes möglich? Schaut euch diesen Wurf an!'],
 routinier:['Ich hatte schon viele Rivalen. Du bist einer von den Guten.','Alte Hunde lernen neue Tricks. Du wirst schon sehen.','Früher haben wir so etwas am Oche geklärt. Nicht in der Zeitung.','Ein letztes großes Match. So wie früher.','Respekt. Heute habe ich noch einmal etwas gelernt.','Erfahrung schlägt Kraft. Das lernst du auch noch.']};
// Zweite Fassung für den nächsten Rivalen mit demselben Charakter
const STICHEL2={
 freundlich:['Ich habe dir einen Kuchen gebacken. Und einen Plan, wie ich dich schlage.','Mein Fanclub hat jetzt 12 Mitglieder. Alle wollen dich verlieren sehen, aber nett!','Meine Oma schaut zu. Da kann ich nicht verlieren.','Lass uns spielen! Danach machen wir ein Foto, ja?','Schönes Match! Darf ich dein Autogramm haben?','Gewonnen! Aber ohne dich hätte es keinen Spaß gemacht.'],
 frech:['Schöne Pfeile. Schade, dass du nicht damit umgehen kannst.','Ich habe eine Scheibe mit deinem Gesicht. Trefferquote: 100 Prozent.','Ich habe schon mal Taschentücher für dich eingepackt.','Bring deine Fans mit. Die sollen sehen, wie man richtig wirft!','Okay, okay. Ich sage ein Jahr lang nichts Freches mehr. Vielleicht.','Taschentuch? Ich hatte ja welche eingepackt.'],
 nervoes:['Warum schauen mich alle so an? Ich habe doch gar nichts gesagt!','Ich übe jetzt mit Musik, damit ich mein Herz nicht höre.','Mein Arzt sagt, ich soll nicht an dich denken. Klappt nicht.','Heute oder nie. Lieber nie. Nein, heute!','Wenigstens kann ich jetzt wieder essen.','Hat der letzte Pfeil wirklich gesteckt? Ich habe die Augen zugemacht.'],
 still:['Hm.','Noch 100 Pfeile. Dann schlafen.','Kein Kommentar.','Komm.','Verdient.','Wie geplant.'],
 angeber:['Wer war das noch gleich? Ach ja, mein nächster Sieg.','Ich übe nicht. Ich zeige den Pfeilen nur, wo sie hinsollen.','Ich habe für den Sieg schon einen Rahmen bestellt. In Gold.','Mein Walk-On dauert länger als unser Match. Du wirst sehen.','Den Rahmen nehme ich trotzdem. Für ein Bild von mir.','Der goldene Rahmen passt perfekt.'],
 routinier:['Du erinnerst mich an mich. Nur ohne die Pokale.','Ich stehe jetzt um fünf Uhr auf. Dafür gehe ich um acht ins Bett.','Zeitungen kommen und gehen. Die Dreifach-20 bleibt.','Ich habe meine alten Pfeile aus der Kiste geholt. Die von früher.','Die Kiste mach ich wieder zu. Stark gespielt.','Siehst du? Die alten Pfeile können es noch.']};
const stichel=(n,i)=>{let h=0;for(const c of n)h+=c.charCodeAt(0);return(h%2?STICHEL:STICHEL2)[charakterVon(n)][i]};
const kapitel=K=>K.m.rivale&&K.m.story?.n===K.m.rivale?K.m.story.stufe:0;
// Jeden Monat geht die Geschichte ein Kapitel weiter
function storyMonat(K){
  const m=K.m;if(m.rivalPause>0)m.rivalPause--;if(!m.rivale){m.story=null;return}
  if(m.story?.n!==m.rivale){m.story={n:m.rivale,stufe:1,pause:0,neu:1,laune:0};return}
  const S=m.story;S.neu=0;if(S.pause>0){S.pause--;return}if(S.stufe>=4)return;S.stufe++;S.neu=1;
  if(S.stufe===2){// Der Rivale trainiert und holt wirklich auf
    const d=m.duelle[m.rivale],p=K.welt.find(p=>p.n===m.rivale);if(p){p.s=+Math.max(7.4,p.s-(S.mal?.15:.5)).toFixed(2);if(p.g<K.geld)p.g+=Math.round((K.geld-p.g)*.6)}else if(d)d.s=Math.max(12.5,d.s-(S.mal?.2:.6))}}
// Nach storyMonat: Frage in Kapitel 3, das große Match in Kapitel 4. Es bleibt stehen, bis es gespielt ist.
function storyAngebot(K){
  const m=K.m,k=kapitel(K);if(k===3&&m.story.neu)m.frage='rivale';
  if(k===4){const d=m.duelle[m.rivale],w=K.welt.find(p=>p.n===m.rivale);if(!d&&!w)return;m.extra={art:'finale',id:w?w.id:d.id,n:m.rivale,s:+(w?w.s:d.s).toFixed(2),preis:preisgeld(K)*3,halle:eigenes(K)?'eigen':'tour'}}}
function storyEnde(K,sieg,n){
  const m=K.m;m.storyEnde={n,sieg};
  if(sieg){m.rivale=null;m.story=null;m.rivalPause=3;m.besiegt=[...(m.besiegt||[]),n].slice(-12);m.w.nerven=Math.min(10,+(m.w.nerven+.5).toFixed(2))}
  else m.story={n,stufe:1,pause:1,neu:0,laune:0,mal:1}}
FRAGEN.rivale={geht:()=>false,t:K=>`Das Fernsehen steht vor deiner Tür: „Was sagst du zu ${K.m.rivale}?“`,
 a:['Zurücksticheln',K=>{const S=K.m.story||{},n=K.m.rivale;if(Math.random()<.6){S.laune=1;return`Das hat gesessen! Beim Entscheidungsmatch wirft ${n} jetzt unruhiger.`}S.laune=-1;return`${n} lacht nur und übt jetzt noch mehr. Beim Entscheidungsmatch wird es dadurch etwas schwerer.`}],
 b:['Schweigen und üben',K=>{plus(K,'nerven',.4);return'Du sagst nichts und wirfst lieber hundert Doppel. Nerven besser!'}]};
Object.assign(EXTRA,{finale:{name:'Das Entscheidungsmatch',halle:'tour',legs:4,geht:()=>false,text:e=>`„${stichel(e.n,3)}“ ${e.n} fordert dich zum großen Match heraus, mit großem Einlauf ${e.halle==='eigen'?'in deiner eigenen Arena':'vor vollem Haus'}. Gewinnst du, ist die Rechnung beglichen.`}});
// ----- Die Zeitung -----
const einer=(...a)=>a[zufall(a.length)];
const QUATSCH=[['Hund klaut Siegerpokal','Der Sieger bekam dafür den Ball des Hundes.'],['Dartscheibe hing drei Jahre verkehrt herum','„Ich dachte, ich bin einfach schlecht“, sagt der Wirt.'],['Taube stört Finale','Sie saß 20 Minuten auf der Dreifach-20 und wollte nicht weg.'],['Fanclub kommt als 300 Bananen','Leider konnte in der Halle niemand mehr etwas sehen.'],['Oma, 84, wirft 180 im Wohnzimmer','Die Katze war die einzige Zeugin.'],['Wirt verbietet Doppel-1','„Das macht meine Gäste nur traurig“, sagt er.'],['Caller verliert Stimme bei 179','Den letzten Punkt schrieb er auf einen Zettel.'],['Mann vergisst Darts und spielt mit Gabeln','Er kam bis ins Viertelfinale.'],['Schreiber verrechnet sich','Das Leg dauerte deshalb bis Mitternacht.'],['Glückssocken gewaschen, Serie gerissen','„Nie wieder Waschmaschine“, sagt der Spieler.']];
const ZUM={liga:'zur Premier League',masters:'zum Frühjahrs-Masters',matchplay:'zum Sommer-Matchplay',grandprix:'zum Herbst-Grand-Prix',wm:'zur Darts-WM',eigen:'zu deinem Turnier'},DEN={liga:'die Premier League',wm:'die Darts-WM',masters:'das Frühjahrs-Masters',matchplay:'das Sommer-Matchplay',grandprix:'den Herbst-Grand-Prix'};
// Der Zustand am Ende des Monats, bevor die Welt weiterspielt
const merkeMonat=K=>({j:K.jahr,m:TERMINE[K.termin].m,rang:K.m.rangAlt||rang(K),T:K.turnier?.zus?{ev:K.turnier.ev,ort:K.turnier.ort,siege:K.turnier.siege,zus:K.turnier.zus}:null});
function macheZeitung(K,vor,name){
  const m=K.m,r=rang(K),L=[],z=(p,kopf,text,bild)=>L.push({p,kopf,text,bild}),T=vor.T,R=m.rivale,S=m.story,E=m.storyEnde,tn=T&&(DEN[T.ev]||(T.ort?`das Turnier „${T.ort}“`:T.ev==='tour'?'ein Turnier der Profi-Tour':'das regionale Turnier'));
  if(T?.zus.slam)z(12,`GRAND SLAM! ${name} schafft das Unmögliche`,'Alle fünf Majors in einem Jahr. Die Dartswelt verneigt sich.','du');
  if(T?.zus.titel)z(T.ev==='wm'?11:EVENTS[T.ev].gross?9:T.ev==='tour'?7:5.5,T.ev==='wm'?`WELTMEISTER! ${name} ist ganz oben`:`${name} gewinnt ${tn}`,T.zus.verteidigt?'Titel verteidigt! Wer soll das noch stoppen?':T.ev==='kneipe'?'Der Wirt gab danach eine Runde Limo aus.':einer('Die Fans sangen noch auf dem Heimweg.','Der Pokal durfte im Bus vorne sitzen.','Der Caller war danach heiser.','„Ich habe es immer gewusst“, sagt der Wirt aus der Stammkneipe.'),'du');
  if(T?.zus.karte)z(9,`${name} ist jetzt Profi!`,'Mit der Tourkarte geht es gegen die Besten der Welt.','du');if(T?.zus.wm)z(9,`${name} fährt zur Darts-WM!`,'Drei Siege in der Qualifikation, und der Traum wird wahr.','du');
  if(E)z(10,E.sieg?`${name} schlägt ${E.n}: Rechnung beglichen!`:`${E.n} gewinnt das große Entscheidungsmatch`,`„${stichel(E.n,E.sieg?4:5)}“`,E.sieg?'du':E.n);
  if(R&&S?.neu)z(8,[``,`Zoff im Darts: ${R} gegen ${name}`,`${R} trainiert wie verrückt und wird stärker`,`${R} gegen ${name}: Alle reden darüber`,`${R} fordert ${name} heraus!`][S.stufe],`„${stichel(R,S.stufe-1)}“`,R);
  for(const n of K.news.filter(n=>n.j===vor.j&&n.m===vor.m&&n.c&&DEN[n.ev]))if(n.n===R)z(8.5,`Ausgerechnet ${R}! Dein Rivale gewinnt ${DEN[n.ev]}`,'Beim Jubeln ging der Finger Richtung Kamera. War das für dich?',R);else z(4,`${n.n} gewinnt ${DEN[n.ev]}`,n.n===m.talent?.n?`Erst ${talentAlter(K)} Jahre alt! Wo soll das noch hinführen?`:einer('Eine starke Leistung vor vollem Haus.','Das Publikum stand auf den Bänken.','Am Ende flossen ein paar Freudentränen.','Der letzte Dart saß genau im Doppel.'),n.n);
  for(const[g,t]of[[1,'die Nummer 1 der Welt'],[8,'unter den besten acht der Welt'],[32,'unter den besten 32 der Welt'],[64,'unter den besten 64 der Welt']])if(r<=g&&vor.rang>g){z(g===1?10.5:7.5,g===1?`${name} ist ${t}!`:`${name} steht jetzt ${t}`,`Vorher war es Platz ${vor.rang}, jetzt ist es Platz ${r}.`,'du');break}
  if(vor.rang-r>=6)z(5,`${name} klettert auf Platz ${r}`,`${vor.rang-r} Plätze in einem Monat! Wo endet das?`,'du');if(r-vor.rang>=6)z(4.5,`${name} rutscht auf Platz ${r} ab`,'„Das hole ich mir zurück“, hört man aus dem Trainingsraum.','du');
  if(T&&!T.zus.titel&&T.siege>=3&&!quali(T.ev))z(5.2,`Starker Lauf: ${T.siege} Siege für ${name}`,'Der ganz große Wurf ist nur noch eine Frage der Zeit.','du');if(T&&!T.siege&&!quali(T.ev))z(3.5,`Früh raus: Was war los mit ${name}?`,'Experten sagen: Beim nächsten Mal sieht das anders aus.','du');
  if(m.talent)z(2.2,`${m.talent.n}, erst ${talentAlter(K)}, wird immer besser`,'„Bald schlage ich euch alle“, sagt das junge Talent.',m.talent.n);
  if(!(m.quatsch?.length))m.quatsch=misch(QUATSCH.map((_,i)=>i));const q=QUATSCH[m.quatsch.shift()];
  L.sort((a,b)=>b.p-a.p);const a=L[0]?.p>2.5||L[0]&&Math.random()<.5?L[0]:{kopf:q[0],text:q[1]},b=L.find(x=>x!==a&&x.p>=4);
  m.zeitung={z:`${K.jahr}-${K.termin}`,kopf:a.kopf,text:a.text,bild:a.bild||'',neben:b?b.kopf:a.kopf===q[0]?'':q[0]};m.storyEnde=null;m.rangAlt=r}
// Das nächste große Turnier und ob man schon dabei ist
function ausblick(K){
  for(let i=0;i<12;i++){const t=(K.termin+i)%12,neuJ=K.termin+i>11,ev=(t===EIGEN_TERMIN&&eigenes(K)?['eigen']:[]).concat(TERMINE[t].e).find(e=>ZUM[e]&&(K.karteBis||e==='wm'));if(!ev)continue;
    const g=neuJ?1:gesperrt({...K,termin:t},ev),dabei=!g,wann=i===0?'Diesen Monat':i===1?'Nächsten Monat':`In ${i} Monaten`;
    if(ev==='liga'&&!dabei&&!neuJ)continue;
    return`${wann} geht es ${ZUM[ev]}. ${dabei?'Du bist dabei!':ev==='wm'?i?'Im November ist die Qualifikation.':'Diesmal schaust du zu.':ev==='liga'?'Dabei sind die besten acht nach der WM.':`Dafür brauchst du Platz 32 oder eine Wildcard, du bist auf Platz ${rang(K)}.`}`}return''}
const Story={
  person(n){return n==='du'?spiel.haupt:aussehen(0,n)},
  zeitung(){const K=Karriere.K,m=K.m,B=$('zeitung');
    // Karrieren von früher haben noch keine Zeitung: gleich eine drucken, mit den Nachrichten vom letzten Monat
    if(m.zeitung?.z!==`${K.jahr}-${K.termin}`){const t=(K.termin+11)%12;macheZeitung(K,{j:K.termin?K.jahr:K.jahr-1,m:TERMINE[t].m,rang:m.rangAlt||rang(K),T:null},spiel.haupt.name);Karriere.sichern()}
    const Z=m.zeitung,v=ausblick(K);B.hidden=false;
    const k=el('div','kopfzeile'),t=el('div');k.append(el('b','','Das Darts-Blatt'),el('span','',`${TERMINE[K.termin].m} ${K.jahr}`));t.append(el('strong','',Z.kopf),el('p','',Z.text));if(Z.neben)t.append(el('p','neben',`Außerdem: ${Z.neben}`));if(v)t.append(el('p','voraus',v));
    B.replaceChildren(k,t);B.className=Z.bild?'':'ohne';if(Z.bild){const c=el('canvas');c.setAttribute('role','img');c.setAttribute('aria-label',Z.bild==='du'?spiel.haupt.name:Z.bild);Ziele.bild(c,this.person(Z.bild),Z.bild==='du'?'angeber':Z.bild===m.rivale?'frech':charakterVon(Z.bild),'wm');B.append(c)}},
  // Seitenleiste: wo steht die Geschichte?
  rivale(){const K=Karriere.K,m=K.m,D=m.rivale&&m.duelle[m.rivale],B=$('rivale');
    if(!D){B.replaceChildren(el('p','klein',m.besiegt?.length?`Zuletzt besiegt: ${m.besiegt.at(-1)}. Der nächste Rivale kommt bestimmt.`:'Noch keiner. Wer dich zweimal schlägt, wird dein Rivale.'));return}
    const k=kapitel(K),S=m.story,o=el('ol');KAPITEL.forEach((x,i)=>{const l=el('li',i+1<k?'war':i+1===k?'jetzt':'',x);if(i+1===k)l.setAttribute('aria-current','step');o.append(l)});
    B.replaceChildren(el('b','',m.rivale),el('p','',`Eure Duelle: ${D.du} zu ${D.er}`+(D.id<1000?`, Nummer ${liste(K).findIndex(p=>p.id===D.id)+1} der Welt`:', aus deiner Gegend')),o,el('p','klein',!k?'Nächsten Monat beginnt eure Geschichte.':k===4?'Es ist so weit! Die Herausforderung steht, bis du sie annimmst.':(n=>`Noch ${mehr(n,'Monat','Monate')} bis zum Entscheidungsmatch.`)(4-k+(S.pause||0))))},
  // Nach dem Entscheidungsmatch
  schluss(n,sieg){const B=$('lockt'),c=el('canvas'),t=el('div');c.setAttribute('role','img');c.setAttribute('aria-label',n);Ziele.bild(c,this.person(n),sieg?charakterVon(n):'angeber','tour');
    t.append(el('span','klein',sieg?'Ende der Geschichte':'Die Geschichte geht weiter'),el('strong','',n),el('p','',`„${stichel(n,sieg?4:5)}“`),el('p','strecke',sieg?'Die Rechnung ist beglichen. Deine Nerven sind jetzt noch stärker!':'In ein paar Monaten bekommst du noch eine Chance.'));B.replaceChildren(c,t);B.className='';B.hidden=false}
};
if(typeof module!=='undefined')module.exports={storyMonat,macheZeitung,ausblick};
