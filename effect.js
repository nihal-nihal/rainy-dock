function app(i,x,y,s){
  c.save();c.translate(x,y);c.scale(s/60,s/60);
  const bg=['#fff','#2877e4','#fff','#fff','#33c862','#ff3444','#7498ff','#fff','#3086fa'];
  box(-30,-30,60,60,14,bg[i]);
  if(i===0)for(let n=0;n<8;n++){
    c.rotate(TAU/8);box(-6,-24,12,23,6,'hsla('+(n*45)+' 92% 55% / .75)');
  }
  else if(i===3){
    const g=c.createRadialGradient(0,0,1,0,0,26);
    g.addColorStop(0,'#150e10');g.addColorStop(.5,'#e43715');g.addColorStop(1,'white');
    dot(0,0,26,g);
  }else text(['','☑','✳','','●','▶','☁','♦','✉'][i],0,0,34,i===2?'#232329':i===7?'#e53130':'white');
  c.restore();
}
const drops=[],spray=[],tops=[0,0,0,0];
let wind=0,amount=1;
function spawn(){
  return {x:Math.random()*480-50,y:-212,speed:340+Math.random()*390};
}
for(let i=0;i<190;i++)drops.push({...spawn(),y:Math.random()*530});
function impact(x,y){
  for(let i=0;i<4;i++)spray.push({x,y,vx:Math.random()*142-71,vy:-Math.random()*102-35,age:0});
}
const clouds=document.createElement('canvas');clouds.width=380;clouds.height=760;
const ctx=clouds.getContext('2d');
ctx.fillStyle='#323336';ctx.fillRect(0,0,380,760);
for(let i=0;i<280;i++){
  const x=Math.random()*380,y=Math.random()*760,r=25+Math.random()*124;
  const g=ctx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,i%2?'#dadde720':'#0003');g.addColorStop(1,'transparent');
  ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);
}
run(380,760,(dt,t)=>{
  c.drawImage(clouds,0,0);
  c.translate(0,192);
  wind=mix(wind,pointer.down?(pointer.x-190)*1.45:28*sin(t*.7),1-exp(-6*dt));
  box(22,445,336,94,30,'#ffffff35');
  for(let i=0;i<4;i++){
    const x=70+i*80;
    tops[i]=mix(tops[i],pointer.down?exp(-pow((x-pointer.x)/48,2))*44:0,1-exp(-15*dt));
    app(i,x,492-tops[i],60);
  }
  while(drops.length<190*amount)drops.push(spawn());
  drops.length=190*amount;
  c.strokeStyle='rgba(234,246,255,.56)';c.lineCap='round';c.lineWidth=1;
  c.beginPath();
  for(const p of drops){
    const before=p.y;p.y+=p.speed*dt;p.x+=wind*dt;
    const i=round((p.x-70)/80),top=462-tops[i];
    if(i>=0&&i<4&&abs(p.x-70-80*i)<30&&before<top&&p.y>=top){
      impact(p.x,top);Object.assign(p,spawn());
    }else if(p.y>560||p.x<-40||p.x>420)Object.assign(p,spawn());
    c.moveTo(p.x,p.y);c.lineTo(p.x-wind*.024,p.y-p.speed*.024);
  }
  c.stroke();
  for(let i=spray.length-1;i>=0;i--){
    const p=spray[i];p.age+=dt;p.vy+=650*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    dot(p.x,p.y,1.6*(1-p.age/.37),'#e3f4ff');
    if(p.age>.37)spray.splice(i,1);
  }
},()=>{});
