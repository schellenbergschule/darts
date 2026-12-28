// Die Kneipe: niedrige Decke, Tresen, zwanzig Leute und eine Scheibe an der Holzwand.
class Kneipe extends Halle{
  leute(){let s=23;const z=()=>(s=s*16807%2147483647)/2147483647;this.fans=[];
    for(let i=0;i<7;i++)for(const d of[-1,1]){if(d>0&&i<1)continue;this.fans.push({gang:1,d,x:d*1.28,z:5.9+i*1.05+z()*.4,v:z()*14|0,p:z(),g:.95+z()*.1,k:z(),selfie:0})}
    for(let i=0;i<7;i++)this.fans.push({x:-2.2-z()*1.4,z:4.6+i*1.2,v:z()*40|0,p:z(),g:.95+z()*.1,k:.05+z()*.9});
    for(let i=0;i<4;i++)this.fans.push({x:2.05+z()*.2,z:6+i*1.6,v:z()*40|0,p:z(),g:.95,k:.05+z()*.9});
    this.fans[4].selfie=1;this.fans.sort((a,b)=>a.z-b.z)}
  kulisse(){// Rückwand 8.4 m breit, 3.1 m hoch
    const S=150,k=this.wandbild=document.createElement('canvas');k.width=8.4*S;k.height=3.1*S;const c=k.getContext('2d'),X=x=>(x+4.2)*S,Y=y=>(3.1-y)*S;
    c.fillStyle='#54321d';c.fillRect(0,0,k.width,k.height);for(let i=0;i<34;i++){c.fillStyle=i%2?'#5e3921':'#4c2d1a';c.fillRect(i*k.width/34,0,k.width/34-2,k.height)}
    c.fillStyle='#3a2113';c.fillRect(0,Y(1),k.width,10);c.fillRect(0,0,k.width,14);
    const text=(t,x,y,g,f,mx=9)=>{c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.font=`800 ${g*S}px "Saira Extra Condensed",sans-serif`;c.fillText(t,X(x),Y(y),mx*S)};
    c.fillStyle='#1d3a2c';c.strokeStyle='#d9a64a';c.lineWidth=6;c.fillRect(X(-1.5),Y(3.0),3*S,.42*S);c.strokeRect(X(-1.5),Y(3.0),3*S,.42*S);text(this.schild||'Zum goldenen Anker',0,2.79,.31,'#ffe2a0',2.8);
    c.fillStyle='#241510';c.beginPath();c.arc(X(0),Y(1.73),.5*S,0,7);c.fill();maleScheibe(c,X(0),Y(1.73),.4*S/225);
    c.fillStyle='#17211c';c.strokeStyle='#8a5a30';c.fillRect(X(.95),Y(2.25),.95*S,1.1*S);c.strokeRect(X(.95),Y(2.25),.95*S,1.1*S);text('501',1.2,2.02,.24,'#f1eee0');text('501',1.65,2.02,.24,'#f1eee0');c.fillStyle='#f1eee0';c.fillRect(X(1.42),Y(2.18),2,.95*S);
    c.shadowColor='#7fb4e8';c.shadowBlur=25;c.fillStyle='#16324e';c.fillRect(X(-3.5),Y(2.4),1.3*S,1.1*S);c.shadowBlur=0;c.strokeStyle='#2c190e';c.lineWidth=12;c.strokeRect(X(-3.5),Y(2.4),1.3*S,1.1*S);c.lineWidth=6;c.beginPath();c.moveTo(X(-2.85),Y(2.4));c.lineTo(X(-2.85),Y(1.3));c.stroke();c.fillStyle='#e9eef2';if(Fans.winter)for(let i=0;i<24;i++)c.fillRect(X(-3.45+(i*37%120)/100),Y(1.35+(i*53%100)/100),4,4);
    c.fillStyle='#2c190e';c.fillRect(X(2.35),Y(2.35),1.6*S,1.3*S);for(let r=0;r<3;r++){c.fillStyle='#7d4c28';c.fillRect(X(2.35),Y(1.93-r*.42),1.6*S,7);for(let i=0;i<10;i++){c.fillStyle=['#4f8a4a','#c98a2c','#8c2f2a','#d9d2b8','#2f5f8a'][(i*3+r)%5];const x=X(2.42+i*.155);c.fillRect(x,Y(2.17-r*.42),13,.24*S);c.fillRect(x+4,Y(2.24-r*.42),5,.08*S)}}
  }
  zeichne(c,t,o={}){
    const{cam,b,h}=this,nah=cam.z-.5,B=H.breit,E=H.eave,n=12;c.fillStyle='#160c07';c.fillRect(0,0,b,h);
    for(let i=0;i<n;i++){const a=mische(1,nah,i/n),e=mische(1,nah,(i+1)/n),g=1-.55*i/n,q=(r,G,l)=>`rgb(${r*g|0},${G*g|0},${l*g|0})`;
      this.wand_(c,[[-B,0,a],[-B,E,a],[-B,E,e],[-B,0,e]],i%2?q(84,50,29):q(76,45,26));this.wand_(c,[[B,0,a],[B,E,a],[B,E,e],[B,0,e]],i%2?q(84,50,29):q(76,45,26));
      this.wand_(c,[[-B,E,a],[B,E,a],[B,E,e],[-B,E,e]],q(58,36,23));this.wand_(c,[[-B,0,a],[B,0,a],[B,0,e],[-B,0,e]],i%2?q(98,62,38):q(90,56,34));
      this.wand_(c,[[-B,E,a],[B,E,a],[B,E-.22,a],[-B,E-.22,a]],q(43,25,15))}
    const p=this.P(-B,E,1),d=this.P(B,0,1);c.drawImage(this.wandbild,p[0],p[1],d[0]-p[0],d[1]-p[1]);
    this.wand_(c,[[-.42,.01,1.1],[.42,.01,1.1],[.42,.01,H.oche],[-.42,.01,H.oche]],'#1a1c1b');this.wand_(c,[[-.5,.07,H.oche],[.5,.07,H.oche],[.5,0,H.oche],[-.5,0,H.oche]],'#f4f4ec');
    // Tresen
    const te=Math.min(10,nah);if(te>4.2){this.wand_(c,[[2.7,0,4],[2.7,1.1,4],[2.7,1.1,te],[2.7,0,te]],'#6d4022');this.wand_(c,[[2.7,0,4],[4.2,0,4],[4.2,1.1,4],[2.7,1.1,4]],'#5a3419');this.wand_(c,[[2.6,1.12,3.9],[4.2,1.12,3.9],[4.2,1.12,te],[2.6,1.12,te]],'#b97a42');for(let i=0;i<4;i++){const q=this.P(2.95,1.12,4.6+i*1.1),u=q[2];if(4.6+i*1.1>te-.4)break;c.fillStyle='#f0b83a';c.fillRect(q[0],q[1]-.2*u,.1*u,.2*u);c.fillStyle='#fff8e6';c.fillRect(q[0]-.01*u,q[1]-.24*u,.12*u,.06*u)}}
    const f=(x,Z,op)=>{const q=this.P(x,0,Z);figur(c,q[0],q[1],q[2],op)};
    f(-1.25,1.9,{shirt:'#efe9da',muster:'halb',shirt2:'#efe9da',haut:HAUT[0],haar:HAAR[5],frisur:'kurz',pom:0,arme:o.mc?[[[-.4,1.5],[-.55,1.85]],[[.3,1.24],[.06,1.52]]]:RUHE,mikro:o.mc?[.04,1.6]:null});
    f(1.4,1.7,{shirt:'#4b2f63',lang:1,haut:HAUT[2],haar:HAAR[0],frisur:'lang'});
    const tisch=d=>{const q=this.P(d*1.45,0,4.6),u=q[2],y=q[1]-1.02*u;c.fillStyle='#2f1c10';c.fillRect(q[0]-.035*u,y,.07*u,1.02*u);c.fillStyle='#8a5530';c.beginPath();c.ellipse(q[0],y,.34*u,.1*u,0,0,7);c.fill();if(!(d<0&&o.genommen))for(let i=0;i<3;i++){const yy=y+(-.04+i*.035)*u;c.strokeStyle='#e8ebee';c.lineWidth=.016*u;c.beginPath();c.moveTo(q[0]-.2*u,yy);c.lineTo(q[0],yy);c.stroke();maleFlight(c,d<0?flightVon(this.prof):this.flight2||'#3b78e0',q[0],yy-.02*u,.08*u,.045*u)}c.fillStyle='#f0b83a';c.fillRect(q[0]+.17*u,y-.17*u,.08*u,.16*u);c.fillStyle='#fff8e6';c.fillRect(q[0]+.165*u,y-.2*u,.09*u,.045*u)};
    tisch(-1);tisch(1);if(o.gegner)f(1.0,4.2,{...o.gegner,hinten:0});
    this.publikum(c,t,o);
    // Lampen über Gang und Scheibe
    c.globalCompositeOperation='lighter';const hell=o.hell??1;for(const Z of[5.6,9.2]){if(Z>nah-1)continue;const q=this.P(0,2.62,Z),u=q[2],r=u*1.7;c.globalCompositeOperation='source-over';c.strokeStyle='#120a06';c.lineWidth=2;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0],q[1]-.5*u);c.stroke();c.fillStyle='#254d3b';c.beginPath();c.moveTo(q[0]-.09*u,q[1]-.16*u);c.lineTo(q[0]+.09*u,q[1]-.16*u);c.lineTo(q[0]+.27*u,q[1]);c.lineTo(q[0]-.27*u,q[1]);c.fill();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(q[0],q[1],0,q[0],q[1],r);g.addColorStop(0,`rgba(255,214,130,${.5*hell})`);g.addColorStop(.25,`rgba(255,180,80,${.25*hell})`);g.addColorStop(1,'rgba(255,150,50,0)');c.fillStyle=g;c.fillRect(q[0]-r,q[1]-r,2*r,2*r)}
    c.globalCompositeOperation='source-over';this.dunkelheit(c,t,o,hell)}
  wand_(c,p,f){super.poly(c,p,f,1)}
}
