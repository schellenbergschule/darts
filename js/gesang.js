// Fangesänge: überlieferte Melodien, die Fans wirklich singen, mit Darts-Texten, dazu gerufene Fansprüche.
// Stimmen aus dem VCTK Corpus (CC BY 4.0), darunter eine echte Menge und echter Applaus (CC0). Je eine Fassung für Kneipe und Halle.
const GESAENGE=[
 {id:'saints',text:'Oh when the darts go flying in …'},
 {id:'glory',text:'Glory, glory, treble twenty!'},
 {id:'bridge',text:'Treble twenty’s going down, going down …'},
 {id:'auld',text:'We’ll take a dart and throw it straight …'},
 {id:'treble',text:'Treble twenty! Treble twenty!'},
 {id:'lets',text:'Let’s go! Bullseye!'},
 {id:'180',text:'One hundred and eighty!',nur:'180'}];
// Eigene Aufnahmen: bleiben im Browser. Aus wenigen Stimmen kann das Spiel eine ganze Menge machen.
const EigenGesang={
  roh:[],menge:true,bereit:{},
  ort:()=>'gesang-'+KONTO,
  async lade(){const wer=KONTO;this.roh=[];this.bereit={};const d=await Ablage.hol(this.ort());if(wer!==KONTO)return;this.roh=d?.dateien||[];this.menge=d?.menge??true;this.zeig()},
  sichern(){this.bereit={};Ablage.setz(this.ort(),this.roh.length?{dateien:this.roh,menge:this.menge}:null);this.zeig()},
  zeig(t){const n=this.roh.length;$('gesanginfo').textContent=t||(n?`${n===1?'Eine Aufnahme':n+' Aufnahmen'} dabei: ${this.roh.map(d=>d.name).join(', ')}`:'Noch keine. Die Dateien bleiben auf deinem Gerät.');$('gesangweg').hidden=!n;$('gesangmenge').checked=this.menge},
  async neu(L){
    this.zeig('Wird geladen …');let f='';
    for(const d of L){if(this.roh.length>=5){f='Mehr als fünf Aufnahmen gehen nicht.';break}if(d.size>2e7){f=`${d.name} ist zu groß, nimm eine kürzere Aufnahme.`;continue}
      try{const b=await d.arrayBuffer();await this.lies(b.slice(0));this.roh.push({name:d.name.replace(/\.[^.]+$/,'').slice(0,30),b})}catch(e){f=`${d.name} kann dein Browser nicht abspielen. Versuch es mit MP3, M4A oder WAV.`}}
    this.sichern();if(f)this.zeig(f)},
  lies(b){const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;return new Promise((ok,no)=>{const p=new O(1,1,44100).decodeAudioData(b,ok,no);p?.catch?.(no)})},
  // Viele leicht verschobene Kopien und Hall: so klingt eine kleine Gruppe wie eine Halle
  async bau(i,klein){
    const k=i+'-'+klein;if(this.bereit[k])return this.bereit[k];const q=await this.lies(this.roh[i].b.slice(0)),L=Math.min(q.duration,30),O=window.OfflineAudioContext||window.webkitOfflineAudioContext,c=new O(2,Math.ceil((L+1.5)*44100),44100),aus=c.createGain(),n=this.menge?(klein?6:16):1;
    let sp=0,su=0;const D=q.getChannelData(0);for(let j=0;j<D.length;j+=7){su+=D[j]*D[j];sp++}const laut=.2/Math.max(.004,Math.sqrt(su/sp))/Math.sqrt(n);
    aus.gain.setValueAtTime(laut,0);aus.gain.setValueAtTime(laut,Math.max(0,L-.5));aus.gain.linearRampToValueAtTime(0,L+.05);const druck=c.createDynamicsCompressor();aus.connect(druck);druck.connect(c.destination);
    if(this.menge){const h=c.createConvolver(),s=klein?.5:1.4,ir=c.createBuffer(2,s*44100,44100);for(const ch of[0,1]){const d=ir.getChannelData(ch);for(let j=0;j<d.length;j++)d[j]=(Math.random()*2-1)*Math.exp(-5.5*j/d.length)}h.buffer=ir;const g=c.createGain();g.gain.value=klein?.25:.5;aus.connect(h);h.connect(g);g.connect(druck)}
    for(let j=0;j<n;j++){const s=c.createBufferSource(),p=c.createStereoPanner?.();s.buffer=q;if(n>1)s.playbackRate.value=1+(Math.random()-.5)*.022;if(p){p.pan.value=n>1?Math.random()*1.6-.8:0;s.connect(p);p.connect(aus)}else s.connect(aus);s.start(n>1?Math.random()*.085:0,0,30)}
    const r=await c.startRendering();let e=0;const X=[0,1].map(ch=>r.getChannelData(ch));for(const v of X[0])e+=v*v;const g=.17/Math.max(.01,Math.sqrt(e/X[0].length));for(const d of X)for(let j=0;j<d.length;j++)d[j]=Math.tanh(d[j]*g);// gleich laut wie die anderen Gesänge
    return this.bereit[k]=r}
};
const Gesang={
  fertig:{},an:true,warte:6,quelle:null,letzter:'',stoss:0,
  hole(S,klein){
    const d=`ton/${S.id}-${klein?'kneipe':'halle'}.mp3`;
    return this.fertig[d]=this.fertig[d]||(async()=>{const r=await fetch(d);if(!r.ok)throw 0;const b=await r.arrayBuffer();return await new Promise((ok,no)=>{const p=Ton.c.decodeAudioData(b,ok,no);p?.catch?.(no)})})().catch(()=>{delete this.fertig[d];return null})},
  staerke(){return H.kneipe?.5:.6*Math.max(.4,H.voll)},
  zeig(t){const e=$('liedtext');e.textContent=t?'♪ '+t:'';e.hidden=!t},
  async sing(id){
    const c=Ton.ac();if(!c||!this.an||this.quelle||this.sucht)return;this.sucht=1;const klein=!!H.kneipe,nr=this.nr;
    // Eigene Aufnahmen kommen bei jedem zweiten Lied dran
    const n=EigenGesang.roh.length,eigen=!id&&n&&!this.warEigen,W=GESAENGE.filter(s=>!s.nur&&s.id!==this.letzter),i=(this.eigenNr=((this.eigenNr??-1)+1)%Math.max(1,n)),S=eigen?{id:'eigen',text:'Deine Fans singen'}:GESAENGE.find(s=>s.id===id)||W[Math.random()*W.length|0];if(!id)this.warEigen=eigen;
    const b=eigen?await EigenGesang.bau(i,klein).catch(()=>null):await this.hole(S,klein);if(nr!==this.nr)return;this.sucht=0;if(!b){this.warte=15;return}if(!this.an||!this.szene)return;
    if(S.nur!=='180')this.letzter=S.id;if(!this.regler){this.regler=c.createGain();this.regler.gain.value=0;this.regler.connect(Ton.haupt)}
    const q=c.createBufferSource(),Q=[q];q.buffer=b;q.connect(this.regler);q.start(c.currentTime+.05);
    this.quelle=Q;this.zeig(S.text);Q.at(-1).onended=()=>{if(this.quelle===Q){this.quelle=null;this.zeig('');this.warte=4+Math.random()*8}}},
  aus(){const Q=this.quelle;this.quelle=null;this.sucht=0;this.ziel_=-1;this.zeig('');if(Q&&Ton.c){const t=Ton.c.currentTime;this.regler.gain.setTargetAtTime(0,t,.12);for(const q of Q)try{q.stop(t+.5)}catch(e){}}},
  start(sz){this.stopp();this.szene=sz;this.warte=1.2},
  stopp(){this.szene=null;this.nr=(this.nr||0)+1;this.aus()},
  schalte(an){this.an=an;this.nr=(this.nr||0)+1;if(!an)this.aus();else this.warte=1},
  // pro Bild: neue Gesänge starten, bei wichtigen Darts wird es still
  tick(dt,sz){
    if(!this.an)return;this.stoss=Math.max(0,this.stoss-dt);
    const m=sz.m,ernst=m.sieger<0&&(m.matchdart()||!!sz.bull||Neun.chance(m));
    if(!this.quelle&&!this.sucht&&!ernst&&(this.warte-=dt)<=0)this.sing();
    const l=ernst&&!sz.feier?.06:sz.ziel?(m.aufDoppel()?.35:.8):this.leise>0?.5:1;this.leise=Math.max(0,(this.leise||0)-dt);
    const z=this.staerke()*l*(this.stoss>0?1.3:1);if(this.regler&&this.quelle&&Math.abs(z-this.ziel_)>.01){this.ziel_=z;this.regler.gain.cancelScheduledValues(Ton.c.currentTime);this.regler.gain.setTargetAtTime(z,Ton.c.currentTime,ernst?.5:.2)}},
  // 180 unterbricht das laufende Lied, ein gewonnenes Leg startet eins
  feiern(id){this.stoss=6;if(id&&this.quelle){this.aus();this.warte=3;setTimeout(()=>this.szene&&this.sing(id),250)}else if(!this.quelle)this.sing(id)}
};
