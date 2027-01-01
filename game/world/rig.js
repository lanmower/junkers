import{destroy,havingAt as $havingAt,module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{me}from"../../spawn/net/players.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import{runs as $runs}from"../../spawn/net/authority.mjs";import*as $m from"./rig.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("rig.js",19,0),$s1=$site("rig.js",21,1),$s2=$site("rig.js",122,2);import {strike} from "./concussion.js"
import {bleedKnees} from "./bleed.js"
import {raid} from "./raid.js"
import {mounts} from "./mounts.js"
import {linkage,setShadow} from "./linkage.js"
import {types as frames} from "./chassis.js"
import {dock,hatch} from "./landing.js"
import {tape} from "./recordings.js"
import {motor} from "./foley.js"
import {sound} from "./sound/sound.js"
import {survey,frame,gait} from "./footing.js"
export const schema='bool'
const built=new Map()


const sweep={next:-1}
function retireStrays(){const $r=$run.rule,$t=$run.thing;try{
 const live=new Set()
 for(const kind of ['bike','trike'])for(const scout of $havingAt($s0, kind))for(const o of scout.motorFittings||[])live.add(o)
 for(const v of built.values())for(const group of [v.links,v.trim,v.parts])for(const p of group)live.add(p)
 for(const kind of ['impostor','mounts']){for(const p of $havingAt($s1, kind,'at')){let $g0=$run.rule=$runs($run.thing=p);
  if(p.at.space===1&&!p.ends&&!live.has(p))destroy(p)
 };$run.rule=$r;$run.thing=$t;};$run.rule=$r;
 sweep.next=time.now+2
}finally{$run.rule=$r;$run.thing=$t}}
export function step(t,dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 if(!t.drive)return
 for(const [old,v] of built)if(!old.drive){for(const part of v.birds)if(part?.at)destroy(part);built.delete(old);sweep.next=-1}
 if(!built.size||time.now>=sweep.next||sweep.next>time.now+2)retireStrays()
 let state=built.get(t)
 if(!state){const taken=new Set([...built.values()].map(r=>r.slot));let slot=0;while(taken.has(slot))slot++
 state={slot,legFrames:[],vents:[],links:[],trim:[],parts:[],birds:[]};built.set(t,state)}
 t.trim=state.trim;t.motorFittings=state.parts;t.fleetSlot=state.slot;t.birds=state.birds
 const {legFrames,vents,links}=state
 let {heldHull=null,nextStroke=-1,wasEngaged=false,lastTry=-1,lastCrash=-1,lastChuff=-1,paused=false}=state
 const H=survey(t)
 $run.rule=2;if(t.player===me){
  const d=t.drive
  if(d.boiler||d.legs||d.deck||d.reserve||d.brew||d.raid||d.pullAt){
   d.boiler=d.legs=d.deck=d.charge=d.fan=d.brew=d.raid=0
   d.lungs=d.braced=d.reserve=false
   d.boostUntil=d.deckAt=d.deckUntil=d.pullAt=0
   if(d.launchAt){d.launchAt=0;t.at.y=H(t.at.x,t.at.z)}
  }
 };$run.rule=$r;
 if(state.birds.length&&!t.drive.raid){$run.rule=2;raid(t,dt,H);$run.rule=$r;}
 if(!me)return
 const m=t.drive,turn=m.heading,driven=!!m.driver
 const cutoff=m.water<=0||m.fuel<=0||m.jammed
 const failedAge=cutoff&&driven&&m.sputterAt>0?Math.max(0,time.now-m.sputterAt):10
 const cough=Math.max(0,1-(failedAge/.34)**2)
 $run.rule=2;if(cough>0&&lastTry!==m.sputterAt){
  lastTry=m.sputterAt
  sound(tape.valve,t,{gain:.85,rate:.72})
 }
 const steamAge=!cutoff&&m.ignited?time.now-m.fired:10
 if(steamAge>=0&&steamAge<.35&&lastChuff!==m.fired){
  lastChuff=m.fired
  sound('cdn/sfx-short-deep-steam-locomotive-cylinder-chuff-followed-by-forceful-air-hiss-one-second.mp3',t,{gain:.68})
 }
 
 const crashAge=m.wrecked?time.now-m.impactAt:2
 if(m.wrecked&&lastCrash!==m.impactAt&&crashAge<.3){
  lastCrash=m.impactAt
  sound('cdn/sfx-single-heavy-steel-piston-footfall-on-packed-dry-earth-short-metallic-knock.mp3',t,{gain:1,rate:.52})
  sound('cdn/sfx-heavy-steel-machinery-crash-into-stone-crunch-and-ringing-metal.mp3',t,{gain:.92})
 }
 const burst=crashAge<.84?1.3*(1-crashAge/.84):steamAge<0?0:Math.max(0,Math.min(1,(1.06-steamAge)/.77))**2
 const fast=Math.max(0,Math.abs(m.speed)/2.85-1)
 if(driven)paused=false

 const body=gait(t,dt,H,paused),{stroke,yaw,pitch,roll}=body
 motor(t,body,dt,paused)
 strike(t,body)
 
 const engaged=(driven&&(m.rising||m.engaged||time.now<m.coastUntil))||m.wrecked
 const interval=(engaged?2:4)/30
 if(engaged!==wasEngaged||nextStroke<0||nextStroke>time.now+interval+.001||!links[0]?.at)nextStroke=time.now
 const refitted=t.lastFrameType!==m.model;t.lastFrameType=m.model
 const pose=refitted||time.now+.0001>=nextStroke
 wasEngaged=engaged
 if(pose)nextStroke=(time.now-nextStroke>=interval?time.now:nextStroke)+interval
 const galloping=m.speed*3.6>=20||body.bound>.001
 if(pose||heldHull?.rise===undefined||heldHull.galloping!==galloping){
  heldHull={angle:turn+yaw,bank:roll,tilt:pitch,bob:body.suspension,galloping,
    rise:body.y-t.at.y,side:body.sway}
 }
 
 
 if(galloping){
  body.y=t.at.y+heldHull.rise
  $z(body.x+=$adds(Math.cos(turn)*(heldHull.side-body.sway)))
  $z(body.z-=$adds(Math.sin(turn)*(heldHull.side-body.sway)))
 }else $z(body.y+=$adds(heldHull.bob-body.suspension))
 const {angle,bank,tilt}=heldHull
 const liveFold=dock(t)
 if(pose||!m.rising||t.jackFold===undefined)t.jackFold=liveFold
 const fold=t.jackFold
 $z(body.y+=$adds((t.at.y+1.82+(m.model===1?.55:0)-body.y)*fold))
 $z(body.x+=$adds((t.at.x-body.x)*fold));$z(body.z+=$adds((t.at.z-body.z)*fold))
 let facing=angle+(turn-angle)*fold,tip=tilt*(1-fold),list=bank*(1-fold)
 const ageHit=time.now-m.hitAt
 if(m.hitAt&&ageHit>=0&&ageHit<.68){
 const swing=Math.sin(ageHit*16)*Math.exp(-ageHit*5.6)*(.06+m.hitPower*.004)
 tip+=Math.cos(m.hitAngle-facing)*swing;list-=Math.sin(m.hitAngle-facing)*swing
 $z(body.y-=$adds(Math.abs(swing)*1.55))
 }
 const F=frame(facing,tip,list),cs=Math.cos(angle),sn=Math.sin(angle)
 function shell(x,y,z){const v=F(2*x,2*y,2*z);return [body.x+v[0],body.y+v[1],body.z+v[2]]}
 if(m.driver===me||m.passenger===me){
  const q=t.windshield||(t.windshield={})
  q.y=body.y;q.tilt=tip;q.bank=list;q.side=body.sway
 }
 
 const eye=mainCamera?.at,dist=eye?Math.hypot(body.x-eye.x,body.y-eye.y,body.z-eye.z):10
 const old=t.chassisGrid||80
 const pixels=dist>(old===36?49:53)?36:dist>(old<=56?21:23)?56:dist>(old<=80?7:8)?80:104
 t.chassisGrid=pixels
 let i=0
 function put(id,x,y,z,s,a=0,b=0,c=0){const $r=$run.rule,$t=$run.thing;try{
 if(links[i]&&links[i].impostor===undefined)links[i]=null
 $run.rule=2;const p=links[i++]??=$spawnAt($s2, {velocity:[0,0,0],passable:true,impostor:id,at:[1,x,y,z],size:[s,s,s],rotation:[c,a,b]})
 
 
 if(!p.velocity)p.velocity=[0,0,0]
 const u=x-body.x,v=y-body.y,w=z-body.z
 if(pose||!p.lastStroke){
  const old=p.lastStroke
  if(refitted)p.velocity=[0,0,0]
  if(old&&!refitted&&p.velocity){
   const d=Math.hypot(u-old.u,v-old.v,w-old.w)
   const gain=id>0&&id<5&&d<3.6?(t.hydraulics?.shutter?.value??1)*.22/Math.max(.016,time.now-old.at):0
   p.velocity.x=(u-old.u)*gain;p.velocity.y=(v-old.v)*gain;p.velocity.z=(w-old.w)*gain
  }
  const strokeCache=p.lastStroke??={}
  strokeCache.u=u;strokeCache.v=v;strokeCache.w=w;strokeCache.at=time.now
 }
 const grid=id>=8&&pixels>=80?104:pixels
 if(!p.color||p.color.l!==grid/128)p.color=[grid/128,0,0]
 if(p.livery!==m.model)p.livery=m.model; p.impostor=id;p.at.x=x;p.at.y=y;p.at.z=z;p.rotation.x=c;p.rotation.y=a;p.rotation.z=b;p.size.x=p.size.y=p.size.z=s;$run.rule=$r;
 
 if(id===1||id===2){$run.rule=2;p.size.x=p.size.z=(id===1?1.57:1.77)*[1,.87,1.12,1.04][m.model];$run.rule=$r;}
 }finally{$run.rule=$r;$run.thing=$t}}
 
 
 put(m.model?7+m.model:0,body.x,body.y,body.z,frames[m.model].scale,facing,list,tip)
 hatch(t,body,facing,tip,list,shell)
 const aboard=m.driver===me||m.passenger===me
 for(const group of [links,t.trim])for(const part of group)if(part?.at&&!!part.localCoach!==aboard)part.localCoach=aboard
 
 
 const parkedAge=m.parked?Math.max(0,time.now-m.exitAt):0
 const bleed=Math.min(1,Math.max(0,2-parkedAge))
 const pressure=m.parked?bleed*bleed*(3-2*bleed):driven?1:0
 const relief=m.parked?Math.max(0,Math.min(1,(1.9-2*parkedAge)/1.24)):0
 const pumping=m.speed>.001&&steamAge>=1.06&&burst===0
 if(!pumping)t.pumpPhase=0
 else t.pumpPhase=((t.pumpPhase??0)+dt*(1.35+.95*Math.min(1,m.speed/8.333)))%1
 const valve=(t.pumpPhase-.58)*3.1
 const charge=pumping?Math.max(0,1-valve*valve*4):0
 for(let n=0;n<3;n++){
 if(vents[n]?.['fx/emit']){destroy(vents[n]);vents[n]=null}
 const ex=vents[n]??={at:{},size:{},jet:{push:{}}}
 t.stackJets=vents
 const cx=n===2?0:(n?-1:1)*(m.model===3?.97:.51),cz=n===2?-1.08:m.model===3?0:-.37
 const [xx,yy,zz]=shell(cx,n===2?.05:m.model===3?1.62:1.045,cz)
 ex.at.x=xx;ex.at.z=zz;ex.at.y=yy
 const jet=ex.jet,door=n===2,sideJet=n===0?1:-1
 if(door){jet.smoke=jet.mist=jet.push.x=jet.push.z=jet.out=0;continue}
 ex.axis=F(0,1,0)
 const spread=door?0:burst*1.65*sideJet
 const trailing=door?1.1+burst:burst*.58+.15*m.speed
 jet.push.x=spread*cs-trailing*sn
 jet.push.z=-spread*sn-trailing*cs
 jet.push.y=door?2:2+burst*4.5+body.bound*(1+body.heave)
 jet.out=burst*(door?.4:2.65)
 ex.size.x=ex.size.z=.35+burst*(door?.09:.37)
 ex.size.y=.39+burst*.24
 jet.smoke=(1-fold)*(door?.9:16)*(.5+stroke*(1-body.bound)+body.bound*(.62+.47*body.heave)+.29*fast)+burst*(door?2.4:23)
 jet.mist=(1-fold)*(door?0:.9)+burst*(door?.75:2.5)
 if(pumping){
  jet.smoke=(1-fold)*(door?1.4:42+5*fast)*charge
  jet.mist*=charge
  jet.out=door?0:1.4*charge
 }
 if(Math.abs(m.speed)>.001&&steamAge>=1.06&&burst===0)jet.smoke*=.5
 if(m.parked&&!door){
  const cycle=parkedAge*3.52+n*2.52+.29*Math.sin(parkedAge*1.15)
  const breath=Math.max(0,Math.cos(cycle))**2
  jet.smoke+=fold*(2.5+12*breath)+18*relief
  $z(jet.out+=$adds(1.98*relief+fold*(.52+1.1*breath)))
  $z(jet.push.x+=$adds(sideJet*cs*(.33+relief)))
  $z(jet.push.z-=$adds(sideJet*sn*(.33+relief)))
 }
 if(Math.abs(m.speed)<=.001&&burst===0&&relief===0)jet.smoke*=.5
 if(m.lungs&&!door&&burst===0)jet.smoke*=.48
 
 
 if(cutoff){
  const pulse=door?0:Math.max(cough,crashAge<.84?burst:0)
  jet.smoke=26*pulse;jet.mist=0;jet.out=2.1*pulse
  jet.push.x=sideJet*cs*.8*pulse;jet.push.z=-sideJet*sn*.8*pulse
 }
 if(m.rising&&!m.parked&&!cutoff){
  const age=Math.max(0,time.now-m.boardAt)
  const release=Math.max(0,Math.min(1,(1.08-age)/.38))
  jet.smoke*=(1-.82*release)*Math.min(1,age*12)
  jet.out*=.31
  jet.push.x*=.55;jet.push.z*=.55
 }
 jet.smoke*=pressure;jet.mist*=pressure;jet.out*=pressure
 }
 let slot=0
 const pads=[]
 
 const hz=t.hydraulics?.legPoses?.value||8, tick=Math.floor(time.now*hz)
 const advance=refitted||state.legTick!==tick||m.rising||m.parked
 state.legTick=tick
 for(const live of body.legs){
  if(advance||!legFrames[slot]||(!live.air&&legFrames[slot].air)){
   const target=legFrames[slot]??={p:{}}
   const foot=target.p
   Object.assign(target,live);target.p=Object.assign(foot,live.p)
  }
  const l=legFrames[slot++]
 pads.push(linkage(m,l,fold,F,shell,put))
 }
 bleedKnees(t,m,pads,!cutoff&&!!m.driver&&!m.parked&&(Math.abs(m.speed)>.01||Math.abs(m.steer)>.01))
 if(t.player===me||m.passenger===me)setShadow(0,m,body,pads)
 mounts(t,body,facing,tip,list,shell,pads)
 t.contactFrame={body,pads,facing,parts:state.parts}
 
 while(links.length>i){const link=links.pop();if(link?.at)destroy(link)}
 Object.assign(state,{heldHull,nextStroke,wasEngaged,lastTry,lastCrash,lastChuff,paused});$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("rig.js",$m,{"step":"each","game":true});
