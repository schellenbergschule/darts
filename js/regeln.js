// Dartscheibe, Finish-Wege, Spielstand und Computergegner. Keine Grafik.
const SEG=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];
const RAD={bull:6.35,b25:15.9,t0:99,t1:107,d0:162,d1:170,rand:225};
const hyp=Math.hypot, PI=Math.PI;

// Trefferpunkt in Millimetern (0,0 = Bullseye, y nach unten) -> Feld
function treffer(x,y){
  const r=hyp(x,y);
  if(r<=RAD.bull)return{n:25,m:2,v:50};
  if(r<=RAD.b25)return{n:25,m:1,v:25};
  if(r>RAD.d1)return{n:0,m:0,v:0};
  const i=((Math.round(Math.atan2(x,-y)/(PI/10))%20)+20)%20,n=SEG[i];
  const m=r>=RAD.d0?2:r>=RAD.t0&&r<=RAD.t1?3:1;
  return{n,m,v:n*m};
}
// Abstand zum nächsten Draht in Millimetern
function drahtAbstand(x,y){
  const r=hyp(x,y);let d=Math.min(...[RAD.bull,RAD.b25,RAD.t0,RAD.t1,RAD.d0,RAD.d1].map(k=>Math.abs(r-k)));
  if(r>RAD.b25&&r<RAD.d1){const a=(Math.atan2(x,-y)/(PI/10)+20.5)%1;d=Math.min(d,r*Math.sin(Math.min(a,1-a)*PI/10))}
  return d}
// Bouncer: nur direkt am Draht und auch dann selten. guete unter 1 = bessere Darts
const DRAHT=.8,PRALL=.045;
const prallt=(x,y,guete=1)=>drahtAbstand(x,y)<DRAHT&&Math.random()<PRALL*guete;
function zielPunkt(w){
  if(w.n===25)return w.m===2?[0,0]:[0,-11];
  const a=SEG.indexOf(w.n)*PI/10,r=w.m===3?103:w.m===2?166:134;
  return[Math.sin(a)*r,-Math.cos(a)*r];
}
function kurz(w){return !w.v?'0':w.n===25?(w.m===2?'Bull':'25'):['','','D','T'][w.m]+w.n}

const LIEBLING=[20,16,18,12,10,8,4,14,6,2,19,17,15,13,11,9,7,5,3,1];
const WUERFE=[];
for(let n=1;n<=20;n++){WUERFE.push({n,m:1,v:n,c:.4},{n,m:3,v:3*n,c:2+(20-n)*.12},{n,m:2,v:2*n,c:4})}
WUERFE.push({n:25,m:1,v:25,c:2.5},{n:25,m:2,v:50,c:4});
const wegMerk={};
// Bester Weg, um "rest" mit höchstens d Darts auf Doppel zu beenden
function weg(rest,d){
  if(d<1||rest<2||rest>60*(d-1)+50)return null;
  const k=rest+'/'+d;if(k in wegMerk)return wegMerk[k];
  let best=null;
  const nimm=(c,w)=>{if(!best||c<best.c)best={c,w}};
  if(rest===50)nimm(4.5,[{n:25,m:2,v:50}]);
  if(rest<=40&&rest%2===0)nimm(LIEBLING.indexOf(rest/2)*.35,[{n:rest/2,m:2,v:rest}]);
  if(d>1)for(const w of WUERFE){const s=weg(rest-w.v,d-1);if(s)nimm(w.c+1.2+s.c,[w,...s.w])}
  return wegMerk[k]=best;
}
// Worauf sollte man jetzt zielen?
function ratZiel(rest,d){
  const f=weg(rest,d);if(f)return f.w[0];
  if(rest-60>170)return{n:20,m:3,v:60};
  let best=null,bc=1e9;
  for(const w of WUERFE){const r=rest-w.v;if(r<2)continue;const s=weg(r,3),c=w.c*1.3+(s?s.c:14+r/20);if(c<bc){bc=c;best=w}}
  return best||{n:1,m:1,v:1};
}

class Match{
  constructor({saetze,legs,regel}){
    // Sonderregeln: anderer Start, Doppel zum Anfangen, Uhr pro Dart
    const R=regel||{};this.start=R.start||[501,501];this.rein=!!R.rein;this.blitz=R.blitz||0;this.drin=[!this.rein,!this.rein];
    Object.assign(this,{saetze,legsProSatz:legs,rest:[...this.start],legs:[0,0],sets:[0,0],am:0,legStart:0,satzStart:0,darts:[],anfang:this.start[0],legNr:1,legDarts:[0,0],sieger:-1});
    this.stat=[0,1].map(()=>({punkte:0,darts:0,s180:0,s140:0,s100:0,finish:0,bouncer:0,doppel:0,doppelTreffer:0,legs:0}));
  }
  // Worauf jetzt zielen? Beim Doppel-Start zuerst auf ein Doppel
  ziel(i=this.am){return this.drin[i]?ratZiel(this.rest[i],3-this.darts.length):{n:20,m:2,v:40}}
  aufDoppel(i=this.am){if(!this.drin[i])return false;const r=this.rest[i];return r===50||(r<=40&&r%2===0)}
  matchdart(i=this.am){return this.aufDoppel(i)&&this.legs[i]===this.legsProSatz-1&&this.sets[i]===this.saetze-1}
  wirf(t){
    const i=this.am,s=this.stat[i];
    if(this.aufDoppel(i))s.doppel++;
    this.darts.push(t);s.darts++;this.legDarts[i]++;if(t.bounce)s.bouncer++;
    if(!this.drin[i]){if(t.m===2)this.drin[i]=true;else if(t.v)t={...t,v:0}}
    const r=this.rest[i]-t.v;
    if(r<0||r===1||(r===0&&t.m!==2)){
      s.darts+=3-this.darts.length;this.legDarts[i]+=3-this.darts.length;s.punkte-=this.anfang-this.rest[i];this.rest[i]=this.anfang;
      return{typ:'bust',punkte:0};
    }
    this.rest[i]=r;s.punkte+=t.v;
    const p=this.anfang-r;
    if(r===0){
      s.doppelTreffer++;s.finish=Math.max(s.finish,p);if(p===180)s.s180++;
      const neun=this.legDarts[i]===9&&this.start[i]===501;if(neun)s.neun=(s.neun||0)+1;
      s.legs++;this.legs[i]++;
      if(this.legs[i]>=this.legsProSatz){this.sets[i]++;
        if(this.sets[i]>=this.saetze){this.sieger=i;return{typ:'match',punkte:p,neun}}
        return{typ:'satz',punkte:p,neun}}
      return{typ:'leg',punkte:p,neun};
    }
    if(this.darts.length===3){if(p===180)s.s180++;else if(p>=140)s.s140++;else if(p>=100)s.s100++;return{typ:'aufnahme',punkte:p}}
    return{typ:'dart',punkte:p};
  }
  weiter(typ){
    this.darts=[];
    if(typ==='satz'){this.legs=[0,0];this.satzStart^=1;this.legStart=this.satzStart}
    else if(typ==='leg')this.legStart^=1;
    if(typ==='satz'||typ==='leg'){this.rest=[...this.start];this.drin=[!this.rein,!this.rein];this.legDarts=[0,0];this.am=this.legStart;this.legNr++}
    else this.am^=1;
    this.anfang=this.rest[this.am];
  }
  schnitt(i){const s=this.stat[i];return s.darts?s.punkte/s.darts*3:0}
}
function gauss(){let u=0;while(!u)u=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*PI*Math.random())}
// Streuung in Millimetern je Stufe
const STUFEN={leicht:{name:'Leicht',streu:25,hand:.85},mittel:{name:'Mittel',streu:17,hand:1},schwer:{name:'Schwer',streu:12,hand:1.06},legende:{name:'Legende',streu:8.2,hand:1.12}};
function computerWurf(m,streu){
  const w=m.ziel(),[x,y]=zielPunkt(w),s=streu*(m.matchdart()?1.15:1);
  return[x+gauss()*s,y+gauss()*s];
}
if(typeof module!=='undefined')module.exports={drahtAbstand,prallt,treffer,zielPunkt,weg,ratZiel,Match,STUFEN,computerWurf,kurz};
