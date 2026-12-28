// Fangesänge: eigene englische Texte und Melodien, gesungen mit bearbeiteten Stimmen aus dem VCTK Corpus (CC BY 4.0), aufgenommen als kleine Runde (Kneipe) und als große Menge (Halle).
// laenge = Dauer eines Durchgangs in Sekunden, danach beginnt der nächste genau im Takt
const GESAENGE=[
 {id:'oche',laenge:17.143,text:'Step up to the oche, let the arrows fly!'},
 {id:'treble',laenge:15.738,text:'Treble twenty! Treble twenty! Put it in the red!'},
 {id:'double',laenge:14.769,text:'La, la, la, hit the double!'},
 {id:'darts',laenge:16.271,text:'Play the darts! Three in the bed!'},
 {id:'song',laenge:10,text:'Throw me a dart and I’ll sing you a song …',nur:'kneipe'},
 {id:'180',laenge:12,text:'One hundred and eighty! Hey! Hey!',nur:'180'}];
const Gesang={
  fertig:{},an:true,warte:6,quelle:null,letzter:'',stoss:0,
  hole(S,klein){
    const d=`ton/${S.id}-${klein?'kneipe':'halle'}.mp3`;
    return this.fertig[d]=this.fertig[d]||(async()=>{const r=await fetch(d);if(!r.ok)throw 0;const b=await r.arrayBuffer();return await new Promise((ok,no)=>{const p=Ton.c.decodeAudioData(b,ok,no);p?.catch?.(no)})})().catch(()=>{delete this.fertig[d];return null})},
  staerke(){return H.kneipe?.5:.6*Math.max(.4,H.voll)},
  zeig(t){const e=$('liedtext');e.textContent=t?'♪ '+t:'';e.hidden=!t},
  async sing(id){
    const c=Ton.ac();if(!c||!this.an||this.quelle||this.sucht)return;this.sucht=1;const klein=!!H.kneipe,nr=this.nr;
    const W=GESAENGE.filter(s=>(!s.nur||(s.nur==='kneipe'&&klein))&&s.id!==this.letzter),S=GESAENGE.find(s=>s.id===id)||W[Math.random()*W.length|0];
    const b=await this.hole(S,klein);if(nr!==this.nr)return;this.sucht=0;if(!b){this.warte=15;return}if(!this.an||!this.szene)return;
    if(S.nur!=='180')this.letzter=S.id;if(!this.regler){this.regler=c.createGain();this.regler.gain.value=0;this.regler.connect(Ton.haupt)}
    const mal=S.id==='song'?2:1,t=c.currentTime+.05,Q=[];for(let i=0;i<mal;i++){const q=c.createBufferSource();q.buffer=b;q.connect(this.regler);q.start(t+i*S.laenge);Q.push(q)}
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
