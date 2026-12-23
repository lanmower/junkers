import{WeakMap}from"../../spawn/core/weak.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{me}from"../../spawn/net/players.mjs";import{havingAt as $havingAt,module as $module,nearAt as $nearAt,time}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./foley.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("foley.js",45,0),$s1=$site("foley.js",63,1),$s2=$site("foley.js",101,2),$s3=$site("foley.js",102,3);import {cavern,metalStep} from "./cavernAudio.js"
import {types as frames} from "./chassis.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
import {column,lies} from "./land/ground.js"
const players=new WeakMap(),engines=new WeakMap()
function ground(x,y,z){
 const h=column(x,z),up=.4/Math.hypot(.4,column(x+.2,z)-column(x-.2,z),column(x,z+.2)-column(x,z-.2))
 const [sand,stone]=lies(x,h,z,up,0)
 return y-h>.16||stone>.32?'stone':sand>.4?'sand':'grit'
}
let n=0
function hit(key,at,gain,rate=1){sound(tape[key],at,{gain,rate:rate*(1+.062*Math.sin(++n*11.72))})}
export function motor(t,body,dt,paused){const $r=$run.rule,$t=$run.thing;try{
 const d=t.drive,p=t.at,s=Math.min(1,Math.abs(d.speed)/8.33),load=Math.max(s,Math.abs(d.steer)*.32)
 let a=engines.get(t)
 if(!a){a={driver:d.driver,air:[],speed:0,heat:0,broken:false};engines.set(t,a)}
 const eye=mainCamera?.at;if(!eye)return
 $run.rule=2;if(eye.space!==p.space||Math.hypot(eye.x-p.x,eye.z-p.z)>66){if(a.fire){a.fire.stop(.12);a.run.stop(.12);a.fire=null;a.lastHeat=-1}a.air.length=0;a.driver=d.driver;a.broken=d.wrecked;a.speed=s;return}
 if(!a.fire){a.fire=sound(tape.fire,t,{gain:.035});a.run=sound(tape.drive,t,{gain:0})}
 a.heat+=(load-a.heat)*(1-Math.exp(-dt*4))
 if(a.lastHeat!==a.heat||a.broken!==d.wrecked||a.lastModel!==d.model){
  a.lastHeat=a.heat;a.lastModel=d.model
  a.fire.gain=d.wrecked?.016:.075+.075*a.heat;a.fire.rate=(.81+.27*a.heat)*frames[d.model].tone
 a.run.gain=d.wrecked?0:.17*a.heat;a.run.rate=(.65+.67*a.heat)*frames[d.model].tone
 }
 if(a.driver!==d.driver){hit('seat',t,.32,d.driver?1:.79);a.driver=d.driver}
 if(d.wrecked&&!a.broken){hit('vent',t,.45);hit('skid',t,.43,.69)}
 if(!d.wrecked&&a.broken)hit('seat',t,.19,.65)
 if(a.speed>.018&&s<=.018&&!d.wrecked)hit('valve',t,.24,.68)
 a.broken=d.wrecked;a.speed=s
 for(let i=0;i<body.legs.length;i++){
  const l=body.legs[i],q=l.p,before=a.air[i];a.air[i]=l.air
  if(paused||before===undefined||before===l.air)continue
  const at=[1,q.x,q.y+.11,q.z],weight=(d.driver?1:.36)*(.68+.32*s),tone=(l.f>0?1.06:.9)*frames[d.model].tone
  if(l.air){hit('valve',at,.115*weight,tone*(.89+s*.19));continue}
  const bed=ground(q.x,q.y,q.z)
  hit('load',at,.32*weight,tone*.87)
  hit(bed==='stone'?'stone':'skid',at,(bed==='stone'?.33:.15)*weight,bed==='stone'?.61:.8)
  sound('cdn/sfx-single-heavy-steel-piston-footfall-on-packed-dry-earth-short-metallic-knock.mp3',at,{gain:weight*(bed==='stone'?.31:.21),rate:tone*(.91+.07*l.sign)})
 };$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}
export function step(dt=$run.dt){const $r=$run.rule,$t=$run.thing;try{
 if(!me)return
 $run.rule=2;for(const t of $havingAt($s0, 'walk','at')){const $h0=t;$run.thing=t;
 if(t.player===me)cavern(t,dt)
 const p=t.at,x=p.x,y=p.y-.9,z=p.z,air=!!t.motion.move.airborne
 let a=players.get(t);if(!a){a={x,y,z,air,stride:.28,audible:true,foot:1,brush:0,drop:0};players.set(t,a)}
 const dist=Math.hypot(x-a.x,z-a.z),dy=y-a.y;a.x=x;a.y=y;a.z=z
 const room=p.space===2?(x>10?2:1):0
 if(a.room!==room||dist>1.5||Math.abs(dy)>1.4){a.room=room;a.stride=.28;a.air=air;a.drop=0;a.audible=true;continue}
 if(room){
  
  $z(a.stride+=$adds(dist))
  if(a.stride>.69+.25*Math.min(1,Math.hypot(t.motion.move.x,t.motion.move.z)/4.6)){
   a.stride=0;a.foot*=-1
   if(mainCamera?.at.space===2&&(mainCamera.at.x>10)===(room===2))metalStep(x,y,z,a.foot,room===2)
  }
  continue
 }
 if(mainCamera?.at.space===2)continue
 let exiting=false
 for(const rig of $havingAt($s1, 'drive')){$run.thing=rig;if(rig.drive.driver===t.player&&rig.drive.parked){
  exiting=true
  const traveled=Math.hypot(x-rig.at.x,z-rig.at.z)-1.14
  const contact=Math.min(8,Math.floor((traveled+.002)/.51))
  if(t.walk.hiddenCab)a.boot=0
  else if(contact>(a.boot??0)){
   hit(contact<7?'seat':'sand',t,contact<7?.12:.18,1.2+.07*(contact%2));a.boot=contact
  }
  a.stride=0;a.air=air;a.drop=0
 };};$run.thing=$h0;
 if(exiting)continue
 const spot=[1,x,y+.12,z],run=Math.min(1,Math.hypot(t.motion.move.x,t.motion.move.z)/4.6)
 if(air&&!a.air&&dy>0){hit('cloth',t,.15);hit('skid',spot,.14,1.16)}
 const land=!air&&a.air&&a.drop>.16
 a.air=air
 if(air){a.drop+=Math.max(0,-dy);continue}
 $z(a.stride+=$adds(dist*1.3))
 if(land||a.stride>.71+.59*run){
 const bed=ground(x,y,z),strength=land?1.4: .62+.38*run
 a.stride=land?0:a.stride-(.71+.59*run)
 if(land||a.audible){
 a.foot*=-1
 
 const seed=Math.sin(x*17.41+z*37.12+n*2.19)*1739.77
 const roll=seed-Math.floor(seed)
 const loose=(a.crunches??0)<3&&(a.soft||roll<(bed==='grit'?.86:bed==='stone'?.76:.72))
 const clip=loose?(roll<.34?'shale':'crunch'):bed==='stone'?'stone':roll>.85?'dust':'sand'
 a.soft=!loose
 a.crunches=loose?(a.crunches??0)+1:0
 hit(clip,spot,.12*strength,(bed==='grit'?1.21:1.29)+a.foot*.036)
 if(land||a.foot===1)hit('cloth',t,land?.15:.03,.83+.21*run)
 }
 if(!land)a.audible=!a.audible
 if(land)hit('skid',spot,.15,.8)
 }
 a.drop=0
 if(dist>.01&&time.now>a.brush){
 let touch=false
 for(const b of $nearAt($s2, t,1.25,'thorn'))if(b.thorn<5)touch=true
 for(const b of $nearAt($s3, t,1.05,'straw'))touch=true
 if(touch){hit('scrub',spot,.12,.9);a.brush=time.now+.62}
 }
 };$run.thing=$t;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("foley.js",$m,{"step":"tool","game":true});
