// Der Walk-On: Backstage warten, im Dunkeln aufstellen, vom MC gerufen werden, frei laufen.
class WalkOn{
  constructor(sp){const A=this.A=sp.auftrag;this.sp=sp;this.halle=sp.halle;this.t=0;this.phase='backstage';this.stimmung=20;this.zeit=H.zeit;this.x=H.gang;this.z=H.ende-1;this.y=0;this.geh=0;this.pose=null;this.letzte=-1;this.gleich=0;this.steh=0;this.serie=0;this.hell=0;this.tuer=0;
    for(const f of this.halle.fans){f.klatsch=0;f.fertig=0;if(f.selfie)f.selfie=1}
    Ton.stopp();Ton.publikum(.05);$('walkhud').hidden=false;$('hinweis').className='hoch';$('stick').hidden=$('walkknoepfe').hidden=true;this.anzeige();
    sp.hinweis(matchMedia('(pointer:coarse)').matches?'Tippe, um durch die Tür zu gehen':'Klick oder Leertaste: durch die Tür gehen',0);if(A.karriere)this.kabine()}
  // Backstage: einwerfen, und der Rivale hat etwas zu sagen
  kabine(){const A=this.A,b=$('kabine'),t=$('ktext'),k=$('kknoepfe');b.hidden=false;this.sp.hinweis('');k.replaceChildren();
    const knopf=(x,f,c)=>{const e=el('button',c||'',x);e.onclick=()=>{e.blur();f()};k.append(e)};
    if(A.rivale&&!A.konter){$('kname2').textContent=A.gegner.name+', dein Rivale';t.textContent='„'+(A.spruch||(A.spruch=SPRUECHE[zufall(SPRUECHE.length)]))+'“';
      knopf('Kontern',()=>{const ok=Math.random()<.45+.045*A.werte.nerven;A.konter=ok?1:-1;A.folge=ok?'Das hat gesessen! Im ersten Leg wackelt seine Hand.':'Er grinst nur. Jetzt bist du selbst nervös, im ersten Leg.';this.kabine()},'haupt');
      knopf('Cool bleiben',()=>{A.konter=2;A.folge='Du atmest ruhig durch. Das hilft dir im ersten Leg ein wenig.';this.kabine()});return}
    $('kname2').textContent='Backstage';t.textContent=A.folge||(A.talent&&!A.rivale&&A.warm==null?`${A.gegner.name}: „${A.spruch||(A.spruch=TALENTSPRUECHE[zufall(TALENTSPRUECHE.length)])}“`:A.warm!=null?'Du bist eingeworfen. Gleich geht es raus.':/^\(/.test(A.satz)?`${A.gegner.name} ${A.satz.slice(1,-1)}.`:`${A.gegner.name}: „${A.satz}“`);
    if(A.warm==null)knopf('Einwerfen, 6 Darts',()=>{const s=this.sp;s.weg();s.szene=new Oche(s,{saetze:1,legs:1,stufe:A.stufe,stimmung:0,uebung:{art:'warm',n:0,summe:0,treffer:0,ziele:[[20,3],[20,3],[19,3],[16,2],[20,2],[25,2]].map(([n,m])=>({n,m,v:n*m})),fertig:q=>{A.warm=q;s.weg();A.folge=q>.66?'Stark eingeworfen, deine Hand ist im ersten Leg viel ruhiger.':q>.3?'Gut eingeworfen, deine Hand ist im ersten Leg etwas ruhiger.':'Noch nicht ganz warm. Ein bisschen hilft es trotzdem.';A.warm=Math.max(.15,q);s.szene=new WalkOn(s)}}})});
    knopf('Durch die Tür',()=>this.druck('tipp'),'haupt')}
  ende(){$('kabine').hidden=true;$('hinweis').className='';$('walkhud').hidden=true;$('stick').hidden=$('walkknoepfe').hidden=true;this.sp.hinweis('')}
  anzeige(){$('stimmung').style.width=this.stimmung+'%';$('stimmwert').textContent=Math.round(this.stimmung);$('walkzeit').textContent=this.phase==='lauf'?Math.max(0,Math.ceil(this.zeit))+' s':''}
  plus(v,text){this.stimmung=klemm(this.stimmung+v,0,100);if(text)this.sp.ruf(text,.9)}
  druck(k){
    if(this.phase==='backstage'){if(!this.auf&&this.t>.3){$('kabine').hidden=true;this.auf=1;this.sp.hinweis('');Ton.knall(300,.3,.6,'lowpass');Ton.publikum(.25,1)}return}
    if(this.phase!=='lauf')return;
    if(k==='klatsch')this.klatsch();
    const i=['1','2','3'].indexOf(k);if(i>=0)this.jubeln(i);
  }
  klatsch(){
    let b=null,bd=1.15;for(const f of this.halle.fans)if(f.gang&&!f.fertig){const d=hyp(f.z-this.z,(Math.abs(f.x-this.x)-1.1)*.8);if(d<bd){bd=d;b=f}}
    if(b){b.fertig=1;b.klatsch=1;this.serie++;this.arm={d:b.d,t:.3};Ton.klatsch();Ton.jubel(.25,.7);this.plus(2.6+Math.min(3,this.serie*.35),this.serie>2?`${this.serie} am Stück!`:'')}
    else{this.serie=0;this.arm={d:this.x>H.gang?1:-1,t:.22}}
  }
  jubeln(i){if(this.pose)return;this.gleich=this.letzte===i?this.gleich+1:0;this.letzte=i;this.pose={i,t:1.15};const v=[8,4,1,0][Math.min(3,this.gleich)];this.plus(v,v<4?'Schon gesehen …':POSEN[i].name+'!');Ton.jubel(.2+v*.08,1.6)}
  tick(dt){
    this.t+=dt;const h=this.halle,p=this.sp.prof,E=this.sp.eingabe;
    for(const f of h.fans)if(f.klatsch>0)f.klatsch=Math.max(0,f.klatsch-dt*2.6);
    if(this.phase==='backstage'){if(this.auf){this.tuer+=dt/1.1;if(this.tuer>1.5){this.phase='dunkel';this.t=0;this.zeile=0}}return}
    if(this.phase==='dunkel'){
      const Z=[[.7,'Meine Damen und Herren …','Meine Damen und Herren!'],[3.4,this.A.text,this.A.sprich],[6.6,`„${p.spitz}“`,'Hier kommt: '+p.spitz+'!'],[9,p.name.toUpperCase()+'!',p.name+'!']];
      const n=Z[this.zeile];if(n&&this.t>n[0]){this.zeile++;this.sp.ruf(n[1],2.1,this.zeile>2);Ton.sag(n[2],{rate:.95,pitch:this.zeile>2?1.15:.9});Ton.publikum(.12+.12*this.zeile,.6)}
      if(this.t>9.5){this.phase='lauf';this.t=0;Ton.spiel(p.song);Ton.jubel(1,3);Ton.publikum(.42);$('stick').hidden=$('walkknoepfe').hidden=!this.sp.touch;this.sp.hinweis(this.sp.touch?'Links laufen, rechts abklatschen und jubeln':'Pfeiltasten laufen, Leertaste abklatschen, 1 2 3 jubeln',6)}
      return}
    if(this.phase==='lauf'){
      this.hell=Math.min(1,this.hell+dt*2.2);this.zeit-=dt;
      let vx=E.x,vz=E.y;const l=hyp(vx,vz);if(l>1){vx/=l;vz/=l}
      if(this.pose){vx*=.25;vz*=.25}
      const v=2.9;this.x=klemm(this.x+vx*v*.8*dt,H.gang-H.gangB+.28,H.gang+H.gangB-.28);this.z=klemm(this.z+vz*v*dt,H.stop,H.ende-.6);const s=hyp(vx,vz);
      if(s>.1){this.geh+=s*dt*7.5;this.steh=0}else{this.steh+=dt;this.geh*=.8}
      const f=h.fans.find(f=>f.selfie===1&&Math.abs(f.z-this.z)<1.3);
      if(f){if(!this.selfieTip){this.selfieTip=1;this.sp.hinweis('Fan mit Handy: kurz stehen bleiben für ein Selfie',4)}if(this.steh>.65){f.selfie=2;this.blitz=1;this.plus(10,'Selfie!');Ton.knall(5000,.06,.7);Ton.jubel(.5,1.2)}}
      if(this.zeit<0){this.stimmung=Math.max(0,this.stimmung-3*dt);if(!this.mahn){this.mahn=1;this.sp.ruf('Der Caller wird ungeduldig',1.6)}}
      if(this.z<=H.stop+.05){this.phase='treppe';this.t=0;$('stick').hidden=$('walkknoepfe').hidden=true;this.sp.hinweis('');this.x0=this.x;Ton.jubel(.8,2.5)}
    }
    if(this.phase==='treppe'||this.phase==='tisch'){// die letzten Meter laufen von allein
      const W=H.weg,w=W[this.wp||0];
      if(w){const dx=w[0]-this.x,dz=w[1]-this.z,l=hyp(dx,dz),q=2.5*dt;if(l<q)this.wp=(this.wp||0)+1;else{this.x+=dx/l*q;this.z+=dz/l*q}this.geh+=dt*8;this.y=this.z>4.8?0:this.z<3.2||this.x>H.gang+1.4?H.bh:H.bh*(4.8-this.z)/1.6}
      else if(this.phase==='treppe'){this.phase='tisch';this.t=0;this.geh=0;this.genommen=1;Ton.klick();this.sp.ruf('Pfeile aufgenommen',1.2)}
      else if(this.t>1.7&&!this.fertig){this.fertig=1;Ton.stopp(2);Ton.publikum(.16,1);if(this.stimmung>=99.5&&this.sp.prof===this.sp.haupt)Regal.gib('show');this.sp.zumOche(this.stimmung)}
    }
    if(this.pose&&(this.pose.t-=dt)<=0)this.pose=null;if(this.arm&&(this.arm.t-=dt)<=0)this.arm=null;this.blitz=Math.max(0,(this.blitz||0)-dt*3);
    Ton.publikum(.26+this.stimmung*.004,.4);this.anzeige();
  }
  zeichne(c,b,h,t){
    if(this.phase==='backstage')return this.backstage(c,b,h,t);
    const k=this.halle.cam,auf=this.phase==='treppe'||this.phase==='tisch',m=(a,z)=>mische(a,z,.07);
    const zx=auf?mische(this.x,0,.45):this.x+H.kamX,zz=auf?Math.max(this.z+4.6,H.kneipe?8.6:10.2):this.z+(H.kneipe?3.7:4.7),zy=H.kneipe?H.kamY:auf?3.9:H.kamY;
    if(!this.kam){this.kam=1;k.x=zx;k.z=zz;k.y=zy}else{k.x=m(k.x,zx);k.z=m(k.z,zz);k.y=m(k.y,zy)}
    const arme=this.pose?POSEN[this.pose.i].a(t):this.arm?(()=>{const d=this.arm.d,a=[[d*.44,1.42],[d*.78,1.42]];return d<0?[a,RUHE[1]]:[RUHE[0],a]})():(()=>{const w=Math.sin(this.geh)*.09;return[[[-.31,1.2],[-.27,.95+w]],[[.31,1.2],[.27,.95-w]]]})();
    this.halle.mass(b,h);this.halle.zeichne(c,t,{hell:this.phase==='dunkel'?0:auf?1:this.hell,stimmung:this.phase==='dunkel'?0:this.stimmung,spieler:{x:this.x,y:this.y,z:this.z,geh:this.geh,arme},mc:this.phase==='dunkel'||this.t<3,tanz:!!Ton.takt||!!Ton.quelle,genommen:this.genommen,gegner:this.A.allein?null:kleid(this.sp.gegner)});
    if(this.blitz>0&&!ruhig){c.fillStyle=`rgba(255,255,255,${this.blitz*.7})`;c.fillRect(0,0,b,h)}
  }
  backstage(c,b,h,t){// dunkler Gang, Licht hinter der Tür
    const q=klemm(this.tuer,0,1),s=h*(1+Math.max(0,this.tuer-.6)*1.6),x=b/2,y=h*.86+(s-h)*.35,bt=s*.44,ht=s*.68;
    c.fillStyle='#0a100d';c.fillRect(0,0,b,h);c.fillStyle='#0f1a14';c.fillRect(0,0,b,y);
    c.fillStyle='#0c140f';for(let yy=0;yy<y;yy+=s*.07){c.fillRect(0,yy,b,2)}
    c.fillStyle='#070b09';c.fillRect(0,y,b,h);
    // Übungsboard an der Wand und Zettel
    const bx=x-bt*1.25;c.fillStyle='#1a2a20';c.fillRect(bx-s*.15,y-s*.62,s*.3,s*.3);maleScheibe(c,bx,y-s*.47,s*.125/225);
    c.fillStyle='#22342a';c.fillRect(x+bt*1.2,y-s*.6,s*.34,s*.22);c.fillStyle='#e9e4c4';c.font=`800 ${s*.05}px "Saira Extra Condensed",sans-serif`;c.textAlign='left';c.textBaseline='middle';c.fillText('Nächstes Match',x+bt*1.2+s*.02,y-s*.55,s*.3);c.fillStyle='#9fd3ae';c.font=`600 ${s*.042}px "Saira Extra Condensed",sans-serif`;c.fillText(this.sp.prof.name.slice(0,18),x+bt*1.2+s*.02,y-s*.49,s*.3);c.fillText('gegen '+this.sp.gegner.name.slice(0,26),x+bt*1.2+s*.02,y-s*.435,s*.3);
    c.fillStyle='#3a4a41';c.fillRect(x-bt/2-s*.03,y-ht-s*.03,bt+s*.06,ht+s*.03);
    const g=c.createLinearGradient(0,y-ht,0,y);g.addColorStop(0,T_('#c8ffd4'));g.addColorStop(1,T_('#1fae5e'));c.fillStyle=g;c.fillRect(x-bt/2,y-ht,bt,ht);
    if(this.tuer>.35){c.save();c.beginPath();c.rect(x-bt/2,y-ht,bt,ht);c.clip();maleKulisse(c,x,y-ht*.3,bt*.42);c.fillStyle='#04120a';for(let i=0;i<9;i++){c.beginPath();c.arc(x-bt*.46+i*bt*.115,y-ht*.22+Math.sin(t*6+i*2)*4,bt*.07,0,7);c.fill()}c.fillRect(x-bt/2,y-ht*.2,bt,ht*.2);c.restore()}
    const w=bt/2*(1-q)+4;for(const d of[-1,1]){const X=d<0?x-bt/2:x+bt/2-w;c.fillStyle=d<0?'#26382e':'#203027';c.fillRect(X,y-ht,w-1.5,ht);c.fillStyle='#d2d9cf';c.fillRect(d<0?X+w-s*.03:X+s*.012,y-ht*.5,s*.014,s*.09)}
    const l=c.createLinearGradient(0,y,0,h);l.addColorStop(0,T_(`rgba(140,255,180,${.12+.5*q})`));l.addColorStop(1,T_('rgba(140,255,180,0)'));c.fillStyle=l;const lb=bt*(.04+q*.5);c.beginPath();c.moveTo(x-lb,y);c.lineTo(x+lb,y);c.lineTo(x+lb*2.4,h);c.lineTo(x-lb*2.4,h);c.fill();
    if(this.A.karriere&&this.tuer<.6){c.globalAlpha=1-q;figur(c,x+bt*.86,y+s*.1,s*.37,{...kleid2(this.sp.gegner),arme:HALTUNG[this.A.rivale?'frech':this.A.charakter](ruhig?0:t)});c.globalAlpha=1}
    const a=ruhig?0:Math.sin(t*2)*.012;figur(c,x,h*1.02-(this.tuer>0?s*.05*q:0),h*.36,{...kleid(this.sp.prof),hinten:1,name:this.sp.prof.name,geh:this.tuer>0?t*8:null,arme:[[[-.33,1.2+a],[-.24,.98+a]],[[.33,1.2+a],[.24,.98+a]]]});
    if(this.tuer>1){c.fillStyle=`rgba(2,10,6,${(this.tuer-1)*2})`;c.fillRect(0,0,b,h)}
  }
}

const kleid2=g=>({haut:g.haut!=null&&HAUT[g.haut],haar:HAAR[g.haar],frisur:g.frisur,shirt:g.shirt,shirt2:g.shirt2,muster:g.muster});
// Nach dem Match über die Seitentreppe zurück hinter die Bühne
class Abgang{
  constructor(sp,sieg,fertig){Object.assign(this,{sp,sieg,fertig,t:0,x:-1.15,y:H.bh,z:4.75,geh:0,wp:0});sp.halle.cam={x:-3.5,y:3.5,z:12.5};Ton.publikum(sieg?.5:.14);if(sieg){Ton.spiel(sp.prof.song);Ton.jubel(1,3)}}
  ende(){Ton.stopp(1.5)}
  druck(){if(this.t>.4)this.schluss()}
  schluss(){if(this.aus)return;this.aus=1;this.fertig()}
  tick(dt){this.t+=dt;const w=[[-2.2,2.6],[-8.4,2.4],[-10.3,2.4],[-11.75,1.4]][this.wp];if(!w)return this.schluss();const dx=w[0]-this.x,dz=w[1]-this.z,l=hyp(dx,dz),q=(this.sieg?2.6:2.1)*dt;if(l<q)this.wp++;else{this.x+=dx/l*q;this.z+=dz/l*q}this.geh+=dt*8;this.y=H.bh*klemm((this.x+10.3)/1.8,0,1);if(this.wp>=2)this.y=Math.min(this.y,H.bh)}
  zeichne(c,b,h,t){const H0=this.sp.halle,k=H0.cam;k.x=mische(k.x,klemm(this.x+1.5,-9,-1),.04);H0.mass(b,h);const w=Math.sin(this.geh)*.09;H0.zeichne(c,t,{hell:1,stimmung:this.sieg?90:12,tanz:this.sieg,genommen:1,gegner:null,spieler:{x:this.x,y:this.y,z:this.z,geh:this.geh,vorn:1,arme:this.sieg?POSEN[0].a(t):[[[-.31,1.18],[-.26,.92+w]],[[.31,1.18],[.26,.92-w]]]}})}
}
