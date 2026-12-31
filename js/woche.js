// Die Einführungswoche: Gerda, die Wirtin der ersten Kneipe, zeigt sieben Tage lang alles, was man wissen muss.
const GERDA={name:'Gerda',spitz:'Die Wirtin',haut:0,haar:4,frisur:'lang',shirt:'#8c1d2f',shirt2:'#f6d743',muster:'halb',gross:170,dick:112,streu:30};
const wurf=L=>L.map(([n,m])=>({n,m,v:n*m}));
const TAGE=[
 {tag:'Montag',name:'Der erste Wurf',knopf:'Sechs Darts werfen',text:'Schön, dass du da bist! Ich bin Gerda, mir gehört die Kneipe. So wirfst du: gedrückt halten, zielen und warten, bis der Ring klein und grün wird. Dann loslassen! Ziel auf die 20 ganz oben.',
  uebung:{art:'warm',ziele:wurf([[20,1],[20,1],[20,1],[20,1],[20,1],[20,1]])}},
 {tag:'Dienstag',name:'Viele Punkte',knopf:'Dreifach-20 üben',text:'Heute geht es um Punkte. Der schmale Ring in der Mitte zählt dreifach. Dreifach-20 sind 60 Punkte, mehr gibt kein Feld. Triffst du sie dreimal, sind das 180!',
  uebung:{art:'score',ziele:wurf([[20,3],[20,3],[20,3],[20,3],[20,3],[20,3]])}},
 {tag:'Mittwoch',name:'Dein Kalender',knopf:'Zeig mir den Kalender',text:'Ein Dartsspieler wirft nicht nur, er plant auch. Komm, ich zeige dir, wie dein Jahr funktioniert.',
  tour:[['kalender','#termine','Hier stehen die Turniere. Du fängst in meiner Kneipe an. Gewinnst du genug, öffnen sich die größeren.'],['kalender','#kstatus','Jeden Monat hast du vier freie Wochen. Ein Turnier kostet eine bis drei davon. Hier siehst du auch dein Geld und deine Energie.'],['training','#werte','Übrige Wochen steckst du ins Training. Dann werden deine Würfe genauer und deine Hand bleibt ruhiger.'],['training','#ruhe','Vergiss das Ausruhen nicht! Unter 50 % Energie zittert deine Hand mehr.'],['kalender','#zeitung','Und das ist unsere Zeitung. Jeden Monat gibt es eine neue. Vielleicht stehst du bald auf der Titelseite!']]},
 {tag:'Donnerstag',name:'Das Doppel',knopf:'Doppel üben',text:'Jetzt das Wichtigste: Ein Leg startet bei 501, und du musst genau auf 0 kommen. Der letzte Dart muss ein Doppel sein, das ist der schmale Ring ganz außen. Hast du noch 40, triffst du also die Doppel-20.',
  uebung:{art:'doppel',ziele:wurf([[20,2],[20,2],[16,2],[16,2],[10,2],[10,2]])}},
 {tag:'Freitag',name:'Geld und Träume',knopf:'Zeig mir alles',text:'Mit dem Preisgeld kannst du dir einiges leisten. Ich zeige dir, was sich lohnt und wovon du träumen darfst.',
  tour:[['laden','#waren','Hier kaufst du bessere Darts und holst dir einen Trainer. Bessere Darts machen deine Hand ruhiger. Spar zuerst auf die Wolfram 80!'],['zuhause','#reich','So wohnst du jetzt. Später kannst du dir ein Haus, einen Tourbus und sogar eine eigene Arena bauen.'],['sponsoren','#vertraege','Sponsoren zahlen dir jeden Monat Geld. Sie melden sich, sobald du ein Turnier gespielt hast.'],['kalender','#rivale','Wer dich zweimal schlägt, wird dein Rivale. Dann wird es spannend!'],['kalender','#ziele','Und das sind deine großen Ziele. Ganz am Ende wartet die Darts-WM.']]},
 {tag:'Samstag',name:'Der große Traum',knopf:'Einschlafen und träumen',text:'Schlaf gut! Vielleicht träumst du ja vom Ally Pally. Lauf nach vorne zur Bühne, klatsch die Fans ab und jubel ihnen zu. Je besser die Stimmung, desto ruhiger ist deine Hand im ersten Leg.'},
 {tag:'Sonntag',name:'Das Testmatch',knopf:'Gegen Gerda spielen',text:'Zeit für ein richtiges Match, du gegen mich! Wir spielen nur ein kurzes Leg von 301. Zuerst wirft jeder aufs Bullseye, wer näher dran ist, beginnt. Und denk an den Schluck: Einmal pro Leg macht er deine Hand für drei Darts viel ruhiger.'}];
const WOCHENLOHN=100;
const Woche={
  fuehrt:false,
  start(K){K.m.woche=0;K.m.wocheText=''},
  // Der Bildschirm mit Gerda und den sieben Tagen
  zeig(){
    const K=Karriere.K,m=K.m,i=m.woche,T=TAGE[i],n=spiel.haupt.name;if(THEMA!=='kneipe')spiel.setzHalle('kneipe',KNEIPEN[0]);spiel.auftrag=null;spiel.zeig('woche');Ton.publikum(.03);
    $('wtitel').textContent=T?`${T.tag}: ${T.name}`:'Du bist bereit!';Ziele.bild($('wbild'),GERDA,T?'freundlich':'angeber','kneipe');
    $('wlob').textContent=m.wocheText||'';$('wlob').hidden=!m.wocheText;$('wtext').textContent=T?T.text:`Was für eine Woche, ${n}! Du kannst werfen, rechnen und planen. Hier sind ${euro(WOCHENLOHN)} von mir für den Anfang. Heute Abend ist Turnier in meiner Kneipe. Zeig allen, was du kannst!`;
    $('wtage').replaceChildren(...TAGE.map((t,x)=>{const l=el('li',x<i?'war':x===i?'jetzt':'');if(x===i)l.setAttribute('aria-current','step');l.append(el('b','',t.tag),el('span','',x<i?'geschafft':t.name));return l}));
    $('wlos').textContent=T?T.knopf:'Los geht’s, ab in die Karriere!';$('wlos').onclick=()=>{Ton.klick();T?this.tag(i):this.fertig(true)};$('wocheweg').hidden=!T;$('wocheweg').onclick=()=>{Ton.klick();this.fertig(false)}},
  geschafft(text){const m=Karriere.K.m;m.woche++;m.wocheText=text;Karriere.sichern();this.zeig()},
  fertig(alles){const K=Karriere.K;K.m.woche=null;K.m.wocheText='';if(alles){K.konto+=WOCHENLOHN;Regal.gib('woche')}Karriere.teil='kalender';Karriere.sichern();Karriere.zentrale()},
  tag(i){const T=TAGE[i];if(T.uebung)this.ueben(T.uebung);else if(T.tour)this.tour(T.tour);else if(i===5)this.traum();else this.match()},
  ueben(u){const S=spiel;S.weg();S.zeig('');Ton.ac();S.setzHalle('kneipe',KNEIPEN[0]);S.auftrag={karriere:1,uebung:1,werte:spielWerte(Karriere.K)};
    const U={art:u.art,ziele:u.ziele,n:0,summe:0,treffer:0,fertig:()=>{const t=U.treffer;S.weg();S.auftrag=null;this.geschafft(t>3?`${t} von ${u.ziele.length} getroffen! ${{warm:'Hast du heimlich geübt?',score:'Meine Stammgäste staunen!',doppel:'So gewinnt man Matches!'}[u.art]}`:t?`${t} von ${u.ziele.length} getroffen. Das kann sich sehen lassen!`:'Getroffen hast du noch nicht, aber das kommt. Jeder Profi hat so angefangen!')}};
    S.szene=new Oche(S,{saetze:1,legs:1,stufe:Karriere.K.stufe,stimmung:0,uebung:U})},
  // Führung durch die Reiter der Karriere: immer eine Stelle hervorheben
  tour(L){let i=0;const B=$('fuehrung'),weg=()=>document.querySelectorAll('.zeigmal').forEach(e=>e.classList.remove('zeigmal'));this.fuehrt=true;
    const schritt=()=>{weg();if(i>=L.length){this.fuehrt=false;B.hidden=true;$('karriere').inert=false;Karriere.teil='kalender';return this.geschafft(Karriere.K.m.woche===2?'Den Kalender kennst du jetzt. Zurück an die Scheibe!':'Jetzt weißt du, wofür sich das Üben lohnt. Ab ins Bett mit dir!')}
      const[teil,q,text]=L[i];Karriere.teil=teil;Karriere.zentrale();$('karriere').inert=true;const e=document.querySelector(q);e.classList.add('zeigmal');B.hidden=false;$('ftext').textContent=text;$('fzahl').textContent=`${i+1} von ${L.length}`;$('fweiter').textContent=i===L.length-1?'Alles klar!':'Weiter';$('fweiter').onclick=()=>{i++;Ton.klick();schritt()};$('fweiter').focus({preventScroll:true});e.scrollIntoView({block:e.offsetHeight>innerHeight*.5?'start':'center'})};schritt()},
  traum(){const S=spiel;S.auftrag={traum:s=>{S.weg();S.auftrag=null;Ton.stopp(1);this.geschafft(`Aufwachen! Im Traum warst du im Ally Pally, die Stimmung war bei ${Math.round(s)} von 100. Eines Tages wird das wahr!`)},show:1,allein:true,halle:'wm',stufe:Karriere.K.stufe,gegner:{...GERDA},text:'',sprich:'',wer:'the star of the evening'};S.losMatch()},
  match(){const K=Karriere.K,S=spiel;S.auftrag={karriere:1,woche:1,werte:spielWerte(K),halle:'kneipe',ort:KNEIPEN[0],saetze:1,legs:1,regel:REGELN['301'],regelText:'Komm genau auf 0, der letzte Dart muss ein Doppel sein. „Schluck trinken“ macht deine Hand ruhiger.',stufe:K.stufe,gegner:{...GERDA},text:'',sprich:''};S.losMatch(1)},
  nachMatch(m){spiel.weg();spiel.auftrag=null;Ton.publikum(.05,1);this.geschafft(m.sieger===0?'Du hast mich geschlagen, in meiner eigenen Kneipe! Respekt!':'Diesmal habe ich gewonnen, aber du warst gut. Ich spiele ja auch schon seit 30 Jahren!')}
};
