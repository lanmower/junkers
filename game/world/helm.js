import{me}from"../../spawn/net/players.mjs";import{havingAt as $havingAt,module as $module,time}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./helm.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("helm.js",10,0);import {salvo} from "./arsenal.js"
import {bumper} from "./contact.js"
import {controlsFor} from "./personalRigs.js"
import {command} from "./drive.js"
import {survey} from "./footing.js"

import {dismount} from "./landing.js"
export function step(dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 if(!me)return
 $run.rule=2;for(const p of $havingAt($s0, 'walk','player','at')){$run.thing=p;if(p.player===me){
  const t=controlsFor(p)
  if(!t?.drive){salvo(null,p);continue}
  const m=t.drive,H=survey(t)
  if(m.driver===me&&m.parked&&time.now-m.exitAt>1.6){
   dismount(t,p,H);p.recoveredLens=false;p.noBoardUntil=time.now+.42
  }else command(t,dt,H)
  salvo(t,p)

  if(m.driver===me&&!m.parked&&dt>0&&(t.knockX||t.knockZ)){
   const decay=Math.exp(-dt*6.4),d=(1-decay)/6.4,a=t.at
   const [dx,dz]=bumper(t,a.x,a.z,t.knockX*d,t.knockZ*d)
   const y=H(a.x+dx,a.z+dz),rise=y-H(a.x,a.z)
   if(Math.abs(rise)<.5){$z(a.x+=$adds(dx));$z(a.z+=$adds(dz));$z(a.y+=$adds(rise))}
   t.knockX*=decay;t.knockZ*=decay
   if(Math.hypot(t.knockX,t.knockZ)<.08||Math.abs(rise)>=.5)t.knockX=t.knockZ=0
  }else if(m.driver!==me||m.parked)t.knockX=t.knockZ=0
 };};$run.thing=$t;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("helm.js",$m,{"step":"tool","game":true});
