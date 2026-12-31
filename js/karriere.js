// Karriere-Bildschirme: Kalender, Rangliste, Turnierbaum.
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const EIGENFARBEN=[[200,'Blau'],[178,'Türkis'],[232,'Dunkelblau'],[275,'Lila'],[325,'Pink'],[355,'Rot'],[22,'Orange'],[48,'Gelb']];
const euro=n=>n.toLocaleString('de-DE')+'\u00a0€';
function aussehen(id,n){const g=GEGNER.find(g=>g.name===n);if(g)return{...g};let s=7;for(const c of n)s=(s*31+c.charCodeAt(0))%2147483647;s=s||13;const z=a=>{s=s*16807%2147483647;return a[s%a.length]};z([1]);const w=/^(Emma|Lena|Nora|Femke|Siobhan|Ida|Lotte|Runa) /.test(n);return{name:n,haut:z([0,0,1,1,2,3,4]),haar:z([0,1,2,3,4,5]),frisur:w?'lang':z(['kurz','kurz','glatze','kappe','iro','kurz']),shirt:z(FARBEN),shirt2:z(FARBEN),muster:z(['uni','streifen','zacken','halb']),gross:z([166,172,176,180,184,188,194])-(w?8:0),dick:z([88,95,100,105,115,125,138])}}
const Karriere={
  K:null,teil:'kalender',
  lade(){try{const k=JSON.parse(localStorage.getItem(`walkon-${KONTO}-karriere`));if(k&&k.v===1)this.K=neueNamen(managerFelder(k))}catch(e){}},
  sichern(){merke('karriere',this.K)},
  oeffnen(){if(!this.K)return this.auswahl(true);this.K.turnier?this.turnier():this.zentrale()},
  auswahl(neu){this.neu=neu;$('auswtitel').textContent=neu?'Neue Karriere':'Einzelmatch: WM, Runde 1';$('auswtext').textContent=neu?'Du fängst ganz unten an, in der Kneipe. Länge und Stufe gelten für die ganze Karriere.':'Ein Match im Ally Pally, zählt nicht für die Karriere.';
    for(const b of $('laenge').children){const k=b.dataset.k;b.hidden=neu&&k==='probe';b.lastChild.textContent=neu?{kurz:'WM-Finale: 3 Gewinnsätze',mittel:'WM-Finale: 5 Gewinnsätze',echt:'WM-Finale: 7 Gewinnsätze'}[k]||'':LAENGEN[k].text}
    if(neu&&spiel.opt.laenge==='probe')$('laenge').querySelector('[data-k=kurz]').click();$('matchlos').textContent=neu?'Karriere starten':'Zum Walk-On';spiel.zeig('auswahl')},
  gewaehlt(){if(!this.neu)return spiel.einzel();this.K=neueNamen(managerFelder(neueKarriere(spiel.opt.laenge,spiel.opt.stufe,new Date().getFullYear()+(new Date().getMonth()>8?1:0))));this.teil='kalender';{const K=this.K,n=spiel.haupt.name;K.m.rangAlt=rang(K);K.m.zeitung={z:`${K.jahr}-${K.termin}`,kopf:`Wer ist eigentlich ${n}?`,text:`„${spiel.haupt.spitz}“ will heute in der Kneipe das erste Turnier spielen. Merkt euch den Namen!`,bild:'du',neben:''}}Woche.start(this.K);this.sichern();this.zentrale()},
  // Name, Farbe und Pokal des eigenen Turniers überall eintragen
  eigenSetzen(){const e=this.K&&eigenes(this.K),n=e?.name||'Dein Turnier';HALLEN.eigen.h=e?.h??200;HALLEN.eigen.titel=n.toUpperCase();EVENTS.eigen.name=n;POKALE.eigen.emaille=`hsl(${e?.h??200} 70% 42%)`;const T=this.K?.turnier;if(T?.ev==='eigen'&&!T.erg.length)T.ort=n},
  // ----- Kalender -----
  zentrale(){
    if(this.K.m.woche!=null&&!Woche.fuehrt)return Woche.zeig();
    const K=this.K,r=rang(K),t=TERMINE[K.termin];this.eigenSetzen();if(THEMA!=='wm')spiel.setzHalle('wm');spiel.zeig('karriere');$('oben').hidden=true;
    $('kname').textContent=`${t.m} ${K.jahr}`;
    const M=K.m;$('kstatus').replaceChildren(...[['Weltrangliste',`Platz ${r}`],['Konto',euro(K.konto)],['Freie Wochen',`${M.wochen} von 4`],['Energie',Math.round(M.energie)+' %',M.energie],['Tourkarte',hatKarte(K)?`bis Ende ${K.karteBis}`:'keine'],['Bilanz',`${K.siege} von ${K.spiele}`]].map(([a,b,e])=>{const d=el('div');d.append(el('span','',a),el('b','',b));if(e!=null){const l=el('i','leiste'),f=el('i');f.style.width=e+'%';if(e<50)f.style.background='var(--rot)';l.append(f);d.append(l)}return d}));
    {const J=M.talent,p=J&&K.welt.find(p=>p.id===J.id),d=J&&M.duelle[J.n];$('talentkopf').hidden=$('talent').hidden=!p;if(p)$('talent').replaceChildren(el('b','',J.n),el('p','',`${talentAlter(K)} Jahre, Nummer ${liste(K).findIndex(q=>q.id===J.id)+1} der Welt, wird jeden Monat besser`),...(d?[el('p','klein',`Eure Duelle: ${d.du} zu ${d.er}`)]:[]))}
    for(const b of $('kreiter').children)b.setAttribute('aria-selected',b.dataset.t===this.teil);for(const p of document.querySelectorAll('.kteil'))p.hidden=p.id!=='k-'+this.teil;
    $('kreiter').lastElementChild.textContent=M.angebote.length?`Sponsoren (${M.angebote.length})`:'Sponsoren';this.training();this.laden();this.sponsoren();this.zuhause();
    this.krankbox();this.extrabox();$('risiko').textContent=(r=>'Risiko, nächsten Monat krank zu werden: '+(M.krank?'erst mal gesund werden.':r===0?'gerade keins.':r<.02?'sehr niedrig.':r<.1?'niedrig.':r<.2?'mittel, eine Pause wäre gut.':'hoch, ruh dich aus!'))(krankRisiko(K));
    Story.rivale();Story.zeitung();
    $('termine').replaceChildren(...[...eventsJetzt(K)].sort((a,b)=>!!gesperrt(K,a)-!!gesperrt(K,b)).map(ev=>{const E=EVENTS[ev],g=gesperrt(K,ev)||(K.m.wochen<KOSTEN[ev]?`Dafür brauchst du noch ${KOSTEN[ev]} freie Wochen`:null),b=el('button','termin'),h=HALLEN[E.halle].h??146;b.type='button';b.disabled=!!g;b.style.background=g?'':`hsl(${h} ${E.halle==='quali'?25:62}% ${E.halle==='kneipe'?24:27}%)`;
      const f0=formatText(format(ev,0,K.laenge)),f1=formatText(format(ev,E.rund-1,K.laenge));
      b.append(el('strong','',ev==='kneipe'?KNEIPEN[K.termin]:E.name),el('span','',g||`${verteidigt(K,ev)?'Du bist Titelverteidiger! ':''}${WILD.includes(ev)&&K.wild&&r>32?'Du bist mit Wildcard dabei! ':''}${sonderregel(K,ev)?'Sonderregel '+REGELN[sonderregel(K,ev)].name+'. ':''}${ev==='kneipe'?'Kneipenturnier, ':''}${E.n} Spieler, ${f0===f1?f0:f0+' bis '+f1}`),el('span','geld',`${E.preis||'Sieger: '+euro(E.geld.at(-1))}, dauert ${KOSTEN[ev]} ${KOSTEN[ev]>1?'Wochen':'Woche'}`));b.onclick=()=>{Ton.klick();const A=this.ablage(),alt=A.t[ev];K.turnier=alt||neuesTurnier(K,ev);K.m.wochen-=KOSTEN[ev];if(alt)delete A.t[ev];else alteBekannte(K,K.turnier);this.sichern();this.turnier()};return b}));
    const li=liste(K),i=li.findIndex(p=>p.du),zeig=new Set((this.ganz?li.map((_,x)=>x):[0,1,2,3,4,i-2,i-1,i,i+1]).filter(x=>x>=0&&x<li.length)),T=$('rangtab');T.replaceChildren();let vor=-1;
    [...zeig].sort((a,b)=>a-b).forEach(x=>{if(x>vor+1){const q=T.insertRow().insertCell();q.colSpan=3;q.textContent='…'}vor=x;const p=li[x],tr=T.insertRow();if(p.du)tr.className='ich';const nm=el('td','',p.du?spiel.prof.name:p.n);nm.append(el('span','spitz',`„${p.du?spiel.prof.spitz:spitzVon(p.n)}“`));tr.append(el('td','',x+1),nm,el('td','',euro(p.g)))});$('rangganz').textContent=this.ganz?'Kurze Rangliste zeigen':`Ganze Rangliste zeigen, alle ${li.length}`;
    $('ziele').replaceChildren(...[[r<=64||K.wmPlatz,'WM direkt','Top 64'],[r<=32||K.wild,'Große Turniere',r>32&&K.wild?'Wildcard':'Top 32 oder Wildcard'],[r<=8,'Premier League','Top 8 nach der WM'],[wmTitel(K)>=STATUE,'Statue','5-mal Weltmeister',wmTitel(K)+' von 5']].map(([ok,a,b,s])=>{const d=el('li',ok?'ok':'',`${a}: ${b}`);d.append(el('b','',ok?'erreicht':s||''));return d}));
    this.slam();Ziele.zeig('nah');
    const N=M.meldung.concat(K.titel.slice(-6).reverse().map(x=>`Dein Titel: ${x.ort||EVENTS[x.ev].name} ${x.jahr}`)).concat(K.news.slice(0,6).map(n=>`${n.m} ${n.j}: ${n.c?n.n:spiel.prof.name} gewinnt ${n.ev==='liga'?'die Premier League':n.ev==='wm'?'die Darts-WM':n.ev==='eigen'?'dein Turnier '+n.ort:'das Turnier '+EVENTS[n.ev].name}`));
    $('news').replaceChildren(...(N.length?N:['Deine Geschichte beginnt hier. Fang in der Kneipe an.']).map(x=>el('li','',x)));$('neubox').hidden=true;
  },
  // Die fünf Majors des Jahres: Wer sie alle holt, schafft den Grand Slam
  slam(){const K=this.K,da=slamStand(K),M={liga:'Februar',masters:'Mai',matchplay:'Juli',grandprix:'Oktober',wm:'Dezember'};$('slamkopf').textContent=`Grand Slam ${K.jahr}: ${da.length} von 5`;
    $('slam').replaceChildren(...MAJORS.map(e=>{const i=TERMINE.findIndex(t=>t.e.includes(e)),g=da.includes(e),l=el('li',g?'da':i<K.termin?'weg':'');l.append(el('b','',EVENTS[e].name),el('span','',g?'gewonnen':i<K.termin?'vorbei':verteidigt(K,e)?`${M[e]}, dein Titel!`:M[e]));return l}));
    $('slamtext').textContent=(K.slams?.length?`Du hast den Grand Slam schon geschafft: ${K.slams.join(', ')}. `:'')+`Gewinnst du alle fünf in einem Jahr, bekommst du ${euro(SLAMGELD)} extra.`},
  // ----- Besonderes Match und Entscheidung des Monats -----
  extrabox(){
    const K=this.K,m=K.m,e=m.extra,B=$('extrabox'),Q=$('fragebox');B.hidden=!e;
    if(e){const X=EXTRA[e.art],a=el('button','haupt','Annehmen, eine Woche'),b=el('button','','Ablehnen'),z=el('div','knoepfe'),R=REGELN[X.regel];a.disabled=m.wochen<1;a.onclick=()=>{Ton.klick();this.extraLos()};b.onclick=()=>{m.extra=null;this.sichern();this.zentrale();Ton.klick()};z.append(a,b);
      B.replaceChildren(el('strong','',X.name),el('p','',X.text(e)),...(R&&e.art!=='goliath'?[el('p','klein',R.text)]:[]),el('p','klein',e.art==='wette'?`${X.legs} Gewinnlegs`:`${X.legs===1?'1 Leg':X.legs+' Gewinnlegs'}, der Sieger bekommt ${euro(e.preis)}`),z)}
    const F=m.frage&&FRAGEN[m.frage];Q.hidden=!F&&!m.antwort;
    if(F){const z=el('div','knoepfe');for(const[t,f]of[F.a,F.b]){const k=el('button','',t);k.onclick=()=>{m.antwort=f(K);m.frage=null;this.sichern();this.zentrale();Ton.klick()};z.append(k)}Q.replaceChildren(el('strong','','Was machst du?'),el('p','',typeof F.t==='function'?F.t(K):F.t),z)}
    else if(m.antwort)Q.replaceChildren(el('p','',m.antwort))},
  extraLos(){
    const K=this.K,e=K.m.extra,X=EXTRA[e.art],R=REGELN[X.regel],fin=e.art==='finale',t=fin?'Tonight: the decider!':`Tonight: a special match!`;this.eigenSetzen();
    spiel.auftrag={karriere:1,extra:e.art,show:fin,werte:spielWerte(K),rivale:K.m.rivale===e.n,talent:K.m.talent?.n===e.n,charakter:charakterVon(e.n),satz:spruchFuer(K,e.n,'kneipe',false),halle:e.halle||X.halle,ort:(e.halle||X.halle)==='kneipe'?KNEIPEN[K.termin]:'',saetze:1,legs:X.legs,regel:R,regelText:R?.text,stufe:K.stufe,gegner:{...aussehen(e.id,e.n),streu:gegnerStreu(K,e.s,'extra')*(fin?1+.07*(K.m.story?.laune||0):1)},text:t,sprich:t};spiel.losMatch()},
  // ----- Krank -----
  krankbox(){const K=this.K,k=K.m.krank,B=$('krankbox');B.hidden=!k;if(!k)return;const A=KRANK[k.art],n=k.ruhe,p=Math.round(krankFaktor(K)*100),z=el('div','knoepfe'),a=el('button','haupt','Eine Woche auskurieren');a.disabled=K.m.wochen<1;a.onclick=()=>{ausruhen(K);this.sichern();this.zentrale();spiel.ruf(K.m.krank?'Schon besser!':'Wieder gesund!',1.6);Ton.klick()};z.append(a);
    if(!k.egal){const b=el('button','','Trotzdem spielen');b.onclick=()=>{k.egal=1;this.sichern();this.zentrale();Ton.klick()};z.append(b)}
    const hilfe=`${n>1?'Zwei Wochen Ruhe, und du bist wieder fit. Nach einer ist es schon halb so schlimm.':'Eine Woche Ruhe, und du bist wieder fit.'} Spätestens nächsten Monat ist alles gut.`;
    B.replaceChildren(el('strong','',A.name),el('p','',`${k.egal||n<A.ruhe?'':A.text+' '}Deine Hand ist ${p} % unruhiger.${k.egal?'':' '+hilfe}`),z)},
  // ----- Training, Laden, Sponsoren -----
  training(){const K=this.K,M=K.m,z=$('werte');z.replaceChildren(...Object.entries(WERTE).map(([k,W])=>{const d=el('div','wert'),l=el('i','leiste'),f=el('i'),kn=el('div','knoepfe');f.style.width=M.w[k]*10+'%';l.append(f);d.append(el('strong','',W.name),el('b','',M.w[k].toFixed(1).replace('.',',')+' von 10'),l,el('p','klein',W.text));
      const an=(t,g,c)=>{const b=el('button',c||'',t);b.disabled=M.wochen<1;b.onclick=g;kn.append(b)};
      if(k==='kondi')an('Laufen gehen',()=>this.trainiert(k,.6));else{an('Selbst üben',()=>this.uebe(k),'');an('Schnell trainieren',()=>this.trainiert(k,.4),'still')}d.append(kn);return d}));
    $('ruhe').disabled=M.wochen<1||M.energie>=100},
  trainiert(k,q){const g=trainiere(this.K,k,q);this.sichern();this.zentrale();spiel.ruf(`${WERTE[k].name} +${g.toFixed(1).replace('.',',')}`,1.4);Ton.klick()},
  uebe(k){const D=misch([20,16,18,12,10,8,4,14,6]),ziele=[...Array(9)].map((_,i)=>k==='score'?{n:i<6?20:19,m:3}:k==='doppel'?{n:D[i],m:2}:{n:25,m:2}).map(w=>({...w,v:w.n*w.m}));
    spiel.weg();spiel.zeig('');Ton.ac();spiel.setzHalle('kneipe','Übungsraum');spiel.auftrag={karriere:1,uebung:1,werte:spielWerte(this.K)};
    spiel.szene=new Oche(spiel,{saetze:1,legs:1,stufe:this.K.stufe,stimmung:0,uebung:{art:k,ziele,n:0,summe:0,treffer:0,fertig:q=>{spiel.weg();spiel.auftrag=null;this.trainiert(k,q)}}})},
  laden(){const K=this.K,M=K.m,z=(n,t,p,ist,f,zu)=>{const d=el('div','ware'),a=el('div'),b=el('button','',ist?'Hast du':p);a.append(el('strong','',n),el('p','klein',t));b.disabled=ist||zu;b.onclick=()=>{f();this.sichern();this.zentrale();Ton.klick()};d.append(a,b);return d};
    $('waren').replaceChildren(el('h3','','Darts'),...DARTS.map((x,i)=>i>=M.darts?z(x.name,x.text,euro(x.preis),i===M.darts,()=>kaufe(K,'darts',i),K.konto<x.preis):null).filter(Boolean),el('h3','','Trainer'),...TRAINER.map((x,i)=>z(x.name,x.text,x.lohn?euro(x.lohn)+' im Monat':'Trainer entlassen',i===M.trainer,()=>kaufe(K,'trainer',i),K.konto<x.lohn)),el('h3','','Übungsraum'),z(RAUM.name,RAUM.text,euro(RAUM.preis),M.raum,()=>kaufe(K,'raum'),K.konto<RAUM.preis))},
  // ----- Zuhause: dein Darts-Reich -----
  zuhause(){
    const K=this.K,b=K.m.besitz;$('ruhewert').textContent=ruheKraft(K);$('besitz').replaceChildren(...Object.entries(BESITZ).map(([k,R])=>{
      const i=b[k],jetzt=R.stufen[i],neu=R.stufen[i+1],d=el('div','ware'),a=el('div');a.append(el('span','klein',R.name),el('strong','',jetzt.name),el('p','klein',k==='halle'&&i?`Bringt gerade etwa ${euro(hallenGeld(K))} im Monat`:jetzt.text));
      if(neu){a.append(el('p','naechste',`Als Nächstes: ${neu.name}. ${neu.text}.`));const q=el('button','',euro(neu.preis));q.disabled=K.konto<neu.preis;q.onclick=()=>{const s=baueAus(K,k);if(!s)return;this.sichern();this.zentrale();spiel.ruf(s.name+'!',2,1);Ton.jubel?.(1,2.5);Regal.gib({haus1:'haus',haus2:'villa',auto2:'bus',halle1:'halle',halle2:'arena'}[k+b[k]]||'');if(k==='halle'&&b.halle>1){K.m.turnier.name=`${spiel.haupt.spitz||spiel.haupt.name} Open`.slice(0,26);this.sichern();this.zentrale();$('eigenbox').scrollIntoView({block:'center',behavior:ruhig?'auto':'smooth'})}};d.append(a,q)}
      else{a.append(el('p','naechste','Mehr geht nicht, das ist das Beste!'));d.append(a)}return d}));
    this.eigenbox();Zuhause.male();document.fonts?.ready.then(()=>Zuhause.male())},
  // Dein Turnier einrichten
  eigenbox(){
    const K=this.K,e=eigenes(K),B=$('eigenbox');B.hidden=!e;if(!e)return;const i=el('input');i.type='text';i.maxLength=26;i.value=e.name;i.id='eigenname';i.autocomplete='off';
    i.oninput=()=>{e.name=i.value.trim()||'Dein Turnier';this.sichern();this.eigenSetzen();Zuhause.male()};
    const wahl=(L,k,n,mach)=>{const d=el('div',k==='h'?'farben':'wahl');d.setAttribute('role','radiogroup');d.setAttribute('aria-label',n);for(const[v,t]of L){const b=el('button','',k==='h'?null:t);b.setAttribute('role','radio');b.setAttribute('aria-checked',e[k]===v);if(k==='h'){b.style.background=`hsl(${v} 72% 45%)`;b.setAttribute('aria-label',t);b.title=t}b.onclick=()=>{e[k]=v;this.sichern();this.eigenSetzen();for(const x of d.children)x.setAttribute('aria-checked',x===b);Zuhause.male();mach?.();Ton.klick()};d.append(b)}return d};
    const rt=el('p','klein'),zeig=()=>rt.textContent=e.regel?REGELN[e.regel].text.replace(/^Sonderregel [^:]*: /,''):'Ganz normal: Jedes Leg startet bei 501.';zeig();
    const l=el('label','','Name');l.htmlFor='eigenname';const S=e.sieger.map(s=>el('li','',`${s.jahr}: ${s.du?spiel.haupt.name+' (du!)':s.n}`));
    B.replaceChildren(el('h3','','Dein Turnier'),el('p','klein',`Jeden September, 32 Spieler, ${euro(EVENTS.eigen.geld.at(-1))} für den Sieger. Als Gastgeber bist du immer dabei und bekommst nächstes Mal ${euro(EINTRITT(K))} Eintrittsgeld.`),l,i,el('p','ueber','Farbe der Arena'),wahl(EIGENFARBEN,'h','Farbe der Arena'),el('p','ueber','Regel'),wahl([['','501 normal'],...['301','701','doppel','blitz'].map(r=>[r,REGELN[r].name])],'regel','Regel',zeig),rt,...(S.length?[el('p','ueber','Bisherige Sieger'),el('ul','')]:[]));if(S.length)B.lastElementChild.append(...S)},
  sponsoren(){const K=this.K,M=K.m,z=(s,i,neu)=>{const d=el('div','ware'),a=el('div');a.append(el('strong','',s.n),el('p','',`${euro(s.monat)} im Monat, ${neu?'':'noch '}${s.monate} ${s.monate===1?'Monat':'Monate'}`),el('p','klein',s.siege>=s.ziel?`Ziel erreicht: ${euro(s.bonus)} Bonus`:`Bonus ${euro(s.bonus)} bei ${s.ziel} Siegen`+(neu?'':`, bisher ${s.siege}`)));d.append(a);if(neu){const b=el('button','','Unterschreiben');b.disabled=M.sponsoren.length>=2;b.onclick=()=>{nimmSponsor(K,i);this.sichern();this.zentrale();Ton.klick()};d.append(b)}return d};
    $('vertraege').replaceChildren(el('h3','','Deine Verträge, höchstens zwei'),...(M.sponsoren.length?M.sponsoren.map((s,i)=>z(s,i)):[el('p','klein','Noch kein Sponsor.')]),el('h3','','Angebote'),...(M.angebote.length?M.angebote.map((s,i)=>z(s,i,1)):[el('p','klein',K.spiele?'Gerade keine. Schau nächsten Monat wieder rein.':'Spiel erst mal ein Turnier, dann werden Firmen auf dich aufmerksam.')]))},
  // Vor dem ersten Match geht es zurück zur Auswahl. Die Auslosung bleibt für diesen Monat liegen, damit man sie nicht neu würfeln kann.
  ablage(){const K=this.K,z=`${K.jahr}-${K.termin}`;if(K.ablage?.z!==z)K.ablage={z,t:{}};return K.ablage},
  zurueck(){const K=this.K,T=K.turnier;if(!T||T.erg.length)return;this.ablage().t[T.ev]=T;K.m.wochen+=KOSTEN[T.ev];K.turnier=null;this.teil='kalender';this.sichern();this.zentrale();Ton.klick()},
  // Ein Monat geht zu Ende: Die Welt spielt weiter, und morgen steht es in der Zeitung
  monatWeiter(){const K=this.K,vor=merkeMonat(K);monatsende(K);const j=terminWeiter(K);macheZeitung(K,vor,spiel.haupt.name);return j},
  auslassen(){this.monatWeiter();this.sichern();this.zentrale()},
  // Rest des Turniers ausspielen und Preisgeld verteilen, genau einmal
  abschliessen(){const K=this.K,T=K.turnier;if(T.zus)return;const z=meinAbschluss(K,T);if(z.karte)rivaleSteigtAuf(K);this.sichern();if(z.titel)Regal.pokal({ev:T.ev,jahr:K.jahr,ort:T.ort});if(z.titel&&K.m.krank)Regal.gib('krank');Regal.ausKarriere(K)},
  // ----- Turnier -----
  turnier(){
    const K=this.K,T=K.turnier;if(!T)return this.zentrale();this.eigenSetzen();const E=EVENTS[T.ev],P=id=>id?T.leute[id].n:spiel.prof.name;
    if(THEMA!==E.halle||E.halle==='kneipe')spiel.setzHalle(E.halle,T.ort);spiel.auftrag=null;spiel.zeig('turnier');
    $('ttitel').textContent=T.ort||E.name;
    this.los=null;const aus=T.raus||T.fertig;if(aus)this.abschliessen();
    $('runden').replaceChildren(...[...Array(E.rund)].map((_,i)=>{const gespielt=i<T.erg.length,m=gespielt&&T.erg[i].find(m=>m[0]===0||m[1]===0),d=el('li',m?(sieger(m)===0?'sieg':'weg'):i===T.runde&&!aus?'jetzt':'',rundenName(T.ev,i));return d}));
    const o=meinGegner(T),B=$('naechstes');B.replaceChildren();
    if(!aus&&o){if(T.ang?.r!==T.runde){T.ang={r:T.runde,ja:Math.random()<.07};this.sichern()}const ang=T.ang.ja,f=format(T.ev,T.runde,K.laenge),w=K.welt.find(p=>p.id===o),li=w&&liste(K).findIndex(p=>p.id===o)+1;
      B.append(el('p','klein',`${rundenName(T.ev,T.runde)}, ${formatText(f)}`),el('h3','',`${spiel.prof.name} gegen ${P(o)}`),el('p','',(K.m.rivale===P(o)?'Dein Rivale! ':'')+(K.m.talent?.n===P(o)?`Junges Talent, erst ${talentAlter(K)} Jahre alt! `:'')+(w?`Nummer ${li} der Welt`:K.m.talent?.n===P(o)?'':'Ein starker Spieler aus der Gegend')));const du=K.m.duelle[P(o)];if(du)B.append(el('p','klein',`Eure bisherigen Duelle: ${du.du} zu ${du.er}`));B.append(el('p','klein',`${P(o)} ist ${CHARAKTER[charakterVon(P(o))].name}. Deine Energie: ${Math.round(K.m.energie)} %${K.m.energie<50?', deine Hand wird unruhiger':''}`));
      const regel=REGELN[sonderregel(K,T.ev)],ub=ueberraschung(K,T),bonus=ub?.bonus?Math.round(ub.bonus*bonusVon(T.ev)):0,dr=Math.round((1-K.m.druck)*100);this.sichern();
      const TV=verteidigt(K,T.ev);if(TV)B.append(el('p','regel',`Du bist Titelverteidiger! Holst du den Titel wieder, gibt es ${euro(Math.round(E.geld.at(-1)/2))} extra.`));
      if(regel)B.append(el('p','regel',regel.text));if(ub)B.append(el('p','regel',ub.t+(bonus?` Gewinnst du, bekommst du ${euro(bonus)} extra.`:'')));
      if(Math.abs(dr)>7)B.append(el('p','klein',dr>0?`Du gewinnst oft, deshalb haben sich deine Gegner besser vorbereitet: Sie zielen bis zu ${dr} % genauer.`:'Du hattest zuletzt Pech, deshalb zielen deine Gegner etwas schlechter.'));
      if(ang)B.append(el('p','','Dein Gegner ist heute angeschlagen und wirft etwas schlechter.'));if(K.m.krank)B.append(el('p','',`Du bist angeschlagen (${KRANK[K.m.krank.art].name}), deine Hand ist ${Math.round(krankFaktor(K)*100)} % unruhiger.`));
      const g={...aussehen(o,P(o)),streu:gegnerStreu(K,T.leute[o].s,T.ev)*(ang?1.14:1)*(ub?.gegner||1)},wo=MC.text(T.ev,rundenName(T.ev,T.runde),T.ort);
      const los=ohne=>{spiel.auftrag={karriere:1,wer:TV?'the defending champion':T.ev==='eigen'?'your host':wmTitel(K)?'a world champion':'',show:!!E.gross||T.runde===E.rund-1,werte:spielWerte(K),rivale:K.m.rivale===P(o),talent:K.m.talent?.n===P(o),charakter:charakterVon(P(o)),satz:spruchFuer(K,P(o),T.ev,T.runde===E.rund-1),halle:E.halle,ort:T.ort,...f,regel,regelText:regel?.text,hand2:ub?.hand,bonus,plusEnergie:ub?.energie,stufe:K.stufe,gegner:g,text:wo,sprich:wo};spiel.losMatch(ohne)};
      const a=el('button','haupt','Zum Walk-On'),b=el('button','','Direkt ans Oche'),c=el('button','still','Hauptmenü');this.los=los;a.onclick=()=>los();b.onclick=()=>los(1);c.onclick=()=>spiel.menue();const k=el('div','knoepfe');k.append(a,b);if(!T.erg.length){const z=el('button','','Anderes Turnier wählen');z.onclick=()=>this.zurueck();k.append(z)}k.append(c);B.append(k)}
    else{const z=T.zus,c=champion(T);
      B.append(el('h3','',z.karte?'Du hast die Tourkarte!':z.wm?'Du bist bei der WM dabei!':z.titel?(T.ev==='wm'?'Du bist Weltmeister!':'Turniersieg!'):quali(T.ev)?'Diesmal hat es nicht gereicht':T.ev==='liga'&&T.siege<1?'Ausgeschieden':`Ausgeschieden nach ${T.siege} ${T.siege===1?'Sieg':'Siegen'}`));
      if(c)B.append(el('p','',`${T.ort||E.name} gewinnt: ${P(c)}`));B.append(el('p','',z.geld?`Dein Preisgeld: ${euro(z.geld)}`:quali(T.ev)?'Hier geht es nur um den Startplatz.':'Diesmal kein Preisgeld.'));
      if(z.verteidigt)B.append(el('p','regel',`Titel verteidigt! Dafür gibt es ${euro(z.verteidigt)} extra.`));if(z.slam)B.append(el('p','regel',`GRAND SLAM! Du hast alle fünf Majors ${K.jahr} gewonnen und bekommst ${euro(z.slam)} extra. Bei dir zu Hause weht jetzt die Grand-Slam-Fahne.`));if(z.statue)B.append(el('p','regel','Fünfmal Weltmeister! Deine Stadt stellt dir eine Statue auf. Schau unter „Zuhause“ nach.'));
      if(z.wild)B.append(el('p','regel','Du bekommst eine Wildcard! Damit darfst du beim nächsten Major mitspielen: Masters, Matchplay oder Grand Prix.'));const a=el('button','haupt','Weiter im Kalender');a.onclick=()=>{const j=this.monatWeiter();this.teil='kalender';this.sichern();this.zentrale();if(j==='jahr')spiel.ruf(`Neue Saison ${K.jahr}`,2)};const k=el('div','knoepfe');k.append(a);B.append(k)}
    // Tabelle oder Ergebnisse
    const Q=$('tergeb');Q.replaceChildren();
    if(T.ev==='liga'){const t=el('table'),k=t.insertRow();['','Spiele','Punkte','Legs'].forEach(x=>k.append(el('th','',x)));ligaTabelle(T).forEach((p,i)=>{const r=t.insertRow();if(!p.id)r.className='ich';if(i===3)r.classList.add('strich');[`${i+1}. ${P(p.id)}`,p.sp,p.pkt,(p.diff>0?'+':'')+p.diff].forEach(x=>r.append(el('td','',x)))});Q.append(el('h3','','Tabelle'),t)}
    for(let i=T.erg.length-1;i>=0;i--){if(T.ev==='liga'&&i<T.erg.length-2)break;Q.append(el('h3','',rundenName(T.ev,i)));const u=el('ul','ergebnisse');for(const m of [...T.erg[i]].sort((a,b)=>(b[0]===0||b[1]===0)-(a[0]===0||a[1]===0))){const l=el('li',m[0]===0||m[1]===0?'ich':'');l.append(el(m[2]>m[3]?'b':'span','',P(m[0])),el('i','',`${m[2]}:${m[3]}`),el(m[3]>m[2]?'b':'span','',P(m[1])));u.append(l)}Q.append(u)}
    if(!T.erg.length&&T.ev!=='liga'){Q.append(el('h3','','Im Feld'));const u=el('ul','ergebnisse');for(const[a,b]of paare(T).slice(0,16)){const l=el('li',!a||!b?'ich':'');l.append(el('span','',P(a)),el('i','','–'),el('span','',P(b)));u.append(l)}Q.append(u)}
  },
  nachMatch(m){
    {const K=this.K,A=spiel.auftrag,s=m.sieger===0;anpassen(K,s,m.stat[s?1:0].legs===0);if(s&&A.regel?.blitz)Regal.gib('blitz');
      if(A.extra){if(A.extra==='finale')Story.schluss(A.gegner.name,s);if(A.extra==='finale'&&s){Regal.gib('rivale');Regal.gib('rechnung')}const text=extraErgebnis(K,s);K.spiele++;if(s){K.siege++;if(A.extra==='goliath')Regal.gib('goliath');if(K.m.extraSiege>=3)Regal.gib('extra')}this.sichern();$('ergtitel').textContent=s?`${EXTRA[A.extra].name}: gewonnen!`:`${EXTRA[A.extra].name}: verloren`;$('ergtext').textContent=`${m.legs[0]}:${m.legs[1]} gegen ${A.gegner.name}. ${text}`;Ziele.zeig('nahbox');return}}
    const K=this.K,T=K.turnier,A=spiel.auftrag,sieg=m.sieger===0,r=rundenName(T.ev,T.runde),liga=T.ev==='liga'&&T.runde<7,mein=A.saetze>1?m.sets:m.saetze===1&&m.sieger>=0?m.legs:m.sets;
    const gid=meinGegner(T),duell=nachDuell(K,T,gid,sieg);rundeSpielen(K,T,[...mein]);K.spiele++;if(sieg)K.siege++;if(sieg&&A.bonus)K.konto+=A.bonus;if(sieg&&A.plusEnergie)K.m.energie=kl(K.m.energie+A.plusEnergie,0,100);this.sichern();
    $('ergtitel').textContent=sieg?`${r} gewonnen!`:liga?`${r} verloren`:!quali(T.ev)&&T.runde===EVENTS[T.ev].rund?'Zweiter Platz!':'Rausgeflogen';
    $('ergtext').textContent=`${mein[0]}:${mein[1]} gegen ${A.gegner.name}. `+(liga?`Du stehst auf Platz ${ligaTabelle(T).findIndex(p=>!p.id)+1} der Tabelle.`:'');if(sieg&&A.bonus)$('ergtext').textContent+=` Dazu gibt es ${euro(A.bonus)} extra.`;if(sieg&&A.plusEnergie)$('ergtext').textContent+=` Jetzt jubeln sie doch: ${A.plusEnergie} % Energie zurück!`;if(duell==='neu')$('ergtext').textContent+=` ${A.gegner.name} ist jetzt dein Rivale!`;
    if(T.raus){const runde=T.runde-1;this.abschliessen();if(!sieg)Ziele.niederlage(K,T,m,A,gid,runde);this.sichern()}else if(!T.fertig){Ziele.gegner(K,T);this.sichern()}
    Ziele.zeig('nahbox',T.zus?0:Ziele.sicher(T));
  }
};
