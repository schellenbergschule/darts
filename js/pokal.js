// Siegerehrung: der MC ruft den Sieger aus, Konfetti fällt, und du stemmst den Pokal.
const POKALE={kneipe:{f:['#8f8a80','#d9d4c8','#5f5a52'],g:.3,sockel:'#5b3a20'},regio:{f:['#a8622c','#eeb27a','#6b3a17'],g:.38},tour:{f:['#98a3ab','#f3f7f9','#5d6870'],g:.44},masters:{f:['#c99517','#ffeb9a','#86600a'],g:.52},matchplay:{f:['#c99517','#ffeb9a','#86600a'],g:.52,emaille:'#1f6fd0'},grandprix:{f:['#c99517','#ffeb9a','#86600a'],g:.52,emaille:'#c9359a'},liga:{f:['#98a3ab','#f3f7f9','#5d6870'],g:.6,emaille:'#6a3fd6'},wm:{f:['#d29a12','#fff0a8','#8a5f06'],g:.74,emaille:'#127a43'}};
// x,y = Mitte der Unterkante, u = Pixel pro Meter
function malePokal(c,x,y,u,ev){
  const P=POKALE[ev]||POKALE.regio,h=P.g*u,[m,l,d]=P.f,b=h*.36,X=a=>x+a*b,Y=t=>y-t*h,g=c.createLinearGradient(x-b,0,x+b,0);g.addColorStop(0,d);g.addColorStop(.25,m);g.addColorStop(.42,l);g.addColorStop(.6,m);g.addColorStop(1,d);
  c.lineCap='round';c.strokeStyle=m;c.lineWidth=h*.055;for(const s of[-1,1]){c.beginPath();c.moveTo(X(s*.85),Y(.9));c.bezierCurveTo(X(s*1.75),Y(.98),X(s*1.6),Y(.52),X(s*.5),Y(.5));c.stroke()}
  c.fillStyle=P.sockel||'#17130f';c.fillRect(X(-.62),Y(.15),b*1.24,h*.15);c.fillStyle=l;c.fillRect(X(-.34),Y(.105),b*.68,h*.055);
  c.fillStyle=g;c.beginPath();c.moveTo(X(-.42),Y(.15));c.quadraticCurveTo(X(-.1),Y(.2),X(-.1),Y(.36));c.lineTo(X(.1),Y(.36));c.quadraticCurveTo(X(.1),Y(.2),X(.42),Y(.15));c.fill();
  c.beginPath();c.moveTo(X(-1),Y(1));c.bezierCurveTo(X(-.95),Y(.6),X(-.6),Y(.36),X(0),Y(.35));c.bezierCurveTo(X(.6),Y(.36),X(.95),Y(.6),X(1),Y(1));c.closePath();c.fill();
  if(P.emaille){c.fillStyle=P.emaille;c.beginPath();c.moveTo(X(-.985),Y(.93));c.lineTo(X(.985),Y(.93));c.lineTo(X(.95),Y(.85));c.lineTo(X(-.95),Y(.85));c.fill()}
  c.fillStyle=d;c.beginPath();c.ellipse(x,Y(1),b,h*.05,0,0,7);c.fill();c.strokeStyle=l;c.lineWidth=h*.02;c.stroke();
  maleScheibe(c,x,Y(.66),h*.15/225,false);
  if(ev==='wm'){c.strokeStyle=l;c.lineWidth=h*.03;c.beginPath();c.moveTo(x,Y(1));c.lineTo(x,Y(1.3));c.stroke();c.fillStyle='#e2372b';c.beginPath();c.moveTo(x,Y(1.22));c.lineTo(X(-.26),Y(1.32));c.lineTo(X(-.26),Y(1.45));c.lineTo(x,Y(1.36));c.lineTo(X(.26),Y(1.45));c.lineTo(X(.26),Y(1.32));c.fill()}
}
class Siegerehrung{
  constructor(sp,{ev,titel,geld,jahr,duell},fertig){Object.assign(this,{sp,duell,ev,titel,geld,jahr,fertig,t:0,zeile:0,hell:0,heb:0,hebt:0,blitz:0,mal:0,teile:[]});
    this.wm=ev==='wm'&&!duell;this.z=H.kneipe?4.5:5.7;sp.halle.cam=H.kneipe?{x:.3,y:2,z:9.4}:{x:-.4,y:3.3,z:14.5};Ton.stopp();Ton.publikum(.2)}
  ende(){$('kabine').hidden=true;Ton.stopp(1.5)}
  kasten(){const k=$('kknoepfe');$('kabine').hidden=false;$('kname2').textContent=this.duell?`${this.sp.prof.name} gewinnt das Duell`:this.wm?`Weltmeister ${this.jahr}`:`Sieger: ${this.titel}`;$('ktext').textContent=this.duell||`Preisgeld: ${euro(this.geld)}`;k.replaceChildren();
    const a=el('button','haupt','Pokal hochheben'),b=el('button','','Weiter');a.onclick=()=>{a.blur();this.druck()};b.onclick=()=>this.schluss();k.append(a,b)}
  druck(){if(!this.offen||this.hebt>.5)return;this.hebt=2.2;this.mal++;this.blitz=1;Ton.jubel(1.2,2.6);Ton.knall(5000,.06,.5);this.regen(this.wm?110:60,1);$('ruf').className=''}
  schluss(){if(this.aus)return;this.aus=1;this.fertig()}
  regen(n,kanone){if(ruhig)n=Math.min(n,20);const F=['#ffd957','#fff4c2','#e2372b','#f4f4f0',T_('#1fbf69'),T_('#7be35a')];
    for(let i=0;i<n&&this.teile.length<420;i++){const s=i%2?1:-1;this.teile.push(kanone?{x:.5+s*.52,y:.8,vx:-s*(.15+Math.random()*.55),vy:-.75-Math.random()*.65}:{x:Math.random(),y:-.03,vx:(Math.random()-.5)*.08,vy:.08+Math.random()*.1});Object.assign(this.teile.at(-1),{f:F[Math.random()*F.length|0],r:Math.random()*6,d:(Math.random()-.5)*9,g:.6+Math.random()*.8})}}
  tick(dt){
    this.t+=dt;const p=this.sp.prof,Z=[[.5,'Der Sieger heißt …','Meine Damen und Herren, der Sieger heißt!'],[3.2,`„${p.spitz}“`,p.spitz+'!'],[5.4,p.name.toUpperCase()+'!',p.name+'!']],n=Z[this.zeile];
    if(n&&this.t>n[0]){this.zeile++;this.sp.ruf(n[1],2,this.zeile>1);Ton.sag(n[2],{rate:.95,pitch:this.zeile>1?1.2:.95});Ton.publikum(.15+.14*this.zeile,.6);
      if(this.zeile===3){Ton.spiel(p.song);Ton.jubel(1.3,4);this.regen(this.wm?200:110,1)}}
    if(this.zeile===3){this.hell=Math.min(1,this.hell+dt*2.5);if(this.t>7.2&&!this.offen){this.offen=1;this.kasten();this.sp.ruf(this.wm?'Weltmeister!':this.duell?'Gewonnen!':'Turniersieg!',1.8,1)}if(Math.random()<dt*(this.wm?34:16))this.regen(1)}
    this.hebt=Math.max(0,this.hebt-dt);const z=this.hebt>.35?1:0;this.heb+=(z-this.heb)*Math.min(1,dt*7);this.blitz=Math.max(0,this.blitz-dt*3);
    for(const q of this.teile){q.vy+=dt*(q.vy<.14?.85:-.3);q.vx*=1-dt*1.1;q.x+=(q.vx+Math.sin(this.t*2+q.r)*.02)*dt;q.y+=q.vy*dt;q.r+=q.d*dt}this.teile=this.teile.filter(q=>q.y<1.06)}
  zeichne(c,b,h,t){
    const H0=this.sp.halle,k=H0.cam,q=this.heb;k.z+=((H.kneipe?8.1:11.6)-k.z)*.012;H0.mass(b,h);
    const a=[[-.4,mische(1.22,1.6,q)],[-.14,mische(1.24,2.0,q)]],arme=[a,a.map(([x,y])=>[-x,y])],s={x:0,y:H.bh,z:this.z,vorn:1,arme,geh:null};
    H0.zeichne(c,t,{hell:this.hell,stimmung:100*this.hell,tanz:this.hell>.5,genommen:1,mc:1,spieler:s,gegner:this.duell?kleid(this.sp.gegner):kleid2(this.sp.gegner)});
    const p=H0.P(0,H.bh,this.z),u=p[2]*1.06,py=p[1]-mische(1.2,1.97,q)*u;malePokal(c,p[0],py,u,this.ev);
    // Glanz auf dem Pokal
    const g=(ruhig?.4:.35+.3*Math.sin(t*3))*this.hell,G=POKALE[this.ev].g*u,r=G*1.3;c.globalCompositeOperation='lighter';const e=c.createRadialGradient(p[0],py-G*.7,0,p[0],py-G*.7,r);e.addColorStop(0,`rgba(255,240,170,${g*.5})`);e.addColorStop(1,'rgba(255,230,140,0)');c.fillStyle=e;c.fillRect(p[0]-r,py-G*.7-r,2*r,2*r);c.globalCompositeOperation='source-over';
    const w=Math.max(5,h*.013);for(const o of this.teile){c.save();c.translate(o.x*b,o.y*h);c.rotate(o.r);c.scale(1,Math.cos(o.r*2.3));c.fillStyle=o.f;c.fillRect(-w*o.g,-w*o.g*.45,2*w*o.g,w*o.g*.9);c.restore()}
    if(this.blitz>0&&!ruhig){c.fillStyle=`rgba(255,255,240,${this.blitz*.45})`;c.fillRect(0,0,b,h)}
  }
}
