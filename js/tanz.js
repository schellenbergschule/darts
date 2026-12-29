// Die Tänzerinnen: bewegliche Gelenke statt starrer Arme und sieben Choreografien im Takt der Musik. Getanzt wird nur beim Walk-On.
const TANZGRUPPE=[{x:-7.9,haut:0,haar:'#a5532a',frisur:'wellen'},{x:-6.3,haut:3,haar:'#1f1410',frisur:'locken'},{x:5.5,haut:1,haar:'#e3bd68',frisur:'wellen'},{x:7.1,haut:2,haar:'#4a2c18',frisur:'wellen'}];
// Eine Haltung: linke/rechte Hand, linker/rechter Fuß, Hüfte x/y, Drehung (1 = einmal rum), Sprunghöhe
const H_=(lh,rh,lf=[-.12,.05],rf=[.12,.05],hx=0,hy=0,dreh=0,hoch=0)=>[...lh,...rh,...lf,...rf,hx,hy,dreh,hoch];
const sp_=p=>[-p[2],p[3],-p[0],p[1],-p[6],p[7],-p[4],p[5],-p[8],p[9],-p[10],p[11]];
const AH={v:[.47,1.83],t:[.68,1.43],tief:[.45,.98],huefte:[.21,1.0],klatsch:[.06,1.38],oben:[.13,1.93],brust:[.17,1.3],kopf:[.2,1.78]},li=a=>[-a[0],a[1]],bd=k=>[li(AH[k]),AH[k]];
const STEHEN=H_(...bd('huefte'),[-.1,.05],[.14,.05],-.02);
const TAENZE=[
 // Faust ans Kinn, Hüfte raus, dann seitlich klatschen
 {name:'Bühnenpose',p:(()=>{const a=H_([-.24,1.02],[.2,1.41],[-.24,.05],[.2,.05],-.13,-.07),b=H_([-.22,1.0],[.22,1.36],[-.24,.05],[.2,.05],-.08,-.12),k=H_([.28,1.24],[.47,1.33],[-.2,.05],[.24,.05],.1,-.06),o=H_([.2,1.22],[.62,1.5],[-.2,.05],[.24,.05],.07,-.02);return[a,b,a,o,k,o,sp_(a),sp_(k)]})()},
 // Pompons: hoch, breit, tief, vor die Brust
 {name:'Pompon-Parade',p:[H_(...bd('v'),[-.24,.05],[.24,.05]),H_(...bd('t'),[-.24,.05],[.24,.05],0,-.06),H_(...bd('tief'),[-.24,.05],[.24,.05]),H_(...bd('brust'),[-.24,.05],[.24,.05],0,-.09),H_(li(AH.v),AH.tief,[-.24,.05],[.24,.05],-.07),H_(li(AH.tief),AH.v,[-.24,.05],[.24,.05],.07),H_(...bd('oben'),[-.1,.05],[.1,.05]),H_(...bd('huefte'),[-.24,.05],[.24,.05],0,-.08)]},
 // Seitschritte und klatschen
 {name:'Seitschritt',p:(()=>{const a=H_([-.62,1.5],[.3,1.25],[-.42,.05],[.06,.05],-.2,-.05),b=H_(...bd('klatsch'),[-.36,.05],[-.18,.09],-.27),c=H_(...bd('klatsch'),[-.12,.05],[.12,.05],0,-.03);return[a,b,sp_(a),c,sp_(a),sp_(b),a,c]})()},
 // Kicks im Wechsel, die Arme halten das Gleichgewicht
 {name:'High Kicks',p:(()=>{const a=H_(li(AH.t),AH.t,[-.08,.05],[.42,1.52],-.05),s=H_(...bd('huefte'),[-.12,.05],[.12,.05],0,-.08),k=H_(...bd('v'),[-.1,.05],[.2,.62],-.03);return[a,s,sp_(a),s,k,s,sp_(k),s]})()},
 // Einmal im Kreis und eine Schlusspose
 {name:'Drehung',p:[H_([-.5,1.5],[.12,1.4],[-.2,.05],[.2,.05],-.05,-.08),H_(...bd('oben'),[-.05,.05],[.05,.08],0,0,.5),H_(...bd('oben'),[-.05,.05],[.05,.08],0,0,1),H_(li(AH.huefte),AH.v,[-.2,.05],[.28,.05],-.08,-.04,1),H_([-.12,1.4],[.5,1.5],[-.2,.05],[.2,.05],.05,-.08,1),H_(...bd('oben'),[-.05,.08],[.05,.05],0,0,.5),H_(...bd('oben'),[-.05,.08],[.05,.05],0,0,0),H_(li(AH.v),AH.huefte,[-.28,.05],[.2,.05],.08,-.04,0)]},
 // Disco: schräg nach oben zeigen, die Hüfte geht mit
 {name:'Disco',p:(()=>{const a=H_(li(AH.huefte),[.52,1.8],[-.2,.05],[.2,.05],.1),b=H_(li(AH.huefte),[-.22,1.02],[-.2,.05],[.2,.05],-.1,-.06),r=H_([-.24,1.3],[.24,1.42],[-.2,.05],[.2,.05],-.08,-.1),q=H_([-.24,1.42],[.24,1.3],[-.2,.05],[.2,.05],.08,-.1);return[a,b,a,b,r,q,sp_(a),sp_(b)]})()},
 // In die Knie und springen, nacheinander wie eine Welle
 {name:'Sprungwelle',welle:1,p:[H_([-.3,.85],[.3,.85],[-.22,.05],[.22,.05],0,-.24),H_(...bd('v'),[-.42,.1],[.42,.1],0,0,0,.32),H_(...bd('huefte'),[-.2,.05],[.2,.05],0,-.12),H_(...bd('oben'),[-.1,.05],[.1,.05]),H_([-.3,.85],[.3,.85],[-.22,.05],[.22,.05],0,-.24),H_(...bd('t'),[-.12,.28],[.12,.28],0,0,0,.28),H_(...bd('klatsch'),[-.2,.05],[.2,.05],0,-.1),H_(...bd('kopf'),[-.2,.05],[.2,.05],.06)]}];
const Tanz={
  erster:0,
  // Jede Bewegung sitzt auf dem Schlag, dazwischen wird die Haltung kurz gehalten
  haltung(beat,i){const n=(Math.floor(beat/16)+this.erster)%TAENZE.length,T=TAENZE[n],b=Math.max(0,beat-(T.welle?i*.5:0)),k=Math.floor(b),q=klemm((b-k)/.62,0,1),e=q*q*(3-2*q),A=T.p[k%8],B=T.p[(k+1)%8],p=A.map((v,j)=>v+(B[j]-v)*e);p[9]-=Math.sin((b-k)*PI)*.025;return p},
  gelenk(ax,ay,bx,by,l1,l2,s,beuge=1,kreuz=0){// Knie und Ellbogen berechnen, das Gelenk zeigt nach außen. beuge < 1: das Knie geht auch nach vorn, also sieht man weniger davon
    let dx=bx-ax,dy=by-ay,d=hyp(dx,dy)||.001;const m=l1+l2-.004;if(d>m){bx=ax+dx/d*m;by=ay+dy/d*m;dx=bx-ax;dy=by-ay;d=m}
    const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a))*beuge,mx=ax+dx/d*a,my=ay+dy/d*a,p=[mx-dy/d*h,my+dx/d*h],q=[mx+dy/d*h,my-dx/d*h];return[(kreuz?p[1]<q[1]:p[0]*s>q[0]*s)?p:q,[bx,by]]},
  male(c,x,y,u,o,P,t){
    const[lhx,lhy,rhx,rhy,lfx,lfy,rfx,rfy,hx,hy,dreh,hoch]=P,al0=c.globalAlpha,co=Math.cos(dreh*2*PI),w=(co<0?-1:1)*Math.max(.3,Math.abs(co)),hinten=co<0;
    const X=a=>x+a*w*u,Y=b=>y-(b+hoch)*u,haut=HAUT[o.haut],schatten=dunkel(haut,.82),top=T_('#1fbb62'),topS=T_('#128646'),schw='#15181c',rock=T_('#1fbb62'),rockS=T_('#128646'),weiss='#f1fff4',bein='#1d2026',beinS='#121418';
    c.lineCap='round';c.lineJoin='round';
    c.fillStyle='rgba(0,0,0,.38)';c.beginPath();c.ellipse(x+hx*u*.6,y,(.3-hoch*.25)*u,.075*u,0,0,7);c.fill();
    const glied=(a,b,r1,r2,f)=>{const ax=X(a[0]),ay=Y(a[1]),bx=X(b[0]),by=Y(b[1]),l=hyp(bx-ax,by-ay)||1,nx=-(by-ay)/l*u,ny=(bx-ax)/l*u;c.fillStyle=f;c.beginPath();c.moveTo(ax+nx*r1,ay+ny*r1);c.lineTo(bx+nx*r2,by+ny*r2);c.lineTo(bx-nx*r2,by-ny*r2);c.lineTo(ax-nx*r1,ay-ny*r1);c.fill();c.beginPath();c.arc(ax,ay,r1*u,0,7);c.arc(bx,by,r2*u,0,7);c.fill()};
    const form=(p,f)=>{c.fillStyle=f;c.beginPath();p.forEach((q,i)=>i?q.length>2?c.quadraticCurveTo(X(q[0]),Y(q[1]),X(q[2]),Y(q[3])):c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1])));c.closePath();c.fill()};
    const oval=(a,b,r,r2,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(X(a),Y(b),r*u,r2*u,0,0,7);c.fill()};
    const hue=.93+hy,sch=1.42+hy*.95,sx=hx*.45,kx=sx+hx*.1,ky=1.665+hy*.95,schwung=Math.sin(t*7+o.x)*.03-hx*.5;
    // Haare hinter dem Kopf
    const haare=()=>{const H=o.haar;
      if(o.frisur==='schwanz'){c.strokeStyle=H;c.lineWidth=.085*u;c.beginPath();c.moveTo(X(kx),Y(ky+.12));c.quadraticCurveTo(X(kx+.2+schwung),Y(ky+.17),X(kx+.17+schwung*2.2),Y(ky-.2));c.stroke();oval(kx+.07,ky+.13,.035,.035,'#f0b92e')}
      if(o.frisur==='locken')for(let i=0;i<11;i++){const a=i/10*PI*1.25-PI*.125;oval(kx+Math.cos(a)*.13+schwung*.2,ky+.03+Math.sin(a)*.13,.065,.065,H)}
      if(o.frisur==='wellen'){const b=hinten?.135:.15,q=schwung*1.6;for(const[f,d]of[[dunkel(H,.72),.012],[H,0]])form([[kx-.09,ky+.1],[kx-b-.02,ky+.02,kx-b+d,ky-.08],[kx-b-.035+q*.5,ky-.16,kx-b+.012+q,ky-.23],[kx-b+.0+q,ky-.38,kx-.075+q*1.3,ky-.43+d],[kx+q*.6,ky-.33,kx+.075+q*1.3,ky-.43+d],[kx+b+q,ky-.38,kx+b-.012+q,ky-.23],[kx+b+.035+q*.5,ky-.16,kx+b-d,ky-.08],[kx+b+.02,ky+.02,kx+.09,ky+.1]],f)}
      if(o.frisur==='zoepfe')for(const s of[-1,1])for(let i=0;i<5;i++)oval(kx+s*(.115+i*.012)+schwung*i*.3,ky-.03-i*.06,.036-i*.003,.04,i===4?'#f0b92e':H)};
    if(!hinten)haare();
    // Beine: erst das hintere, dann das vordere
    const F=[[-1,lfx,lfy],[1,rfx,rfy]];F.sort((a,b)=>b[2]-a[2]);if(F[0][2]>.6)F.reverse();
    const beinM=([s,fx,fy])=>{const h0=[hx+s*.075,hue-.02],[k,f]=this.gelenk(h0[0],h0[1],fx,fy+.03,.45,.44,s,.34+.5*klemm(1-Math.abs(fy-.6)/.35,0,1)),fa=s<0?beinS:bein;glied(h0,k,.082,.058,fa);glied(k,f,.056,.036,fa);
      const l=fy>.4?[f[0]+(f[0]-k[0])*.18,f[1]+(f[1]-k[1])*.18]:[f[0]+s*.055,f[1]-.03];glied([f[0],f[1]-.012],l,.043,.036,'#f4f4f0')};
    F.forEach(q=>q[2]<=.6&&beinM(q));
    // Faltenrock über den Leggings
    const rw=.235+Math.abs(dreh%.5)*.12+hoch*.25+Math.abs(hx)*.25,ru=hue-.17+hoch*.12,W=n=>hx-hx*.3+n;
    form([[hx-.125,hue+.09],[hx+.125,hue+.09],[W(rw),ru,W(rw),ru],[W(rw*.5),ru-.035,W(0),ru-.02],[W(-rw*.5),ru-.035,W(-rw),ru]],rock);
    for(let i=-2;i<3;i++)form([[hx+i*.045-.004,hue+.08],[hx+i*.045+.008,hue+.08],[W(i*rw*.42+.03),ru-.018],[W(i*rw*.42-.012),ru-.018]],rockS);
    c.strokeStyle=weiss;c.lineWidth=.016*u;c.beginPath();c.moveTo(X(W(-rw)),Y(ru));c.quadraticCurveTo(X(W(0)),Y(ru-.055),X(W(rw)),Y(ru));c.stroke();
    // Oberteil mit langen Ärmeln
    glied([sx*.95+kx*.05,sch+.02],[kx,ky-.08],.048,.042,schatten);
    form([[sx-.165,sch+.03],[sx-.07,sch+.075],[sx+.07,sch+.075],[sx+.165,sch+.03],[sx+.15,sch-.16,hx+.108,hue+.2],[hx+.12,hue+.13,hx+.13,hue+.07],[hx-.13,hue+.07],[hx-.12,hue+.13,hx-.108,hue+.2],[sx-.15,sch-.16,sx-.165,sch+.03]],top);
    form([[sx-.165,sch+.03],[sx-.1,sch+.06],[hx-.06,hue+.07],[hx-.13,hue+.07],[hx-.12,hue+.13,hx-.108,hue+.2],[sx-.15,sch-.16,sx-.165,sch+.03]],topS);
    for(const s of[-1,1])form([[sx+s*.165,sch+.03],[sx+s*.105,sch+.055],[sx+s*.085,sch-.14,hx+s*.06,hue+.07],[hx+s*.13,hue+.07],[hx+s*.12,hue+.13,hx+s*.108,hue+.2],[sx+s*.15,sch-.16,sx+s*.165,sch+.03]],schw);
    if(!hinten){form([[sx-.075,sch+.072],[sx+.075,sch+.072],[sx,sch-.035]],haut);c.strokeStyle=weiss;c.lineWidth=.014*u;c.beginPath();c.moveTo(X(sx-.08),Y(sch+.072));c.lineTo(X(sx),Y(sch-.04));c.lineTo(X(sx+.08),Y(sch+.072));c.stroke()}
    c.strokeStyle=weiss;c.lineWidth=.009*u;for(const s of[-1,1]){c.beginPath();c.moveTo(X(sx+s*.105),Y(sch+.055));c.quadraticCurveTo(X(sx+s*.085),Y(sch-.14),X(hx+s*.06),Y(hue+.07));c.stroke()}
    for(let i=0;i<7;i++){const a=.35+.65*Math.abs(Math.sin(t*5+i*1.7+o.x));c.globalAlpha=a*al0;oval(hx+(sx-hx)*(i/7)+((i*37%20)/20-.5)*.19,hue+.13+i*.045,.0085,.0085,'#eafff0')}c.globalAlpha=al0;
    // Kopf
    if(hinten){oval(kx,ky,.104,.13,o.haar);haare()}else{
      oval(kx-.1,ky-.01,.02,.03,schatten);oval(kx+.1,ky-.01,.02,.03,schatten);
      form([[kx-.1,ky+.05],[kx-.104,ky-.05,kx-.045,ky-.115],[kx,ky-.145,kx+.045,ky-.115],[kx+.104,ky-.05,kx+.1,ky+.05],[kx+.07,ky+.13,kx,ky+.13],[kx-.07,ky+.13,kx-.1,ky+.05]],haut);
      form([[kx-.11,ky+.005],[kx-.125,ky+.165,kx,ky+.15],[kx+.125,ky+.165,kx+.11,ky+.005],[kx+.09,ky+.075,kx+.02,ky+.088],[kx-.07,ky+.095,kx-.11,ky+.005]],o.haar);
      for(const s of[-1,1]){oval(kx+s*.042,ky+.008,.0165,.0115,'#fff');oval(kx+s*.042,ky+.007,.0095,.0105,'#2a1c15');c.strokeStyle='#1c1210';c.lineWidth=.009*u;c.beginPath();c.moveTo(X(kx+s*.023),Y(ky+.017));c.quadraticCurveTo(X(kx+s*.044),Y(ky+.03),X(kx+s*.066),Y(ky+.016));c.stroke();c.lineWidth=.008*u;c.strokeStyle=o.haar==='#e3bd68'?'#9a7434':dunkel(o.haar,.8);c.beginPath();c.moveTo(X(kx+s*.024),Y(ky+.044));c.quadraticCurveTo(X(kx+s*.045),Y(ky+.056),X(kx+s*.068),Y(ky+.042));c.stroke();c.globalAlpha=.25*al0;oval(kx+s*.06,ky-.035,.02,.013,'#e0506a');c.globalAlpha=al0}
      c.strokeStyle=schatten;c.lineWidth=.008*u;c.beginPath();c.moveTo(X(kx+.004),Y(ky-.008));c.lineTo(X(kx+.01),Y(ky-.03));c.lineTo(X(kx-.004),Y(ky-.034));c.stroke();
      form([[kx-.042,ky-.052],[kx,ky-.066,kx+.042,ky-.052],[kx,ky-.112,kx-.042,ky-.052]],'#b3283a');form([[kx-.033,ky-.057],[kx,ky-.068,kx+.033,ky-.057],[kx,ky-.082,kx-.033,ky-.057]],'#fff')}
    F.forEach(q=>q[2]>.6&&beinM(q));
    // Arme und Pompons liegen vorn
    for(const[s,ax,ay]of[[-1,lhx,lhy],[1,rhx,rhy]]){const a=[sx+s*.15,sch],[e,h]=this.gelenk(a[0],a[1],ax+sx,ay+hy*.8,.27,.27,s,1,ax*s<-.02);glied(a,e,.05,.04,s<0?topS:top);glied(e,h,.039,.03,s<0?topS:top);oval(h[0],h[1],.032,.034,haut);
      const px=X(h[0]),py=Y(h[1]);for(const[f,n,r,v]of[[T_('#07582c'),20,.155,0],[T_('#22cf68'),22,.147,.17],[T_('#b6ffc9'),12,.125,.4]]){c.strokeStyle=f;c.lineWidth=.017*u;c.beginPath();for(let i=0;i<n;i++){const g=i/n*2*PI+v+Math.sin(t*9+i*2+s)*.12,q=r*(.78+.22*Math.sin(i*5.3+v*9))*u;c.moveTo(px,py);c.quadraticCurveTo(px+Math.cos(g)*q*.6,py+Math.sin(g)*q*.6-.02*u,px+Math.cos(g+.18)*q,py+Math.sin(g+.18)*q+.025*u)}c.stroke()}}
  },
  // Abgang: kurz winken, dann alle nach links über die Treppe zur Backstage-Tür. Die beiden von rechts müssen weiter und laufen schneller.
  weg(o,i,ab){
    const d=-1,rechts=o.x>0,l=Math.max(0,ab-[.4,.65,.4,.6][i])*(rechts?4.7:2.75),W=[[o.x,2.3],...(rechts?[[o.x-1,2.85],[-4.6,2.85]]:[]),[-8.5,2.3],[-10.3,2.3],[-11.7,1.35]];let r=l,x=o.x,z=2.3;
    for(let k=1;k<W.length;k++){const[ax,az]=W[k-1],[bx,bz]=W[k],q=hyp(bx-ax,bz-az),f=klemm(r/q,0,1);x=ax+(bx-ax)*f;z=az+(bz-az)*f;r-=q;if(r<=0)break}const rest=r;
    if(rest>.1)return null;const y=H.bh*klemm((x+10.3)/1.8,0,1),g=l*(rechts?3.1:4.4),s=Math.sin(g),k=Math.cos(g);
    if(!l){const w=Math.sin(ab*16)*.09,P=H_([-.5+w,1.8],[.5+w,1.8],[-.12,.05],[.12,.05]);return{x:o.x,y:H.bh,z,P,al:1}}
    const P=H_([-.3-.05*s,1.0+.14*s],[.3-.05*s,1.0-.14*s],[-.09+d*k*.17,.05+Math.max(0,s)*.2],[.09-d*k*.17,.05+Math.max(0,-s)*.2],d*.05,-.02-Math.abs(k)*.025,.1*d);
    const v=d<0?0:2;if(x>-9.5){P[v]=d*(.46+.07*Math.sin(ab*15));P[v+1]=1.82}// die äußere Hand winkt weiter
    return{x,y,z,P,al:klemm((x+12)/.7,0,1)}},
  // Alle vier auf die Bühne; still stehen sie mit den Pompons an der Hüfte
  gruppe(c,halle,t,tanzt,ab){const s=Ton.beat(),beat=s<0?t*2:s;TANZGRUPPE.forEach((o,i)=>{
    if(ab!=null&&!ruhig){const w=this.weg(o,i,ab);if(!w)return;const p=halle.P(w.x,w.y,w.z);c.save();c.globalAlpha=w.al;if(w.al>0)this.male(c,p[0],p[1],p[2]*1.2,o,w.P,t);c.restore();return}
    const p=halle.P(o.x,H.bh,2.3);let P=STEHEN;if(tanzt&&!ruhig)P=this.haltung(beat,i);else if(!ruhig){P=[...P];P[9]=Math.sin(t*1.8+i)*.004}this.male(c,p[0],p[1],p[2]*1.2,o,P,tanzt&&!ruhig?t:0)})}
};
