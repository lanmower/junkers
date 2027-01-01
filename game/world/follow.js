import{canvas,pointer}from"../../spawn/device/device.mjs";import{havingAt as $havingAt,module as $module,nearAt as $nearAt,on,spawnAt as $spawnAt,time,worldPosition}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./follow.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("follow.js",42,0),$s1=$site("follow.js",141,1),$s2=$site("follow.js",146,2),$s3=$site("follow.js",268,3);import {kick} from "./concussion.js"
import {takes as fitPortrait} from "./avatar/crowd.js"
import {read as readPortrait} from "./avatar/person.js"
import {riding} from "./personalRigs.js"
import {bridge} from "./bridge.js"
import "./galleries.js"
import "./wheelhouse.js"
import "./marketTrim.js"
import {holdParts} from "./plateAngle.js"

import {height} from "./land/land.js"
function canyonView(eye,bot){
 const p=eye.at, b=bot.at
 const dx=p.x-b.x,dz=p.z-b.z
 const dist=Math.hypot(dx,dz),target=b.y+2.84
 let raised=0
 for(let k=3;k<=12;k++){
  const f=k/12
  const floor=height(1,b.x+dx*f,b.z+dz*f)+.58
  const need=(floor-target)/f-(p.y-target)
  raised=Math.max(raised,need)
 }
 if(raised>.001){
  $z(p.y+=$adds(raised))
  $z(eye.rotation.x-=$adds(Math.atan2(p.y-target,dist)-Math.atan2(p.y-raised-target,dist)))
 }
}


function skyline(distance,rise,length){
 return Math.atan2(Math.min(rise,Math.sqrt(Math.max(0,length*length-distance*distance))),distance)
}
function clearance(x,y,z,a,length,pad){
 const dx=-Math.sin(a),dz=-Math.cos(a)
 let limit=0
 for(let i=1;i<=20;i++){
  const d=i*length/20
  const rise=height(1,x+d*dx,z+d*dz)+.68-y
  if(rise>0)limit=Math.max(limit,skyline(Math.max(.04,d-.2),rise,length))
 }
 
 for(const rock of $nearAt($s0, [1,x,y,z],24,'kopje')){
  const p=rock.at,s=rock.size,top=p.y+1.07*s.y+.25-y
  if(top<=0||p.y-.36*s.y>y+length)continue
  const co=Math.cos(rock.rotation.y),si=Math.sin(rock.rotation.y)
  const u=x-p.x,v=z-p.z,rx=s.x*.57+.2,rz=s.z*.57+.2
  const px=(co*u-si*v)/rx,pz=(si*u+co*v)/rz
  const vx=(co*dx-si*dz)/rx,vz=(si*dx+co*dz)/rz
  const q=vx*vx+vz*vz,t=-(px*vx+pz*vz)/q
  const side=Math.hypot(px+t*vx,pz+t*vz)
  const margin=pad/Math.min(rx,rz)
  if(side>=1+margin||t<=-pad)continue
  const enter=Math.max(.06,t-Math.sqrt(Math.max(0,1-side*side)/q))
  const weight=Math.min(1,(1+margin-side)/margin,1+t/pad)
  limit=Math.max(limit,weight*skyline(enter,top,length))
 }
 return limit
}
let chasing=false,reverse=false,swing=0,boom=0,lead=0,jackLook=0
function chase(eye,bot,dt){const $r=$run.rule,$t=$run.thing;try{
 const m=bot.drive,b=bot.at,y=b.y+3.02+[0,-.32,.36,1.53][m.model]+(m.model===1?bot.hydraulics.swiftWalk.value*(1-Math.min(1,Math.max(0,(m.speed*3.6-20)/4))):0)
 const d=(canvas.width<canvas.height?18:13.2)*[1,.91,1.18,1.11][m.model]
 const length=Math.hypot(d,5.38),flat=Math.atan2(5.38,d)
 
 if(!chasing||Math.abs(m.speed)>.31)reverse=m.speed<0
 const goal=reverse?1:0
 if(!chasing)swing=goal
 swing+=Math.max(-dt*.76,Math.min(dt*.76,goal-swing))
 jackLook+=((m.launchAt?.74:0)-jackLook)*(1-Math.exp(-dt*(m.launchAt?5:2.6)))
 const look=eye.eye.look
 $run.rule=2;if(!pointer.touch)look.locked=true
 if(!chasing||eye.orbitRig!==bot){eye.orbitRig=bot;eye.orbitYaw=0;eye.orbitLift=0;eye.zeroYaw=look.turn;eye.zeroTilt=look.tilt}
 const mx=pointer.touch?0:pointer.dx,my=pointer.touch?0:pointer.dy
 eye.orbitYaw+=mx?-mx*.003:look.turn-eye.zeroYaw
 eye.orbitLift=Math.max(-.55,Math.min(1.19,eye.orbitLift+(my?my*.003:eye.zeroTilt-look.tilt)))
 look.turn=eye.zeroYaw;look.tilt=eye.zeroTilt
 const a=m.heading+Math.PI*swing*swing*(3-2*swing)+jackLook+eye.orbitYaw
 const dx=Math.sin(a),dz=Math.cos(a)
 
 
 const close=height(1,b.x+dx*2.4,b.z+dz*2.4)-b.y
 const far=height(1,b.x+dx*6,b.z+dz*6)-b.y
 const grade=.55*Math.atan2(close,2.4)+.45*Math.atan2(far,6)
 const down=m.launchAt?0:Math.max(0,-grade-.04),up=Math.max(0,grade-.04)
 
 
 const pace=Math.min(1,Math.abs(m.speed)/1.15)
 const moving=pace*pace*(3-2*pace)
 const drop=bot.hydraulics.chaseDrop.value*moving
 
 let lift=0
 const foe=bot.trackJ?.until>time.now?bot.trackJ.foe:bot.trackM?.until>time.now?bot.trackM.foe:null
 if(foe?.at&&m.driver===me){
  const X=foe.at.x-b.x,Z=foe.at.z-b.z,D=Math.hypot(X,Z),front=X*dx+Z*dz
  if(front>0)lift=Math.max(0,Math.min(.55,.45+Math.atan2(y-foe.at.y-3,D)-flat*.55))*Math.max(0,1-2*Math.abs(X*dz-Z*dx)/D)*Math.max(0,1-Math.abs(eye.orbitLift)*3)
 }
 eye.sightLift=(chasing?eye.sightLift||0:0)*Math.exp(-6*dt)+lift*(1-Math.exp(-6*dt))
 const want=eye.sightLift+eye.orbitLift+Math.asin((5.38-drop)/length)+.83*down+.15*(1-moving)*up
 const required=clearance(b.x,y,b.z,a,length,.24)
 
 
 const turn=m.steer+Math.sign(goal-swing)*14.33*swing*(1-swing)
 const shift=m.speed*.15
 let preview=required;$run.rule=$r;
 if(Math.abs(turn)>.04||Math.abs(shift)>.07){
  $run.rule=2;preview=clearance(b.x+Math.sin(m.heading)*shift,y,b.z+Math.cos(m.heading)*shift,a+.15*turn,length,.85);$run.rule=$r;
 }
 const target=Math.max(required,want,preview-.045)
 boom+=(target-boom)*(chasing?1-Math.exp(-dt*(target>boom?13:4)):1)
 boom=Math.min(1.56,Math.max(required,boom))
 const bias=eye.sightLift*.52+flat-.32+.052*moving+Math.min(.055,.085*up)+Math.min(.08,.1*down)
 lead+=(bias-lead)*(chasing?1-Math.exp(-7*dt):1)
 chasing=true
 const back=length*Math.cos(boom)
 $run.rule=2;eye.at.x=b.x-dx*back;eye.at.z=b.z-dz*back;eye.at.y=y+length*Math.sin(boom)
 eye.rotation.y=a+Math.PI;eye.rotation.x=lead-boom;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
const EYES = .4; 

let ride = null, yaw = 0, held = 0, turned = 0;
const W = new Float64Array(7);
import {wide} from "./eye.js"

function firstPerson(eye,dt){const $r=$run.rule,$t=$run.thing;try{
 eye.eye.onFoot=true
 const own=eye.eye.own,look=eye.eye.look,p=eye.at,r=eye.rotation
 if(!own?.at||!worldPosition(own,W))return
 const far=own['portal/turned']??0
 if(far!==turned){$run.rule=2;$z(look.turn+=$adds(far-turned));turned=far;$run.rule=$r;}
 if(own.at.parent!==ride){const is=yaw+look.turn-held;ride=own.at.parent;if(ride===null){$run.rule=2;look.turn=is;yaw=held=0;$run.rule=$r;}else{yaw=is;held=look.turn}}
 if(ride!==null){const by=W[4]-own.rotation.y-yaw;yaw+=Math.atan2(Math.sin(by),Math.cos(by))*Math.min(1,4*dt)}
 p.x=W[1];p.y=W[2]+(own.size?.y??0)*EYES;p.z=W[3];$run.rule=2;r.x=look.tilt;r.y=yaw+look.turn-held;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
import {eye as portraitEye} from "./lib/eye.mjs"
import {of as portraitOwners,flushPortraits,again as refreshPortrait} from "./avatar/sprites.js"
let wasRider=false,climbing=false
let inspect=false, angle=0


let viewing=false, facing=0, pitch=0, orbit=0, savedTilt=0
const portrait=$spawnAt($s1, {press:{},text:'V',style:'position:absolute;left:calc(env(safe-area-inset-left) + 8px);top:calc(env(safe-area-inset-top) + 105px);@media(max-height:480px){top:calc(env(safe-area-inset-top) + 103px)}background:#182434dd;color:#9bffff;padding:10px;border-radius:2px;font:16px/20px "cdn/value.f6487eb0bba4bb55425d96d2c0b81043324c2d35eca6083ec8ff7d7197c3e05b.ttf";&.off{display:none}'})
const switcher={press:{pressed:false}}

on('frame',(now,dt)=>{const $r=$run.rule,$t=$run.thing;try{

 for(const eye of $havingAt($s2, 'eye','rotation')){let $g0=$run.rule=$runs($run.thing=eye);
 const own=eye.eye.own
 const bot=riding(own)
 if(!own?.at)continue
 eye.eye.onFoot=false
 const look=eye.eye.look,below=!!own.kit?.below
 if(own.ridingBike?.bike||own.ridingBike?.trike){
 const t=own.ridingBike,a=t.at,y=(t.trike||t.bike).angle,d=t.trike?6.2:canvas.width<canvas.height?4.8:5.3
 $run.rule=2;portrait.class='off';;$run.rule=$g0;eye.eye.subject=null;eye.eye.bridge=false;$run.rule=2;look.locked=false;own.recoveredLens=false
 const side=t.trike?.guest?1.96:0,x=a.x-d*Math.sin(y)+side*Math.cos(y),z=a.z-d*Math.cos(y)-side*Math.sin(y)
 eye.at=[1,x,Math.max(a.y+(t.trike?3.13:2.57),height(1,x,z)+.42),z];eye.rotation.y=y+Math.PI-Math.atan2(side,d);;$run.rule=$g0;eye.rotation.x=-.21;eye.rotation.z=0;continue
 }
 const driving=!!bot&&!below&&(bot.drive.driver===me||own.walk.aboard&&!bot.drive.parked)
 const active=driving&&!bot.drive.parked
 const release=!driving&&(wasRider||climbing||eye.eye.bridge||!!eye.eye.subject||!own.recoveredLens)
 own.recoveredLens=true;wasRider=driving
 $run.rule=2;if(release){
  chasing=climbing=inspect=viewing=false;own.selfOrbit=false
  eye.eye.subject=null;eye.eye.mate=null;eye.eye.bridge=false
  if(!below){look.turn=own.parkLook??own.rotation.y;look.tilt=own.parkLook!=null?-.31:-.12;own.parkLook=null;look.locked=!pointer.touch}
 }
 eye.at.space=active?bot.at.space:own.at.space
 if(driving||below){
  if(viewing){look.turn=facing;look.tilt=savedTilt}
  viewing=inspect=false;own.selfOrbit=false;portrait.class='off'
 }
 const inside=bot&&bridge(eye,bot,own,active,dt)
 if(!inside){eye.rotation.z=0;if(!(below&&own.shopActive&&own.at.x>10))eye.camera=wide()}
 if(!bot){firstPerson(eye,dt);continue}
 if(below){chasing=false;viewing=inspect=climbing=false;own.selfOrbit=false;portrait.class='off';eye.eye.subject=null
  if(own.shopActive&&own.at.x>10){
   const x=own.at.x-24,z=own.at.z,r=Math.hypot(x,z),vertical=canvas.width<581
   eye.camera=vertical?1.96:canvas.height<510?1.27:1.1
   const focus=Math.atan2(x,z),shift=vertical?0:Math.atan(Math.min(.74,(canvas.width<801?274:350)/canvas.height)*Math.tan(eye.camera*.5))
   eye.at.x=24+x*9.88/r;eye.at.z=z*9.88/r;eye.at.y=vertical?3.55:4.1
   eye.rotation.y=focus-shift;eye.rotation.x=vertical?-.805:-.132
   look.turn=focus;look.tilt=-.07
  }else firstPerson(eye,dt)
  continue}
 if(driving){
  eye.eye.subject=bot
  if(active){climbing=false;if(inside)chasing=false;else chase(eye,bot,dt);continue}
 }
 if(driving&&bot.drive.parked){
  climbing=true;inspect=false;viewing=false;chasing=false
  if(own)own.selfOrbit=true
  const m=bot.drive,b=bot.at,a=2*(time.now-m.exitAt)
  const u=Math.min(1,a/1.3),f=u*u*(3-2*u),v=Math.min(1,Math.max(0,(a-1)/2.16))
  const ang=m.heading+Math.PI+.93*f,dist=13.2-8.6*f+(canvas.width<canvas.height?1.3:0)
  const target=.72+3.55*v
  eye.at.x=b.x-target*Math.sin(m.heading)+dist*Math.sin(ang);eye.at.z=b.z-target*Math.cos(m.heading)+dist*Math.cos(ang)
  eye.at.y=b.y+8.4-5.72*f;eye.rotation.y=ang;eye.rotation.x=-.32+.11*f
  continue
 }

 chasing=false
 const toggle=!release&&(portrait.press?.pressed||own?.walk?.portrait.pressed)
 if(switcher.press.pressed&&!driving){inspect=viewing||!inspect;angle=0}
 if(viewing&&(toggle||driving||switcher.press.pressed)){
   viewing=false
   look.turn=facing;look.tilt=savedTilt
 }else if(toggle&&!driving&&own?.walk){
   viewing=true; facing=look.turn; savedTilt=look.tilt
   orbit=facing+Math.PI;pitch=-.11;look.tilt=0
 }
 if(own)own.selfOrbit=viewing
 const state=driving||!pointer.touch||own?.kit?.below?'off':''
 if(portrait.class!==state)portrait.class=state
 const label=(viewing?'EXIT SELF':'SELF')+(pointer.touch?'':' [V]')
 if(portrait.text!==label)portrait.text=label
 
 const walking=own?.walk&&(own.walk.move.forward||own.walk.move.right||own.walk.jump.held)
 const subject=driving||(inspect&&!viewing&&!walking)?bot:null
 if(eye.eye.subject!==subject)eye.eye.subject=subject
 if(viewing&&own?.at&&worldPosition(own,W)){
   switcher.text='ORBIT BOT'
   orbit+=look.turn-facing
   pitch=Math.max(-1.15,Math.min(.22,pitch+look.tilt))
   look.turn=facing;look.tilt=0
   
   const half=own.size.y*.5
   const distance=half*(.60+1.51/Math.tan(eye.camera*.5))*Math.max(1,.52*canvas.height/canvas.width)
   const reach=distance*Math.cos(pitch)
   eye.at.x=W[1]+reach*Math.sin(orbit);eye.at.z=W[3]+reach*Math.cos(orbit)
   eye.at.y=W[2]-.015-distance*Math.sin(pitch)
   eye.rotation.y=orbit;eye.rotation.x=pitch
   
   
   if(eye.at.y<bot.at.y+4.8){
    const radius=[2.48,2.51,3.36,2.97][bot.drive.model]
    const d=Math.hypot(eye.at.x-bot.at.x,eye.at.z-bot.at.z)
    let u=Math.min(1,Math.max(0,(radius+1.55-d)/1.55))
    if(u>0){
     $z(eye.at.y+=$adds((bot.at.y+4.8-eye.at.y)*u*u*(3-2*u)))
     eye.rotation.x=Math.atan2(W[2]-.015-eye.at.y,reach)
    }
   }
   if(W[0]===1){
    const floor=height(1,eye.at.x,eye.at.z)+.32
    if(eye.at.y<floor){eye.at.y=floor;eye.rotation.x=Math.atan2(W[2]-.015-floor,reach)}
   }
   continue
 }
 if(own?.walk && (own.walk.move.forward||own.walk.move.right||own.walk.jump.held))inspect=false
 switcher.text=inspect?'EXIT ORBIT':'ORBIT BOT'
 if(!inspect){firstPerson(eye,dt);continue}
 angle+=dt*.235
 const d=canvas.width<canvas.height?15.8:11.1,h=2.1+1.84*Math.sin(angle*1.7)
 eye.at.x=bot.at.x+Math.sin(angle)*d;eye.at.z=bot.at.z+Math.cos(angle)*d;eye.at.y=bot.at.y+2.64+h
 eye.rotation.y=angle;eye.rotation.x=-Math.atan2(h,d);canyonView(eye,bot);$run.rule=$g0;
 };$run.rule=$r;$run.thing=$t;
}finally{$run.rule=$r;$run.thing=$t}})
import {refreshPlants} from "./flora.js"
import {updateRockViews} from "./relief.js"

on('frame',()=>{const $r=$run.rule,$t=$run.thing;try{$run.rule=2;if(mainCamera){kick(mainCamera);holdParts(mainCamera.at);updateRockViews(mainCamera.at.space===1?mainCamera:null)}refreshPlants();$run.rule=$r;}finally{$run.rule=$r;$run.thing=$t}})


$run.rule=2;on('frame',(now)=>{const $r=$run.rule,$t=$run.thing;try{
 const camera=mainCamera,c=camera?.at
 if(!c||!(camera.camera>0))return
 
 $run.rule=2;for(const t of $havingAt($s3, 'avatar/art','avatar/seat','at')){$run.thing=t;
  if(!portraitOwners.has(t)&&t.avatar?.drawn&&t.avatar.home)fitPortrait(t,readPortrait(t.avatar.drawn))
  const owner=portraitOwners.get(t)
  if(owner&&!owner.still&&owner.drawn&&owner.thing?.['avatar/figure']?.of===t&&t['avatar/seat']!==owner.seat+1){
    if(owner.drew>=0)t['avatar/seat']=owner.seat+1
    else {owner.seen=true;refreshPortrait(owner);portraitEye.crowd?.wake()}
  }
  const casting=!!camera.eye?.onFoot&&t.player===me
  if(!!t.portraitShade!==casting)t.portraitShade=casting
  if(t.at.space!==c.space)continue
  if(t.walk?.hiddenCab){
   t.lastWalkX=undefined
   const e=mainCamera.eye
   if(e.bridge&&e.mate===t.player){
    t.cameraX=-e.seatX;t.cameraY=-e.seatY;t.cameraZ=-e.seatZ;t.cameraYaw=0
    if(owner){owner.seen=true;const beat=Math.floor(time.now*4.2);if(owner.crewBeat!==beat){owner.crewBeat=beat;refreshPortrait(owner);portraitEye.crowd?.wake()}}
   }
   continue
  }
  
  
  const x=c.x-t.at.x,y=c.y-t.at.y,z=c.z-t.at.z,r=t.rotation?.y||0
  const m=t.motion?.move
  const stamp=Math.floor(time.now*4.2)
  const onScreen=!!t.player&&Math.hypot(x,z)>.1
  if(onScreen&&owner&&!owner.still){
   const moved=t.lastWalkX!==t.at.x||t.lastWalkZ!==t.at.z||t.lastWalkY!==t.at.y
   t.lastWalkX=t.at.x;t.lastWalkY=t.at.y;t.lastWalkZ=t.at.z
   if(moved)t.poseUntil=stamp+5
   if(owner.orbitBeat!==stamp&&(t.poseUntil>=stamp||t.cameraYaw!==r||t.cameraX!==x||t.cameraZ!==z||owner.orbitBeat===undefined||stamp-owner.orbitBeat>=5||stamp<owner.orbitBeat)){
    owner.orbitBeat=stamp;owner.seen=true
    owner.poseBeat=-1;owner.next=-1;refreshPortrait(owner);portraitEye.crowd?.wake()
   }
  }
  if(m&&(m.airborne||m.x*m.x+m.z*m.z>.001))t.poseUntil=stamp+4
  if(t.cameraX!==x||t.cameraY!==y||t.cameraZ!==z||t.cameraYaw!==r||t.poseUntil>=stamp&&stamp!==t.viewTick||t.viewTick===undefined||stamp-t.viewTick>(casting?6:1)||t.viewTick>stamp){
   if(owner&&!owner.still&&Math.hypot(x,z)>.1&&x*x+y*y+z*z<144){
    const turn=Math.atan2(x,z)-r, tilt=Math.atan2(y,Math.hypot(x,z))
    if(owner.liveAngle===undefined||Math.abs(turn-owner.liveAngle)>.03||Math.abs(tilt-owner.liveTilt)>.03||t.poseUntil>=stamp&&stamp!==owner.liveBeat){
      owner.liveAngle=turn;owner.liveTilt=tilt;owner.liveBeat=stamp
      owner.seen=true;refreshPortrait(owner)
    }
   }
   t.cameraX=x;t.cameraY=y;t.cameraZ=z;t.cameraYaw=r;t.viewTick=stamp
   portraitEye.crowd?.wake()
  }
 };$run.thing=$t;
 flushPortraits(now);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}});$run.rule=3;

;$run.rule=2;$module("follow.js",$m,{"game":true});
