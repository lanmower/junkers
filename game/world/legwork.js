import{module as $module,time}from"../../spawn/core/world.mjs";import{page}from"../../spawn/device/device.mjs";import{adds as $adds,run as $run}from"../../spawn/core/run.mjs";import*as $m from"./legwork.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import {houseSweep} from "./houseStop.js"
const {abs,max,min,ceil,sin,cos}=Math
export const gather=.48
const up=10,gravity=16
export function legHint(t,p){
 const m=t.drive
 if(m.legs===4)return m.launchAt>0?(time.now-m.launchAt<gather?'KNEEL':'VAULTING'):'VAULT'
 if(m.legs===5)return m.braced?'RETRACT':'DIG IN'
 if(m.legs===6)return m.fan>.22?'HEELS OUT':'AUTO HEELS'
 return ''
}


export function legStep(t,p,dt,H,pressed,notify){
 const m=t.drive,a=t.at
 if(m.legs!==5&&m.braced)m.braced=false
 if(m.legs!==6&&m.fan)m.fan=0
 if(m.launchAt>0){
  const j=t.jackFlight
  
  if(!j||j.at!==m.launchAt||m.legs!==4){m.launchAt=0;a.y=H(a.x,a.z);m.speed=0;return true}
  const age=time.now-m.launchAt-gather
  if(age<=0)return true
  if(!j.fired){j.fired=true;m.fired=time.now;m.ignited=m.water>0&&m.fuel>0;notify('JACKS RELEASE','valve')}
  const sn=sin(m.heading),cs=cos(m.heading)
  const end=min(4,age),steps=max(1,ceil((end-j.age)*j.speed/.16))
  for(let i=0;i<steps;i++){
   const u=j.age+(end-j.age)*(i+1)/steps
   const x=j.x+j.speed*sn*u,z=j.z+j.speed*cs*u,y=j.y+u*(up-gravity*u*.5)
   
   
   let nose=-Infinity
   for(const b of [-1,0,1])nose=max(nose,H(x+sn*1.42+cs*b,z+cs*1.42-sn*b))
   const floor=H(x,z)
   if(!j.hit&&(nose>y+2.05||floor>y+1.15)){
    j.hit=true;j.speed=0;j.x=a.x;j.z=a.z
    continue
   }
   a.x=x;a.z=z;a.y=y
   if(u<4&&(y>floor||(!j.hit&&u<.14)))continue
   a.y=floor
   const rough=abs(H(x+cs*1.25,z-sn*1.25)-H(x-cs*1.25,z+sn*1.25))>3.1||abs(nose-floor)>2.6
   m.launchAt=0;m.engaged=false;t.jackFlight=null
   if(j.hit||rough||floor<j.y-3.5){
    m.wrecked=true;m.impactAt=time.now;m.force=j.hit?1:-.82
    notify(j.hit?'JACKS · STRUCK ROCK':'JACKS · HARD LANDING','skid')
   }else{notify('PADS SET','load');if(!p.cleanVault){p.cleanVault=true;page.moment('Over the wash on hydraulic jacks',3,2)}}
   return true
  }
  j.age=end
  return true
 }
 if(m.rising||m.parked||m.wrecked)return false
 if(m.legs===6){
  
  
  const d=m.speed<0?-1:1,x=sin(m.heading)*d,z=cos(m.heading)*d
  const h=q=>H(a.x+x*q,a.z+z*q)
  const drop=max(a.y-h(2),.65*(a.y-h(4)),h(-2)-a.y,a.y-h(0))
  const want=min(1,max(0,(drop-.55)/1.1))
  $z(m.fan+=$adds(max(-dt*1.55,min(dt*6,want-m.fan))))
  if(pressed)notify('HEELS · AUTO ON DROPS','seat')
  return false
 }
 if(!pressed)return false
 if(m.legs===5&&m.braced){m.braced=false;notify('CLAWS UP','valve');return false}
 if(m.legs!==4&&m.legs!==5)return false
 if(m.water<=0||m.fuel<=0){m.sputterAt=time.now;notify('NO STEAM','seat');return false}
 if(m.legs===5){
  m.braced=true;m.speed=0;m.steer=0
  notify('CLAWS SET · WALK ONLY','load');return false
 }
 if((m.deck===7||m.deck===8)&&time.now<m.deckUntil){notify('DECK ANCHORED','seat');return false}
 if(m.water<2||m.fuel<1){notify('NEED 2 WATER + 1 SHINE','seat');return false}
 const wall=houseSweep(t)
 if(wall){
  const dx=.15*Math.sin(m.heading),dz=.15*Math.cos(m.heading)
  for(let step=0;step<100;step++)if(wall(a.x+step*dx,a.z+step*dz,dx,dz)){m.sputterAt=time.now;return false}
 }
 $z(m.water-=$adds(2));$z(m.fuel-=$adds(1));m.launchAt=max(.00001,time.now)
 t.jackFlight={at:m.launchAt,x:a.x,y:a.y,z:a.z,speed:9+min(3,max(0,m.speed)*.24),age:0}
 m.speed=0;m.steer=0;m.engaged=true;m.jammed=false;m.ignited=false
 notify('JACKS · COMPRESS','load')
 return true
}

;$run.rule=2;$module("legwork.js",$m,{"game":true});
