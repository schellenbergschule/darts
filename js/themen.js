// Merken im Browser dieses Geräts
let KONTO='';
const lies=(k,d)=>{try{return{...d,...JSON.parse(localStorage.getItem(`walkon-${KONTO}-${k}`)||'{}')}}catch(e){return{...d}}},merke=(k,v)=>{try{localStorage.setItem(`walkon-${KONTO}-${k}`,JSON.stringify(v))}catch(e){}if(KONTO)Wolke.merk(k)};
// Jedes Turnier hat seine Halle und seine Farbe. Grün gehört der WM.
const GROSS={wand:1,barre:3.2,steg:6.6,stegB:1.95,oche:3.75,gang:-5,gangB:1.35,ende:34,breit:19,eave:7.5,first:11.5,bh:1.6,stop:4.8,weg:[[-5,2.75],[-2.2,2.75],[-1.15,4.75]],kamX:1,kamY:2.75,zeit:30,tanz:1,voll:1,lampen:8};
const HALLEN={
 wm:{titel:'DARTS-WM'},
 regio:{h:22,titel:'REGIONAL-CUP',ende:20,breit:14,tanz:0,voll:.8,zeit:20,lampen:5},
 quali:{h:205,s:.35,titel:'QUALIFIKATION',ende:16,breit:14,tanz:0,voll:.22,zeit:16,lampen:4},
 tour:{h:352,titel:'PROFI-TOUR',ende:24,breit:16,tanz:0,voll:.9,zeit:24,lampen:6},
 masters:{h:46,titel:'FRÜHJAHRS-MASTERS'},matchplay:{h:212,titel:'SOMMER-MATCHPLAY'},grandprix:{h:318,titel:'HERBST-GRAND-PRIX'},
 eigen:{h:200,titel:'DEIN TURNIER'},
 liga:{h:266,titel:'PREMIER LEAGUE'},
 kneipe:{h:30,kneipe:1,titel:'',breit:4.2,eave:3.1,ende:13,gang:0,gangB:.75,bh:0,stop:5.4,oche:3.4,weg:[[-.55,4.9]],kamX:.35,kamY:2.15,zeit:14,tanz:0,voll:1}};
const H={...GROSS};let THEMA='wm';
const farbSpeicher=new Map();
// Grüntöne des Ally Pally in die Farbe des Turniers drehen, alles andere bleibt
function T_(f){
  const t=HALLEN[THEMA];if(t.h==null)return f;
  let r=farbSpeicher.get(f);if(r)return r;
  let m,R,G,B,A='';
  if(f[0]==='#'){const x=f.length===4?f.replace(/[0-9a-f]/gi,'$&$&'):f;R=parseInt(x.slice(1,3),16);G=parseInt(x.slice(3,5),16);B=parseInt(x.slice(5,7),16)}
  else{m=f.match(/[\d.]+/g).map(Number);[R,G,B]=m;if(m.length>3)A=','+m[3]}
  const M=Math.max(R,G,B)/255,N=Math.min(R,G,B)/255,l=(M+N)/2,d=M-N;let h=0;
  if(d){const q=[R/255,G/255,B/255];h=M===q[0]?((q[1]-q[2])/d%6):M===q[1]?(q[2]-q[0])/d+2:(q[0]-q[1])/d+4;h=(h*60+360)%360}
  const s=d?d/(1-Math.abs(2*l-1)):0;
  if(h<75||h>175||s<.08)r=f;
  else{const H2=(t.h+(h-142)*.4+360)%360,S2=Math.min(1,s*(t.s??1.02)),a=S2*Math.min(l,1-l),k=n=>{const x=(n+H2/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(x-3,9-x,1))))};r=/^[\d]/.test(f)?`${k(0)},${k(8)},${k(4)}`:A?`rgba(${k(0)},${k(8)},${k(4)}${A})`:`rgb(${k(0)},${k(8)},${k(4)})`}
  if(farbSpeicher.size>4000)farbSpeicher.clear();farbSpeicher.set(f,r);return r}
function setzThema(id){THEMA=id;farbSpeicher.clear();for(const k in H)delete H[k];Object.assign(H,GROSS,HALLEN[id]);Fans.bau()}
