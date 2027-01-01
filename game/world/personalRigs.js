import{me}from"../../spawn/net/players.mjs";import{havingAt as $havingAt,module as $module,time}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./personalRigs.js";$run.rule=3;const $s0=$site("personalRigs.js",2,0),$s1=$site("personalRigs.js",4,1),$s2=$site("personalRigs.js",24,2);import {height} from "./land/land.js"
export function mine(){for(const t of $havingAt($s0, 'drive','at'))if(t.player===me)return t;return null}
export function riding(p){
 if(p?.walk?.aboard)for(const t of $havingAt($s1, 'drive','at'))if(t.player===p.walk.ask)return t
 return mine()
}
export function controlsFor(p){const $r=$run.rule,$t=$run.thing;try{
 const own=mine()
 if(!own||own.drive.driver===me)return own
 $run.rule=2;if(p.walk.aboard){
  const seat=riding(p)
  if(seat!==own&&seat.drive.driver===p.walk.ask&&!seat.drive.parked&&seat.drive.passenger===me)return seat
  if(seat!==own)return seat
  p.walk.aboard=false;p.walk.hiddenCab=false;p.walk.ask=null
  p.walk.until=0
  const {x,z}=p.at
  p.at=[1,x,height(1,x,z)+1,z]
  p.motion.move.x=p.motion.move.z=p.motion.move.vy=0
  p.noBoardUntil=time.now+.45;return own
 }
 const a=p.at,b=own.at,h=own.drive.heading
 if(Math.hypot(a.x-b.x+3.7*Math.sin(h),a.z-b.z+3.7*Math.cos(h))<1.9)return own
 let best=own,d=7.01
 for(const t of $havingAt($s2, 'drive','at'))if(t!==own&&t.drive.driver&&!t.drive.parked){
 const r=Math.hypot(t.at.x-a.x,t.at.z-a.z)
 if(r<d){best=t;d=r}
 }
 return best
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("personalRigs.js",$m,{"game":true});
