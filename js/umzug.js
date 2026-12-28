// Spielstand mitnehmen: der ganze Spieler als Text zum Kopieren. Braucht kein Internet und keinen Speicher außerhalb des Browsers.
// Aufbau: DARTS1. (gepackt) oder DARTS0. (ungepackt), dann Base64, dann Punkt und Prüfsumme
const Umzug={
  summe:t=>{let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return h.toString(36)},
  async strom(bytes,S){const r=new Blob([bytes]).stream().pipeThrough(S).getReader(),T=[];let n=0;for(;;){const{done,value}=await r.read();if(done)break;n+=value.length;if(n>2e6){r.cancel();throw 0}T.push(value)}const a=new Uint8Array(n);let i=0;for(const t of T){a.set(t,i);i+=t.length}return a},
  async packe(k){
    const d=JSON.parse(Wolke.paket(k));delete d.pin;let b=new TextEncoder().encode(JSON.stringify(d)),art=0;
    if(window.CompressionStream)try{b=await this.strom(b,new CompressionStream('deflate-raw'));art=1}catch(e){}
    let s='';for(const x of b)s+=String.fromCharCode(x);const t=btoa(s).replace(/=+$/,'');return`DARTS${art}.${t}.${this.summe(t)}`},
  async lies(roh){// liefert den Spieler oder wirft einen Satz für den Bildschirm
    const m=roh.replace(/[^A-Za-z0-9+/.]/g,'').match(/DARTS([01])\.([A-Za-z0-9+/]+)(?:\.([0-9a-z]+))?/);
    if(!m)throw'Das ist kein Spielstand. Der Code fängt mit DARTS an.';
    if(!m[3]||this.summe(m[2])!==m[3])throw'Der Code ist nicht vollständig. Kopiere ihn noch mal ganz, vom ersten bis zum letzten Zeichen.';
    if(m[1]==='1'&&!window.DecompressionStream)throw'Dein Browser ist dafür zu alt. Aktualisiere ihn und versuch es noch mal.';
    try{let b=Uint8Array.from(atob(m[2]),z=>z.charCodeAt(0));if(m[1]==='1')b=await this.strom(b,new DecompressionStream('deflate-raw'));return Wolke.pruefe(JSON.parse(new TextDecoder().decode(b)),0)}catch(e){throw'Dieser Spielstand lässt sich nicht lesen.'}},
  // ----- Mitnehmen -----
  async oeffnen(){spiel.zeig('umzug');const f=$('umzugtext'),b=$('umzugkopie');f.value='';b.disabled=true;$('umzugstand').textContent=Wolke.was({karriere:Karriere.K});try{f.value=await this.packe(Wolke.konto());b.disabled=false}catch(e){f.value='Das hat nicht geklappt. Geh zurück und versuch es noch mal.'}},
  async kopiere(){const f=$('umzugtext'),b=$('umzugkopie');let ok=false;try{await navigator.clipboard.writeText(f.value);ok=true}catch(e){f.focus();f.select();try{ok=document.execCommand('copy')}catch(x){}}b.textContent=ok?'Kopiert':'Markiert, jetzt selbst kopieren';setTimeout(()=>b.textContent='Code kopieren',2500)},
  // ----- Einfügen -----
  einfuegen(){$('kontenbox').hidden=true;$('holbox').hidden=false;$('holfrage').hidden=true;$('holteil').hidden=false;$('holtext').value='';$('holfehler').textContent='';$('holtext').focus()},
  async hole(){
    const F=$('holfehler');F.textContent='';let d;try{d=await this.lies($('holtext').value)}catch(e){F.textContent=typeof e==='string'?e:'Dieser Spielstand lässt sich nicht lesen.';return}
    const da=Konten.liste.find(k=>k.name.toLowerCase()===d.name.toLowerCase()),voll=Konten.liste.length>=8;
    if(!da){if(voll){F.textContent='Hier sind schon acht Spieler angemeldet. Lösch zuerst einen.';return}this.neu(d);return}
    $('holteil').hidden=true;$('holfrage').hidden=false;$('holwer').textContent=`${da.name} gibt es hier schon`;$('holhier').textContent=Wolke.was({karriere:Konten.hol(da.id,'karriere')});$('holdort').textContent=Wolke.was(d);
    $('holersetz').onclick=()=>{$('holbox').hidden=true;if(da.pin){Konten.wahl=da;this.dann=()=>this.ersetze(da,d);Konten.pin('ersatz')}else this.ersetze(da,d)};
    $('holneu').hidden=voll;$('holneu').onclick=()=>{let n=2;const nm=()=>d.name.slice(0,16)+' '+n;while(Konten.liste.some(k=>k.name===nm()))n++;d.name=nm();this.neu(d)}},
  neu(d){const k={id:Konten.freieId(),name:d.name};Konten.liste.push(k);this.fertig(k,d)},
  // Die PIN und der Online-Code dieses Geräts bleiben erhalten
  ersetze(k,d){this.fertig(k,{...d,pin:k.pin||'',rev:k.rev})},
  fertig(k,d){
    try{Wolke.nimm(k,d)}catch(e){$('pinbox').hidden=true;$('holbox').hidden=$('holteil').hidden=false;$('holfrage').hidden=true;$('holfehler').textContent='Dein Browser konnte den Spielstand nicht speichern.';return}
    if(k.code)k.offen=true;else delete k.rev;Konten.sichern();$('holtext').value='';Konten.start(k.id);if(k.code)Wolke.schieb();spiel.ruf('Spielstand geladen',1.6)}
};
// Der Abgleich mit kurzem Code braucht den Speicher von Claude. Auf GitHub Pages gibt es ihn nicht, dort zeigen wir ihn nicht an.
const OHNE_WOLKE=/\.github\.io$/.test(location.hostname)||location.protocol==='file:';
