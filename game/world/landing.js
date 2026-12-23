import{havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./landing.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("landing.js",29,0),$s1=$site("landing.js",50,1);import {height} from "./land/land.js"
import {pose} from "./motion/motion.js"
import {frame} from "./footing.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
export function ease(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
export function dock(t){const m=t.drive;return m.parked?ease((2*(time.now-m.exitAt))/.67):m.rising?1-ease((time.now-m.boardAt-.4)/.68):0}

function sillRise(t){return t.drive.model===1?.55:0}
function descent(t){
 const h=t.drive.heading,old=t.rampSurvey
 if(old&&old.x===t.at.x&&old.y===t.at.y&&old.z===t.at.z&&old.h===h&&old.model===t.drive.model&&time.now>=old.at&&time.now<old.at+1)return old.slope
 let slope=.32
 for(let i=0;i<3;i++){
  const reach=2.27+2.1*Math.cos(slope)
  const y=height(1,t.at.x-Math.sin(h)*reach,t.at.z-Math.cos(h)*reach)
  slope=Math.asin(Math.max(-.18,Math.min(.78,(t.at.y+sillRise(t)+.82-y)/2.1)))
 }
 t.rampSurvey={x:t.at.x,y:t.at.y,z:t.at.z,h,model:t.drive.model,at:time.now,slope}
 return slope
}
export function hatch(t,body,angle,pitch,roll,shell){
 const trim=t.trim??=[];let prev=t.hatchPrev??-1,previousBoard=t.lastBoard??-1
 const m=t.drive,a=2*(time.now-m.exitAt)
 const open=m.parked?ease((a-.56)/.57):m.rising?1-ease((time.now-m.boardAt)/.4):0
 const [x,y,z]=shell(0,-.54,-1.135)
 for(let i=0;i<2;i++){
  let h=trim[i]
  if(!h?.at)h=trim[i]=$spawnAt($s0, {hatch:i+1,impostor:6+i,velocity:[0,0,0],passable:true,at:[1,x,y,z],rotation:[0,0,0],size:[2.88,2.88,2.88]})
  if(h.impostor===undefined){h.impostor=6+i;h.velocity=[0,0,0]}
  if(!h.color||h.color.l!==t.chassisGrid/128)h.color=[t.chassisGrid/128,0,0]
  if(!i){
   if(h.livery!==m.model)h.livery=m.model
   const b=time.now-m.boardAt
   h.airlock=m.parked?ease((a-.77)/.32)*(1-ease((a-2.02)/.4)):m.rising?ease(b/.21)*(1-ease((b-.36)/.32)):0
   if(m.rising&&!m.parked&&previousBoard!==m.boardAt&&b<.3){sound(tape.valve,t,{rate:.92,gain:.56});previousBoard=m.boardAt}
  }
  const tilt=i&&open?pitch-open*(Math.PI/2+descent(t)):pitch
  const off=frame(angle,tilt,roll)(0,1.06,0)
  h.size.x=h.size.y=h.size.z=2.88;h.at.x=x+off[0];h.at.y=y+off[1];h.at.z=z+off[2];h.rotation.y=angle;h.rotation.x=tilt;h.rotation.z=roll
 }
 if(m.parked){for(const [at,key,gain,rate] of [[0,'vent',.42,.83],[.56,'load',.85,.64],[.66,'seat',.55,.83],[1.12,'load',.63,1.16],[1.34,'cloth',.54,1],[1.61,'seat',.25,1.15],[2.08,'seat',.36,1.06],[1.96,'load',.35,1.3]])if(prev<at&&a>=at&&a-at<.25)sound(tape[key],t,{gain,rate});prev=a}else prev=-1
 t.hatchPrev=prev;t.lastBoard=previousBoard
}


export function tread(p,oldX,oldY,oldZ){const $r=$run.rule,$t=$run.thing;try{
 const a=p.at,g=p.motion.move
 if(a.space!==1||g.vy>0)return
 for(const t of $havingAt($s1, 'drive','at')){let $g0=$run.rule=$runs($run.thing=t);
  const m=t.drive
  if(!m.parked||time.now-m.exitAt<.565)continue
  const sn=Math.sin(m.heading),cs=Math.cos(m.heading)
  const x=a.x-t.at.x,z=a.z-t.at.z,side=x*cs-z*sn
  let d=-x*sn-z*cs
  if(Math.abs(side)>.79||d<1.85||d>4.53)continue
  const slope=descent(t),end=2.27+2.1*Math.cos(slope)
  if(d>end+.09)continue
  const top=t.at.y+sillRise(t)+.865-Math.max(0,d-2.27)*Math.tan(slope)
  const floor=top+p.size.y*.5
  if(a.y>floor+.16||Math.max(oldY,a.y)<floor-.39)continue
  const prev=-(oldX-t.at.x)*sn-(oldZ-t.at.z)*cs
  if(d<2.82&&prev>=2.38){
   $z(a.x-=$adds(sn*(2.82-d)));$z(a.z-=$adds(cs*(2.82-d)))
   const inward=Math.max(0,g.x*sn+g.z*cs);$z(g.x-=$adds(sn*inward));$z(g.z-=$adds(cs*inward));d=2.82
  }
  const deck=t.at.y+sillRise(t)+.865-Math.max(0,d-2.27)*Math.tan(slope)
  a.y=Math.max(height(1,a.x,a.z),deck)+p.size.y*.5
  p.onRearGate=true
  g.vy=0;g.airborne=false;g.stands=true
 };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}}
export function dismount(t,p,H){
 const m=t.drive,a=2*(time.now-m.exitAt),cs=Math.cos(m.heading),sn=Math.sin(m.heading)
 
 const u=Math.max(0,Math.min(1,(a-1)/2.16)),r=.12
 const q=(u<r?u*u/(2*r):u>1-r?1-r-(1-u)**2/(2*r):u-r*.5)/(1-r)
 const speed=8.16/2.16/(1-r)*Math.min(1,u/r,(1-u)/r)
 const d=1.14+4.08*q,phase=q*8,weight=ease(q*12)*ease((1-q)*9)
 const side=.021*Math.sin(Math.PI*phase)*weight
 const x=t.at.x-sn*d+cs*side,z=t.at.z-cs*d-sn*side

 
 
 const slope=descent(t)
 const end=2.1*Math.cos(slope)
 function deck(at){
  const run=Math.min(end,Math.max(0,at-2.27))
  const top=t.at.y+sillRise(t)+.865-run*Math.tan(slope)
  const sand=H(t.at.x-sn*at,t.at.z-cs*at)
  return Math.max(sand,top+(sand-top)*ease((at-2.27-end+.06)/.22))
 }
 function boot(offset){
  const f=(phase+offset)%2
  const lift=f<1?0:Math.sin((f-1)*Math.PI)**2
  const reach=.255*(f<1?1-2*f:2*ease(f-1)-1)*weight
  return {reach,lift,y:deck(d+reach)+.105*lift}
 }
 const left=boot(0),right=boot(1)
 
 
 const span=b=>Math.sqrt(.79*.79-b.reach*b.reach)
 const hip=Math.min(left.y+span(left),right.y+span(right))
 p.walk.hiddenCab=a<1.08
 p.walk.duck=(1-ease((q-.18)/.29))*.105
 p.at.x=x;p.at.z=z;p.at.y=hip+.11
 p.rotation.y=m.heading
 const twist=.075*Math.cos(phase*Math.PI)
 pose(p,'hips',0,twist,0,weight,true)
 pose(p,'spine',-.045,-twist,0,weight,true)
 pose(p,'chest',.01,-twist,0,weight,true)
 for(const limb of ['left','right']){
  const b=limb==='left'?left:right
  const down=hip-b.y
  const knee=-2*Math.acos(Math.min(1,Math.hypot(down,b.reach)/.8))
  const thigh=Math.atan2(b.reach,down)-knee*.5
  pose(p,limb+'UpperLeg',thigh,0,0,weight,true)
  pose(p,limb+'LowerLeg',knee,0,0,weight,true)
  pose(p,limb+'Foot',-thigh-knee-.14*b.lift,0,0,weight,true)
  pose(p,limb+'UpperArm',-.83*b.reach,0,limb==='left'?-.16:.16,weight,true)
 }
 p.motion.move.x=-sn*speed;p.motion.move.z=-cs*speed;p.motion.move.vy=0
 if(a>=3.16){m.driver=null;p.motion.move.x=p.motion.move.z=0;p.walk.hiddenCab=false;p.walk.duck=0}
}

;$run.rule=2;$module("landing.js",$m,{"game":true});
