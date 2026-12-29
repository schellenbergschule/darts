// Der Ally Pally: Halle, Bühne, Publikum und der Walk-On.
const mische=(a,b,t)=>a+(b-a)*t,klemm=(v,a,b)=>v<a?a:v>b?b:v;
// Scheibe auf beliebiges Canvas malen; k = Pixel pro Millimeter
function maleScheibe(c,x,y,k,zahlen=true){
  const kr=(r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r*k,0,7);c.fill()};
  kr(RAD.rand,'#0b0c0d');
  const seg=(r0,r1,i,f)=>{const a=(i*18-99)*PI/180,b=a+PI/10;c.fillStyle=f;c.beginPath();c.arc(x,y,r1*k,a,b);c.arc(x,y,r0*k,b,a,true);c.fill()};
  for(let i=0;i<20;i++){const h=i%2;seg(RAD.b25,RAD.d1,i,h?'#eadfbe':'#17181a');for(const[a,b]of[[RAD.t0,RAD.t1],[RAD.d0,RAD.d1]])seg(a,b,i,h?'#128a4b':'#cf2a2f')}
  c.strokeStyle='#c9ccca';c.lineWidth=Math.max(.6,1.1*k);
  for(let i=0;i<20;i++){const a=(i*18-99)*PI/180;c.beginPath();c.moveTo(x+Math.cos(a)*RAD.b25*k,y+Math.sin(a)*RAD.b25*k);c.lineTo(x+Math.cos(a)*RAD.d1*k,y+Math.sin(a)*RAD.d1*k);c.stroke()}
  for(const r of[RAD.t0,RAD.t1,RAD.d0,RAD.d1]){c.beginPath();c.arc(x,y,r*k,0,7);c.stroke()}
  kr(RAD.b25,'#128a4b');c.beginPath();c.arc(x,y,RAD.b25*k,0,7);c.stroke();kr(RAD.bull,'#cf2a2f');c.beginPath();c.arc(x,y,RAD.bull*k,0,7);c.stroke();
  if(zahlen){c.fillStyle='#eef0ea';c.textAlign='center';c.textBaseline='middle';c.font=`700 ${29*k}px "Saira Extra Condensed",sans-serif`;SEG.forEach((n,i)=>{const a=i*PI/10;c.fillText(n,x+Math.sin(a)*196*k,y-Math.cos(a)*196*k+2*k)})}
}
function maleKulisse(c,cx,cy,R){// halbe Scheibe in Grüntönen
  const ring=(r0,r1,i,f,glow)=>{const a=PI+i*PI/10+.012,b=PI+(i+1)*PI/10-.012;c.fillStyle=T_(f);c.shadowColor=glow?T_(glow):'transparent';c.shadowBlur=glow?R*.09:0;c.beginPath();c.arc(cx,cy,R*r1,a,b);c.arc(cx,cy,R*r0,b,a,true);c.fill();c.shadowBlur=0};
  c.fillStyle=T_('#052416');c.beginPath();c.arc(cx,cy,R,PI,0);c.fill();
  for(let i=0;i<10;i++){const h=i%2;ring(.32,.585,i,h?'#0b4a2c':'#16834a');ring(.665,.885,i,h?'#1e9a4e':'#0d5c36');ring(.6,.65,i,h?'#17b265':'#7be35a',h?'#17b265':'#7be35a');ring(.905,.985,i,h?'#84ea5c':'#1fbf69',h?'#84ea5c':'#1fbf69')}
  c.strokeStyle=T_('#dcffe0');c.lineWidth=R*.006;for(let i=0;i<11;i++){const a=PI+i*PI/10;c.beginPath();c.moveTo(cx+Math.cos(a)*R*.32,cy+Math.sin(a)*R*.32);c.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);c.stroke()}
}
class Halle{
  constructor(prof){this.prof=prof;this.cam={x:-3,y:4,z:30};this.spar=1;this.leute();this.kulisse()}
  leute(){
    let s=11;const z=()=>(s=s*16807%2147483647)/2147483647;this.fans=[];
    for(const X0 of[...Array(10)].map((_,i)=>H.gang+3.15+2.15*i).concat([...Array(6)].map((_,i)=>H.gang-3.15-2.15*i)))for(let Z=4.4;Z<H.ende+5;Z+=.86)for(const o of[-.6,.6]){const x=X0+o+(z()-.5)*.25,zz=Z+(z()-.5)*.3;if(Math.abs(x)<2.6&&zz<7.8)continue;if(x<-6.6&&zz<9)continue;if(Math.abs(x)>H.breit-1||z()>H.voll)continue;this.fans.push({x,z:zz,v:z()*40|0,p:z(),g:.94+z()*.12,k:z()})}
    for(let Z=8;Z<H.ende-2;Z+=1.25)for(const d of[-1,1])if(H.voll>.5||z()<.6)this.fans.push({gang:1,d,x:H.gang+d*(H.gangB+.55),z:Z+z()*.4,v:z()*14|0,p:z(),g:.95+z()*.1,k:z(),selfie:0});
    const g=this.fans.filter(f=>f.gang);for(const i of H.ende>30?[7,20,31]:[5,12])if(g[i])g[i].selfie=1;
    this.fans.sort((a,b)=>a.z-b.z)}
  kulisse(){// feste Bühnenrückwand einmal malen (13 m links/rechts, 8.8 m hoch)
    const S=78,k=this.wandbild=document.createElement('canvas');k.width=26*S;k.height=8.8*S;const c=k.getContext('2d'),X=x=>(x+13)*S,Y=y=>(8.8-y)*S;
    c.fillStyle=T_('#03130b');c.fillRect(0,0,k.width,k.height);
    maleKulisse(c,X(0),Y(1.6),6.7*S);
    const text=(t,x,y,g,f)=>{c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.font=`800 ${g*S}px "Saira Extra Condensed",sans-serif`;const m=c.measureText(t).width,mx=4.6*S;if(m>mx)c.font=`800 ${g*S*mx/m}px "Saira Extra Condensed",sans-serif`;c.fillText(t,X(x),Y(y))};
    c.fillStyle=T_('#062c1a');c.strokeStyle='#f3e58d';c.lineWidth=4;c.shadowColor='#e8e070';c.shadowBlur=22;c.beginPath();c.roundRect(X(-2.6),Y(7.15),5.2*S,.95*S,10);c.fill();c.stroke();c.shadowBlur=0;text(H.titel,0,6.65,.82,'#fbf4c4');
    for(const s of[-1,1]){c.shadowColor=T_('#16b063');c.shadowBlur=30;c.fillStyle=T_('#0c7a45');c.fillRect(X(s*10.1-2.5),Y(7.4),5*S,3.6*S);c.shadowBlur=0;c.strokeStyle='#0a1f15';c.lineWidth=6;c.strokeRect(X(s*10.1-2.5),Y(7.4),5*S,3.6*S)}
    text('„'+(this.prof.spitz||'Nobody')+'“',-10.1,6.35,.85,'#ffe98e');text(this.prof.name||'Dein Name',-10.1,5.05,.95,'#fff');maleScheibe(c,X(10.1),Y(5.6),1.55*S/225,false);
    c.fillStyle='#b51d26';c.beginPath();c.arc(X(0),Y(3.33),.9*S,0,7);c.fill();maleScheibe(c,X(0),Y(3.33),.74*S/225);
    // Backstage-Tür
    c.fillStyle='#7c8a82';c.fillRect(X(-12.7),Y(2.9),1.9*S,2.9*S);c.shadowColor='#ffd58a';c.shadowBlur=45;c.fillStyle='#f0c47c';c.fillRect(X(-12.55),Y(2.75),1.6*S,2.75*S);c.shadowBlur=0;c.fillStyle='#fbe2ab';c.fillRect(X(-12.3),Y(2.45),1.1*S,2.1*S);c.fillStyle=T_('#0b4f2e');c.fillRect(X(-12.65),Y(3.45),1.8*S,.42*S);text('Backstage',-11.75,3.23,.34,'#eaffee');
  }
  // Projektion
  mass(b,h){this.b=b;this.h=h;this.f=Math.min(h*1.12,b*.95);this.hy=h*.4}
  P(X,Y,Z){const s=this.f/(this.cam.z-Z);return[this.b/2+(X-this.cam.x)*s,this.hy-(Y-this.cam.y)*s,s]}
  poly(c,p,f,roh){c.fillStyle=roh?f:T_(f);c.beginPath();for(let i=0;i<p.length;i++){const q=this.P(...p[i]);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.closePath();c.fill()}
  linie(c,a,b,w,f){const p=this.P(...a),q=this.P(...b);c.strokeStyle=T_(f);c.lineWidth=w;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke()}
  zeichne(c,t,o={}){
    const{cam,b,h}=this,nah=cam.z-.7,B=H.breit,schlag=Ton.schlag(),puls=schlag<0?.5+.5*Math.sin(t*2):1-schlag;
    c.fillStyle='#020a06';c.fillRect(0,0,b,h);
    // Dachflächen
    for(const s of[-1,1]){const n=10;for(let i=0;i<n;i++){const z0=mische(H.wand,nah,i/n),z1=mische(H.wand,nah,(i+1)/n),g=(1-i/n)**1.2;for(let k=0;k<4;k++){const u0=k/4,u1=(k+1)/4,l=g*(1-u0)**1.7,y=u=>mische(H.eave,H.first,u),x=u=>s*B*(1-u);this.poly(c,[[x(u0),y(u0),z0],[x(u1),y(u1),z0],[x(u1),y(u1),z1],[x(u0),y(u0),z1]],`rgb(${4+14*l|0},${10+128*l|0},${8+58*l|0})`)}
      this.poly(c,[[s*B,0,z0],[s*B,H.eave,z0],[s*B,H.eave,z1],[s*B,0,z1]],`rgb(5,${8+30*g|0},${7+18*g|0})`)}}
    this.poly(c,[[-B,0,H.wand],[-B,H.eave,H.wand],[0,H.first,H.wand],[B,H.eave,H.wand],[B,0,H.wand]],'#06190f');
    // Stahlträger
    for(let Z=1.5;Z<nah-2.5;Z+=4.2){const w=this.P(0,0,Z)[2]*.085,g=1-(Z/40);c.strokeStyle=`rgb(${22+24*g|0},${34+34*g|0},${28+26*g|0})`;for(const s of[-1,1]){const lo=u=>this.P(s*B*(1-u),H.eave-.9+(H.first-H.eave)*u*.6,Z),hi=u=>this.P(s*B*(1-u),mische(H.eave,H.first,u),Z),L=(p,q)=>{c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1])};c.lineWidth=w*1.4;c.beginPath();L(lo(0),lo(1));L(hi(0),hi(1));c.stroke();c.lineWidth=w*.7;c.beginPath();for(let k=0;k<10;k++){L(lo(k/10),hi((k+.5)/10));L(hi((k+.5)/10),lo((k+1)/10))}c.stroke()}}
    // Boden, Laufsteg
    this.poly(c,[[-B,0,H.wand],[B,0,H.wand],[B,0,nah],[-B,0,nah]],'#040d08');
    const G=H.gang,W=H.gangB,ze=Math.min(nah,H.ende+3);
    this.poly(c,[[G-W,0,4.8],[G+W,0,4.8],[G+W,0,ze],[G-W,0,ze]],'#0c5b31');
    for(let Z=6;Z<ze-1;Z+=2)this.poly(c,[[G-W,0,Z],[G+W,0,Z],[G+W,0,Z+1],[G-W,0,Z+1]],'#0e6839');
    // Rückwand als Bild
    const a=this.P(-13,8.8,H.wand),d=this.P(13,0,H.wand);c.drawImage(this.wandbild,a[0],a[1],d[0]-a[0],d[1]-a[1]);
    this.buehne(c,t,o);
    for(const s of[-1,1]){c.shadowBlur=0;this.linie(c,[G+s*W,.02,4.9],[G+s*W,.02,ze],2.5,'#9dffb0')}
    this.publikum(c,t,o);this.licht(c,t,o,puls)}
  // Publikum von hinten nach vorn, der Spieler läuft dazwischen
  publikum(c,t,o){const{cam,b,h}=this,schlag=Ton.schlag();
    const W=[...(o.wachen||[])].sort((p,q)=>p.z-q.z);let gemalt=!o.spieler;const st=(o.stimmung??30)/100,n=this.fans.length;let j=0;
    for(let i=0;i<n;i++){const f=this.fans[i],dz=cam.z-f.z;
      while(W.length&&f.z>W[0].z){if(!gemalt&&W[0].z>o.spieler.z){this.spieler(c,o.spieler,t,o);gemalt=true}this.wache(c,W.shift())}
      if(!gemalt&&f.z>o.spieler.z){this.spieler(c,o.spieler,t,o);gemalt=true}
      if(dz<1.15)break;
      if(!f.gang&&this.spar>1&&dz>9&&(j++%this.spar))continue;
      const s=this.f/dz,x=b/2+(f.x-cam.x)*s;if(x<-s||x>b+s)continue;
      const huepf=ruhig?0:Math.max(0,Math.sin((schlag<0?t*3.2:schlag*PI)+(schlag<0?f.p*6:0)))*(.03+.13*st)*(f.k<.3+st*.7?1:0),y=this.hy-(huepf-cam.y)*s;
      const u=s*f.g/92,al=dz<2.2?klemm((dz-1.15)/1.05,0,1):1;c.globalAlpha=al;
      if(f.gang){const bild=Fans.gang[f.v][f.d<0?1:0];c.drawImage(bild,x-85*u,y-232*u,170*u,240*u);
        if(f.selfie===1){const hx=x-f.d*.45*s,hy=y-1.95*s-Math.sin(t*5)*.03*s;c.fillStyle='#0d0f12';c.fillRect(hx-.07*s,hy-.13*s,.14*s,.25*s);c.fillStyle='#d9f4ff';c.fillRect(hx-.055*s,hy-.11*s,.11*s,.2*s)}
        if(f.klatsch>0){const q=1-f.klatsch,hx=x-f.d*.75*s,hy=y-1.4*s;c.globalAlpha=1-q;c.strokeStyle='#fff6b8';c.lineWidth=.035*s;for(let w=0;w<8;w++){const e=w*PI/4,r0=(.12+q*.25)*s,r1=(.2+q*.42)*s;c.beginPath();c.moveTo(hx+Math.cos(e)*r0,hy+Math.sin(e)*r0);c.lineTo(hx+Math.cos(e)*r1,hy+Math.sin(e)*r1);c.stroke()}}}
      else{const hoch=f.k<.12+st*.75&&(schlag<0?Math.sin(t*1.3+f.p*20)>.2-st:true);c.drawImage(Fans.hinten[f.v][hoch?1:0],x-65*u,y-232*u,130*u,240*u);
        if(f.k<.018&&dz<16){c.fillStyle='#f3efdc';c.fillRect(x-.36*s,y-2.45*s,.72*s,.42*s);c.fillStyle='#b8202a';c.textAlign='center';c.textBaseline='middle';c.font=`800 ${.36*s}px "Saira Extra Condensed",sans-serif`;c.fillText('180',x,y-2.23*s)}}
      c.globalAlpha=1}
    if(!gemalt)this.spieler(c,o.spieler,t,o);for(const w of W)this.wache(c,w);
  }
  // Bodyguard: im Lauf von hinten, am Fuß der Treppe dreht er sich zum Publikum
  wache(c,w){if(this.cam.z-w.z<1)return;const p=this.P(w.x,0,w.z),s=Math.sin(w.geh)*.1;figur(c,p[0],p[1],p[2]*1.06,{haut:HAUT[w.d<0?1:3],haar:HAAR[0],frisur:w.d<0?'glatze':'kurz',shirt:'#15171c',hose:'#15171c',schuhe:'#0b0c0e',lang:1,gross:1.07,dick:1.22,hinten:w.steht?0:1,anzug:w.steht,brille:1,ruecken:'SECURITY',nr:'',schriftF:'#f4f4f0',geh:w.steht?null:w.geh,arme:w.steht?[[[-.33,1.2],[-.03,1.02]],[[.33,1.2],[.03,1.0]]]:[[[-.32,1.2],[-.29,.95+s]],[[.32,1.2],[.29,.95-s]]]})}
  licht(c,t,o,puls){const{cam,b,h}=this,hell=o.hell??1;
    c.globalCompositeOperation='lighter';
    for(let i=0;i<H.lampen;i++){const p=this.P((i-(H.lampen-1)/2)*4,8.7,9);if(cam.z<11)break;const w=(ruhig?0:Math.sin(t*.7+i*1.7)*.28)+(i-(H.lampen-1)/2)*.1,len=h*.8,x2=p[0]+Math.sin(w)*len,y2=p[1]+Math.cos(w)*len,br=h*.09,g=c.createLinearGradient(p[0],p[1],x2,y2),f=T_(i%2?'120,230,60':'30,220,110'),I=hell*(.16+.16*puls);g.addColorStop(0,`rgba(${f},${I})`);g.addColorStop(1,`rgba(${f},0)`);c.fillStyle=g;c.beginPath();c.moveTo(p[0]-3,p[1]);c.lineTo(p[0]+3,p[1]);c.lineTo(x2+br,y2);c.lineTo(x2-br,y2);c.fill();
      const r=p[2]*.9,e=c.createRadialGradient(p[0],p[1],0,p[0],p[1],r);e.addColorStop(0,`rgba(255,255,240,${hell})`);e.addColorStop(.18,`rgba(${f},${.75*hell})`);e.addColorStop(1,`rgba(${f},0)`);c.fillStyle=e;c.fillRect(p[0]-r,p[1]-r,2*r,2*r)}
    c.globalCompositeOperation='source-over';this.dunkelheit(c,t,o,hell)}
  dunkelheit(c,t,o,hell){const{b,h}=this;
    if(hell<1){c.fillStyle=`rgba(0,6,3,${.86*(1-hell)})`;c.fillRect(0,0,b,h);if(o.spieler){const p=this.P(o.spieler.x,o.spieler.y+.9,o.spieler.z);this.spieler(c,o.spieler,t);const e=c.createRadialGradient(p[0],p[1],0,p[0],p[1],p[2]*1.7);e.addColorStop(0,`rgba(200,255,214,${.17*(1-hell)})`);e.addColorStop(1,'rgba(200,255,214,0)');c.fillStyle=e;c.fillRect(0,0,b,h)}}
    const v=c.createRadialGradient(b/2,h*.5,h*.35,b/2,h*.55,Math.max(b,h)*.72);v.addColorStop(0,'rgba(0,8,4,0)');v.addColorStop(1,'rgba(0,8,4,.72)');c.fillStyle=v;c.fillRect(0,0,b,h);
  }
  buehne(c,t,o){
    const h=H.bh,z0=H.wand,z1=H.barre,z2=H.steg,s=H.stegB;
    // Treppe links zur Tür
    for(let i=4;i>=0;i--){const x=-8.5-i*.36,y=h-(i+1)*.27;this.poly(c,[[x-.36,0,2.9],[x,0,2.9],[x,y,2.9],[x-.36,y,2.9]],`rgb(${14-2*i},${70-7*i},${42-4*i})`);this.poly(c,[[x-.36,y,1.7],[x,y,1.7],[x,y,2.9],[x-.36,y,2.9]],'#23894c')}
    this.linie(c,[-8.5,2.7,2.9],[-10.3,1.1,2.9],2,'#cfe3d6');this.linie(c,[-8.5,1.6,2.9],[-8.5,2.7,2.9],2,'#cfe3d6');this.linie(c,[-10.3,0,2.9],[-10.3,1.1,2.9],2,'#cfe3d6');
    // T-Bühne
    this.poly(c,[[-8.5,h,z0],[8.5,h,z0],[8.5,h,z1],[-8.5,h,z1]],'#125c37');this.poly(c,[[-8.5,h,z1],[8.5,h,z1],[8.5,0,z1],[-8.5,0,z1]],'#04180e');
    this.poly(c,[[-s,h,z1-.02],[s,h,z1-.02],[s,h,z2],[-s,h,z2]],'#156a3f');this.poly(c,[[-s,h,z2],[s,h,z2],[s,0,z2],[-s,0,z2]],'#07291a');
    const k=[[-8.5,z1],[-s,z1],[-s,z2],[s,z2],[s,z1],[8.5,z1]];for(let i=0;i<5;i++)this.linie(c,[k[i][0],h,k[i][1]],[k[i+1][0],h,k[i+1][1]],3,'#8dffa2');
    for(let i=0;i<5;i++){const y=h-i*.32,Z=z1+i*.32,G=H.gang,W=H.gangB;this.poly(c,[[G-W,y,Z],[G+W,y,Z],[G+W,y-.32,Z],[G-W,y-.32,Z]],`rgb(14,${88-9*i},${48-5*i})`);if(i<4)this.poly(c,[[G-W,y-.32,Z],[G+W,y-.32,Z],[G+W,y-.32,Z+.32],[G-W,y-.32,Z+.32]],'#1b8449');this.linie(c,[G-W,y,Z],[G+W,y,Z],2,'#b2ffc0')}
    // Matte und Oche
    this.poly(c,[[-.75,h,z0+.1],[.75,h,z0+.1],[.75,h,H.oche],[-.75,h,H.oche]],'#0f1211');this.poly(c,[[-.88,h+.12,H.oche],[.88,h+.12,H.oche],[.88,h,H.oche],[-.88,h,H.oche]],'#f4f4ec');this.linie(c,[-.88,h+.12,H.oche],[.88,h+.12,H.oche],2,'#e2372b');
    const f=(x,Z,op)=>{const p=this.P(x,h,Z);figur(c,p[0],p[1],p[2]*1.2,op)};
    for(const d of[-1,1]){f(d*1.85,1.7,{shirt:'#30363a',lang:1,haut:HAUT[d<0?0:2],haar:HAAR[d<0?2:0],frisur:'kurz',arme:[[[-.3,1.2],[-.26,.94]],[[.3,1.2],[.26,.94]]]});const p=this.P(d*2.75,h,1.8),u=p[2];c.fillStyle='#53605a';c.fillRect(p[0]-.03*u,p[1]-1.3*u,.06*u,1.3*u);c.fillStyle=T_('#062416');c.strokeStyle=T_('#9dffb0');c.lineWidth=Math.max(1,.03*u);c.fillRect(p[0]-.42*u,p[1]-2.15*u,.84*u,.85*u);c.strokeRect(p[0]-.42*u,p[1]-2.15*u,.84*u,.85*u);c.fillStyle='#ffeaa0';c.font=`800 ${.5*u}px "Saira Extra Condensed",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('501',p[0],p[1]-1.7*u)}
    f(4.15,2.2,{shirt:'#16181c',lang:1,haut:HAUT[0],haar:HAAR[5],frisur:'kurz'});
    f(-3.6,2.2,{shirt:'#26357e',hose:'#26357e',lang:1,anzug:1,haut:HAUT[0],haar:HAAR[1],frisur:'kurz',arme:o.mc?[[[-.4,1.5],[-.62,1.85+.03*Math.sin(t*6)]],[[.3,1.24],[.06,1.52]]]:[[[-.31,1.2],[-.27,.93]],[[.3,1.24],[.1,1.4]]],mikro:o.mc?[.04,1.6]:[.09,1.48]});
    if(H.tanz&&o.tanz!=null)Tanz.gruppe(c,this,t,o.tanz,o.abgang);// nur der Walk-On gibt tanz an, sonst sind sie nicht da
    if(o.gegner)f(1.05,4.9,{...o.gegner,hinten:0});
    this.tische(c,o)}
  tische(c,o){const h=H.bh;
    for(const d of[-1,1]){const p=this.P(d*1.5,h,5.5),u=p[2],y=p[1]-1.0*u;c.fillStyle='#111614';c.beginPath();c.ellipse(p[0],p[1],.25*u,.06*u,0,0,7);c.fill();c.fillStyle='#8b9791';c.fillRect(p[0]-.03*u,y,.06*u,1.0*u);c.fillStyle='#5b3a20';c.beginPath();c.ellipse(p[0],y+.035*u,.44*u,.13*u,0,0,7);c.fill();c.fillStyle='#a8703f';c.beginPath();c.ellipse(p[0],y,.44*u,.13*u,0,0,7);c.fill();
      if(!(d<0&&o.genommen))for(let i=0;i<3;i++){const yy=y+(-.055+i*.05)*u,x=p[0]-.26*u+i*.03*u;c.lineWidth=.02*u;c.strokeStyle='#e8ebee';c.beginPath();c.moveTo(x,yy);c.lineTo(x+.28*u,yy);c.stroke();maleFlight(c,d<0?flightVon(this.prof):this.flight2||'#3b78e0',x+.27*u,yy-.03*u,.1*u,.06*u)}
      c.fillStyle='rgba(205,240,245,.85)';c.fillRect(p[0]+.26*u,y-.15*u,.08*u,.16*u)}
  }
  // Wer hinter den Tischen geht, wird von ihnen verdeckt: Tische noch einmal davor malen
  spieler(c,s,t,o){const p=this.P(s.x,s.y,s.z);figur(c,p[0],p[1],p[2]*1.06,{...kleid(s.wer||this.prof),hinten:s.vorn?0:1,name:(s.wer||this.prof).name,geh:s.geh,arme:s.arme});if(o&&!H.kneipe&&s.y>=H.bh&&s.z<5.5)this.tische(c,o)}
}
function kleid(p){return{haut:HAUT[p.haut],haar:HAAR[p.haar],frisur:p.frisur,shirt:p.shirt,shirt2:p.shirt2,muster:p.muster,ruecken:p.ruecken,nr:p.nr,vorn:p.vorn,schrift:p.schrift,schriftF:p.schriftF,schuhe:'#f1f1ec',hose:'#20232b',...statur(p)}}
// Größe in cm, Statur in Prozent. Figuren ohne Angabe sind 180 cm groß und normal gebaut.
const statur=p=>({gross:klemm(+p.gross||180,150,210)/180,dick:klemm(+p.dick||100,75,150)/100});
const POSEN=[{name:'Arme hoch',a:t=>[[[-.42,1.56],[-.44,1.95+.04*Math.sin(t*12)]],[[.42,1.56],[.44,1.95+.04*Math.sin(t*12)]]]},{name:'Faust',a:t=>[[[-.33,1.2],[-.2,1.02]],[[.36,1.45],[.32,1.8+.13*Math.sin(t*14)]]]},{name:'Lauschen',a:()=>[[[-.44,1.52],[-.15,1.72]],[[.44,1.52],[.15,1.72]]]}];
