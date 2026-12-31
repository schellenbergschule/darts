// Ansicht am Oche: zielen, ruhige Hand, Pfeile, Ablauf des Matches.
class Oche{
  constructor(sp,{saetze,legs,stufe,stimmung,training,uebung,regel}){
    Object.assign(this,{sp,stufe:STUFEN[stufe],training:training||!!uebung,stimmung,uebung,A:sp.auftrag||{}});this.W=this.A.werte||{score:0,doppel:0,nerven:0,kondi:0,mat:1,energie:100};training=this.training;this.m=new Match({saetze,legs,regel});this.pfeile=[];this.flug=null;this.ziel=null;this.zoom=1;this.fx=0;this.fy=0;this.warte=.2;this.zwei=!!this.A.zwei;this.schlucke=[0,0];this.schluckLeg=[0,0];this.t=0;
    $('hud').hidden=false;$('schluck').hidden=!!training;$('gastzeile').hidden=!!training;$('n0').textContent=sp.prof.name;$('n1').textContent=sp.gegner.name;this.tafel();
    sp.hinweis(sp.touch?'Finger auflegen, zielen, im ruhigen Moment loslassen':'Maustaste halten, zielen, im ruhigen Moment loslassen',7);
    if(!training)Gesang.start(this);if(!training&&!this.zwei)this.ausbullen(Math.random()<.5?0:1);
  }
  ende(){this.feier=null;$('blitz').textContent='';Gesang.stopp();$('hud').hidden=true;$('hud').className='';this.sp.hinweis('')}
  dran(){return this.training||this.zwei||this.m.am===0}
  hand(){return this.zwei?this.A.hand[this.m.am]:this.stufe.hand}
  laune(){return this.zwei?Zwei.laune[this.m.am]:this.stimmung}
  flights(){const a=flightVon(this.sp.prof),b=this.zwei?flightVon(this.sp.gegner):'#3b78e0',gleich=this.zwei&&a.m===b.m&&FLIGHTM.find(x=>x[0]===a.m)[2]&&a.f.slice(0,FLIGHTM.find(x=>x[0]===a.m)[2]).join()===b.f.slice(0,FLIGHTM.find(x=>x[0]===a.m)[2]).join();return[a,gleich?(a.f[0]==='#f4f4f0'?'#1b1d22':'#f4f4f0'):b]}
  // Ausbullen: jeder wirft einen Dart aufs Bullseye, der nähere beginnt
  ausbullen(erst){this.bull={erst,mm:[null,null],zone:[0,0]};this.m.am=erst;this.pfeile=[];this.warte=1.2;this.tafel();this.sp.ruf(`Ausbullen: ${this.werfer()} zuerst`,1.8);Ton.sag('Nearest the bull!',{lang:'en-GB'})}
  werfer(){return this.m.am?this.sp.gegner.name:this.sp.prof.name}
  bullWurf(f,t){const B=this.bull,i=this.m.am,d=hyp(f.x,f.y);B.mm[i]=d;B.zone[i]=t.v===50?2:t.n===25?1:0;Ton.jubel(B.zone[i]?.7:.25,1.2);this.sp.ruf(B.zone[i]===2?'Bullseye!':`${Math.round(d)} mm daneben`,1.2);this.warte=1.4;
    const j=1-i;if(B.mm[j]==null)this.naechst='bull';else if(B.zone[0]&&B.zone[0]===B.zone[1])this.naechst='bullneu';else{B.sieger=B.zone[0]!==B.zone[1]?(B.zone[0]>B.zone[1]?0:1):B.mm[0]<=B.mm[1]?0:1;this.naechst='bullende';this.warte=1.7}this.tafel()}
  // Wer das erste Leg beginnt
  beginnt(i){const m=this.m;m.am=m.legStart=m.satzStart=i;this.tafel();this.sp.ruf(`${i?this.sp.gegner.name:this.sp.prof.name} beginnt`,1.8);this.warte=i&&!this.zwei?1.8:1;Ton.sag('Game on!',{lang:'en-GB',rate:1.05});if(this.A.regelText)this.sp.hinweis(this.A.regelText,6)}
  // Blitz: für jeden Dart läuft die Uhr. Wer gerade zielt, wirft beim Ablaufen automatisch.
  uhr(dt){const e=$('blitz');if(this.bull||!this.dran()||!this.bereit()){this.rest=this.m.blitz;if(!this.flug||this.bull)e.textContent='';return}
    const v=Math.ceil(this.rest);this.rest-=dt;const n=Math.ceil(this.rest);e.textContent=Math.max(0,n);e.className=n<3?'knapp':'';if(n<v&&n<3&&n>0)Ton.ton?.(880,.07,.1,'square',0);
    if(this.rest<=0){this.rest=this.m.blitz;if(this.ziel&&this.ziel.t>=.25)this.hoch();else{this.abbruch();this.sp.ruf('Zu langsam!',1);this.verbuche({x:0,y:0,wer:this.m.am},{n:0,m:0,v:0})}}}
  // Der Gegner wirft schnell, solange nichts passieren kann. Kann er auschecken oder den 9-Darter schaffen, bleibt es langsam.
  rasch(){const m=this.m;return m.am===1&&!this.dran()&&!this.bull&&!(m.drin[1]&&weg(m.rest[1],3-m.darts.length))&&!Neun.chance(m,1)}
  // Antippen, während der Gegner dran ist: seine Aufnahme läuft im Zeitraffer
  vor(){const m=this.m;if(m.am===1&&!this.dran()&&!this.bull&&!this.feier&&m.sieger<0)this.eile=true}
  bereit(){return!this.feier&&this.dran()&&!this.flug&&!this.fall&&this.warte<=0&&this.m.sieger<0&&this.m.darts.length<3}
  mess(b,h){this.b=b;this.h=h;const oben=h<520&&b>h?0:Math.min(86,h*.2);this.k=Math.min((h-oben)*.94,b*.94)/2/RAD.rand;this.cx=b/2;this.cy=oben+(h-oben)/2}
  // Bildschirm <-> Millimeter unter Berücksichtigung des Zooms
  zuMM(x,y){return[(x-this.cx)/(this.k*this.zoom)+this.fx*(1-1/this.zoom),(y-this.cy)/(this.k*this.zoom)+this.fy*(1-1/this.zoom)]}
  zuPx(x,y){return[this.cx+(x-this.fx*(1-1/this.zoom))*this.k*this.zoom,this.cy+(y-this.fy*(1-1/this.zoom))*this.k*this.zoom]}
  runter(x,y,finger){if(this.feier){if(this.feier.t>2.5)this.feier.t=99;return}if(!this.bereit())this.vor();if(!this.bereit()||this.ziel)return;const v=finger?Math.min(84,this.h*.2):0,[mx,my]=this.zuMM(x,y-v);if(hyp(mx,my)>330)return;this.ziel={x:mx,y:my,px:x,py:y,t:0,p:Math.random()*9};$('hud').className='zielt';$('ruf').className='';this.fx=klemm(mx,-200,200);this.fy=klemm(my,-200,200);this.sp.hinweis('')}
  bewege(x,y){const z=this.ziel;if(!z)return;const k=this.k*this.zoom;z.x+=(x-z.px)/k;z.y+=(y-z.py)/k;z.px=x;z.py=y}
  hoch(){const z=this.ziel;if(!z)return;this.ziel=null;$('hud').className='';
    if(z.t<.25){this.sp.hinweis('Länger halten: der Ring zeigt, wie ruhig deine Hand ist',3);return}
    const[x,y]=this.punkt(z);if(hyp(z.x,z.y)>245){this.sp.hinweis('Wurf abgebrochen',1.5);return}
    const s=this.streu(z);this.werfen(x+gauss()*s,y+gauss()*s)}
  abbruch(){this.ziel=null;$('hud').className=''}
  // Alles, was die Hand ruhiger oder nervöser macht
  druckFaktor(){const W=this.W,m=this.m,u=this.uebung,dop=u?u.ziele[u.n]?.m===2&&u.art!=='nerven':!this.training&&(m.aufDoppel()||!m.drin[m.am]);
    let d=u?(u.art==='nerven'?1.6:1):this.training?1:m.matchdart()?1.5:dop&&m.drin[m.am]?1.2:1,f=1+(d-1)*(1-.08*W.nerven);
    f*=(dop?1-.045*W.doppel:1-.035*W.score)*W.mat;if(W.energie<50)f*=1+(50-W.energie)/50*.25;f*=1+(W.krank||0);f*=this.A.hand2||1;
    if(!this.training&&m.legNr===1){f*=1-.22*this.laune()/100;f*=1-.14*(this.A.warm||0);if(this.A.konter===-1)f*=1.1;if(this.A.konter===2)f*=.95}
    f=Math.max(.3,f);return this.schlucke[m.am]>0?f*.25:f}// ein Schluck: drei Darts lang 75 % ruhiger
  // Schwanken in mm: atmet ein und aus, nach fünf Sekunden wird der Arm müde
  amp(z){const a=1+.76*Math.cos(z.t*2*PI/2.3);return 8.4*this.hand()*this.druckFaktor()*a*(1+Math.max(0,z.t-5-.4*this.W.kondi)*.3)}
  // Reststreuung beim Loslassen: kleiner, wenn die Hand ruhig ist
  streu(z){return 10.5*this.hand()*this.druckFaktor()+this.amp(z)*.55}
  punkt(z){const a=this.amp(z),t=z.t+z.p;return[z.x+a*(Math.sin(t*2.9)*.6+Math.sin(t*5.3+1)*.4),z.y+a*(Math.cos(t*2.3)*.6+Math.sin(t*4.7+2)*.4)]}
  werfen(x,y){this.flug={x,y,t:0,wer:this.training?0:this.m.am}}
  tafel(){
    const m=this.m,s=[0,1];
    if(this.uebung){const u=this.uebung;$('r0').textContent=u.treffer;$('s0').textContent=`Treffer, Dart ${Math.min(u.n+1,u.ziele.length)} von ${u.ziele.length}`;$('weg').textContent=u.n<u.ziele.length?'Ziel: '+kurz(u.ziele[u.n]):'';$('z0').classList.add('dran');$('wurf').textContent='';return}
    if(this.training){$('r0').textContent=this.m.darts.reduce((a,d)=>a+d.v,0);$('s0').textContent='Übungsboard';$('weg').textContent='';$('z0').classList.add('dran');$('wurf').textContent=m.darts.map(kurz).join('  ');return}
    for(const i of s){$('r'+i).textContent=m.rest[i];$('s'+i).textContent=(m.saetze>1?`Sätze ${m.sets[i]} · `:'')+(m.saetze>1||m.legsProSatz>1?`Legs ${m.legs[i]} · `:'')+'Ø '+m.schnitt(i).toFixed(1).replace('.',',');$('z'+i).classList.toggle('dran',m.am===i)}
    if(this.bull){const B=this.bull;for(const i of s)$('s'+i).textContent=B.mm[i]==null?'Ausbullen':B.zone[i]===2?'Bullseye':B.zone[i]===1?`Im 25er-Ring, ${Math.round(B.mm[i])} mm`:`${Math.round(B.mm[i])} mm daneben`;$('weg').textContent='Ziel: Bullseye. Wer näher dran ist, beginnt.';$('wurf').textContent='';$('schluck').disabled=true;return}
    const w=m.drin[m.am]&&weg(m.rest[m.am],3-m.darts.length);$('weg').textContent=!m.drin[m.am]?'Erst ein Doppel treffen, dann zählen die Punkte':w&&m.sieger<0&&m.darts.length<3?'Weg zum Finish: '+w.w.map(kurz).join('  '):'';
    $('wurf').textContent=m.darts.map(d=>d.bounce?'Bouncer':kurz(d)).join('  ');$('schluck').disabled=!((m.am===0||this.zwei)&&this.schluckLeg[m.am]!==m.legNr);
  }
  schluck(){const m=this.m;if(this.training||this.bull||(m.am!==0&&!this.zwei)||m.sieger>=0||this.schluckLeg[m.am]===m.legNr)return;this.schluckLeg[m.am]=m.legNr;this.schlucke[m.am]=3;this.sp.ruf('75 % ruhigere Hand für drei Darts',1.4);Ton.ton(300,.12,.15,'sine',0,null,500);this.tafel()}
  ansage(text,sprich,gross){Gesang.leise=1.5;this.sp.ruf(text,gross?2.2:1.35,gross);if(sprich)Ton.sag(sprich,{lang:'en-GB',rate:gross?.8:1.05,pitch:gross?1.3:1})}
  // Bessere Darts prallen seltener ab: Messing 1,3, Meister-Set 0,5
  guete(wer){return this.A.werte&&!wer?.5+(this.W.mat-.7)/.3*.8:1}
  abgeprallt(f){this.fall={...f,t:0,r:Math.random()<.5?-1:1};Ton.pling();Ton.raunen();this.sp.ruf('Bouncer!',1.3);Ton.sag('Bouncer!',{lang:'en-GB'})}
  gelandet(f,bounce){
    if(!bounce&&!this.training&&prallt(f.x,f.y,this.guete(f.wer)))return this.abgeprallt(f);
    if(bounce){if(this.bull){this.warte=.5;this.sp.ruf(`${this.werfer()} wirft noch mal`,1.2);return}return this.verbuche(f,{n:0,m:0,v:0,bounce:1})}
    const t=treffer(f.x,f.y);this.pfeile.push(f);Ton.pfeil();if(hyp(f.x,f.y)>RAD.rand)f.daneben=1;
    this.verbuche(f,t)}
  verbuche(f,t){
    const m=this.m,wer=m.am,fremd=wer&&!this.zwei;
    if(this.uebung){const u=this.uebung,z=u.ziele[u.n],ok=t.n===z.n&&t.m===z.m,p=u.art==='nerven'?(t.v===50?1:t.n===25?.7:hyp(f.x,f.y)<45?.25:0):ok?1:t.n===z.n?.35:0;u.summe+=p;if(p>=.7)u.treffer++;u.n++;m.darts.push(t);this.sp.ruf(ok?'Treffer!':t.v?kurz(t):'Daneben',.7);if(p>=.7)Ton.jubel(.2,.8);if(u.n>=u.ziele.length){this.naechst='uebung';this.warte=1.3}else if(m.darts.length===3){this.naechst='training';this.warte=.9}this.tafel();return}
    if(this.training){m.darts.push(t);if(t.m===3||t.v===50)Ton.jubel(.2,.8);this.sp.ruf(t.v?kurz(t):'Daneben',.7);if(m.darts.length===3){this.naechst='training';this.warte=1.3}this.tafel();return}
    if(this.bull)return this.bullWurf(f,t);
    if(this.schlucke[wer]>0)this.schlucke[wer]--;
    const e=m.wirf(t);this.tafel();
    if(e.typ==='dart'&&Neun.chance(m)){const n=9-m.legDarts[wer];Ton.jubel(n===1?.9:.6,1.2);Ton.publikum(n===1?.015:.05,.6);this.sp.ruf(n===1?'Noch einer!':'Noch zwei!',1);this.warte=fremd?1.1:.5;return}
    if(e.typ==='dart'){if(m.legDarts[wer]>6)Ton.publikum(.16,.5);this.warte=fremd?(this.rasch()?.18:m.blitz?.4:.62):.12;if(e.punkte===120)Ton.publikum(.4,.2);return}
    this.naechst=e.typ;this.warte=e.typ!=='aufnahme'?1.5:e.punkte>=100?1.3:fremd?.8:.95;Ton.publikum(.16,.8);
    const n=wer?this.sp.gegner.name:this.sp.prof.name;
    if(e.neun){if(!wer){const b=this.sp.bilanz;b.neun=(b.neun||0)+1;merke('bilanz',b)}Neun.starte(this,wer);this.feier.typ=e.typ;this.naechst=null;if(!wer)Regal.gib('neun')}
    else if(e.typ==='bust'){this.ansage('Überworfen','No score');fremd?0:Ton.buh()}
    else if(e.typ==='aufnahme'){const p=e.punkte;if(p===180){this.ansage('180!','One hundred and eighty!',1);Ton.jubel(1.2,3.2);this.warte=2.6;this.funkeln=1;Gesang.feiern('180')}else{this.ansage(String(p),p?String(p):'No score');if(p>=100)Ton.jubel(p>=140?.7:.4,1.4)}}
    else{const g=e.typ==='match'?'Match für ':e.typ==='satz'?'Satz für ':'Leg für ';this.ansage(g+n,e.typ==='match'?'Game shot, and the match!':e.typ==='satz'?'Game shot, and the set!':'Game shot!',1);Ton.jubel(fremd?.6:1.2,3);this.warte=2.8;this.funkeln=fremd?0:1;
      if(e.typ!=='match'&&!fremd)Gesang.feiern();if(e.typ==='match')this.warte=3.4}
  }
  tick(dt){
    this.t+=dt;if(!this.training)Gesang.tick(dt,this);if(this.feier){Neun.tick(this,dt);return}if(this.ziel)this.ziel.t+=dt;if(this.eile){if(this.m.am!==1||this.bull||this.m.sieger>=0)this.eile=false;else dt*=8}this.funkeln=Math.max(0,(this.funkeln||0)-dt*.4);
    const z=this.ziel?(this.h<520?2.3:1.75):1;this.zoom+=(z-this.zoom)*Math.min(1,dt*7);
    if(this.fall){this.fall.t+=dt/.95;if(this.fall.t>=1){const f=this.fall;this.fall=null;this.gelandet(f,1)}return}
    if(this.flug){this.flug.t+=dt/(this.rasch()?.15:.24);if(this.flug.t>=1){const f=this.flug;this.flug=null;this.gelandet(f)}return}
    if(this.m.blitz)this.uhr(dt);
    if(this.warte>0){this.warte-=dt;if(this.warte>0)return;
      if(this.naechst){const n=this.naechst;this.naechst=null;
        if(n==='bull'){this.m.am^=1;this.warte=.5;this.tafel();this.sp.ruf(`${this.werfer()} ist dran`,1);return}
        this.pfeile=[];
        if(n==='bullneu'){this.ausbullen(this.bull.erst^1);this.sp.ruf('Gleichstand, noch mal!',1.6);return}
        if(n==='bullende'){const i=this.bull.sieger;this.bull=null;this.beginnt(i);return}
        if(n==='uebung'){const u=this.uebung;u.fertig(klemm(u.summe/u.ziele.length/{score:.55,doppel:.42,nerven:.5,warm:.45}[u.art],0,1));return}
        if(n==='training'){this.m.darts=[];this.tafel();return}
        if(n==='match'){this.sp.matchEnde(this.m);return}
        this.m.weiter(n);if(n==='satz'||n==='leg')this.schlucke=[0,0];this.warte=this.zwei?.55:this.m.am?(this.rasch()?.35:.9):.15;if(this.m.am&&!this.zwei&&!Oche.gezeigt){Oche.gezeigt=1;this.sp.hinweis(this.sp.touch?'Tippen: Gegner im Zeitraffer':'Klick oder Leertaste: Gegner im Zeitraffer',4)}this.tafel();if(this.zwei&&!this.m.matchdart())this.sp.ruf(`${this.m.am?this.sp.gegner.name:this.sp.prof.name} ist dran`,1);if(Neun.chance(this.m)){this.sp.ruf('9-Darter-Chance!',1.8,1);Ton.raunen();Ton.publikum(.08,1);this.warte=1.6}
        if((this.zwei||this.m.am===0)&&this.m.matchdart())this.ansage(this.zwei?`Matchdart ${this.m.am?this.sp.gegner.name:this.sp.prof.name}!`:'Matchdart!','');return}}
    if(!this.dran()&&this.bull){const s=this.sp.gegner.streu;this.werfen(gauss()*s,gauss()*s);return}
    if(!this.dran()&&this.m.sieger<0){const[x,y]=computerWurf(this.m,this.sp.gegner.streu*((this.A.konter===1&&this.m.legNr===1?1.14:1)*(this.A.charakter==='nervoes'&&this.m.matchdart()?1.15:1)));this.werfen(x,y)}
  }
  zeichne(c,b,h,t){
    this.mess(b,h);const Z=this.zoom,[ox,oy]=this.zuPx(0,0),k=this.k*Z;
    // Kulisse dicht hinter der Scheibe
    if(!this.bg||this.bg.width!==c.canvas.width||this.bg.height!==c.canvas.height){this.bg=document.createElement('canvas');this.bg.width=c.canvas.width;this.bg.height=c.canvas.height;const g=this.bg.getContext('2d');g.scale(c.canvas.width/b,c.canvas.height/h);if(H.kneipe){const w=Math.max(34,b/22);for(let i=0;i*w<b;i++){g.fillStyle=i%2?'#6a4025':'#5b361f';g.fillRect(i*w,0,w-2,h)}}else{g.fillStyle=T_('#03130b');g.fillRect(0,0,b,h);maleKulisse(g,this.cx,this.cy+this.k*165,Math.max(b*.6,this.k*560))}const v=g.createRadialGradient(this.cx,this.cy,this.k*190,this.cx,this.cy,Math.max(b,h)*.62);v.addColorStop(0,'rgba(1,14,8,.3)');v.addColorStop(1,'rgba(1,10,6,.9)');g.fillStyle=v;g.fillRect(0,0,b,h)
      const S=1500,e=this.brett=document.createElement('canvas');e.width=e.height=S;const q=e.getContext('2d');q.fillStyle=H.kneipe?'#120b07':'#8c141c';q.beginPath();q.arc(S/2,S/2,S/2-2,0,7);q.fill();q.fillStyle=H.kneipe?'#23150d':'#c4212b';q.beginPath();q.arc(S/2,S/2,S/2-16,0,7);q.fill();maleScheibe(q,S/2,S/2,S/2/290);const l=q.createRadialGradient(S*.42,S*.32,S*.1,S/2,S/2,S*.52);l.addColorStop(0,'rgba(255,255,235,.12)');l.addColorStop(1,'rgba(0,0,0,.28)');q.fillStyle=l;q.beginPath();q.arc(S/2,S/2,S/2-2,0,7);q.fill()}
    c.save();const zf=1+(Z-1)*.35;c.translate(this.cx,this.cy);c.scale(zf,zf);c.translate(-this.cx,-this.cy);c.drawImage(this.bg,0,0,b,h);c.restore();
    if(this.funkeln>0&&!ruhig){c.fillStyle=`rgba(255,250,200,${.16*this.funkeln*(.5+.5*Math.sin(t*24))})`;c.fillRect(0,0,b,h)}
    const R=290*k;c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.arc(ox+8*k,oy+14*k,R,0,7);c.fill();c.drawImage(this.brett,ox-R,oy-R,2*R,2*R);
    // Hilfe: Zielfeld leuchtet, wenn du dran bist
    if((!this.training||this.uebung)&&this.bereit()){const w=this.uebung?this.uebung.ziele[this.uebung.n]:this.bull?{n:25,m:2,v:50}:this.m.ziel(),p=zielPunkt(w),[x,y]=this.zuPx(...p);c.strokeStyle=`rgba(255,244,150,${.55+.3*Math.sin(t*4)})`;c.lineWidth=2.5;c.beginPath();if(w.n===25)c.arc(ox,oy,RAD[w.m===2?'bull':'b25']*k+2,0,7);else{const i=SEG.indexOf(w.n),a=(i*18-99)*PI/180,[r0,r1]=w.m===3?[99,107]:w.m===2?[162,170]:[107,162];c.arc(ox,oy,r1*k,a,a+PI/10);c.arc(ox,oy,r0*k,a+PI/10,a,true);c.closePath()}c.stroke()}
    for(const f of this.pfeile){const[x,y]=this.zuPx(f.x,f.y);this.pfeil(c,x,y,k,this.flights()[f.wer],1)}
    if(this.fall){// zurück zum Werfer und auf den Boden
      const f=this.fall,q=f.t,[x,y]=this.zuPx(f.x,f.y);c.save();c.translate(x+f.r*q*b*.07,y-Math.sin(Math.min(1,q*2.2)*PI)*h*.05+q*q*h*1.15);c.rotate(f.r*q*(ruhig?1:5.5));this.pfeil(c,0,0,k*(1+q*1.1),this.flights()[f.wer],0);c.restore();
      if(q<.3){c.strokeStyle=`rgba(255,246,190,${1-q/.3})`;c.lineWidth=2.5;c.beginPath();for(let i=0;i<8;i++){const w=i*PI/4,r0=(4+q*50)*k,r1=(9+q*90)*k;c.moveTo(x+Math.cos(w)*r0,y+Math.sin(w)*r0);c.lineTo(x+Math.cos(w)*r1,y+Math.sin(w)*r1)}c.stroke()}}
    if(this.flug){const f=this.flug,q=f.t,[x,y]=this.zuPx(f.x,f.y),s=1+(1-q)*4,by=h*1.05;this.pfeil(c,mische(this.cx+b*.06,x,q**.8),mische(by,y,q**.55)-Math.sin(q*PI)*h*.08,k*s,this.flights()[f.wer],0)}
    const z=this.ziel;if(z){const[x,y]=this.zuPx(...this.punkt(z)),a=this.amp(z),ruhe=klemm(1-a/(8.4*this.hand()*this.druckFaktor()*1.76),0,1),r=(this.streu(z)+a*.6)*k;
      c.lineWidth=3;c.strokeStyle='rgba(0,0,0,.6)';c.beginPath();c.arc(x,y,r+1.5,0,7);c.stroke();c.strokeStyle=ruhe>.72?'#a8ff6a':ruhe>.4?'#ffe27a':'#ff7d5c';c.beginPath();c.arc(x,y,r,0,7);c.stroke();
      for(const[w,f]of[[4,'rgba(0,0,0,.7)'],[1.8,'#fff']]){c.strokeStyle=f;c.lineWidth=w;c.beginPath();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){c.moveTo(x+dx*4,y+dy*4);c.lineTo(x+dx*15,y+dy*15)}c.stroke()}c.fillStyle='#fff';c.beginPath();c.arc(x,y,1.8,0,7);c.fill()}
    if(this.feier)Neun.zeichne(this,c,b,h,t);
  }
  pfeil(c,x,y,k,flight,steckt){// von unten gesehen: Spitze im Board, Flight zeigt zum Spieler
    const L=(d)=>[x+d*.16*k,y+d*k],l=(a,b,w,f)=>{const p=L(a),q=L(b);c.strokeStyle=f;c.lineWidth=Math.max(1,w*k);c.beginPath();c.moveTo(...p);c.lineTo(...q);c.stroke()};c.lineCap='butt';
    if(steckt){c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=5*k;c.beginPath();c.moveTo(x,y);c.lineTo(x+24*k,y+46*k);c.stroke()}
    l(0,9,1.6,'#e6e8ea');const B=(BARREL[flight?.barrel]||BARREL.flach).p,bb=(a,b,f,q)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<9;i++){const m=L(8+i*19/8);c.lineTo(m[0]+B[i]*a*k,m[1]-B[i]*a*.16*k)}for(let i=8;i>=0;i--){const m=L(8+i*19/8);c.lineTo(m[0]+B[i]*b*k,m[1]-B[i]*b*.16*k)}c.closePath();c.fill()};bb(-1,1,'#7b8288');bb(-.5,.35,'#d5dade');for(let i=10;i<26.5;i+=3){const q=(i-7.5)/19*8,j=q|0;l(i,i+1,2*(B[j]+(B[Math.min(8,j+1)]-B[j])*(q-j)),'#4e555b')}l(27,38,2.6,'#15171a');
    const[u,v]=L(37),[p,q]=L(53);c.save();c.beginPath();c.moveTo(u,v);c.lineTo(u-9*k,v+7*k);c.lineTo(p-10*k,q);c.lineTo(p+10*k,q);c.lineTo(u+11*k,v+6*k);c.closePath();c.clip();maleFlight(c,flight,u-9.5*k,v,24*k,q-v);c.restore();c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.moveTo(u,v);c.lineTo(p-1.5*k,q+3*k);c.lineTo(p+1.5*k,q+3*k);c.closePath();c.fill();
  }
}
