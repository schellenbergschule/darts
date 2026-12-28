// Dieselbe Karriere auf mehreren Geräten: ein Code je Spieler, Abgleich über den Online-Speicher.
// Jeder Stand trägt eine Nummer (rev). k.rev = zuletzt abgeglichen, k.offen = hier geändert, noch nicht hochgeladen.
const ZEICHEN='ABCDEFGHJKMNPQRSTUVWXYZ23456789',TEILE=['profil','karriere','bilanz'];
const frist=(p,ms)=>new Promise((ok,no)=>{const t=setTimeout(()=>no({code:'frist'}),ms);Promise.resolve(p).then(v=>{clearTimeout(t);ok(v)},e=>{clearTimeout(t);no(e)})});
const Wolke={
  db:null,laeuft:null,nr:0,status:'',
  async speicher(){if(this.db)return this.db;const u=window.claude?.use;if(!u)throw{code:'fehlt'};const d=await frist(window.claude.use('db'),12000);if(!d)throw{code:'fehlt'};return this.db=d},
  konto(){return Konten.liste.find(k=>k.id===KONTO)},
  neuerCode(){const z=crypto.getRandomValues(new Uint32Array(8));return[...z].map(n=>ZEICHEN[n%ZEICHEN.length]).join('')},
  schoen:c=>c.slice(0,4)+'-'+c.slice(4),
  paket(k){const d={name:k.name,pin:k.pin||''};for(const t of TEILE)d[t]=Konten.hol(k.id,t);if(d.profil){d.profil={...d.profil};delete d.profil.dateiName}return JSON.stringify(d)},
  async lies(code){
    const s=await frist((await this.speicher()).doc('karrieren/'+code).get(),10000);
    if(!s.exists){if(s.metadata?.fromCache)throw{code:'offline'};return null}
    if(s.metadata?.fromCache)throw{code:'offline'};
    const d=s.data();return this.pruefe(JSON.parse(d.daten),d.rev)},
  pruefe(i,rev){if(!i||typeof i.profil!=='object'||(i.karriere&&i.karriere.v!==1)||!Number.isFinite(rev))throw{code:'kaputt'};
    return{rev,name:String(i.name||'Spieler').slice(0,18),pin:/^[0-9a-z]{1,9}$/.test(i.pin||'')?i.pin:'',profil:i.profil||{},karriere:i.karriere,bilanz:i.bilanz}},
  async schreib(k,rev){await frist((await this.speicher()).doc('karrieren/'+k.code).set({v:1,rev,daten:this.paket(k),zeit:new Date().toISOString()}),12000)},
  nimm(k,d){for(const t of TEILE){const o=`walkon-${k.id}-${t}`;d[t]?localStorage.setItem(o,JSON.stringify(d[t])):localStorage.removeItem(o)}k.name=d.name;d.pin?k.pin=d.pin:delete k.pin;k.rev=d.rev;k.offen=false;Konten.sichern()},
  was(d){const K=d.karriere;return K?`${TERMINE[K.termin].m} ${K.jahr}, Platz ${rang(K)}, ${K.spiele} Matches`:'Noch keine Karriere'},
  zeig(s){this.status=s;for(const e of document.querySelectorAll('[data-wolke]'))e.textContent=this.konto()?.code?s:''},
  fehler(e){return e?.code==='fehlt'?'Der Online-Speicher ist hier nicht verfügbar. Öffne das Spiel in Claude und melde dich dort an.':e?.code==='quota_exceeded'?'Der Online-Speicher ist voll.':e?.code==='invalid_argument'?'Du darfst hier nicht online speichern. Frag den Besitzer des Spiels nach Schreibrechten.':e?.code==='kaputt'?'Dieser Spielstand lässt sich nicht lesen.':'Keine Verbindung. Versuch es gleich noch mal.'},
  // ----- Nach jeder Änderung -----
  merk(t){const k=this.konto();if(!k?.code||!TEILE.includes(t))return;this.nr++;if(!k.offen){k.offen=true;Konten.sichern()}this.zeig('Wird online gespeichert …');clearTimeout(this.uhr);this.uhr=setTimeout(()=>this.schieb(),t==='karriere'?250:1500)},
  schieb(){if(this.laeuft)return this.laeuft.then(()=>this.konto()?.offen?this.schieb():0);clearTimeout(this.uhr);return this.laeuft=this.schieb_().finally(()=>this.laeuft=null)},
  async schieb_(){
    const k=this.konto();if(!k?.code||!k.offen)return;const nr=this.nr;
    try{
      const d=await this.lies(k.code);
      if(!d){delete k.code;delete k.rev;k.offen=false;Konten.sichern();this.zeig('');return}
      if(d.rev>k.rev){if(this.konto()===k)this.streit(k,d);return}
      await this.schreib(k,d.rev+1);k.rev=d.rev+1;if(nr===this.nr)k.offen=false;Konten.sichern();if(this.konto()===k)this.zeig('Online gespeichert');
      if(k.offen&&this.konto()===k)this.uhr=setTimeout(()=>this.schieb(),300)
    }catch(e){if(this.konto()===k){this.zeig('Noch nicht online gespeichert, ich versuche es wieder');this.uhr=setTimeout(()=>this.schieb(),20000)}}},
  // ----- Beim Anmelden und beim Zurückkommen -----
  async ankommen(k){// true = neuer Stand übernommen
    try{const d=await this.lies(k.code);
      if(!d){delete k.code;delete k.rev;k.offen=false;Konten.sichern();return false}
      if(d.rev>k.rev){if(k.offen){this.offenerStreit=d;return false}this.nimm(k,d);return true}
      this.status=k.offen?'Wird online gespeichert …':'Online gespeichert'}
    catch(e){this.status='Gerade offline, du spielst mit dem Stand von diesem Gerät'}return false},
  async pruef(){const k=this.konto();if(!k?.code||spiel.szene||this.laeuft||this.prueft)return;this.prueft=1;const nr=this.nr;try{const d=await this.lies(k.code);if(d&&d.rev>k.rev&&this.konto()===k&&!spiel.szene&&nr===this.nr){if(k.offen)this.streit(k,d);else{this.nimm(k,d);Konten.start(k.id);spiel.ruf('Neuer Stand geladen',1.6)}}else if(d&&k.offen)this.schieb()}catch(e){}this.prueft=0},
  // Auf zwei Geräten gleichzeitig weitergespielt: der Mensch entscheidet
  streit(k,d){this.zeig('Zwei verschiedene Stände');this.offenerStreit=null;if(spiel.szene){this.wartet=[k,d];return}
    $('streit').hidden=false;$('streithier').textContent=this.was({karriere:Konten.hol(k.id,'karriere')});$('streitdort').textContent=this.was(d);
    $('nimmhier').onclick=()=>{$('streit').hidden=true;k.rev=d.rev;k.offen=true;Konten.sichern();this.schieb()};
    $('nimmdort').onclick=()=>{$('streit').hidden=true;this.nimm(k,d);Konten.start(k.id)}},
  // ----- Bildschirm: Code zeigen oder erstellen -----
  oeffnen(){spiel.zeig('geraete');const k=this.konto(),c=k?.code;$('ohnecode').hidden=!!c;$('mitcode').hidden=!c;$('codefehler').textContent='';if(c){$('codetext').textContent=this.schoen(c);this.zeig(this.status||'Online gespeichert')}},
  async erstellen(){
    const k=this.konto(),b=$('codeneu');b.disabled=true;b.textContent='Einen Moment …';$('codefehler').textContent='';
    try{let c;for(let i=0;i<4;i++){c=this.neuerCode();if(!await this.lies(c))break}k.code=c;await this.schreib(k,1);k.rev=1;k.offen=false;Konten.sichern();this.status='Online gespeichert';this.oeffnen()}
    catch(e){delete k.code;$('codefehler').textContent=this.fehler(e)}
    b.disabled=false;b.textContent='Code erstellen'},
  async mitCode(roh){
    const c=roh.toUpperCase().replace(/[^A-Z0-9]/g,''),F=$('cfehler'),b=$('cok');
    if(c.length!==8){F.textContent='Der Code hat acht Zeichen, zum Beispiel ABCD-2345.';return}
    const da=Konten.liste.find(k=>k.code===c);if(da){Konten.waehle(da);return}
    if(Konten.liste.length>=8){F.textContent='Hier sind schon acht Spieler angemeldet. Lösch zuerst einen.';return}
    b.disabled=true;F.textContent='Suche deinen Spieler …';
    try{const d=await this.lies(c);if(!d){F.textContent='Diesen Code gibt es nicht. Prüf ihn noch mal.';return}
      const k={id:Konten.freieId(),name:d.name,code:c};if(Konten.liste.some(x=>x.name===k.name))d.name=(d.name+' 2').slice(0,18);
      Konten.liste.push(k);this.nimm(k,d);F.textContent='';$('ccode').value='';Konten.waehle(k)}
    catch(e){F.textContent=this.fehler(e)}finally{b.disabled=false}},
  async ueberallWeg(k){await frist((await this.speicher()).doc('karrieren/'+k.code).delete(),10000)}
};
