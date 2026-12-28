// Flights mit bis zu drei Farben. Alte Profile mit nur einer Farbe bleiben einfarbig.
const FLIGHTM=[['uni','Einfarbig',1],['halb','Halb und halb',2],['karo','Karo',2],['streifen','Streifen',3],['ringe','Zielscheibe',3],['blitz','Blitz',3]];
const flightVon=p=>({m:p.flightM||'uni',f:[p.flight,p.flightB||'#f6d743',p.flightC||'#f4f4f0']});
function maleFlight(c,F,x,y,b,h){// füllt ein Rechteck, wird vorher auf die Form zugeschnitten
  if(typeof F==='string')F={m:'uni',f:[F]};const[A,B,C]=F.f,R=(f,u,v,w,z)=>{c.fillStyle=f;c.fillRect(x+u*b,y+v*h,w*b,z*h)};R(A,0,0,1,1);
  if(F.m==='halb')R(B,.5,0,.5,1);
  if(F.m==='karo')for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2)R(B,i/4,j/4,.25,.25);
  if(F.m==='streifen')[A,B,C,A,B,C].forEach((f,i)=>R(f,0,i/6,1,1/6+.01));
  if(F.m==='ringe')for(const[f,r]of[[B,.4],[C,.2]]){c.fillStyle=f;c.beginPath();c.ellipse(x+b/2,y+h*.62,b*r,h*r*1.15,0,0,7);c.fill()}
  if(F.m==='blitz'){const z=(f,d)=>{c.fillStyle=f;c.beginPath();[[.62+d,0],[.2-d,.6],[.46,.55],[.3-d,1.05],[.86+d,.36],[.56,.42],[.8+d,0]].forEach(([u,v],i)=>i?c.lineTo(x+u*b,y+v*h):c.moveTo(x+u*b,y+v*h));c.fill()};z(C,.07);z(B,0)}
  lohnFlight(c,F,x,y,b,h);
}
