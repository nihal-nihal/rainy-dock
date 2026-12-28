const palette=['#2a82ff','#ff5a55','#29282e','#11b16e','#8d5bfa','#ff922f','#eb476c','#3461d3','#168883','#383443','#7955ed'];
function icon(i,x,y,size){
  c.save();c.translate(x,y);c.scale(size/60,size/60);
  const g=c.createLinearGradient(0,-30,0,30);
  g.addColorStop(0,palette[i]);g.addColorStop(1,palette[i]+'cf');
  c.shadowColor='#1919222b';c.shadowBlur=8;c.shadowOffsetY=4;
  box(-30,-30,60,60,15,g);c.shadowColor='transparent';
  c.lineWidth=4;c.lineCap='round';c.strokeStyle='white';
  if(i===0){box(-19,-14,38,28,5,'white');c.strokeStyle=palette[0];c.lineWidth=2;c.beginPath();c.moveTo(-18,-12);c.lineTo(0,2);c.lineTo(18,-12);c.stroke()}
  else if(i===1){dot(-7,10,7,'white');box(-4,-14,4,24,1,'white');box(-4,-15,18,7,2,'white')}
  else if(i===2){dot(0,0,20,'white');c.strokeStyle='#28282a';c.lineWidth=3;c.beginPath();c.moveTo(0,-14);c.lineTo(0,0);c.lineTo(9,5);c.stroke()}
  else if(i===3){dot(0,-2,18,'white');c.beginPath();c.moveTo(-12,7);c.lineTo(-16,19);c.lineTo(-1,12);c.fill()}
  else text(['✦','☀','♥','➤','⌘','◎','✳'][i-4],0,1,34,'white');
  c.restore();
}
const drops=[],spray=[],tops=[0,0,0,0];
let wind=0,amount=1;
action('Storm',btn=>{
  amount=amount===1?2:1;btn.setAttribute('aria-pressed',amount===2);
});
function spawn(){
  return {x:Math.random()*480-50,y:-10,speed:340+Math.random()*390};
}
for(let i=0;i<110;i++)drops.push({...spawn(),y:Math.random()*530});
function impact(x,y){
  for(let i=0;i<4;i++)spray.push({x,y,vx:Math.random()*142-71,vy:-Math.random()*102-35,age:0});
}
run(380,560,(dt,t)=>{
  const sky=c.createLinearGradient(0,0,0,560);
  sky.addColorStop(0,'#465977');sky.addColorStop(.55,'#8da1b1');sky.addColorStop(1,'#394f65');
  box(6,0,368,560,38,sky);c.clip();
  text('Bengaluru',190,82,26,'white',450);
  text('22°',198,154,90,'white',250);
  text(amount===2?'Heavy rain':'Rain',190,218,18,'white',500);
  wind=mix(wind,pointer.down?(pointer.x-190)*1.45:28*sin(t*.7),1-exp(-6*dt));
  box(22,445,336,94,30,'#ffffff35');
  for(let i=0;i<4;i++){
    const x=70+i*80;
    tops[i]=mix(tops[i],pointer.down?exp(-pow((x-pointer.x)/48,2))*44:0,1-exp(-15*dt));
    icon(i,x,492-tops[i],60);
  }
  while(drops.length<110*amount)drops.push(spawn());
  drops.length=110*amount;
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
