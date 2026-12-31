// Was als Nächstes lockt: der nächste Gegner nach einem Sieg, die Geschichte einer Niederlage und Ziele, die fast geschafft sind.
const mehr=(n,a,b)=>`${n} ${n===1?a:b}`;
// Liste aller Ziele mit Fortschritt von 0 bis 1. sicher = Preisgeld, das im laufenden Turnier schon feststeht
function alleZiele(K,b,sicher=0){
  const Z=[],m=K.m,E=b.erfolge||{},geld=K.geld+sicher,L=liste({...K,geld}),i=L.findIndex(p=>p.du),best=K.best,lohn=id=>Lohn.von(id)?`, dann gehört dir: ${Lohn.text(Lohn.von(id))}`:'';
  const z=(id,q,text)=>{if(q<1)Z.push({id,q:Math.max(0,q),text})};
  if(i>0&&geld>0){const p=L[i-1],fehlt=p.g-geld+1;z('rang',Math.min(.93,geld/(p.g+1)),`Noch ${euro(fehlt)} Preisgeld bis Platz ${i}, vorbei an ${p.n}`);
    for(const[r,t]of[[64,'zu den Top 64 und direkt zur WM'],[32,'zu den Top 32 und allen Majors'],[8,'zu den besten acht der Welt']])if(i+1>r){const q=L[r-1].g+1;if(i+1-r>1)z('top'+r,geld/q*.98,`Noch ${euro(q-geld)} Preisgeld bis ${t}`);break}}
  if((best.kneipe||0)<2&&best.regio==null)z('halb',(best.kneipe||0)/2,'Komm in der Kneipe ins Halbfinale, dann öffnet das regionale Turnier');
  else if(!hatKarte(K)&&!E.karte)(best.regio||0)<1?z('regio1',.5,'Ein Sieg beim regionalen Turnier, dann darfst du um die Tourkarte spielen'):z('karte',(1+(best.karte||0))/4,'Drei Siege in der Qualifikation, dann hast du die Tourkarte und bist Profi');
  if(!E.s180x10&&b.s180>0)z('s180',b.s180/10,`Noch ${mehr(10-b.s180,'180er','180er')} bis zum Erfolg „Dauerfeuer“${lohn('s180x10')}`);
  const f=E.f100?(E.f170?0:170):100;if(f&&b.finish)z('finish',b.finish/f*.9,`Dein höchstes Finish ist ${b.finish}. Checke ${f===170?'170':'100 oder mehr'} aus${lohn('f'+f)}`);
  const s=[60,80,100].find(x=>!E['a'+x]);if(s&&b.schnitt)z('schnitt',b.schnitt/s*.95,`Dein bester Schnitt ist ${b.schnitt.toFixed(1).replace('.',',')}. Schaffst du ${s} in einem Match?`);
  if(!E.extra&&m.extraSiege)z('extra',m.extraSiege/3,`Noch ${mehr(3-m.extraSiege,'besonderes Match','besondere Matches')} gewinnen bis zum nächsten Erfolg`);
  for(const x of m.sponsoren)if(x.siege<x.ziel)z('sponsor',x.siege/x.ziel,`Noch ${mehr(x.ziel-x.siege,'Sieg','Siege')} bis zu ${euro(x.bonus)} Bonus von ${x.n}`);
  const kauf=[DARTS[m.darts+1],...Object.keys(BESITZ).map(k=>BESITZ[k].stufen[m.besitz[k]+1])].filter(x=>x&&x.preis>K.konto).sort((a,c)=>a.preis-c.preis)[0];if(kauf)z('kauf',K.konto/kauf.preis,`Noch ${euro(kauf.preis-K.konto)}, dann kannst du „${kauf.name}“ kaufen`);
  const w=wmTitel(K);if(w)z('statue',w/STATUE,`Noch ${mehr(STATUE-w,'WM-Titel','WM-Titel')} bis zu deiner Statue`);
  const g=slamStand(K).length;if(g&&MAJORS.every(e=>slamStand(K).includes(e)||TERMINE.findIndex(t=>t.e.includes(e))>=K.termin))z('slam',g/5,`Grand Slam: ${g} von 5 Majors hast du dieses Jahr schon`);
  return Z.sort((a,c)=>c.q-a.q)}
// Zwei davon zeigen: das nächste und eines, das nach jedem Match wechselt
function naheZiele(K,b,sicher){const Z=alleZiele(K,b,sicher),A=Z.slice(1),G=A.filter(z=>z.q>=.3),R=G.length?G:A.slice(0,1),n=Math.min(4,R.length);return[Z[0],R[n?K.spiele%n:0]].filter(Boolean)}
const Ziele={
  zeig(box,sicher=0){const Z=naheZiele(Karriere.K,spiel.bilanz,sicher),B=$(box);B.hidden=!Z.length;B.replaceChildren(el('h3','',Z.length&&Z[0].q>=.5?'Fast geschafft':'Dein nächstes Ziel'),...Z.map(z=>{const d=el('div','nahziel'),l=el('i','leiste'),f=el('i');f.style.width=Math.max(4,Math.min(97,z.q*100))+'%';l.append(f);d.append(el('p','',z.text),l);return d}))},
  weg(){$('lockt').hidden=$('nahbox').hidden=true;$('ergebnis').classList.remove('karr');$('nochmal').className='haupt'},
  // Wie viele Siege fehlen noch?
  strecke(T){const n=EVENTS[T.ev].rund-T.runde;if(T.ev==='liga')return T.runde<7?`Noch ${mehr(7-T.runde,'Spieltag','Spieltage')}, die besten vier kommen ins Halbfinale`:n===1?'Nur noch ein Sieg bis zum Pokal!':'Noch 2 Siege bis zum Pokal!';const wo=T.ev==='karte'?'zur Tourkarte':T.ev==='wmq'?'zur WM':'zum Pokal';return n===1?`Nur noch ein Sieg bis ${wo}!`:`Noch ${n} Siege bis ${wo}`},
  // Preisgeld, das nach n Siegen sicher ist
  sicher(T,n=T.siege){const E=EVENTS[T.ev];return E.welt&&T.ev!=='liga'?E.geld[n]||0:0},
  // Nach einem Sieg: der nächste Gegner steht schon da
  gegner(K,T){
    const o=meinGegner(T);if(!o)return;const p=T.leute[o],g=aussehen(o,p.n),B=$('lockt'),w=K.welt.find(x=>x.id===o),d=K.m.duelle[p.n],r=rundenName(T.ev,T.runde),finale=T.runde===EVENTS[T.ev].rund-1,satz=spruchFuer(K,p.n,T.ev,finale),ub=ueberraschung(K,T);
    const c=el('canvas'),t=el('div'),z=[];c.setAttribute('role','img');c.setAttribute('aria-label',p.n);this.bild(c,g,charakterVon(p.n),EVENTS[T.ev].halle);
    if(K.m.rivale===p.n)z.push('Dein Rivale!');else if(K.m.talent?.n===p.n)z.push('Das junge Talent!');if(w)z.push(`Nummer ${liste(K).findIndex(x=>x.id===o)+1} der Welt.`);
    if(d)z.push(d.du===d.er?`Zwischen euch steht es ${d.du} zu ${d.er}. Jetzt fällt die Entscheidung!`:d.er>d.du?`Zwischen euch steht es ${d.du} zu ${d.er}. Zeit für die Revanche!`:`Zwischen euch steht es ${d.du} zu ${d.er}.`);
    t.append(el('span','klein',`Als Nächstes: ${r}`),el('strong','',p.n),el('p','',/^\(/.test(satz)?satz.slice(1,-1).replace(/^./,x=>x.toUpperCase())+'.':`„${satz}“`));if(z.length)t.append(el('p','',z.join(' ')));if(ub)t.append(el('p','regel',ub.t.replace(/ %/g,'\u00a0%')));
    const s=this.sicher(T),n=this.sicher(T,T.siege+1),r1=rang({...K,geld:K.geld+s}),r2=rang({...K,geld:K.geld+n});t.append(el('p','strecke',this.strecke(T)));if(n>s)t.append(el('p','klein',r2<r1?`Gewinnst du, kletterst du etwa auf Platz ${r2} der Welt.`:`Gewinnst du, hast du schon ${euro(n)} Preisgeld sicher.`));
    const a=el('button','haupt','Nächstes Match');a.id='gleichweiter';a.onclick=()=>{Karriere.turnier();Karriere.los?.()};t.append(a);B.replaceChildren(c,t);B.hidden=false;B.className='';$('nochmal').className=''},
  bild(c,g,char,halle){const S=2;c.width=170*S;c.height=230*S;const q=c.getContext('2d');q.scale(S,S);const h=HALLEN[halle]?.h??146,v=q.createRadialGradient(85,90,10,85,120,150);v.addColorStop(0,`hsl(${h} 60% 40%)`);v.addColorStop(1,`hsl(${h} 60% 10%)`);q.fillStyle=v;q.fillRect(0,0,170,230);q.save();q.globalAlpha=.3;maleScheibe(q,85,90,74/225,false);q.restore();figur(q,85,300,146,{...kleid2(g),arme:HALTUNG[char](0)})},
  // Nach einer Niederlage: wie knapp es war, was der Gegner daraus gemacht hat und ob es eine Revanche gibt
  niederlage(K,T,m,A,gid,runde){
    const satz=A.saetze>1,ab=satz?m.sets[1]-m.sets[0]:m.legs[1]-m.legs[0],rest=m.rest[0],n=T.leute[gid].n,E=EVENTS[T.ev],B=$('lockt'),z=[];
    const kopf=ab===1&&rest<=60?`So knapp! Dir haben nur noch ${rest} Punkte gefehlt.`:ab===1?`So knapp! Nur ein ${satz?'Satz':'Leg'} hat gefehlt.`:runde===E.rund-1?'Bis ins letzte Match, stark!':rest<=60?`Im letzten Leg haben dir nur noch ${rest} Punkte gefehlt.`:'Heute war mehr nicht drin. Beim nächsten Mal!';
    if(quali(T.ev)){if(runde===E.rund-1)z.push(`Ein einziger Sieg hat ${T.ev==='karte'?'zur Tourkarte':'zur WM'} gefehlt.`)}
    else if(champion(T)===gid)z.push(runde===E.rund-1?'Ein einziger Sieg hat zum Pokal gefehlt.':`${n} hat danach das ganze Turnier gewonnen. Nur am Turniersieger bist du gescheitert!`);
    else if(T.ev!=='liga'){const i=T.erg.findIndex((R,x)=>x>runde&&R.some(q=>(q[0]===gid||q[1]===gid)&&sieger(q)!==gid)),r=i>0?rundenName(T.ev,i):'';if(['Finale','Halbfinale'].includes(r))z.push(`${n} kam danach noch bis ins ${r}.`)}
    if(ab===1||K.m.rivale===n||runde===E.rund-1)if(gibRevanche(K,gid,n,T.leute[gid].s))z.push(`${n} gibt dir nächsten Monat eine Revanche!`);
    B.replaceChildren(el('div','')),B.firstChild.append(el('strong','',kopf),...z.map(x=>el('p','',x)));B.hidden=false;B.className='knapp';$('nochmal').textContent='Weiter'}
};
if(typeof module!=='undefined')module.exports={alleZiele,naheZiele};
