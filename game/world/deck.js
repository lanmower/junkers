import{mainCamera}from"../../spawn/draw/gpu.mjs";import{destroy,havingAt as $havingAt,module as $module,nearAt as $nearAt,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{page}from"../../spawn/device/device.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./deck.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("deck.js",23,0),$s1=$site("deck.js",28,1),$s2=$site("deck.js",33,2),$s3=$site("deck.js",64,3),$s4=$site("deck.js",95,4),$s5=$site("deck.js",99,5),$s6=$site("deck.js",112,6),$s7=$site("deck.js",143,7),$s8=$site("deck.js",152,8);import {height} from "./land/land.js"
const names=['GEAR','FLASK','COIL','','','VALVE','CELL','GAUGE']
export function take(k,id,n){
 $z(k.junk+=$adds(n))
 if(id===1)$z(k.flasks+=$adds(n))
 if(id===2)$z(k.coils+=$adds(n))
 if(id===5)$z(k.valves+=$adds(n))
 if(id===6)$z(k.cells+=$adds(n))
 if(id===7)$z(k.gauges+=$adds(n))
 return names[id]+' · +'+n+' JUNK · '+k.junk+' TOTAL'
}
const clamp=x=>Math.max(0,Math.min(1,x))
function range(a,b){return Math.hypot(b.x-a.x,b.z-a.z)}
function arrow(a,b){
 const yaw=mainCamera?.rotation?.y||0
 return '↑↗→↘↓↙←↖'[(Math.round((Math.atan2(b.x-a.x,a.z-b.z)+yaw)*4/Math.PI)%8+8)%8]
}
function reach(t,o){return arrow(t.at,o)+' '+Math.ceil(range(t.at,o))+'m'}
function begin(t,p,o,duration,mode,grade=0){
 const m=t.drive,now=time.now
 m.aimX=o.x;m.aimY=o.y;m.aimZ=o.z;m.deckAt=now;m.deckUntil=now+duration
 if(mode!==9){m.speed=0;m.steer=0}
 $spawnAt($s0, {at:[1,o.x,o.y,o.z],deckEcho:{rig:t,start:now,mode,grade},ends:now+duration+.45})
 return p.deckWork={mode,deck:m.deck,model:m.model,start:m.deckAt,done:false}
}
function wreck(t){
 let nearest=null,d=Infinity
 for(const w of $havingAt($s1, 'wreck','at')){
  if(w.at.space!==1||w.wreck.kind>=22)continue
  const r=range(t.at,w.at)
  if(r>=d)continue
  let cut=false
  for(const h of $havingAt($s2, 'deckCut'))if(h.deckCut.wreck===w){cut=true;break}
  if(!cut){nearest=w;d=r}
 }
 if(!nearest)return null
 const w=nearest,a=t.at,b=w.at
 const inset=Math.min(Math.max(0,d-2.6),Math.min(17,2.15*w.size.x))
 const x=b.x+(a.x-b.x)*inset/(d||1),z=b.z+(a.z-b.z)*inset/(d||1)
 return {w,d:d-inset,x,z}
}
function winch(t,p,notify){
 const r=wreck(t)
 if(!r||r.d>19){notify('WITHIN 19m OF A SEALED WRECK','seat');return}
 const {x,z,w}=r,y=height(1,x,z)+3.1
 if(Math.abs(y-t.at.y-3)>6){notify('GET LEVEL WITH THE SEAM','seat');return}
 const j=begin(t,p,{x,y,z},3,7)
 j.w=w;j.x=t.at.x;j.z=t.at.z;j.slip=t.drive.braced?0:([.72,2.45,0,.19][j.model])*clamp((r.d-3)/5)
 j.id=5+(w.wreck.kind+w.wreck.slot)%3
 notify(j.slip>1?'CABLE TAUT · SKIDDING':'FEET SET · WINDING','load')
}


function seam(a){const $q=$run.rule,$t=$run.thing;let $r=$q;try{
 let best=null,d=82
 const X=Math.round(a.x/46),Z=Math.round(a.z/46)
 for(let i=X-2;i<=X+2;i++){for(let j=Z-2;j<=Z+2;j++){$run.rule=$r;
  let h=(Math.imul(i,73856093)^Math.imul(j,19349663)^8731225)>>>0
  h=Math.imul(h^(h>>>15),2246822519)>>>0
  const x=i*46+(i||j?h%27-13:13),z=j*46+(i||j?(h>>>8)%27-13:-22)
  const dist=Math.hypot(x-a.x,z-a.z)
  if(dist>=d)continue
  let spent=false
  for(const c of $havingAt($s3, 'deckCut')){let $g0=$run.rule=$runs($run.thing=c);if(!c.deckCut.wreck&&c.deckCut.x===x&&c.deckCut.z===z){spent=true;{$run.rule=$r=$g0;break}};};$run.rule=$r;$run.thing=$t;
  if(spent)continue
  const roll=(h>>>17)%10,grade=roll<5?1:roll<8?2:3
  d=dist;best={x,z,grade,id:grade===1?2:grade===2?5:6+(h&1)}
 };$run.rule=$r;};$run.rule=$r;
 if(best)best.y=height(1,best.x,best.z)
 return best
}finally{$run.rule=$q;$run.thing=$t}}
function listen(t,p,notify){
 const o=p.sounding
 if(o&&range(o,t.at)<=6){
  const check=seam(o)
  if(check&&check.x===o.x&&check.z===o.z){
   const j=begin(t,p,o,1.65,11);j.cache=o
   notify('BREAKING THE CRUST','load');return
  }
 }
 const hit=seam(t.at),j=begin(t,p,hit||t.at,2.65,8,hit?.grade||0)
 j.cache=hit;p.sounding=null
 notify('BELL DOWN · LISTEN','valve')
}
function crop(t){
 const a=t.at,s=Math.sin(t.drive.heading),c=Math.cos(t.drive.heading)
 let item=null,best=Infinity
 
 function check(o){
  const b=o.at,x=b.x-a.x,z=b.z-a.z,right=z*s-x*c,fwd=x*s+z*c
  if(b.space!==1||Math.abs(a.y-b.y)>3.7||right<.85||right>6.5||fwd< -2.8||fwd>5.8)return
  const d=(right-3.1)**2+fwd*fwd
  if(d<best){item=o;best=d}
 }
 for(const o of $nearAt($s4, t,10,'salvage')){
  const q=o.salvage
  if(q.kind!==3&&q.kind!==4&&q.ready<=time.now)check(o)
 }
 for(const o of $nearAt($s5, t,10,'thorn'))if(o.thorn===4)check(o)
 return item
}
function pick(t,p,notify){
 const v=crop(t)
 if(!v){notify('PASS WITH LOOT ON YOUR RIGHT','seat');return}
 const q=v.salvage,k=p.kit
 begin(t,p,v.at,.69,9,q?1:0)
 if(q){q.ready=time.now+90;notify(take(k,q.kind,v.loose?1:k.perks&2?2:1),'seat');if(v.loose)destroy(v)}
 else{v.regrow=time.now+60;v.thorn=3;$z(k.sap += $adds(1));notify('+1 ALOE','scrub')}
}
function friend(t,p){
 let other=null,d=10
 for(const v of $havingAt($s6, 'player','kit','at')){
  if(v.player===p.player||v.at.space!==1||v.kit.below||v.kit.thirst>50)continue
  const r=Math.hypot(t.at.x-v.at.x,t.at.z-v.at.z,t.at.y+1-v.at.y)
  if(r<=d){d=r;other=v}
 }
 return other
}
function low(m,k){return m.water<=30||m.fuel<=30||k.thirst<=30}
function rescue(t,p,notify){
 const m=t.drive,k=p.kit
 if(!k.reserve){notify('REFILL IN WORKSHOP','seat');return}
 const v=low(m,k)?null:friend(t,p)
 if(!v&&!low(m,k)){notify('AT 30% OR HOSE A FRIEND','seat');return}
 const j=begin(t,p,v?v.at:{x:t.at.x,y:t.at.y+3,z:t.at.z},1.75,10)
 j.passenger=v
 if(v){notify('HOSE OUT · HOLD CLOSE','valve');return}
 k.reserve=false;m.reserve=false;j.done=true
 k.thirst=100;m.water=Math.min(100,m.water+50);m.fuel=Math.min(100,m.fuel+50)
 notify('RESERVE · WATER + SHINE','valve')
}
function update(t,p,j,notify){const $r=$run.rule,$t=$run.thing;try{
 const m=t.drive,a=t.at,k=p.kit,u=time.now-j.start
 if(j.mode===7){
  const f=clamp((u-.66)/.77),r=range(j,mTarget(m)),pull=j.slip*f*f*(3-2*f)/(r||1)
  if(pull&&!j.stuck){
   const x=j.x+(m.aimX-j.x)*pull,z=j.z+(m.aimZ-j.z)*pull
   if(Math.abs(height(1,x,z)-a.y)<1.1){a.x=x;a.z=z}else j.stuck=true
  }
  if(u>=1.48&&!j.released){j.released=true;notify('SEAL TORN','skid');if(!p.firstTear){p.firstTear=true;page.moment('Ripped the boiler clean out',3,3)}}
  if(u>=2.69){
   j.done=true
   $spawnAt($s7, {deckCut:{wreck:j.w},ends:time.now+240})
   notify(take(k,j.id,2)+' · '+take(k,2,1),'load')
  }
 }else if(j.mode===8&&u>=1.04+(j.cache?range(a,j.cache)*.006:0)){
  j.done=true;p.sounding=j.cache
  $run.rule=2;notify(j.cache?names[j.cache.id]+' · '+reach(t,j.cache):'NO ECHO','dust');$run.rule=$r;
 }else if(j.mode===11&&u>=1.16){
  const o=j.cache
  j.done=true;p.sounding=null
  $spawnAt($s8, {deckCut:{x:o.x,z:o.z},ends:time.now+240})
  notify('DUG UP '+take(k,o.id,o.grade),'crunch')
 }else if(j.mode===10){
  const v=j.passenger
  if(!v?.kit||!v.player||v.at.space!==1||range(v.at,a)>11||!k.reserve){j.done=true;notify('HOSE RELEASED','valve');return}
  m.aimX=v.at.x;m.aimY=v.at.y;m.aimZ=v.at.z
  if(u>=1.16){
   j.done=true
   if(v.kit.thirst>50){notify('ALREADY SAFE','seat');return}
   k.reserve=false;m.reserve=false
   $z(v.kit.thirst+=$adds(100-v.kit.thirst));$z(v.kit.cans+=$adds(1))
   notify('FRIEND · WATER + SHINE','valve')
  }
 }
}finally{$run.rule=$r;$run.thing=$t}}
function mTarget(m){return {x:m.aimX,z:m.aimZ}}
export function deckStep(t,p,dt,pressed,notify){
 const m=t.drive,j=p.deckWork
 if(j){
  if(j.deck!==m.deck||j.model!==m.model||j.start!==m.deckAt||time.now>m.deckUntil+Math.max(.16,dt)||m.parked||m.rising||m.wrecked)p.deckWork=null
  else if(!j.done&&j.mode!==9)update(t,p,j,notify)
 }
 if(!pressed||!m.deck||time.now<m.deckUntil)return
 if(m.rising||m.parked||m.launchAt||m.wrecked){notify('WAIT FOR FOOTING','seat');return}
 if(m.deck===7)winch(t,p,notify)
 if(m.deck===8)listen(t,p,notify)
 if(m.deck===9)pick(t,p,notify)
 if(m.deck===10)rescue(t,p,notify)
}
export function deckHint(t,p){
 const m=t.drive
 if(time.now<m.deckUntil)return m.deck===7?'WINCHING':m.deck===8?(p.deckWork?.mode===11?'DIGGING':'LISTENING'):m.deck===9?'PICKING':'PUMPING'
 if(m.deck===7){const r=wreck(t);return !r?'NO SEALS':r.d<=19?'TEAR FREE':'WRECK '+reach(t,r.w.at)}
 if(m.deck===8){const o=p.sounding;return !o?'RING BELL':range(t.at,o)<=6?'DIG '+names[o.id]:names[o.id]+' '+reach(t,o)}
 if(m.deck===9){const o=crop(t);return o?'PICK '+(o.salvage?names[o.salvage.kind]:'ALOE'):'PICK RIGHT'}
 if(m.deck===10)return !p.kit.reserve?'EMPTY':low(m,p.kit)?'CRACK TANK':friend(t,p)?'HOSE FRIEND':'SEALED'
 return ''
}

;$run.rule=2;$module("deck.js",$m,{"game":true});
