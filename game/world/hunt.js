import{module as $module,nearAt as $nearAt,random as $random,time}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./hunt.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("hunt.js",7,0),$s1=$site("hunt.js",11,1);import {rocksAt} from "./stone.js"
import {height} from "./land/land.js"
const {sin,cos,hypot,max,min,atan2,abs}=Math
const clamp=x=>min(1,max(0,x))
function terrain(x,z){const $r=$run.rule,$t=$run.thing;try{
 let ground=height(1,x,z),h=rocksAt(x,ground,z)(x,z,ground)
 for(const w of $nearAt($s0, [1,x,ground,z],13,'wreck')){let $g0=$run.rule=$runs($run.thing=w);
  const big=w.wreck.kind>=22,r=big?4.2:w.wreck.slot===0?3.5:1.4
  if(hypot(w.at.x-x,w.at.z-z)<r)h=max(h,ground+(big?5:r*1.8))
 };$run.rule=$r;$run.thing=$t;
 for(const a of $nearAt($s1, [1,x,ground,z],10,'acacia')){let $g1=$run.rule=$runs($run.thing=a);if(hypot(a.at.x-x,a.at.z-z)<3)h=max(h,ground+6);};$run.rule=$r;$run.thing=$t;
 return h
}finally{$run.rule=$r;$run.thing=$t}}
export function nest(t,m){
 let best=-Infinity
 for(const s of [-1,1])for(const a of [.46,.74,1.01]){
  let b=m.heading+s*a,x=t.at.x+sin(b)*36,z=t.at.z+cos(b)*36,y=terrain(x,z)
  let cover=terrain(x-6*sin(b),z-6*cos(b))-y+$random()*2
  if(cover>best){best=cover;m.bearing=b;m.nest=[1,x,y+2.7,z]}
 }
}
export function hunt(t,m,b,i,dt,age,f){
 const side=i===1?-1:i===2?1:(b.raidSide??=(sin(m.bearing-m.heading)>0?1:-1))
 const a=b.at,r=b.rotation,now=time.now
 if(!b.route){b.route={yaw:m.bearing+Math.PI,bank:0,probe:0,floor:a.y};r.y=b.route.yaw}
 const q=b.route
 const u=clamp((age-1.3-i*.24)/5.3),d=u*u*(3-2*u)
 const along=(1-d)*(14+max(0,m.speed)*1.6)+1.9+i*1.35,across=side*((1-d)*(13+i*4)+(i?5:.95))
 const angle=m.heading,cs=cos(angle),sn=sin(angle)
 let x=t.at.x+sn*along+cs*across,z=t.at.z+cs*along-sn*across
 if(age<1.25){x=m.nest.x-13*sin(m.bearing)+side*(i*4+3)*cos(m.bearing);z=m.nest.z-13*cos(m.bearing)-side*(i*4+3)*sin(m.bearing)}
 if(m.escape){if(!q.exit)q.exit=q.yaw+side*1.08;x=a.x+26*sin(q.exit);z=a.z+26*cos(q.exit)}
 let dx=x-a.x,dz=z-a.z,len=hypot(dx,dz),desired=len>.19?atan2(dx,dz):q.yaw
 
 if(now>=(q.scan??0)){
  q.scan=now+.17;q.avoid=0
  let reach=min(len,8),s=sin(desired),c=cos(desired)
  if(reach>3&&terrain(a.x+s*reach,a.z+c*reach)+1.9>a.y+2){
   let left=terrain(a.x+s*reach-c*5,a.z+c*reach+s*5),right=terrain(a.x+s*reach+c*5,a.z+c*reach-s*5)
   q.avoid=right<left?.86:-.86
  }
 }
 desired+=q.avoid
 let turn=atan2(sin(desired-q.yaw),cos(desired-q.yaw))
 $z(q.yaw+=$adds(turn*min(1,dt*(5+6*d))));q.bank+=(max(-.76,min(.76,turn)) - q.bank)*min(1,dt*6)
 let speed=m.escape?14+f*2:min(10+16*d,len*(age<1.25?1.7:2.3+5*d))
 let vx=sin(q.yaw),vz=cos(q.yaw)
 if(now>=q.probe){q.probe=now+.095;const step=min(len*.45,3.3,speed*.22);q.floor=max(terrain(a.x,a.z),terrain(a.x+vx*step,a.z+vz*step),terrain(a.x+vx*step*2,a.z+vz*step*2)-.65)+1.97}
 let high=max(q.floor,t.at.y+4.28+i*.58+sin(Math.PI*u)*4.4+min(0,age-2)*1.6)+.15*sin(6*age+i)
 let vy=m.escape?max(6,(q.floor-a.y)*4):max(-9,min(14,(high-a.y)*5))
 
 const lip=terrain(a.x+vx*speed*dt,a.z+vz*speed*dt)+1.42
 if(lip>a.y+vy*dt){speed=0;vy=min(14,max(vy,(lip+.35-a.y)*6))}
 $z(a.x+=$adds(vx*speed*dt));$z(a.z+=$adds(vz*speed*dt));$z(a.y+=$adds(vy*dt))
 r.y=q.yaw;r.z=q.bank;$z(r.x+=$adds((-atan2(vy,max(6,speed))-r.x)*min(1,dt*5)))
 b.brasswing.flap=.19+sin(Math.floor(now*18)/18*13-i*.82)*(vy<-1?.115:.65);b.brasswing.cargo=i===0&&m.escape===2
}

;$run.rule=2;$module("hunt.js",$m,{"game":true});
