// Alles, was man hört: eigene Melodien, Publikum, Pfeile, Stimmen.
const SONGS=[
 {id:'welle',name:'Grüne Welle',art:'Tanzbar, 128 Schläge',bpm:128,wave:'sawtooth',grund:45,akk:[0,8,3,10],bass:'x.x.x.x.x.x.x.x.',lead:[12,,,15,,,19,,17,,15,,12,,10,, 12,,,15,,,20,,19,,17,,15,,,],kick:'x...x...x...x...',snare:'....x.......x...',hat:'..x...x...x...x.'},
 {id:'hymne',name:'Kneipenhymne',art:'Zum Mitsingen, 108 Schläge',bpm:108,wave:'square',grund:43,akk:[0,5,7,0],bass:'x...x.x.x...x.x.',lead:[7,,7,,9,,11,,12,,,,11,,9,, 7,,4,,7,,9,,7,,,,,,,],dur:1,kick:'x.....x.x.......',snare:'....x.......x..x',hat:'x.x.x.x.x.x.x.x.'},
 {id:'nacht',name:'Nachtschicht',art:'Düster und cool, 96 Schläge',bpm:96,wave:'triangle',grund:40,akk:[0,0,8,7],bass:'x..x..x.x..x..x.',lead:[12,,,,,,10,,7,,,,,,3,, 5,,,,7,,,,8,,7,,5,,3,],kick:'x.......x.x.....',snare:'....x.......x...',hat:'xxxxxxxxxxxxxxxx'},
 {id:'rausch',name:'Doppelrausch',art:'Schnell und laut, 164 Schläge',bpm:164,wave:'sawtooth',grund:47,akk:[0,7,9,5],bass:'xxxxxxxxxxxxxxxx',lead:[12,,12,,14,,16,,,,14,,12,,,, 16,,16,,19,,16,,14,,12,,14,,,],dur:1,kick:'x.x...x.x.x...x.',snare:'....x.......x...',hat:'x.x.x.x.x.x.x.x.'}];
const Ton={
  an:true,stimme:true,datei:null,start:0,t0:0,
  ac(){
    if(!this.c){
      const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
      const c=this.c=new C(),k=c.createDynamicsCompressor();this.haupt=c.createGain();this.haupt.connect(k);k.connect(c.destination);
      this.haupt.gain.value=this.an?.8:0;
      const n=c.sampleRate*3,b=this.rausch=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
      this.musik=c.createGain();this.musik.connect(this.haupt);
      // Publikum: gefiltertes Rauschen, das langsam an- und abschwillt
      this.menge=c.createGain();this.menge.gain.value=0;this.menge.connect(this.haupt);
      for(const[f,q,g]of[[420,.8,.5],[900,1.1,.35],[1700,1.5,.12]]){const s=c.createBufferSource(),p=c.createBiquadFilter(),v=c.createGain(),l=c.createOscillator(),lg=c.createGain();s.buffer=b;s.loop=true;s.loopStart=Math.random();p.type='bandpass';p.frequency.value=f;p.Q.value=q;v.gain.value=g;l.frequency.value=.13+Math.random()*.3;lg.gain.value=g*.35;l.connect(lg);lg.connect(v.gain);s.connect(p);p.connect(v);v.connect(this.menge);s.start();l.start()}
    }
    if(this.c.state==='suspended')this.c.resume().catch(()=>{});
    return this.c;
  },
  laut(an){this.an=an;if(this.c)this.haupt.gain.setTargetAtTime(an?.8:0,this.c.currentTime,.05);if(!an&&window.speechSynthesis)speechSynthesis.cancel()},
  publikum(v,t=.5){if(Math.abs(v-(this.pv??-1))<.01)return;this.pv=v;const c=this.ac();if(c)this.menge.gain.setTargetAtTime(v,c.currentTime,t)},
  jubel(v=1,dauer=2){const c=this.ac();if(!c)return;const s=c.createBufferSource(),p=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime;s.buffer=this.rausch;s.loop=true;p.type='bandpass';p.Q.value=.7;p.frequency.setValueAtTime(600,t);p.frequency.linearRampToValueAtTime(1150,t+.35);p.frequency.linearRampToValueAtTime(700,t+dauer);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.55*v,t+.18);g.gain.exponentialRampToValueAtTime(.001,t+dauer);s.connect(p);p.connect(g);g.connect(this.haupt);s.start(t,Math.random());s.stop(t+dauer)},
  knall(f,dauer,v,typ='bandpass',t){const c=this.ac();if(!c)return;t=t||c.currentTime;const s=c.createBufferSource(),p=c.createBiquadFilter(),g=c.createGain();s.buffer=this.rausch;p.type=typ;p.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dauer);s.connect(p);p.connect(g);g.connect(typ==='highpass'||this._m?this.musik:this.haupt);s.start(t,Math.random()*2);s.stop(t+dauer)},
  ton(f,dauer,v,wave,t,ziel,f2){const c=this.ac();if(!c)return;t=t||c.currentTime;const o=c.createOscillator(),g=c.createGain();o.type=wave;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dauer);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+dauer);o.connect(g);g.connect(ziel||this.haupt);o.start(t);o.stop(t+dauer+.02)},
  pfeil(){this.knall(900,.05,.9);this.ton(170,.09,.7,'sine',0,null,70)},
  pling(){this.ton(2650,.28,.22,'triangle');this.ton(3980,.2,.12,'sine');this.knall(5200,.03,.4)},
  // enttäuschtes Raunen: wie Jubel, aber tief und fallend
  raunen(){const c=this.ac();if(!c)return;const s=c.createBufferSource(),p=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime;s.buffer=this.rausch;s.loop=true;p.type='bandpass';p.Q.value=2.2;p.frequency.setValueAtTime(620,t);p.frequency.exponentialRampToValueAtTime(230,t+1.1);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.9,t+.15);g.gain.exponentialRampToValueAtTime(.001,t+1.25);s.connect(p);p.connect(g);g.connect(this.haupt);s.start(t,Math.random());s.stop(t+1.3)},
  klatsch(){this.knall(1700,.09,1)},
  klick(){this.ton(520,.06,.12,'triangle')},
  buh(){this.ton(150,.7,.18,'sawtooth',0,null,95)},
  // Musik
  spiel(id,leise){
    this.stopp();const c=this.ac();if(!c)return;
    this.musik.gain.cancelScheduledValues(c.currentTime);this.musik.gain.setValueAtTime(leise?.35:.6,c.currentTime);
    this.t0=c.currentTime+.06;
    if(id==='eigen'&&this.datei){const s=this.quelle=c.createBufferSource();s.buffer=this.datei;s.loop=true;s.connect(this.musik);this.bpm=120;s.start(this.t0,Math.min(this.start,Math.max(0,this.datei.duration-5)));return}
    const S=SONGS.find(s=>s.id===id)||SONGS[0],st=15/S.bpm;this.bpm=S.bpm;let i=0;
    const hz=n=>440*2**((n-69)/12);
    const plan=()=>{while(this.t0+i*st<c.currentTime+.18){
      const t=this.t0+i*st,k=i%16,takt=(i>>4)%4,w=S.akk[takt],r=S.grund+(w>7?w-12:w);
      this._m=1;
      if(S.kick[k]==='x')this.ton(140,.16,.85,'sine',t,this.musik,45);
      if(S.snare[k]==='x')this.knall(1500,.14,.5,'bandpass',t);
      if(S.hat[k]==='x')this.knall(7000,.04,.16,'highpass',t);
      this._m=0;
      if(S.bass[k]==='x')this.ton(hz(r),st*1.7,.3,'sawtooth',t,this.bassF());
      if(k%8===0){const moll=!S.dur&&(w===0||w===7);for(const x of[0,moll?3:4,7])this.ton(hz(r+24+x),st*7,.06,'sawtooth',t,this.musik)}
      const l=S.lead[(i%32)];if(l!=null&&(i>>5)%4!==3){this.ton(hz(S.grund+12+l),st*2.4,.13,S.wave,t,this.musik);this.ton(hz(S.grund+12+l)*1.006,st*2.4,.07,S.wave,t,this.musik)}
      i++}};
    plan();this.takt=setInterval(plan,45);
  },
  bassF(){if(!this._b){const f=this._b=this.c.createBiquadFilter();f.type='lowpass';f.frequency.value=520;f.connect(this.musik)}return this._b},
  stopp(ausblenden){
    const c=this.c;if(!c)return;
    const ende=()=>{clearInterval(this.takt);this.takt=0;if(this.quelle){try{this.quelle.stop()}catch(e){}this.quelle=null}};
    clearTimeout(this.aus);
    if(ausblenden&&(this.takt||this.quelle)){this.musik.gain.setTargetAtTime(0,c.currentTime,ausblenden/3);this.aus=setTimeout(ende,ausblenden*1000)}else ende();
  },
  // 0..1 innerhalb eines Schlags, damit Fans und Licht im Takt sind
  beat(){return this.c&&(this.takt||this.quelle)?Math.max(0,(this.c.currentTime-this.t0)*this.bpm/60):-1},
  schlag(){return this.c&&(this.takt||this.quelle)?((this.c.currentTime-this.t0)*this.bpm/60+100)%1:-1},
  // Männliche Stimme suchen: am liebsten britisch. Browser verraten das Geschlecht nur über den Namen.
  mann(){
    const V=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)),gb=v=>/^en[-_]GB/i.test(v.lang);
    const M=/\b(male|daniel|arthur|oliver|george|ryan|thomas|gordon|aaron|alex|fred|tom|rishi|lee|david|mark|guy|christopher|eric|roger|steffan|andrew|brian|william|liam|connor|james|jamie|nathan|evan|reed|rocko|eddy|grandpa|ralph|noah|ethan|alfie|elliot)\b|x-(rjs|gbb|gbd|iom|iol|tpd)\b/i;
    const F=/\b(female|kate|serena|martha|stephanie|hazel|susan|libby|sonia|maisie|fiona|flo|sandy|shelley|grandma|samantha|zira|moira|karen|tessa|victoria|allison|ava|jenny|aria|catherine)\b/i;
    const m=V.filter(v=>M.test(v.name)&&!F.test(v.name)),v=m.find(gb)||m[0];if(v)return{v,sicher:1};
    const n=V.filter(v=>!F.test(v.name));return{v:n.find(gb)||n[0]||V.find(gb)||V[0],sicher:0}},
  sag(text,{lang='de-DE',rate=1,pitch=1,mann=0}={}){
    if(!this.an||!this.stimme||!window.speechSynthesis)return;
    try{const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=rate;u.pitch=pitch;const v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').startsWith(lang))||speechSynthesis.getVoices().find(v=>v.lang.startsWith(lang.slice(0,2)));if(v)u.voice=v;if(mann){const w=this.mann();if(w.v){u.voice=w.v;u.lang=w.v.lang.replace('_','-')}if(!w.sicher)u.pitch=pitch*.6}speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}
  },
  async lade(buf){const c=this.ac();if(!c)throw 0;this.datei=await c.decodeAudioData(buf)}
};
// Eigene Musikdatei bleibt nur in diesem Browser
const Ablage={
  db(){return new Promise((ok,no)=>{try{const r=indexedDB.open('walkon',1);r.onupgradeneeded=()=>r.result.createObjectStore('d');r.onsuccess=()=>ok(r.result);r.onerror=no}catch(e){no(e)}})},
  async setz(k,v){try{(await this.db()).transaction('d','readwrite').objectStore('d').put(v,k)}catch(e){}},
  async hol(k){try{const d=await this.db();return await new Promise(ok=>{const r=d.transaction('d').objectStore('d').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>ok()})}catch(e){}}
};
// Manche Browser laden die Stimmen erst nach der ersten Anfrage
try{window.speechSynthesis?.getVoices()}catch(e){}
