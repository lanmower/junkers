import{destroy,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./turntable.js";$run.rule=3;const $s0=$site("turntable.js",28,0);import {mounts} from "./mounts.js"
import {types} from "./chassis.js"
import {frame} from "./footing.js"
import {linkage,setShadow} from "./linkage.js"
import {readPart} from "./catalogue.js"
const display={at:{space:2,x:24,y:0,z:0},drive:{},parts:[]}
export function clearStand(){const $r=$run.rule,$t=$run.thing;try{
 for(const piece of display.parts)if(piece.at)destroy(piece)
 display.parts.length=0
 display.drive.boiler=display.drive.legs=display.drive.deck=0
 if(display.body){$run.rule=2;mounts(display,display.body,0,0,0,display.shell,[]);$run.rule=$r;}
}finally{$run.rule=$r;$run.thing=$t}}
export function present(p,id,yaw,choice,slot){const $r=$run.rule,$t=$run.thing;try{
 const t=display,m=t.drive,k=p.kit
 const age=time.now-(p.shopBolt??-10)
 const bolt=Math.max(0,1-age/1.25)
 m.model=id;m.heading=yaw;m.speed=m.steer=0;m.reserve=k.reserve
 m.boiler=slot===0&&choice?choice:readPart(k,id,0)
 m.legs=slot===1&&choice?choice:readPart(k,id,1)
 m.deck=slot===2&&choice?choice:readPart(k,id,2)
 m.lungs=m.boiler===1;m.charge=.9;m.boostUntil=0;m.brew=.8;m.fan=m.legs===6?1:0;m.braced=m.legs===5;m.launchAt=0;m.deckAt=m.deckUntil=0
 const a=types[id],F=frame(yaw,0,0),parts=t.parts
 const body={x:24,y:[3.32,3.78,3.58,4.26][id]+Math.sin(time.now*2)*.023-.12*bolt*Math.abs(Math.sin(14*age)),z:0,stroke:0,bound:0,heave:0}
 function shell(x,y,z){const v=F(x*2,y*2,z*2);return [24+v[0],body.y+v[1],v[2]]}
 let i=0
 function put(kind,x,y,z,s,r=0,b=0,c=0){
  let e=parts[i]
  if(!e?.at)e=parts[i]=$spawnAt($s0, {at:[2,x,y,z],rotation:[c,r,b],size:[s,s,s],velocity:[0,0,0],passable:true,impostor:kind,livery:id,color:[.8125,0,0],airlock:0})
  i++;e.at.x=x;e.at.y=y;e.at.z=z;e.impostor=kind;e.livery=id
  e.rotation.x=c;e.rotation.y=r;e.rotation.z=b
  e.size.y=s;e.size.x=e.size.z=kind===1||kind===2?(kind===1?1.57:1.77)*[1,.87,1.12,1.04][id]:s
  if(kind===6)e.airlock=0
 }
 put(id?7+id:0,24,body.y,0,a.scale,yaw)
 for(let j=6;j<8;j++)put(j,...shell(0,-.01,-1.135),2.88,yaw)
 const pads=[]
 for(const sign of [-1,1])for(const f of id===1?[0]:id===2?[-1,0,1]:[-1,1]){
  const v=F(sign*a.track,0,f*a.base)
  const sole={x:24+v[0],y:.05,z:v[2],yaw:yaw+sign*.12,pitch:0,roll:0}
  pads.push(linkage(m,{sign,f,p:sole,lift:0},0,F,shell,put))
 }
 while(parts.length>i){const old=parts.pop();if(old.at)destroy(old)}
 t.body=body;t.shell=shell;t.pads=pads
 setShadow(1,m,body,pads)
 $run.rule=2;mounts(t,body,yaw,0,0,shell,pads);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("turntable.js",$m,{"game":true});
