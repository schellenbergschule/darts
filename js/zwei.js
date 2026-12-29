// Zu zweit an einem Gerät: zwei eigene Spieler, beide laufen ein, abwechselnd werfen.
const HAENDE=[['ruhig','Ruhige Hand',.62],['normal','Normal',.9],['zittrig','Zittrige Hand',1.2]];
const DUELL={leg:{name:'1 Leg',text:'Schnelles Duell',saetze:1,legs:1},drei:{name:'3 Gewinnlegs',text:'Etwa wie in der Kneipe',saetze:1,legs:3},satz2:{name:'2 Gewinnsätze',text:'Ein richtiges Match',saetze:2,legs:3},satz3:{name:'3 Gewinnsätze',text:'Wie eine WM-Runde',saetze:3,legs:3}};
const ORTE=[['wm','Ally Pally'],['kneipe','Kneipe'],['liga','Premier League'],['tour','Profi-Tour'],['matchplay','Matchplay'],['grandprix','Grand Prix'],['masters','Masters'],['regio','Regionalhalle'],['quali','Qualifikation']];
const START2={name:'Sam Beispiel',spitz:'Blitz',haut:2,haar:0,frisur:'kappe',shirt:'#1f8fe0',shirt2:'#f4f4f0',muster:'halb',flight:'#1f8fe0',song:'rausch',start:0,flightM:'halb',flightB:'#f4f4f0',flightC:'#f6d743',gross:180,dick:100,barrel:'flach'};
const Zwei={
  // Spieler 2 ist ein Gast oder jemand anderes, der hier angemeldet ist
  laden(){this.o=lies('zwei',{ort:'wm',lang:'drei',walk:true,hand:['normal','normal'],stand:[0,0],namen:'',mit:''});this.gast=lies('spieler2',START2);this.partner()},
  partner(){const k=Konten.liste.find(k=>k.id===this.o.mit&&k.id!==KONTO);if(!k)this.o.mit='';this.p2=k?Konten.profil(k.id):this.gast;if(k&&this.p2.song==='eigen')this.p2.song='welle'},
  sichern(){merke('zwei',this.o)},
  namen(){return spiel.haupt.name+'|'+this.p2.name},
  oeffnen(){
    this.partner();
    const o=this.o;if(o.namen!==this.namen()){o.namen=this.namen();o.stand=[0,0];this.sichern()}
    spiel.menue();spiel.zeig('zwei');
    const wahl=(id,L,ist,setz,karte)=>{const b=$(id);b.replaceChildren(...L.map(([k,n,t])=>{const e=el('button');e.type='button';e.setAttribute('role','radio');e.setAttribute('aria-checked',ist()===k);if(karte)e.append(el('b','',n),el('span','',t));else e.textContent=n;e.onclick=()=>{setz(k);this.sichern();[...b.children].forEach((x,i)=>x.setAttribute('aria-checked',ist()===L[i][0]));Ton.klick()};return e}))};
    const A=Konten.liste.filter(k=>k.id!==KONTO);$('zmitfeld').hidden=!A.length;$('zed1').hidden=!!o.mit;
    $('zname0').textContent=spiel.haupt.name;$('zname1').textContent=this.p2.name;$('zstand').textContent=o.stand[0]+o.stand[1]?`Stand: ${o.stand[0]} zu ${o.stand[1]}`:'Noch kein Duell gespielt';
    wahl('zmit',[['','Gast'],...A.map(k=>[k.id,k.name])],()=>o.mit,k=>{o.mit=k;this.sichern();setTimeout(()=>this.oeffnen())});
    for(const i of[0,1])wahl('zhand'+i,HAENDE,()=>o.hand[i],k=>o.hand[i]=k);
    wahl('zlang',Object.entries(DUELL).map(([k,v])=>[k,v.name,v.text]),()=>o.lang,k=>o.lang=k,1);wahl('zort',ORTE,()=>o.ort,k=>o.ort=k);
    $('zwalk').checked=o.walk;$('zwalk').onchange=()=>{o.walk=$('zwalk').checked;this.sichern()}},
  aendern(i){this.edit=i+1;if(i)editor(this.gast,'spieler2',START2);else editor(spiel.haupt,'profil',START);$('edtitel').textContent=i?'Spieler 2':'Dein Spieler';spiel.zeig('editor')},
  seite(i){// wer gerade vor der Kamera steht
    const P=[spiel.haupt,this.p2];spiel.prof=P[i];spiel.gegner=P[1-i];Ton.start=P[i].start},
  start(revanche){
    const o=this.o,l=DUELL[o.lang]||DUELL.drei,ort=ORTE.find(x=>x[0]===o.ort)||ORTE[0];spiel.weg();spiel.zeig('');Ton.ac();
    this.erst=revanche?this.erst^1:0;this.laeufer=0;this.laune=[25,25];
    const text=ort[0]==='wm'?'A duel at the Ally Pally!':ort[0]==='kneipe'?'A duel at the pub!':`A duel at ${MC.ev[ort[0]]||'the darts arena'}!`;
    spiel.auftrag={zwei:1,halle:ort[0],ort:ort[0]==='kneipe'?'Zum goldenen Anker':'',saetze:l.saetze,legs:l.legs,stufe:'mittel',hand:o.hand.map(h=>(HAENDE.find(x=>x[0]===h)||HAENDE[1])[2]),text,sprich:text};
    o.walk?this.lauf():this.match()},
  lauf(){this.seite(this.laeufer);const A=spiel.auftrag;A.allein=this.laeufer===0;spiel.setzHalle(A.halle,A.ort);spiel.szene=new WalkOn(spiel);spiel.ruf(`${spiel.prof.name} macht sich bereit`,2)},
  nachWalk(laune){this.laune[this.laeufer]=laune;spiel.weg();if(++this.laeufer<2)this.lauf();else this.match()},
  match(){this.seite(0);const A=spiel.auftrag;spiel.setzHalle(A.halle,A.ort);Ton.publikum(H.kneipe?.07:.16*Math.max(.4,H.voll));spiel.szene=new Oche(spiel,{saetze:A.saetze,legs:A.legs,stufe:A.stufe,stimmung:0});spiel.szene.ausbullen(this.erst)},
  ende(m){
    const o=this.o,s=m.sieger,P=[spiel.haupt,this.p2],A=spiel.auftrag;o.stand[s]++;this.sichern();spiel.weg();Regal.gib('duell');
    const w=[A.saetze>1?m.sets[s]:m.legs[s],A.saetze>1?m.sets[1-s]:m.legs[1-s]];
    $('ergtitel').textContent=`${P[s].name} gewinnt!`;$('ergtext').textContent=`${w[0]}:${w[1]} ${A.saetze>1?'Sätze':'Legs'}. Stand zwischen euch: ${P[0].name} ${o.stand[0]}, ${P[1].name} ${o.stand[1]}.`;$('nochmal').textContent='Revanche';$('ergmenue').hidden=false;
    spiel.ergTabelle(m,P[0].name,P[1].name);this.seite(s);spiel.setzHalle(A.halle,A.ort);
    spiel.szene=new Siegerehrung(spiel,{ev:A.halle,titel:'',geld:0,jahr:0,duell:`Stand: ${o.stand[0]} zu ${o.stand[1]}`},()=>{spiel.weg();spiel.zeig('ergebnis');Ton.publikum(.1,1);Ton.spiel(P[s].song,1)})}
};
