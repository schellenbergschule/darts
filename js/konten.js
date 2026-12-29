// Anmeldung: mehrere Spieler auf einem Gerät, jeder mit eigenem Profil und eigener Karriere.
const pinWert=p=>{let h=5381;for(const z of'walkon'+p)h=(h*33^z.charCodeAt(0))>>>0;return h.toString(36)};
const Konten={
  liste:[],wahl:null,
  lade(){
    try{this.liste=JSON.parse(localStorage.getItem('walkon-konten'))||[]}catch(e){this.liste=[]}
    // Spielstand aus der Zeit vor der Anmeldung in ein Konto übernehmen, das Original bleibt liegen
    if(!this.liste.length)try{const alt=['profil','karriere','opt','bilanz','spieler2','zwei'].filter(k=>localStorage.getItem('walkon-'+k)!=null);
      if(alt.includes('profil')||alt.includes('karriere')){for(const k of alt)localStorage.setItem('walkon-s1-'+k,localStorage.getItem('walkon-'+k));const p=JSON.parse(localStorage.getItem('walkon-profil')||'{}');for(const k of['profil','spieler2']){const v=this.hol('s1',k);if(v&&!v.flightM)localStorage.setItem('walkon-s1-'+k,JSON.stringify({...v,flightM:'uni'}))}this.liste=[{id:'s1',name:p.name||'Spieler 1',alt:1}];this.sichern()}}catch(e){}
  },
  sichern(){try{localStorage.setItem('walkon-konten',JSON.stringify(this.liste));return true}catch(e){return false}},
  hol(id,k){try{return JSON.parse(localStorage.getItem(`walkon-${id}-${k}`))}catch(e){return null}},
  profil(id){return{...START,...(this.hol(id,'profil')||{})}},
  songOrt(){const k=this.liste.find(k=>k.id===KONTO);return k?.alt?'song':'song-'+KONTO},
  // ----- Bildschirm -----
  zeigen(){
    spiel.weg();Ton.stopp(1);Ton.publikum(0);KONTO='';spiel.auftrag=null;spiel.zeig('anmelden');this.wahl=null;$('streit').hidden=$('holbox').hidden=$('codebox').hidden=$('pinbox').hidden=$('neubox2').hidden=$('loeschbox').hidden=true;$('kontenbox').hidden=false;
    const leer=!this.liste.length;$('anmtext').textContent=leer?'Melde dich an und erstelle deinen Spieler. Jeder bekommt seine eigene Karriere.':'Melde dich an. Jeder spielt seine eigene Karriere.';
    $('konten').replaceChildren(...this.liste.map(k=>{const p=this.profil(k.id),K=this.hol(k.id,'karriere'),b=el('button','konto'),c=document.createElement('canvas'),d=el('div');b.type='button';c.width=220;c.height=240;
      const x=c.getContext('2d');maleKulisse(x,110,240,150);x.fillStyle='rgba(3,24,14,.45)';x.fillRect(0,0,220,240);figur(x,110,455,225,{...kleid(p),gross:1,schatten:0});
      d.append(el('strong','',k.name),el('span','',p.name===k.name?`„${p.spitz}“`:p.name),el('span','',K?`${TERMINE[K.termin].m} ${K.jahr}, Platz ${rang(K)}`:'Noch keine Karriere'));if(k.pin||k.code)d.append(el('span','',[k.pin&&'PIN',k.code&&'Online'].filter(Boolean).join(' · ')));
      b.append(c,d);b.onclick=()=>{Ton.klick();this.waehle(k)};return b}));
    $('neukonto').hidden=this.liste.length>=8;$('neukonto').textContent=leer?'Ersten Spieler anlegen':'Neuer Spieler';$('kontoweg').hidden=leer;$('codelogin').hidden=OHNE_WOLKE},
  waehle(k){this.wahl=k;$('codebox').hidden=true;k.pin?this.pin('rein'):this.rein(k.id)},
  freieId(){let i=1;while(this.liste.some(k=>k.id==='s'+i)||localStorageHat(`walkon-s${i}-profil`))i++;return's'+i},
  mitCode(){$('kontenbox').hidden=true;$('codebox').hidden=false;$('ccode').value='';$('cfehler').textContent='';$('ccode').focus()},
  pin(zweck){this.zweck=zweck;$('kontenbox').hidden=$('loeschbox').hidden=true;$('pinbox').hidden=false;$('pintitel').textContent=`PIN von ${this.wahl.name}`;$('pinfehler').textContent='';$('pinein').value='';$('pinein').focus()},
  pinOk(){if(pinWert($('pinein').value)!==this.wahl.pin){$('pinfehler').textContent='Diese PIN stimmt nicht. Versuch es noch mal.';$('pinein').value='';$('pinein').focus();return}$('pinein').value='';this.zweck==='rein'?this.rein(this.wahl.id):this.zweck==='ersatz'?Umzug.dann():this.loeschen()},
  neu(){$('kontenbox').hidden=true;$('neubox2').hidden=false;$('nname').value=$('npin').value='';$('nfehler').textContent='';$('nname').focus()},
  anlegen(){
    const n=$('nname').value.trim(),p=$('npin').value;let f='';
    if(!n)f='Gib einen Namen ein.';else if(this.liste.some(k=>k.name.toLowerCase()===n.toLowerCase()))f='Diesen Namen gibt es schon.';else if(p&&!/^\d{4}$/.test(p))f='Die PIN braucht genau vier Ziffern.';
    $('nfehler').textContent=f;if(f)return;
    const id=this.freieId(),k={id,name:n};if(p)k.pin=pinWert(p);this.liste.push(k);$('npin').value='';
    if(!this.sichern()){this.liste.pop();$('nfehler').textContent='Dein Browser erlaubt hier kein Speichern. Prüfe, ob du im privaten Modus bist.';return}
    KONTO=id;const z=this.liste.length*3;merke('profil',{...START,name:n,shirt:FARBEN[z%10],shirt2:FARBEN[(z+4)%10],flight:FARBEN[z%10],flightB:FARBEN[(z+4)%10]});this.rein(id,true)},
  waehleWeg(){$('kontenbox').hidden=true;$('loeschbox').hidden=false;$('loeschtext').textContent='Wen möchtest du löschen? Profil und Karriere sind dann weg.';$('loeschliste').replaceChildren(...this.liste.map(k=>{const b=el('button','',k.name);b.onclick=()=>{this.wahl=k;k.pin?this.pin('weg'):this.loeschen()};return b}))},
  loeschen(){$('pinbox').hidden=true;$('loeschbox').hidden=false;const k=this.wahl,hier=()=>{
      const o=k.alt?'song':'song-'+k.id;Ablage.setz(o,null);Ablage.setz('gesang-'+k.id,null);for(const x of['profil','karriere','opt','bilanz','spieler2','zwei'])try{localStorage.removeItem(`walkon-${k.id}-${x}`);if(k.alt)localStorage.removeItem('walkon-'+x)}catch(e){}
      this.liste=this.liste.filter(x=>x!==k);this.sichern();this.zeigen()},knopf=(t,f,c)=>{const b=el('button',c||'',t);b.onclick=()=>f(b);return b};
    $('loeschtext').textContent=k.code?`${k.name} ist auch online gespeichert. Löschst du nur auf diesem Gerät, holst du ihn mit dem Code ${Wolke.schoen(k.code)} zurück.`:`${k.name} wirklich löschen? Das lässt sich nicht rückgängig machen.`;
    $('loeschliste').replaceChildren(...(k.code?[knopf('Nur auf diesem Gerät',hier),knopf('Auch online löschen',async b=>{b.disabled=true;try{await Wolke.ueberallWeg(k);hier()}catch(e){$('loeschtext').textContent=Wolke.fehler(e);b.disabled=false}},'haupt')]:[knopf('Ja, löschen',hier,'haupt')]))},
  async rein(id,neu){
    if(this.lade_)return;const k=this.liste.find(k=>k.id===id);
    if(k.code&&!neu){this.lade_=1;spiel.hinweis('Dein Spielstand wird geladen …');await Wolke.ankommen(k);this.lade_=0;spiel.hinweis('')}
    this.start(id,neu);const d=Wolke.offenerStreit;if(d)Wolke.streit(k,d);else if(k.offen)Wolke.schieb();if(k.code)Wolke.zeig(Wolke.status)},
  start(id,neu){
    KONTO=id;const S=spiel;S.prof=S.haupt=lies('profil',START);S.opt=lies('opt',OPT);S.bilanz=lies('bilanz',BILANZ);Zwei.laden();Karriere.K=null;Karriere.teil='kalender';Karriere.lade();Regal.nachtragen();EigenGesang.lade();
    Ton.datei=null;$('dateiinfo').textContent='Die Datei bleibt auf deinem Gerät.';$('datei').value='';S.setzHalle('wm');editor(S.haupt,'profil',START);optionen();
    if(neu){$('edtitel').textContent='Erstelle deinen Spieler';S.zeig('editor')}else S.menue()}
};
const localStorageHat=k=>{try{return localStorage.getItem(k)!=null}catch(e){return false}};
