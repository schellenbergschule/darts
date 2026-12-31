// Das Regal: Pokale, Rekorde und Erfolge. Alles liegt in der Bilanz des Spielers und wird mit dem Code abgeglichen.
const FACH=[['wm','Darts-WM'],['liga','Premier League'],['masters','Masters'],['matchplay','Matchplay'],['grandprix','Grand Prix'],['tour','Profi-Tour'],['regio','Regional'],['kneipe','Kneipe'],['eigen','Dein Turnier']];
const ERFOLGE=[
 ['woche','Bereit für die Kneipe','Schließe die Einführungswoche mit Gerda ab'],
 ['sieg','Aller Anfang','Gewinne dein erstes Match'],['null','Zu null','Gewinne ein Karriere-Match, ohne ein Leg abzugeben'],['s180','Hundertachtzig!','Wirf deine erste 180'],['s180x10','Dauerfeuer','Wirf insgesamt zehn 180er'],
 ['f100','Hohes Finish','Checke 100 oder mehr aus'],['f170','Der große Fisch','Checke 170 aus, höher geht es nicht'],['a60','Solide','Schaffe einen Schnitt von 60 in einem Match'],['a80','Profi-Niveau','Schaffe einen Schnitt von 80 in einem Match'],['a100','Weltklasse','Schaffe einen Schnitt von 100 in einem Match'],['neun','Perfektes Leg','Wirf einen 9-Darter'],
 ['bouncer','Jetzt erst recht','Gewinne ein Match trotz eines Bouncers'],['show','Publikumsliebling','Bring die Halle beim Walk-On auf 100'],['rivale','Offene Rechnung','Schlage deinen Rivalen'],['rechnung','Rechnung beglichen','Gewinne das große Entscheidungsmatch gegen deinen Rivalen'],['talent','Noch nicht so weit','Schlage das junge Talent'],
 ['haus','Eigene vier Wände','Kauf dir das Haus mit Dartskeller'],['villa','Leben wie ein Star','Kauf dir die Villa mit Pool'],['bus','Auf Achse','Kauf dir den Tourbus'],['halle','Hallenbesitzer','Bau deine eigene Dartshalle'],
 ['arena','Herr der Arena','Bau deine eigene Arena'],['eigen','Heimsieg','Gewinne dein eigenes Turnier'],['verteidigt','Und nochmal!','Verteidige einen großen Titel im Jahr darauf'],['slam','Grand Slam','Gewinne alle 5 Majors in einem Jahr'],['statue','Aus Bronze gegossen','Werde fünfmal Weltmeister'],
 ['krank','Hart im Nehmen','Gewinne ein Turnier, obwohl du angeschlagen bist'],
 ['extra','Für jeden Spaß zu haben','Gewinne drei besondere Matches'],['goliath','Goliath fällt','Gewinne „David gegen Goliath“'],['blitz','Schneller als die Uhr','Gewinne ein Match mit der Blitz-Regel'],
 ['kneipe','Kneipenkönig','Gewinne ein Kneipenturnier'],['regio','Held der Region','Gewinne ein regionales Turnier'],['karte','Jetzt Profi','Hol dir die Tourkarte'],['tour','Tour-Sieger','Gewinne ein Turnier der Profi-Tour'],['gross','Ganz oben dabei','Gewinne Masters, Matchplay oder Grand Prix'],
 ['wmda','Ally Pally!','Spiele bei der Darts-WM'],['liga','Der beste von acht','Gewinne die Premier League'],['wm','Weltmeister','Gewinne die Darts-WM'],['top32','Unter den Großen','Erreiche die Top 32 der Weltrangliste'],['nr1','Nummer 1','Werde die Nummer 1 der Welt'],['duell','Zu zweit','Spiele ein Duell gegen einen Freund']];
const Regal={
  schlange:[],
  b(){return spiel.bilanz},
  // Ältere Spielstände: aus Bilanz und Karriere ableiten, was schon geschafft ist
  nachtragen(){
    const b=this.b(),K=Karriere.K,neu=!b.erfolge;let vor=JSON.stringify([b.erfolge,b.pokale,b.neun,b.lohn]);b.erfolge=b.erfolge||{};b.neun=b.neun||0;if(!b.pokale)b.pokale=K?K.titel.map(t=>({ev:t.ev,jahr:t.jahr,ort:t.ort||''})):[];
    this.leise=1;this.ausBilanz();if(K)this.ausKarriere(K);for(const p of b.pokale)this.ausPokal(p.ev);this.leise=0;const alt=!b.lohn,L=Lohn.frei();b.lohn=1;
    if(JSON.stringify([b.erfolge,b.pokale,b.neun,b.lohn])!==vor)merke('bilanz',b);const n=Object.keys(b.erfolge).length;if(neu&&n)this.zeig(`Dein Regal ist eingeräumt: ${n} ${n===1?'Erfolg':'Erfolge'}`);if(alt&&L)this.zeig(`${L===1?'Eine Belohnung wartet':L+' Belohnungen warten'} unter „Spieler ändern“`)},
  gib(id){const b=this.b();if(!id||!b.erfolge||b.erfolge[id])return;const d=new Date();b.erfolge[id]=this.leise?'früher':`${d.getDate()}.${d.getMonth()+1}.${d.getFullYear()}`;if(!this.leise){merke('bilanz',b);const E=ERFOLGE.find(e=>e[0]===id),l=Lohn.von(id);this.zeig(`Erfolg: ${E[1]}${l?`${E[1].endsWith("!")?"":"."} Neu für dich: ${Lohn.text(l)}`:''}`)}},
  ausBilanz(){const b=this.b();if(b.siege)this.gib('sieg');if(b.s180)this.gib('s180');if(b.s180>=10)this.gib('s180x10');if(b.finish>=100)this.gib('f100');if(b.finish>=170)this.gib('f170');for(const g of[60,80,100])if(b.schnitt>=g)this.gib('a'+g);if(b.neun)this.gib('neun')},
  ausKarriere(K){if(MAJORS.concat('eigen').some(e=>K.titel.some(t=>t.ev===e&&K.titel.some(q=>q.ev===e&&q.jahr===t.jahr-1))))this.gib('verteidigt');if(K.titel.some(t=>slamStand(K,t.jahr).length===5))this.gib('slam');if(wmTitel(K)>=STATUE)this.gib('statue');if(K.karteBis)this.gib('karte');if(K.best.wm!=null||K.turnier?.ev==='wm')this.gib('wmda');const r=rang(K);if(r<=32)this.gib('top32');if(r===1)this.gib('nr1');const m=K.m;if(m?.rivale&&m.duelle[m.rivale]?.du)this.gib('rivale');if(m?.talent&&m.duelle[m.talent.n]?.du)this.gib('talent')},
  ausPokal(ev){this.gib(['masters','matchplay','grandprix'].includes(ev)?'gross':ev)},
  pokal(p){const b=this.b();b.pokale=b.pokale||[];b.pokale.push(p);merke('bilanz',b);this.ausPokal(p.ev)},
  nachMatch(m,karriere){if(m.sieger===0){if(m.stat[0].bouncer)this.gib('bouncer');if(karriere&&!m.stat[1].legs)this.gib('null')}this.ausBilanz();if(karriere)this.ausKarriere(Karriere.K)},
  // Meldung oben, eine nach der anderen
  zeig(t){this.schlange.push(t);if(!this.an)this.weiter()},
  weiter(){const t=this.schlange.shift(),e=$('erfolg');if(!t){this.an=0;e.className='';return}this.an=1;e.textContent=t;e.className='an';if(!spiel.szene||!spiel.szene.ziel)Ton.ton?.(660,.5,.12,'triangle',0,null,990);setTimeout(()=>{e.className='';setTimeout(()=>this.weiter(),350)},3200)},
  // ----- Bildschirm -----
  oeffnen(zurueck){
    this.nach=zurueck;const b=this.b(),n=Object.keys(b.erfolge||{}).length;spiel.zeig('regal');$('regaltitel').textContent=`Das Regal von ${spiel.haupt.name}`;
    const k=v=>String(v).replace('.',','),R=[['Bester Schnitt',b.schnitt?k(b.schnitt.toFixed(1)):'–'],['Höchstes Finish',b.finish||'–'],['180er',b.s180],['9-Darter',b.neun||0],['Siege',`${b.siege}/${b.spiele}`],['Pokale',(b.pokale||[]).length]];
    $('rekorde').replaceChildren(...R.map(([a,c])=>{const d=el('div');d.append(el('b','',c),el('span','',a));return d}));
    $('erfzahl').textContent=`Erfolge: ${n} von ${ERFOLGE.length}`;
    $('erfliste').replaceChildren(...[...ERFOLGE].sort((x,y)=>!!b.erfolge?.[y[0]]-!!b.erfolge?.[x[0]]).map(([id,t,x])=>{const d=b.erfolge?.[id],l=el('li',d?'da':'');l.append(el('b','',t),el('span','',x),...(Lohn.von(id)?[el('em','',`Belohnung: ${Lohn.text(Lohn.von(id))}`)]:[]),el('i','',d==='früher'?'Schon geschafft':d?`Geschafft am ${d}`:'Noch offen'));return l}));
    const P=[...(b.pokale||[])].reverse();$('pokalliste').replaceChildren(...(P.length?P.slice(0,40).map(p=>el('li','',`${p.ort||EVENTS[p.ev].name} ${p.jahr}`)):[el('li','','Noch leer. Der erste Pokal wartet in der Kneipe auf dich.')]));
    this.male();document.fonts?.ready.then(()=>{if(!$('regal').hidden)this.male()})},
  male(){// Holzregal mit drei Brettern
    const v=$('regalbild'),r=v.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(!r.width)return;v.width=Math.round(r.width*d);v.height=Math.round(r.height*d);const c=v.getContext('2d');c.setTransform(d,0,0,d,0,0);
    const b=r.width,h=r.height,P=this.b().pokale||[],zahl=ev=>P.filter(p=>p.ev===ev),mitEigen=zahl('eigen').length||Karriere.K&&eigenes(Karriere.K),rand=Math.max(10,b*.016),reihen=[['liga','wm','neun'],['masters','matchplay','grandprix',...(mitEigen?['eigen']:[])],['tour','regio','kneipe']];
    c.fillStyle='#3a2010';c.fillRect(0,0,b,h);for(let i=0;i<b/46;i++){c.fillStyle=i%2?'#4a2b17':'#432613';c.fillRect(rand+i*46,rand,44,h-2*rand)}
    const hr=(h-rand)/3;
    reihen.forEach((R,z)=>{const y0=rand+z*hr,brett=y0+hr-rand*1.7;
      const l=c.createLinearGradient(0,y0,0,brett);l.addColorStop(0,'rgba(0,0,0,.62)');l.addColorStop(.35,'rgba(0,0,0,.12)');l.addColorStop(1,'rgba(0,0,0,.2)');c.fillStyle=l;c.fillRect(rand,y0,b-2*rand,brett-y0);
      R.forEach((ev,i)=>{const x=b*(.5+(i-(R.length-1)/2)*(R.length>3?.24:.315)),da=ev==='neun'?this.b().neun||0:zahl(ev).length,hoch=Math.min(b*(R.length>3?.24:9),(brett-y0)*(ev==='wm'?.8:.68));
        if(da){const g=c.createRadialGradient(x,brett-hoch*.55,0,x,brett-hoch*.55,hoch*1.05);g.addColorStop(0,'rgba(255,226,150,.42)');g.addColorStop(1,'rgba(255,200,110,0)');c.fillStyle=g;c.fillRect(x-hoch*1.1,y0,hoch*2.2,brett-y0)}
        c.save();if(!da)c.globalAlpha=.26;
        if(da){c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(x,brett,hoch*.36,hoch*.05,0,0,7);c.fill()}
        if(ev==='neun')this.neunPokal(c,x,brett,hoch*.94,da);else{const u=hoch/(POKALE[ev].g*(ev==='wm'?1.46:1.04));if(da)malePokal(c,x,brett,u,ev);else this.schatten(c,x,brett,u,ev)}
        c.restore()});
      c.fillStyle='#8a5530';c.fillRect(rand*.4,brett,b-rand*.8,rand*1.7);c.fillStyle='#b47a48';c.fillRect(rand*.4,brett,b-rand*.8,Math.max(2,rand*.22));
      R.forEach((ev,i)=>{const x=b*(.5+(i-(R.length-1)/2)*(R.length>3?.24:.315)),n=ev==='neun'?this.b().neun||0:zahl(ev).length,t=(ev==='neun'?'9-Darter':FACH.find(f=>f[0]===ev)[1])+(n>1?` × ${n}`:''),s=Math.max(13,rand*1.15);c.font=`800 ${s}px "Saira Extra Condensed",sans-serif`;const w=Math.min(b*(R.length>3?.225:.3),c.measureText(t).width+18);c.fillStyle=n?'#f3d98a':'#5b3a22';c.fillRect(x-w/2,brett+rand*.3,w,rand*1.25);c.fillStyle=n?'#3a2408':'#c9a583';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,brett+rand*.96,b*(R.length>3?.215:.29))})});
    c.fillStyle='#5b3419';c.fillRect(0,0,b,rand);c.fillRect(0,0,rand,h);c.fillRect(b-rand,0,rand,h)},
  schatten(c,x,y,u,ev){const k=this.hilf||(this.hilf=document.createElement('canvas')),g=POKALE[ev].g*u,s=Math.ceil(g*2.2);k.width=k.height=s;const q=k.getContext('2d');malePokal(q,s/2,s-2,u*.98,ev);q.globalCompositeOperation='source-in';q.fillStyle='#160b05';q.fillRect(0,0,s,s);c.globalAlpha=.55;c.drawImage(k,x-s/2,y-s+2)},
  neunPokal(c,x,y,h,da){// goldene Scheibe mit neun Pfeilen
    const r=h*.36,m=y-h*.58;c.fillStyle=da?'#17130f':'#160b05';c.fillRect(x-h*.24,y-h*.13,h*.48,h*.13);c.fillStyle=da?'#d29a12':'#160b05';c.fillRect(x-h*.04,y-h*.26,h*.08,h*.14);c.beginPath();c.arc(x,m,r*1.12,0,7);c.fill();if(!da)return;maleScheibe(c,x,m,r/225,false);
    for(let i=0;i<9;i++){const a=-PI/2+(i-4)*.16,k=i%3,x0=x+Math.sin((i-4)*.035)*r*.6,y0=m-r*.46+k*r*.03;c.strokeStyle='#fff0a8';c.lineWidth=Math.max(1,h*.008);c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+Math.cos(a)*r*.62,y0+Math.sin(a)*r*.62);c.stroke();c.fillStyle=i%2?'#e2372b':'#ffd957';c.beginPath();c.arc(x0+Math.cos(a)*r*.66,y0+Math.sin(a)*r*.66,h*.022,0,7);c.fill()}}
};
