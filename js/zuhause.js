// Das Bild von deinem Darts-Reich: Haus, Fahrzeug, Halle, passend zur Jahreszeit. Der Boden ist aufgeschnitten, damit man den Dartskeller sieht.
const Zuhause={
  male(){
    const K=Karriere.K,v=$('reich'),r=v.getBoundingClientRect();if(!K||!r.width)return;const d=Math.min(2,devicePixelRatio||1);v.width=Math.round(r.width*d);v.height=Math.round(r.height*d);
    const c=v.getContext('2d');c.setTransform(v.width/160,0,0,v.width/160,0,0);this.szene(c,K.m.besitz,K.termin,spiel.haupt,{e:eigenes(K),statue:wmTitel(K)>=STATUE,slam:!!K.slams?.length})},
  // Zeichenfläche 160 x 84
  szene(c,b,monat,p,x={}){
    const J=monat<2||monat===11?'winter':monat<5?'fruehling':monat<8?'sommer':'herbst',W=J==='winter',F={winter:['#7fa6c4','#dbe9f2','#eef4f7','#d5e2ea'],fruehling:['#69b7e8','#d9f1fb','#6fbf4f','#58a83f'],sommer:['#3f9fe6','#c9ecff','#5cb548','#479a37'],herbst:['#8aa9bd','#f6dcb4','#a8a244','#8d8636']}[J],G=56;
    const R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},P=(q,f)=>{c.fillStyle=f;c.beginPath();q.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()},O=(x,y,rx,ry,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()},L=(x,y,x2,y2,w,f)=>{c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke()};
    const T=(t,x,y,g,f,b,schrift='"Saira Extra Condensed",sans-serif')=>{c.fillStyle=f;c.font=`800 ${g}px ${schrift}`;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y,b)};
    const h=c.createLinearGradient(0,0,0,G);h.addColorStop(0,F[0]);h.addColorStop(1,F[1]);c.fillStyle=h;c.fillRect(0,0,160,G);
    O(138,12,6,6,W?'#fff7dc':'#ffe27a');for(const[x,y,s]of[[30,10,1],[92,7,.8],[118,17,.7]]){c.globalAlpha=.85;O(x,y,8*s,2.6*s,'#fff');O(x-4*s,y-1.6*s,4*s,2.6*s,'#fff');O(x+3*s,y-2.2*s,4.6*s,3*s,'#fff');c.globalAlpha=1}
    O(35,G+4,55,16,W?'#d3e0e9':dunkel(F[3],.86));O(120,G+5,62,14,W?'#c8d8e3':dunkel(F[3],.78));
    // Boden mit Schnittkante
    R(0,G,160,28,'#5a3d26');for(let i=0;i<46;i++)O((i*37%160)+.5,G+7+(i*17%20),.5+(i%3)*.35,.45,i%2?'#744f33':'#452d1a');R(0,G,160,3.4,F[2]);for(let i=0;i<80;i++)R(i*2,G+3.2,1.1,.7+(i*7%5)*.22,F[3]);
    // Straße
    R(0,G+.1,160,0,'');P([[58,G+.3],[98,G+.3],[98,G+3],[58,G+3]],'#4b4f55');for(let i=0;i<5;i++)R(61+i*8,G+1.5,4,.35,'#e9e4cf');
    this.baum(c,J,54.5,G,1.05);if(!x.statue)this.baum(c,J,103,G,.85);
    [this.wohnung,this.haus,this.villa][b.haus](c,{R,P,O,L,T,G,W,J,p});
    if(x.slam)this.fahne(c,{R,T});
    [this.rad,this.auto,this.bus][b.auto](c,{R,P,O,L,T,G,W,p});
    [this.wiese,this.halle,this.arena][b.halle](c,{R,P,O,L,T,G,W,p,e:x.e||{name:p.name+' Open',h:200}});
    if(x.statue)this.statue(c,{R,P,O,T,G,W,p});
    // Du selbst, stolz davor
    figur(c,54+(b.haus===2?1.5:0),G+2.6,8.6,{...kleid(p),schatten:1,arme:[[[-.36,1.2],[-.2,1.0]],[[.42,1.56],[.44,1.93]]]});
    if(W)for(let i=0;i<60;i++){c.globalAlpha=.85;O((i*53.7)%160,(i*29.3)%G,.35,.35,'#fff')}c.globalAlpha=1},
  // Kleine Dartscheibe, die auch winzig noch als solche zu erkennen ist
  scheibe(c,x,y,r){c.fillStyle='#111';c.beginPath();c.arc(x,y,r,0,7);c.fill();for(const[a,b,f,g]of[[0,.86,'#f1e4c3','#17150f'],[.76,.86,'#1f9a4c','#d8262f'],[.42,.52,'#1f9a4c','#d8262f']])for(let i=0;i<20;i++){const w=(i-.5)*PI/10-PI/2;c.fillStyle=i%2?f:g;c.beginPath();c.arc(x,y,r*b,w,w+PI/10);c.arc(x,y,r*a,w+PI/10,w,true);c.fill()}c.fillStyle='#1f9a4c';c.beginPath();c.arc(x,y,r*.13,0,7);c.fill();c.fillStyle='#d8262f';c.beginPath();c.arc(x,y,r*.07,0,7);c.fill()},
  baum(c,J,x,G,s){c.fillStyle='#5d4028';c.fillRect(x-.7*s,G-9*s,1.4*s,9.6*s);const K=[[0,-13,5],[-3.6,-10.5,3.8],[3.6,-10.8,3.9],[0,-9.3,4]];if(J==='winter'){c.strokeStyle='#5d4028';c.lineWidth=.6*s;for(const a of[-1,-.5,0,.5,1]){c.beginPath();c.moveTo(x,G-7*s);c.quadraticCurveTo(x+a*3*s,G-11*s,x+a*5*s,G-(15-Math.abs(a)*2)*s);c.stroke()}return}
    K.forEach(([dx,dy,r],i)=>{c.fillStyle=J==='herbst'?['#d9772b','#c4501f','#e8a52f','#cf6424'][i]:J==='fruehling'?['#f3b6cf','#eaa0c0','#f8cbdd','#efaccb'][i]:['#3f9238','#357f30','#4aa543','#3a8a34'][i];c.beginPath();c.arc(x+dx*s,G+dy*s,r*s,0,7);c.fill()})},
  fenster(R,x,y,w,h,an){R(x-.4,y-.4,w+.8,h+.8,'#f4f1e8');R(x,y,w,h,an?'#ffd873':'#5b7f95');R(x+w/2-.15,y,.3,h,'#f4f1e8');R(x,y+h/2-.15,w,.3,'#f4f1e8')},
  wohnung(c,{R,P,O,L,T,G,W,p}){// Mietshaus, im zweiten Stock brennt Licht
    R(10,G-41,34,41.3,'#b9a48c');R(10,G-41,5,41.3,'#a38f78');R(8.6,G-43,36.8,2.6,'#7c6a58');if(W)R(8.6,G-44.2,36.8,1.4,'#fff');R(35,G-47,3,4.5,'#8a5a45');
    for(let j=0;j<4;j++)for(let i=0;i<4;i++){if(j===3&&(i===1||i===2))continue;const an=j===1&&i===2;Zuhause.fenster(R,14+i*7.4,G-37.5+j*9.6,4.6,5.6,an);if(an){O(31.1,G-24.6,1.25,1.25,'#1d1d1d');O(31.1,G-24.6,.75,.75,'#e8dcc0');O(31.1,G-24.6,.25,.25,'#c4212b')}else if((i+j)%3===0)R(14+i*7.4,G-37.5+j*9.6,4.6,1.6,'#d8cfbd')}
    R(23.4,G-9.4,7.4,9.6,'#5b3a26');R(24.3,G-8.2,5.6,8.4,'#7b5236');O(28.9,G-4,.35,.35,'#f0c24a');
    P([[36.2,G-25],[47.4,G-28],[47.4,G-23.6],[36.2,G-23.2]],'#fff');T('Hier wohnt',41.8,G-26.1,1.5,'#333',10);T(p.name,41.8,G-24.5,1.9,'#b3283a',10)},
  keller(c,{R,O,L,T,p},x,w){// aufgeschnittener Dartskeller unter dem Haus
    const y=61.4,h=17.5;R(x-1,y-1,w+2,h+2,'#8d9296');R(x,y,w,h,'#6b4327');for(let i=0;i*3<w;i++)R(x+i*3,y,.25,h,'#583519');R(x,y+h-1.6,w,1.6,'#2c2f34');
    const g=c.createRadialGradient(x+6,y+1,0,x+6,y+6,13);g.addColorStop(0,'rgba(255,230,160,.65)');g.addColorStop(1,'rgba(255,220,140,0)');c.fillStyle=g;c.fillRect(x,y,w,h);
    Zuhause.scheibe(c,x+6.5,y+6.6,4.4);R(x+4.5,y+.1,4,.8,'#f6e7b0');R(x+16.5,y+h-1.9,3,.4,'#f4f4f0');
    // Trophäenbrett und Kühlschrank
    if(w>30){R(x+21,y+6.4,9,.6,'#b47a48');for(let i=0;i<3;i++){O(x+22.7+i*2.8,y+4.8,.95,1.1,'#f0b92e');R(x+22.45+i*2.8,y+5.6,.5,.8,'#c98f16')}R(x+w-5.5,y+6.5,4,h-8,'#d9dde0');R(x+w-5.5,y+10,4,.25,'#9aa1a6');R(x+w-5,y+7.6,.3,1.6,'#7c8388')}
    T('180',x+16.5,y+3.8,3,'#ffd957',7)},
  haus(c,o){const{R,P,O,L,T,G,W}=o;Zuhause.keller(c,o,12,32);
    R(12,G-19,32,19.4,'#f0e3c4');R(12,G-19,4.5,19.4,'#dccda9');P([[8.5,G-18.4],[28,G-34],[47.5,G-18.4]],'#a8432f');P([[8.5,G-18.4],[28,G-34],[28,G-31.6],[11.6,G-18.4]],'#8f3726');if(W)P([[8.5,G-19],[28,G-35.2],[47.5,G-19],[44.5,G-19],[28,G-32.6],[11.5,G-19]],'#fff');
    R(37,G-33,3.6,8,'#8a5a45');c.globalAlpha=.6;O(39.4,G-36,1.6,1.2,'#fff');O(41.2,G-38.6,2.2,1.6,'#fff');c.globalAlpha=1;O(28,G-24,2.6,2.6,'#f4f1e8');O(28,G-24,2.1,2.1,'#ffd873');
    Zuhause.fenster(R,16.6,G-14,6,6.4,1);Zuhause.fenster(R,34.4,G-14,6,6.4,1);R(25.2,G-11.6,5.8,12,'#1f6a45');O(30,G-5.6,.4,.4,'#f0c24a');P([[23.8,G-11.6],[32.4,G-11.6],[31.4,G-13.4],[24.8,G-13.4]],'#a8432f');R(24.4,G-.2,7.4,.9,'#b9b4a6');
    for(let i=0;i<6;i++)O(14.6+i*1.7+(i>3?14.5:0),G-.4,1.15,1.05,W?'#e6eef2':'#3f9238')},
  villa(c,o){const{R,P,O,L,T,G,W}=o;Zuhause.keller(c,o,6,34);
    R(6,G-15,36,15.4,'#fbfaf5');R(13,G-28,24,13.2,'#ffffff');R(4,G-16.4,40,1.8,'#d8d4c8');R(11,G-29.6,28.5,1.9,'#3a3f45');if(W){R(4,G-17.2,9,.9,'#fff');R(11,G-30.5,28.5,1,'#fff')}
    for(const[x,y,w,h]of[[15,G-25.6,9,8.6],[26,G-25.6,9,8.6],[8.2,G-12.2,8.4,9.6],[31,G-12.2,9,9.6]]){R(x,y,w,h,'#ffd873');const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'rgba(255,255,255,.65)');g.addColorStop(.5,'rgba(120,190,220,.35)');g.addColorStop(1,'rgba(70,130,160,.4)');c.fillStyle=g;c.fillRect(x,y,w,h);R(x+w/2-.2,y,.4,h,'#3a3f45')}
    R(13,G-17,24,.5,'#3a3f45');for(let i=0;i<13;i++)R(13+i*2,G-19.4,.25,2.6,'#8b9298');R(13,G-19.5,24.2,.35,'#8b9298');R(20.4,G-11,6.6,11.4,'#7a4a2a');O(26,G-5.4,.4,.7,'#f0c24a');for(const x of[19.2,27.7])R(x,G-14.6,1,15,'#e2ded2');
    // Pool mit Sprungbrett, im Winter zugefroren
    R(42,G-.6,11,5.6,'#e9e4d6');R(42.8,G+.2,9.4,4.2,W?'#cfe6f0':'#35b4dc');if(!W)for(let i=0;i<3;i++)L(43.6+i*3,G+1.2+i*.5,45.8+i*3,G+1.2+i*.5,.25,'#b9ecfa');R(41.4,G-2,4,.45,'#f4f4f0');R(41.8,G-1.7,.5,1.5,'#8b9298')},
  rad(c,{O,L,G}){const x=78,y=G+.4;for(const a of[-4.4,4.4]){c.strokeStyle='#22252a';c.lineWidth=.55;c.beginPath();c.arc(x+a,y-3,2.9,0,7);c.stroke();for(let i=0;i<4;i++)L(x+a+Math.cos(i*.785)*2.8,y-3+Math.sin(i*.785)*2.8,x+a-Math.cos(i*.785)*2.8,y-3-Math.sin(i*.785)*2.8,.1,'#8b9298')}
    for(const q of[[-4.4,-3,-1.8,-7.4],[-1.8,-7.4,3,-7.6],[3,-7.6,0,-3],[0,-3,-1.8,-7.4],[0,-3,-4.4,-3],[3,-7.6,4.4,-3],[3,-7.6,2.7,-9.2]])L(x+q[0],y+q[1],x+q[2],y+q[3],.6,'#b3482f');L(x+1.6,y-9.3,x+3.6,y-9.2,.6,'#22252a');L(x-3,y-8.2,x-.8,y-8.2,.9,'#22252a');L(x-1.8,y-7.4,x-1.9,y-8.2,.4,'#8b9298');O(x,y-3,.8,.8,'#8b9298')},
  raeder(O,G,L){for(const[x,r]of L){O(x,G+1.2-r*.5,r,r,'#1b1d22');O(x,G+1.2-r*.5,r*.5,r*.5,'#c9ced2')}},
  auto(c,{R,P,O,G,L}){const x=66,y=G+.6;P([[x,y-2],[x,y-6.4],[x+2,y-7.6],[x+6,y-8],[x+9,y-12.2],[x+17,y-12.4],[x+20.6,y-7.8],[x+25,y-7],[x+25.6,y-2]],'#7f9d8c');P([[x,y-2],[x,y-4],[x+25.4,y-4],[x+25.6,y-2]],'#647d6f');P([[x+7.6,y-8],[x+9.7,y-11.3],[x+12.8,y-11.4],[x+12.8,y-8]],'#bfe0ea');P([[x+13.8,y-8],[x+13.8,y-11.4],[x+16.6,y-11.5],[x+19.2,y-8]],'#bfe0ea');L(x+13.3,y-8,x+13.3,y-2.6,.25,'#5c7265');R(x+14.4,y-6.8,1.8,.4,'#444');
    O(x+24.6,y-5.6,.8,1,'#ffe9a0');R(x-.1,y-6,.9,1.4,'#c4412f');P([[x+4,y-4.6],[x+6.5,y-5],[x+7,y-3.4],[x+4.6,y-3]],'#a8612f');O(x+20,y-4.8,1.2,.7,'#a8612f');R(x-1,y-2.6,27.6,.9,'#8b9298');Zuhause.raeder(O,y-.6,[[x+5.6,2.4],[x+20,2.4]]);c.globalAlpha=.4;O(x-2.6,y-2,1.3,.9,'#555');O(x-4.8,y-3,1.8,1.2,'#777');c.globalAlpha=1},
  bus(c,{R,P,O,T,G,p}){const x=60.5,y=G+.8,f=p.muster==='gold'?'#d99e22':p.shirt,f2=p.muster==='gold'?'#3a2408':p.shirt2;c.fillStyle=f;c.beginPath();c.moveTo(x,y-2);c.lineTo(x,y-15);c.quadraticCurveTo(x,y-17,x+2,y-17);c.lineTo(x+34,y-17);c.quadraticCurveTo(x+36.6,y-17,x+37.2,y-13);c.lineTo(x+38,y-7);c.lineTo(x+38,y-2);c.closePath();c.fill();
    P([[x,y-2],[x,y-4.4],[x+38,y-4.4],[x+38,y-2]],dunkel(f,.7));P([[x+24,y-17],[x+30,y-17],[x+20,y-2],[x+14,y-2]],f2);R(x+1.4,y-15.4,31,4.6,'#17212a');for(let i=1;i<6;i++)R(x+1.4+i*5.2,y-15.4,.4,4.6,f);P([[x+33.4,y-15.4],[x+35.4,y-15.4],[x+37,y-8.4],[x+33.4,y-8.4]],'#bfe0ea');c.globalAlpha=.25;P([[x+3,y-15.4],[x+7,y-15.4],[x+5,y-10.8],[x+1.4,y-10.8]],'#fff');c.globalAlpha=1;
    const S=SCHRIFTEN[p.schrift]||SCHRIFTEN.block,sf=p.schriftF||p.shirt2;c.font=`${S.w} 5.4px ${S.f}`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';const n=(p.spitz||p.name),b=Math.min(1,29/c.measureText(n).width);c.save();c.translate(x+17,y-7.4);c.scale(b,b);c.lineWidth=1.3;c.strokeStyle=parseInt(sf.slice(1,3),16)>120?'#15171c':'#f4f4f0';c.strokeText(n,0,0);c.fillStyle=sf;c.fillText(n,0,0);c.restore();
    O(x+37.4,y-5.4,.6,1,'#ffe9a0');R(x-.1,y-6.6,.7,1.8,'#c4212b');Zuhause.raeder(O,y-.6,[[x+7,2.6],[x+12.6,2.6],[x+31,2.6]])},
  wiese(c,{R,P,O,L,T,G,W}){R(122,G-9,.9,9.4,'#7a5434');R(143,G-9,.9,9.4,'#7a5434');R(119,G-16,28,8.4,'#f4eeda');R(119,G-16,28,8.4,'rgba(0,0,0,0)');T('BAUPLATZ',133,G-13.2,4,'#1f6a45',25);T('Hier ist noch Platz für deine Träume',133,G-9.9,1.9,'#5a4a34',26);for(let i=0;i<9;i++){const x=109+i*5.4,f=['#ffd957','#fff','#f28ab2'][i%3];if(W)O(x,G+.3,1.8,.6,'#fff');else{L(x,G+1,x,G-1.6,.2,'#3f7d2f');O(x,G-1.9,.65,.65,f)}}},
  halle(c,{R,P,O,L,T,G,W,p}){const x=108,f=p.muster==='gold'?'#d99e22':p.shirt,n=p.name.toUpperCase()+(/[sxzß]$/i.test(p.name)?'’':'S');
    R(x,G-21,48,21.4,'#cfd4d6');R(x,G-21,7,21.4,'#b9bfc2');for(let i=0;i<24;i++)R(x+i*2,G-21,.2,21.4,'#bcc2c5');c.fillStyle='#4a5258';c.beginPath();c.moveTo(x-1.6,G-20.6);c.quadraticCurveTo(x+24,G-34,x+49.6,G-20.6);c.closePath();c.fill();if(W){c.strokeStyle='#fff';c.lineWidth=1.4;c.beginPath();c.moveTo(x-1.4,G-21);c.quadraticCurveTo(x+24,G-34.4,x+49.4,G-21);c.stroke()}
    // Schild mit Scheibe
    R(x+7,G-19.6,34,7,'#10161a');L(x+7,G-19.6,x+41,G-19.6,.4,f);L(x+7,G-12.6,x+41,G-12.6,.4,f);T(n+' DARTS-HALLE',x+24,G-16,4.4,'#ffd957',32);Zuhause.scheibe(c,x+24,G-25,3.6);
    R(x+17.6,G-10,12.8,10.4,'#1c2a33');for(const a of[18.4,24.2]){R(x+a,G-9.2,5.4,9.6,'#ffd873');R(x+a,G-9.2,5.4,9.6,'rgba(120,190,220,.35)')}R(x+15.4,G-11.2,17.2,1.3,f);
    for(const a of[3,34]){R(x+a+.6,G-9.8,9.8,7.4,'#fbf3dc');T(a<10?'HEUTE':'LIVE',x+a+5.5,G-8,2.3,'#b3283a',9);T('DARTS!',x+a+5.5,G-5,3.1,'#1b1d22',9)}
    // Fans in der Schlange
    const S=['#e2372b','#f6d743','#17b8a6','#6c3fd1','#f39a1f'];for(let i=0;i<7;i++){const a=x+31.5+i*2.5+(i>2?.4:0);figur(c,a,G+2.2,4.1,{schatten:0,haut:HAUT[i%HAUT.length],haar:NATUR[i%6],frisur:['kurz','lang','kappe'][i%3],shirt:S[i%5],shirt2:'#fff',hose:'#2b3a55',schuhe:'#222',arme:i%3===1?[[[-.42,1.56],[-.44,1.93]],[[.3,1.2],[.26,.94]]]:[[[-.3,1.2],[-.26,.94]],[[.3,1.2],[.26,.94]]]})}},
  // Die große Arena in der Farbe des eigenen Turniers
  arena(c,{R,P,O,L,T,G,W,p,e}){const x=107,f=(s,l,a=1)=>`hsla(${e.h},${s}%,${l}%,${a})`,m=x+25;
    for(const a of[-.42,-.14,.16,.44]){const g=c.createLinearGradient(m,G-30,m+a*70,G-62);g.addColorStop(0,f(95,72,.5));g.addColorStop(1,f(95,72,0));c.fillStyle=g;c.beginPath();c.moveTo(m+a*44-.6,G-30);c.lineTo(m+a*44+.6,G-30);c.lineTo(m+a*80+4,G-62);c.lineTo(m+a*80-4,G-62);c.fill()}
    // geschwungener Bau aus Glas
    const bau=()=>{c.beginPath();c.moveTo(x,G+.4);c.lineTo(x-1,G-19);c.quadraticCurveTo(m,G-40,x+51,G-19);c.lineTo(x+50,G+.4);c.closePath()};const g=c.createLinearGradient(0,G-32,0,G);g.addColorStop(0,f(45,17));g.addColorStop(1,f(62,32));c.fillStyle=g;bau();c.fill();
    c.save();bau();c.clip();for(let i=0;i<18;i++)for(let j=0;j<11;j++){c.fillStyle=(i*7+j*5)%4?f(75,(i+j)%2?46:40,.55):'rgba(255,226,140,.75)';P([[x-1+i*3,G-3*j-.3],[x+1.5+i*3,G-3*j-.3],[x+2.7+i*3,G-3*j-2.7],[x+.2+i*3,G-3*j-2.7]],c.fillStyle)}c.restore();
    c.strokeStyle=W?'#fff':f(90,72);c.lineWidth=1.5;c.beginPath();c.moveTo(x-2.4,G-18.4);c.quadraticCurveTo(m,G-41,x+52.4,G-18.4);c.stroke();
    // Leuchtschild
    R(x+3.6,G-22.6,42.8,9.4,'#0b0f14');c.strokeStyle=f(95,70);c.lineWidth=.5;c.strokeRect(x+3.6,G-22.6,42.8,9.4);T(e.name.toUpperCase(),m,G-17.7,6.2,'#ffe98e',40.5);Zuhause.scheibe(c,m,G-26,2.9);
    // Eingang mit rotem Teppich
    R(m-9,G-9.4,18,9.8,'#0b0f14');for(let i=0;i<4;i++)R(m-8.2+i*4.2,G-8.6,3.7,9,'#ffd873');R(m-11,G-10.8,22,1.5,f(90,62));P([[m-3.4,G+.3],[m+3.4,G+.3],[m+5,G+3.2],[m-5,G+3.2]],'#b3202c');
    for(const a of[2.4,40]){R(x+a,G-10.6,7.6,8,f(80,24));Zuhause.scheibe(c,x+a+3.8,G-7.6,2.2);}
    const S=['#e2372b','#f6d743','#17b8a6','#6c3fd1','#f39a1f'];for(let i=0;i<14;i++){const a=x+1.5+i*2.4+(i>6?14:0);figur(c,a,G+2.2+(i%2)*.5,4.1,{schatten:0,haut:HAUT[i*3%HAUT.length],haar:NATUR[i%6],frisur:['kurz','lang','kappe'][i%3],shirt:S[i%5],shirt2:'#fff',hose:'#2b3a55',schuhe:'#222',arme:i%3===1?[[[-.42,1.56],[-.44,1.93]],[[.42,1.56],[.44,1.93]]]:[[[-.3,1.2],[-.26,.94]],[[.3,1.2],[.26,.94]]]})}},
  fahne(c,{R,T}){const x=73,G=43;R(x,G-25,.6,38.4,'#c9ced2');c.fillStyle='#e8b52c';c.beginPath();c.moveTo(x+.6,G-24.6);c.quadraticCurveTo(x+5,G-26.6,x+9,G-24.6);c.quadraticCurveTo(x+12,G-23.4,x+14.6,G-24.6);c.lineTo(x+14.6,G-17);c.quadraticCurveTo(x+12,G-15.8,x+9,G-17);c.quadraticCurveTo(x+5,G-19,x+.6,G-17);c.fill();T('GRAND SLAM',x+7.6,G-22.2,3,'#3a2408',12);for(let i=0;i<5;i++)stern(c,x+3+i*2.3,G-19.4,.95,'#7a1420')},
  // Bronze-Statue: erst normal zeichnen, dann einfärben
  statue(c,{R,P,O,T,G,W,p}){const x=102.6,k=document.createElement('canvas'),S=14;k.width=12*S;k.height=20*S;const q=k.getContext('2d');q.scale(S,S);const K=kleid(p);figur(q,6,18.6,7.6,{...K,schatten:0,name:'',ruecken:'',vorn:'',nr:'',haut:'#c98a4b',haar:'#8a5626',shirt:'#b87638',shirt2:'#a5662c',muster:'uni',hose:'#a5662c',schuhe:'#7d4a1f',arme:[[[-.36,1.2],[-.2,1.0]],[[.42,1.56],[.44,1.93]]]});
    q.globalCompositeOperation='source-atop';const g=q.createLinearGradient(2,0,10,0);g.addColorStop(0,'rgba(92,50,16,.72)');g.addColorStop(.45,'rgba(236,178,104,.55)');g.addColorStop(1,'rgba(96,54,20,.78)');q.fillStyle=g;q.fillRect(0,0,12,20);
    R(x-4.4,G-1,8.8,2.4,'#767d84');R(x-3.7,G-8.6,7.4,7.7,'#a4abb1');R(x-3.7,G-8.6,1.4,7.7,'#8b9298');R(x-4.3,G-9.4,8.6,1.1,'#c3c9ce');T('5 ×',x+.4,G-6.3,2.5,'#5b3208',5);T('WELTMEISTER',x+.4,G-3.6,2,'#5b3208',5.6);c.drawImage(k,x-6,G-9.4-18.6,12,20);if(W)R(x-4.3,G-9.8,8.6,.5,'#fff')}
};
