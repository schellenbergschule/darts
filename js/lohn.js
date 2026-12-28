// Belohnungen: jeder Eintrag gehört zu einem Erfolg im Regal. [Erfolg, Art, Kennung, Name]
const LOHN=[
 ['s180','flight','sterne','Sterne'],['s180x10','flight','feuer','Flammen'],['f170','flight','schuppen','Fischschuppen'],['gross','flight','gold','Gold'],['neun','flight','diamant','Diamant'],
 ['kneipe','shirt','karo','Kneipenkaro'],['f100','shirt','scheibe','Dartscheibe'],['regio','shirt','sterne','Sterne'],['rivale','shirt','feuer','Flammen'],['wm','shirt','gold','Weltmeister-Gold'],
 ['karte','song','buehne','Große Bühne'],['show','song','konfetti','Konfettiregen'],['wmda','song','palast','Palastfanfare']];
const Lohn={
  ART:{flight:'Flight',shirt:'Shirt',song:'Song'},
  text:l=>`${Lohn.ART[l[1]]} „${l[3]}“`,
  von:id=>LOHN.find(l=>l[0]===id),
  // Welcher Erfolg fehlt noch? null heißt: frei
  sperre(art,k){const l=LOHN.find(l=>l[1]===art&&l[2]===k);return l&&!spiel.bilanz.erfolge?.[l[0]]?ERFOLGE.find(e=>e[0]===l[0]):null},
  frei:()=>LOHN.filter(l=>spiel.bilanz.erfolge?.[l[0]]).length,
  hinweis(e){if(!Regal.an)Regal.zeig(`Noch gesperrt. ${e[2]}!`)}
};
const stern=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.42:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill()};
FLIGHTM.push(['sterne','Sterne',2],['feuer','Flammen',3],['schuppen','Fischschuppen',2],['gold','Gold',0],['diamant','Diamant',0]);
MUSTER.push(['karo','Kneipenkaro'],['scheibe','Dartscheibe'],['sterne','Sterne'],['feuer','Flammen'],['gold','Weltmeister-Gold']);
// Flammenzungen in einem Feld, das unten beginnt
function flammen(c,x,y,b,h,f){c.fillStyle=f;c.beginPath();c.moveTo(x,y+h);const n=4;for(let i=0;i<n;i++){const a=x+b*i/n,w=b/n,z=h*(i%2?.72:1);c.quadraticCurveTo(a-w*.1,y+h-z*.45,a+w*.55,y+h-z);c.quadraticCurveTo(a+w*.6,y+h-z*.5,a+w,y+h-z*.28)}c.lineTo(x+b,y+h);c.fill()}
function lohnFlight(c,F,x,y,b,h){
  const[A,B,C]=F.f;
  if(F.m==='sterne')for(const[u,v,r]of[[.5,.3,.17],[.25,.62,.15],[.75,.62,.15],[.5,.88,.12]])stern(c,x+u*b,y+v*h,r*b,B);
  if(F.m==='feuer'){flammen(c,x,y+h*.12,b,h*.88,B);flammen(c,x+b*.06,y+h*.5,b*.88,h*.5,C)}
  if(F.m==='schuppen'){c.lineWidth=Math.max(.6,b*.045);c.strokeStyle=B;for(let j=0;j<7;j++)for(let i=-1;i<4;i++){c.beginPath();c.arc(x+(i+(j%2?.5:0)+.5)*b/3,y+j*h/6.4,b/6,0,PI);c.stroke()}}
  if(F.m==='gold'){const g=c.createLinearGradient(x,y,x+b,y+h);[[0,'#8a5a0a'],[.28,'#ffd957'],[.45,'#fffbe0'],[.6,'#e9ad1c'],[1,'#8a5a0a']].forEach(q=>g.addColorStop(...q));c.fillStyle=g;c.fillRect(x,y,b,h)}
  if(F.m==='diamant'){c.fillStyle='#bdeeff';c.fillRect(x,y,b,h);const P=[[0,0,'#ffffff'],[1,0,'#7fd0f2'],[1,.5,'#e8fbff'],[1,1,'#58aede'],[0,1,'#9fe2fa'],[0,.5,'#3f95cc']];P.forEach(([u,v,f],i)=>{const[p,q]=P[(i+1)%6];c.fillStyle=f;c.beginPath();c.moveTo(x+b*.5,y+h*.45);c.lineTo(x+u*b,y+v*h);c.lineTo(x+p*b,y+q*h);c.fill()});stern(c,x+b*.5,y+h*.45,b*.17,'#fff')}
}
// Shirt-Muster; X und Y rechnen Meter in Pixel um, u ist die Größe eines Meters
function lohnShirt(c,o,X,Y,u,f){
  if(o.muster==='karo')for(let i=0;i<7;i++)for(let j=0;j<11;j++){const a=(i%2)+(j%2);if(a){c.globalAlpha=a===2?1:.45;c.fillStyle=f;c.fillRect(X(-.28+i*.08),Y(1.6-j*.075),.081*u,.076*u)}}
  if(o.muster==='scheibe'){const m=[X(0),Y(1.13)];for(let i=0;i<20;i++){c.fillStyle=f;c.globalAlpha=i%2?.9:.18;c.beginPath();c.moveTo(...m);c.arc(...m,.5*u,(i-.5)*PI/10,(i+.5)*PI/10);c.fill()}c.globalAlpha=1;c.strokeStyle=o.shirt;c.lineWidth=.022*u;for(const r of[.12,.2]){c.beginPath();c.arc(...m,r*u,0,7);c.stroke()}}
  if(o.muster==='sterne')for(let j=0;j<6;j++)for(let i=0;i<4;i++)stern(c,X(-.2+i*.13+(j%2?.065:0)),Y(1.5-j*.125),.038*u,f);
  if(o.muster==='feuer'){flammen(c,X(-.24),Y(1.33),.48*u,.5*u,f);c.globalAlpha=.5;flammen(c,X(-.2),Y(1.1),.4*u,.27*u,'#fff')}
  if(o.muster==='gold'){const g=c.createLinearGradient(X(-.25),Y(1.55),X(.25),Y(.85));[[0,'#a8700f'],[.3,'#f3bd35'],[.46,'#fff3b8'],[.6,'#f0b429'],[1,'#a06a0c']].forEach(q=>g.addColorStop(...q));c.fillStyle=g;c.fillRect(X(-.3),Y(1.6),.6*u,.8*u);c.globalAlpha=1;c.fillStyle='#3a2408';c.fillRect(X(-.3),Y(.885),.6*u,.05*u)}
  c.globalAlpha=1;
}
SONGS.push(
 {id:'buehne',name:'Große Bühne',art:'Stolz und breit, 132 Schläge',bpm:132,wave:'sawtooth',grund:41,akk:[0,5,9,7],bass:'x..x..x.x..x..x.',lead:[12,,,16,,,19,,,,21,,19,,16,, 17,,,16,,,14,,,,12,,14,,16,,],dur:1,kick:'x...x...x...x...',snare:'....x.......x..x',hat:'..x...x...x...x.'},
 {id:'konfetti',name:'Konfettiregen',art:'Verspielt und hüpfend, 146 Schläge',bpm:146,wave:'square',grund:46,akk:[0,9,5,7],bass:'..x...x...x...x.',lead:[12,16,19,,16,,24,,23,,19,,16,,,, 17,21,24,,21,,19,,16,,14,,12,,,],dur:1,kick:'x...x...x...x.x.',snare:'....x.......x...',hat:'x.xxx.xxx.xxx.xx'},
 {id:'palast',name:'Palastfanfare',art:'Mächtig und feierlich, 104 Schläge',bpm:104,wave:'sawtooth',grund:38,akk:[0,8,3,10],bass:'x...x...x...x.x.',lead:[12,,,12,12,,19,,,,,,17,,15,, 20,,,19,17,,15,,14,,15,,17,,19,],kick:'x.......x..x....',snare:'....x.......x.xx',hat:'x...x...x...x...'});
