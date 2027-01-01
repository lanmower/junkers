import{destroy,havingAt as $havingAt,module as $module,nearAt as $nearAt,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{me}from"../../spawn/net/players.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./bypass.js";$run.rule=3;const $s0=$site("bypass.js",34,0),$s1=$site("bypass.js",44,1),$s2=$site("bypass.js",56,2),$s3=$site("bypass.js",114,3),$s4=$site("bypass.js",129,4);import {survey} from "./footing.js"
import {houseSweep} from "./houseStop.js"
import {rocksAt} from "./stone.js"
import {height} from "./land/land.js"

export function availableJunk(s){return s.kind!==3&&s.kind!==4&&s.ready<=time.now}
export function clearPickup(p,b,run,nearest,skip,span){
 if(!nearest?.at)return nearest
 const a=b.at,k=p.kit,id=b.drive.model
 const distance=t=>Math.hypot(t.at.x-a.x,t.at.z-a.z)
 const d=distance(nearest)
 if(d<=span+6)return nearest
 const valid=t=>t?.at&&t!==skip&&t.at.space===1&&(t.salvage?k.junk<run.junk&&availableJunk(t.salvage):k.sap<run.sap&&t.thorn===4&&t.at.y> -45)
 const old=p.sightLine
 if(old&&(old.first===nearest||old.pick===nearest)&&old.span===span&&old.id===id&&valid(old.pick)&&Math.hypot(a.x-old.x,a.z-old.z)<6&&time.now-old.when<2)return old.pick
 const radius=Math.min(128,d+24),wall=houseSweep(b,radius+20),rock=rocksAt(a.x,a.y,a.z,radius)
 const H=(x,z)=>rock(x,z,height(1,x,z))
 function clear(t){
  const len=distance(t),dx=(t.at.x-a.x)/len,dz=(t.at.z-a.z)/len
  let x=a.x,z=a.z,y=H(x,z)
  for(let i=0;i<Math.min(len-span,100);i+=2){
   const step=Math.min(2,len-span-i),u=step*dx,v=step*dz
   if(wall?.(x,z,u,v))return false
   x+=u;z+=v
   const h=H(x,z)
   if(Math.max(h,H(x+dz*1.3,z-dx*1.3),H(x-dz*1.3,z+dx*1.3))-y>[3.8,3.8,6.7,8.4][id])return false
   y=h
  }
  return true
 }
 let pick=nearest
 if(!clear(nearest)){
  const options=[]
  for(const type of ['thorn','salvage'])for(const t of $nearAt($s0, a,radius,type))if(t!==nearest&&valid(t))options.push({t,d:distance(t)})
  options.sort((a,b)=>a.d-b.d)
  for(const {t} of options.slice(0,6))if(clear(t)){pick=t;break}
 }
 p.sightLine={first:nearest,pick,x:a.x,z:a.z,span,id,when:time.now}
 return pick
}

export const schema={rig:'thing',pilot:'player'}
function marker(b){
 for(const t of $havingAt($s1, 'bypass','at'))if(t.bypass.rig===b&&t.bypass.pilot===b.drive.driver&&t.ends>time.now)return t
}
export function direction(a,t){
 const angle=Math.atan2(t.at.x-a.x,a.z-t.at.z)+mainCamera.rotation.y
 const octant=Math.round(angle*4/Math.PI)
 return ((octant%8)+8)%8
}
export function arrow(a,t){return '↑↗→↘↓↙←↖'[direction(a,t)]}
export function around(a,t){return arrow(a,t)+' GO AROUND · '+Math.ceil(Math.hypot(t.at.x-a.x,t.at.z-a.z))+'m'}
export function crewGoal(b){
 const turn=marker(b)
 if(turn)return turn
 for(const t of $havingAt($s2, 'glints'))if(t.glints.rig===b&&t.glints.pilot===b.drive.driver&&t.ends>time.now)return t.glints.goal
}

const angles=[100,-100,120,-120,80,-80,140,-140,60,-60]
function probe(b,s,goal){
 const h=s.heading+angles[s.i++]*Math.PI/180,dx=2*Math.sin(h),dz=2*Math.cos(h)
 let x=s.x,z=s.z,y=s.H(x,z),score=0
 const limit=[3.8,3.8,6.7,8.4][b.drive.model]
 function clear(u,v){
  if(s.wall?.(x,z,u,v))return false
  const X=x+u,Z=z+v,Y=s.H(X,Z)
  if(b.drive.model!==3&&Math.hypot(X+249,Z+20)<56&&Math.hypot(X+249,Z+20)<Math.hypot(x+249,z+20))return false
  if(Math.max(Y,s.H(X+v*.6,Z-u*.6),s.H(X-v*.6,Z+u*.6))-y>limit)return false
  x=X;z=Z;y=Y;return true
 }
 for(let i=0;i<10;i++){if(!clear(dx,dz))break;score+=2}
 if(score<8)return
 const X=x,Z=z,d=Math.hypot(goal.x-x,goal.z-z)||1
 score-=d*.38+Math.abs(angles[s.i-1])*.14
 for(let i=0;i<Math.min(10,d/2);i++){
  if(!clear(2*(goal.x-X)/d,2*(goal.z-Z)/d))break
  score+=2
 }
 const corner=Math.hypot(x-X,z-Z)<18&&d>18
 if(corner){
  x=X;z=Z;y=s.H(x,z)
  const side=Math.sign(angles[s.i-1])
  for(let i=0;i<14;i++){
   if(!clear(-side*dz,side*dx))break
   score+=1.6
  }
 }
 if(score>s.score){
  s.score=score;s.point=[1,X,0,Z]
  s.next=corner&&Math.hypot(x-X,z-Z)>10?[1,x,0,z]:null
 }
}

export function guidance(p,b,goal){const $r=$run.rule,$t=$run.thing;try{
 $run.rule=2;const turn=steerAround(p,b,goal)
 if(typeof turn!=='string' && turn?.at)return {target:turn,prompt:around(b.at,turn)}
 return {target:goal,prompt:turn}
}finally{$run.rule=$r;$run.thing=$t}}
function steerAround(p,b,goal){const $r=$run.rule,$t=$run.thing;try{
 const m=b.drive,a=b.at,t=marker(b)
 if(t){
  $run.rule=2;if(p.walk.move.forward<=.25||!p.turnStart||Math.hypot(a.x-p.turnX,a.z-p.turnZ)>1.5){p.turnStart=time.now;p.turnX=a.x;p.turnZ=a.z}
  else if(time.now-p.turnStart>3){destroy(t);p.turnStart=0;p.pushSince=time.now-3;p.pushX=a.x;p.pushZ=a.z;return "BACK UP · RETRY"}
  if(!goal||Math.hypot(t.at.x-a.x,t.at.z-a.z)<7||p.bypassGoal!==goal){if(goal&&p.bypassGoal===goal&&p.nextBend){
    t.at=p.nextBend;p.nextBend=null;t.ends=time.now+30
    return t
   }
   destroy(t);p.pushSince=0;return ''}
  return t
 }
 $run.rule=2;if(goal?.signal?.site===3&&a.x> -6&&a.x<60&&a.z< -32&&a.z> -82){
  const shortPass=m.model===2&&a.z>=-64
  p.bypassGoal=goal;p.nextBend=[1,-48,0,shortPass?-71:-91];p.searchGap=null;p.turnStart=0
  $spawnAt($s3, {at:[1,10,0,shortPass?-71:-91],bypass:{rig:b,pilot:me},passable:true,ends:time.now+30})
  return "SILT · WEST PASS"
 }
 if(!goal){p.searchGap=null;p.pushSince=0;return ''}
 if(p.searchGap){
  const s=p.searchGap
  probe(b,s,goal.at)
  if(s.i===angles.length){
   p.searchGap=null;p.pushSince=0
   
   if(s.x>-12&&s.x<2&&s.z>-49&&s.z< -30&&goal.at.x< -30){
    s.point=[1,10,0,-91];s.next=[1,-48,0,-91]
   }
   if(s.x< -35&&s.x> -54&&s.z>10&&s.z<23&&goal.at.x< -70){s.point=[1,-36,0,-4];s.next=[1,-82,0,-4]}
   if(goal.at.x===-94&&s.z< -30&&s.x<0&&s.x> -75){s.point=[1,-48,0,-91];s.next=[1,-93,0,-81]}
   if(s.point){p.bypassGoal=goal;p.nextBend=s.next;$spawnAt($s4, {at:s.point,bypass:{rig:b,pilot:me},passable:true,ends:time.now+30})}
  }
  return 'BACK UP · LOOKING FOR GAP'
 }
 if(p.walk.move.forward<=.25||(!p.kit.freight&&(m.water<=0||m.fuel<=0)))p.pushSince=0
 else if(!p.pushSince||Math.hypot(a.x-p.pushX,a.z-p.pushZ)>1.5){
  p.pushSince=time.now;p.pushX=a.x;p.pushZ=a.z
 }else if(time.now-p.pushSince>3){
  p.searchGap={x:a.x,z:a.z,heading:m.heading,i:0,score:-Infinity,H:survey(b),wall:houseSweep(b)}
  return 'BACK UP · LOOKING FOR GAP'
 }
 return ''
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("bypass.js",$m,{"game":true});
