// Der 9-Darter: Spannung ab dem siebten Dart, danach rastet die Halle aus.
const Neun={
  // Ist mit den restlichen Darts noch ein Neundarter drin?
  chance(m,i=m.am){const n=m.legDarts[i];return m.start[i]===501&&n>=6&&n<9&&!!weg(m.rest[i],9-n)},
  starte(o,wer){o.feier={t:0,wer,teile:[],stufe:0};Gesang.aus();Gesang.warte=9;Ton.publikum(.6,.05);Ton.jubel(1.6,5);o.sp.ruf('9-Darter!',3,1);Ton.sag('Nine darts! The perfect leg! Unbelievable!',{lang:'en-GB',rate:.9,pitch:1.4});$('hud').className='zielt'},
  regen(F,n,kanone){if(ruhig)n=Math.min(n,16);const C=['#ffd957','#fff4c2','#e2372b','#f4f4f0',T_('#1fbf69'),T_('#7be35a')];for(let i=0;i<n&&F.teile.length<460;i++){const s=i%2?1:-1;F.teile.push({...(kanone?{x:.5+s*.52,y:.85,vx:-s*(.15+Math.random()*.55),vy:-.8-Math.random()*.65}:{x:Math.random(),y:-.03,vx:(Math.random()-.5)*.08,vy:.1}),f:C[Math.random()*6|0],r:Math.random()*6,d:(Math.random()-.5)*9,g:.6+Math.random()*.8})}},
  tick(o,dt){
    const F=o.feier;F.t+=dt;const S=[[0,220],[1.5,160],[3.2,160],[5,200]];while(F.stufe<S.length&&F.t>S[F.stufe][0]){this.regen(F,S[F.stufe][1],1);if(F.stufe){Ton.jubel(1.2,2.4);Ton.knall(4500,.07,.5)}if(F.stufe===2)Gesang.sing('180');F.blitz=1;F.stufe++}
    if(Math.random()<dt*30)this.regen(F,1);F.blitz=Math.max(0,(F.blitz||0)-dt*2.5);
    for(const q of F.teile){q.vy+=dt*(q.vy<.14?.85:-.3);q.vx*=1-dt*1.1;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=q.d*dt}F.teile=F.teile.filter(q=>q.y<1.06);
    if(F.t>8.5){o.feier=null;o.warte=.4;o.naechst=F.typ;Ton.publikum(.16,1);$('hud').className=''}},
  zeichne(o,c,b,h,t){
    const F=o.feier;
    if(F.t>1.3){const H0=o.sp.halle,k=H0.cam,alt=H0.prof,P=F.wer?o.sp.gegner:o.sp.prof;if(!F.kam){F.kam=1;Object.assign(k,H.kneipe?{x:.3,y:2,z:9.6}:{x:-.4,y:3.4,z:15.5})}k.z+=((H.kneipe?8.2:11.8)-k.z)*.012;H0.mass(b,h);H0.prof=P;
      const hoch=ruhig?0:Math.abs(Math.sin(t*6))*.16;H0.zeichne(c,t,{hell:1,stimmung:100,genommen:1,mc:1,gegner:null,spieler:{x:0,y:H.bh+hoch,z:H.kneipe?4.5:5.7,vorn:1,geh:null,arme:POSEN[0].a(t)}});H0.prof=alt}
    const w=Math.max(5,h*.013);for(const q of F.teile){c.save();c.translate(q.x*b,q.y*h);c.rotate(q.r);c.scale(1,Math.cos(q.r*2.3));c.fillStyle=q.f;c.fillRect(-w*q.g,-w*q.g*.45,2*w*q.g,w*q.g*.9);c.restore()}
    if(F.blitz>0&&!ruhig){c.fillStyle=`rgba(255,255,235,${F.blitz*.5})`;c.fillRect(0,0,b,h)}}
};
