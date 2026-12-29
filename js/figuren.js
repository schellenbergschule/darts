// Zeichnet Menschen aus runden Strichen. Maße in Metern, u = Pixel pro Meter.
const HAUT=['#f3cfb0','#e2b18c','#c98f66','#99683f','#6a4428'];
// Die ersten sechs sind natürlich, danach gefärbt
const HAAR=['#2a1c15','#5d3b22','#a8703a','#e0b660','#b5462b','#a9a9ab','#f1ead2','#e01f26','#f5781e','#ff5fae','#8a3fe0','#2369ea','#19b9d6','#2fb84a'],NATUR=HAAR.slice(0,6);
const FRISUR=[['kurz','Kurz'],['lang','Lang'],['iro','Iro'],['glatze','Glatze'],['kappe','Kappe']];
const MUSTER=[['uni','Einfarbig'],['streifen','Streifen'],['zacken','Zacken'],['halb','Halb und halb']];
const FARBEN=['#e2372b','#f39a1f','#f6d743','#1f8fe0','#6c3fd1','#e650a0','#f4f4f0','#1b1d22','#17b8a6','#8c1d2f'];
// k gleicht aus, wie breit die Schrift läuft
const SCHRIFTEN={block:{name:'Block',f:'"Saira Extra Condensed",sans-serif',w:800,k:1,gross:1},schwung:{name:'Schwung',f:'"Kaushan Script",cursive',w:400,k:1,gross:0},wucht:{name:'Wuchtig',f:'Bungee,sans-serif',w:400,k:.8,gross:1},comic:{name:'Comic',f:'Bangers,sans-serif',w:400,k:1.02,gross:1}};
function dunkel(h,f){const n=parseInt(h.slice(1),16);return`rgb(${(n>>16)*f|0},${(n>>8&255)*f|0},${(n&255)*f|0})`}
const RUHE=[[[-.31,1.2],[-.27,.93]],[[.31,1.2],[.27,.93]]];
const HOCH=[[[-.42,1.56],[-.42,1.95]],[[.42,1.56],[.42,1.95]]];
function figur(c,x,y,u,o){
  if(o.muster==='gold')o={...o,shirt:'#d99e22',shirt2:'#3a2408'};
  // gross streckt die ganze Figur, dick macht nur den Körper breiter, der Kopf bleibt gleich
  u*=o.gross||1;const D=o.dick||1,DS=1+(D-1)*.7;let bx=D;
  const X=a=>x+a*u*bx,Y=b=>y-b*u,haut=o.haut||HAUT[1],top=o.shirt||'#333',schatten=dunkel(top,.66),h=o.hinten;
  c.lineCap='round';c.lineJoin='round';
  const strich=(p,w,f)=>{c.strokeStyle=f;c.lineWidth=w*u;c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(X(a),Y(b)):c.moveTo(X(a),Y(b)));c.stroke()};
  const form=(p,f)=>{c.fillStyle=f;c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(X(a),Y(b)):c.moveTo(X(a),Y(b)));c.closePath();c.fill()};
  const kreis=(a,b,r,f,r2)=>{c.fillStyle=f;c.beginPath();c.ellipse(X(a),Y(b),r*u,(r2||r)*u,0,0,7);c.fill()};
  if(o.schatten!==0){c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x,y,.36*u*D,.09*u,0,0,7);c.fill()}
  // Beine
  const g=o.geh==null?0:Math.sin(o.geh)*.13,hose=o.hose||'#22252b',sch=o.schuhe||'#15161a';
  for(const s of[-1,1]){const l=Math.max(0,s*g)*1.5;strich([[s*.1,.9],[s*.115,.5+l*.7],[s*.12,.1+l]],.185*DS,s<0?hose:dunkel(hose[0]==='#'?hose:'#22252b',.82));strich([[s*.12-.03,.05+l],[s*.12+.03,.05+l]],.1,sch)}
  const arme=o.arme||RUHE;
  const arm=(a,s)=>{const[e,d]=a;strich([[s*.2,1.42],e],.155*DS,s<0?schatten:top);strich([e,d],(o.lang?.12:.09)*DS,o.lang?top:haut);kreis(d[0],d[1],.055,haut);
    if(o.pom)for(let i=0;i<14;i++){const w=i*2.4+(o.t||0)*3;strich([d,[d[0]+Math.cos(w)*.15,d[1]+Math.sin(w)*.15]],.03,i%3?'#ffd957':'#fff4c2')}};
  if(!h){}else arme.forEach((a,i)=>arm(a,i?1:-1));
  if(o.frisur==='lang'&&!h)kreis(0,1.6,.15,o.haar,.25);
  // Rumpf
  const bauch=(D-1)*(D>1?.17:.05),R=[[-.25,1.47],[-.09,1.56],[.09,1.56],[.25,1.47],[.22+bauch*.5,1.3],[.205+bauch,1.1],[.21+bauch*.8,.95],[.215,.84],[-.215,.84],[-.21-bauch*.8,.95],[-.205-bauch,1.1],[-.22-bauch*.5,1.3]];
  form(R,top);
  if(o.muster&&o.muster!=='uni'){c.save();c.beginPath();R.forEach(([a,b],i)=>i?c.lineTo(X(a),Y(b)):c.moveTo(X(a),Y(b)));c.closePath();c.clip();c.translate(x,0);c.scale(D,1);c.translate(-x,0);bx=1;const f=o.shirt2||'#fff';
    if(o.muster==='streifen')for(const a of[-.17,-.05,.07,.19])strich([[a,1.6],[a,.8]],.05,f);
    if(o.muster==='halb')form([[0,1.6],[.3,1.6],[.3,.8],[0,.8]],f);
    if(o.muster==='zacken')form([[-.3,.8],[-.3,1.02],[-.2,1.18],[-.1,1.0],[0,1.2],[.1,1.0],[.2,1.18],[.3,1.02],[.3,.8]],f);
    lohnShirt(c,o,X,Y,u,f);c.restore();bx=D}
  form([[-.25,1.47],[-.16,1.51],[-.13,.84],[-.215,.84],[-.205,1.15]],'rgba(0,0,0,.2)');
  if(o.anzug&&!h){form([[-.08,1.55],[.08,1.55],[0,1.12]],'#f4f4f4');form([[-.022,1.52],[.022,1.52],[.03,1.24],[0,1.17],[-.03,1.24]],'#c2202c')}
  if(o.pom&&!h)form([[-.25,1.47],[-.1,1.55],[.21,.95],[.21,.84],[.11,.84]],'#ffd957');
  // Schriftzug: hinten Text und Nummer, vorn ein kleiner Text auf der Brust
  {const sf=o.schriftF||o.shirt2||'#fff',S=SCHRIFTEN[o.schrift]||SCHRIFTEN.block,n=parseInt(sf.slice(1),16),hell=((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)>120;
    const t=(s,b,g,w)=>{if(!s)return;s=S.gross?String(s).toUpperCase():String(s);c.font=`${S.w} ${g*u}px ${S.f}`;const m=c.measureText(s).width;if(m>w*u*D)c.font=`${S.w} ${g*u*w*u*D/m}px ${S.f}`;c.lineWidth=.03*u;c.strokeStyle=hell?'rgba(0,0,0,.75)':'rgba(255,255,255,.8)';if((o.muster&&o.muster!=='uni')||sf===top)c.strokeText(s,x,Y(b));c.fillStyle=sf;c.fillText(s,x,Y(b))};
    c.textAlign='center';c.textBaseline='middle';
    if(h&&(o.name||o.ruecken)){t(o.ruecken??o.name,1.37,.095*S.k,.38);t(o.nr??'180',1.17,.24*S.k,.36)}
    if(!h&&o.vorn)t(o.vorn,1.33,.085*S.k,.34)}
  // Kopf
  bx=1;
  strich([[0,1.62],[0,1.53]],.1,dunkel(haut,.84));kreis(0,1.71,.112,haut,.14);
  const H=o.haar||HAAR[0];
  c.save();
  if(o.frisur!=='glatze'){
    c.beginPath();if(h)c.rect(X(-.3),Y(2.2),.6*u,.56*u);else{c.moveTo(X(-.2),Y(2));c.lineTo(X(.2),Y(2));c.lineTo(X(.2),Y(1.73));c.lineTo(X(.07),Y(1.79));c.lineTo(X(-.09),Y(1.77));c.lineTo(X(-.2),Y(1.7))}c.clip();
    if(o.frisur==='iro'){for(let i=-2;i<3;i++)form([[i*.022-.03,1.78],[i*.012,2.03-Math.abs(i)*.03],[i*.022+.03,1.78]],H);if(h)strich([[0,1.85],[0,1.66]],.06,H)}
    else kreis(0,1.735,.124,o.frisur==='kappe'?(o.shirt2||'#fff'):H,.14)}
  c.restore();
  if(o.frisur==='lang'&&h)kreis(0,1.62,.135,H,.23);
  if(o.frisur==='kappe'&&!h)strich([[-.11,1.79],[.11,1.79]],.035,dunkel(o.shirt2||'#ffffff',.75));
  if(!h){kreis(-.042,1.715,.013,'#1c1714');kreis(.042,1.715,.013,'#1c1714');if(o.brille){strich([[-.105,1.725],[.105,1.725]],.012,'#0b0c0e');for(const s of[-1,1])strich([[s*.03,1.715],[s*.065,1.715]],.042,'#0b0c0e')}c.strokeStyle='#8a3a33';c.lineWidth=.016*u;c.beginPath();c.arc(x,Y(1.675),.04*u,.35,PI-.35);c.stroke();bx=D;arme.forEach((a,i)=>arm(a,i?1:-1));bx=1}
  if(o.mikro){const m=o.mikro;strich([[m[0]+.03,m[1]-.13],m],.03,'#111');kreis(m[0],m[1],.036,'#5b5f66')}
}
// Vorgerenderte Fans: 40 Varianten von hinten (Arme unten/oben) und Reihen am Laufsteg von vorn
const Fans={bau(){
  const mk=(w,h,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'));return k},U=92;
  const F=['#e2372b','#f6d743','#2cb567','#3b78e0','#f08a2a','#ecece6','#d9559f','#7a45c2','#2a2d38','#38508c'];let s=7;const z=()=>(s=s*16807%2147483647)/2147483647,w=a=>a[z()*a.length|0];
  const hut=(c,k,x)=>{if(k===1&&!this.winter)k=2;const y=b=>232-b*U;c.lineWidth=1;
    if(k===1){c.fillStyle='#d8322b';c.beginPath();c.moveTo(x-12,y(1.8));c.quadraticCurveTo(x,y(2.15),x+17,y(2.0));c.lineTo(x+12,y(1.8));c.fill();c.fillStyle='#f3f3ea';c.fillRect(x-14,y(1.83),28,6);c.beginPath();c.arc(x+17,y(2.0),4.5,0,7);c.fill()}
    if(k===2){c.fillStyle=w(F);c.beginPath();c.moveTo(x-11,y(1.8));c.lineTo(x,y(2.2));c.lineTo(x+11,y(1.8));c.fill()}
    if(k===3){c.fillStyle='#e8c14a';c.beginPath();c.moveTo(x-12,y(1.8));for(let i=0;i<4;i++){c.lineTo(x-12+i*7,y(2.0));c.lineTo(x-8+i*7,y(1.88))}c.lineTo(x+12,y(1.8));c.fill()}
    if(k===4){c.fillStyle='#d9b36b';c.beginPath();c.ellipse(x,y(1.8),23,6,0,0,7);c.fill();c.fillRect(x-10,y(1.95),20,13)}};
  const licht=(c,a)=>{c.globalCompositeOperation='source-atop';const g=c.createLinearGradient(0,40,0,232);g.addColorStop(0,T_(`rgba(60,235,120,${a})`));g.addColorStop(.45,T_(`rgba(8,70,38,${H.kneipe?a*.5:a+.12})`));g.addColorStop(1,H.kneipe?'rgba(20,10,4,.6)':'rgba(0,8,5,.94)');c.fillStyle=g;c.fillRect(0,0,200,240)};
  this.hinten=[];this.gang=[];
  for(let i=0;i<40;i++){const o={hinten:1,schatten:0,haut:w(HAUT),haar:w(NATUR),frisur:w(['kurz','kurz','lang','kurz','glatze']),shirt:w(F),lang:z()<.5},k=z()<.45?1+(z()*4|0):0,a=.3+z()*.2,seite=z();
    this.hinten.push([0,1].map(f=>mk(130,240,c=>{const arme=f?(seite<.6?HOCH:seite<.8?[HOCH[0],RUHE[1]]:[RUHE[0],HOCH[1]]).map(v=>v.map(([p,q])=>[p,q+(z()-.5)*.12])):RUHE;figur(c,65,232,U,{...o,arme});hut(c,k,65);licht(c,a)})))}
  for(let i=0;i<14;i++){const o={schatten:0,haut:w(HAUT),haar:w(NATUR),frisur:w(['kurz','lang','kurz','iro']),shirt:w(F),muster:w(['uni','streifen','uni','zacken']),shirt2:w(F)},k=z()<.5?1+(z()*4|0):0;
    this.gang.push([-1,1].map(d=>mk(170,240,c=>{const aus=[[.42,1.42],[.72,1.38]],ob=[[.38,1.58],[.4,1.92]],arme=d>0?[ob.map(([p,q])=>[-p,q]),aus]:[aus.map(([p,q])=>[-p,q]),ob];figur(c,85,232,U,{...o,arme});hut(c,k,85);licht(c,.16)})))}
}};
