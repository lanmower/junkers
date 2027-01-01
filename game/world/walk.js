import{me}from"../../spawn/net/players.mjs";import{havingAt as $havingAt,later as $later,module as $module,time}from"../../spawn/core/world.mjs";import{haptic,pointer}from"../../spawn/device/device.mjs";import{mainCamera}from"../../spawn/draw/gpu.mjs";import{adds as $adds,run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./walk.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};const $s0=$site("walk.js",44,0);import {brace} from "./contact.js"
import {pose} from "./motion/motion.js"
function seated(p){
 const nav=p.walk.aboard
 for(const side of ['left','right']){
  const r=side==='left'?1:-1
  pose(p,side+'UpperLeg',1.48,0,r*.09,1,true)
  pose(p,side+'LowerLeg',-1.32,0,0,1,true)
  pose(p,side+'UpperArm',nav?.24:.78,0,-r*.22,1,true)
  pose(p,side+'LowerArm',nav?.94:.63,0,0,1,true)
 }
 pose(p,'head',-.04,nav?.32:-.32,0,1,true)
}
import {tread} from "./landing.js"
import {types as frames} from "./chassis.js"

import { move } from "./motion/move.js";
export const schema = { blast:"button",pull:"button",ask:"player",until:"time",aboard:"bool",whistle:"button",squares:"button",perch:"button",refit:"button",hiddenCab:"bool", duck:"f32", portrait:"button", pilot:"button", move: "stick", jump: "button", slow: "button" };
export const starts = { blast:["KeyJ","PadLeft"],pull:["KeyM","PadRight"],whistle:["KeyG","PadUp"],squares:"KeyI",perch:"KeyH",refit:["KeyC","PadX"],portrait:"KeyV", pilot:["KeyE","PadY"], jump: ["Space", "PadA"], slow: ["ShiftLeft", "PadL3"] };
const RUN = 4.6; 
const EASE = 7; 
const LEAP = 6.8; 
const HEAVY = 11.2; 
const LATE = .1; 
const SOFT = 3, HARD = 12; 

let pad = null, asked = false, wants = 0, stood = 0;
export function step(own, dt=$run.dt) {const $r=$run.rule,$t=$run.thing;try{
  if (!me || own.player !== me) return;
  
  const go = own.motion.move;
  $run.rule=2;if(own.ridingBike){pad?.pressed();go.x=go.z=go.vy=0;seated(own);own.sittingHere=true;return}
  if(own.kit?.below||own.walk.hiddenCab)pad?.pressed()

  if(own.walk.hiddenCab){seated(own);own.sittingHere=true;own.releaseSeatAt=0}
  else if(own.sittingHere||!own.releaseSeatAt||time.now<own.releaseSeatAt){
   if(!own.releaseSeatAt||own.sittingHere)own.releaseSeatAt=time.now+.6
   own.poseUntil=Math.floor(time.now*4.2)+4
   own.sittingHere=false
   pose(own,'head',0,0,0,0)
   for(const side of ['left','right'])for(const joint of ['UpperLeg','LowerLeg','UpperArm','LowerArm'])pose(own,side+joint,0,0,0,0)
  }
  if(own.walk.aboard){go.x=go.z=go.vy=0;return}
  for(const bot of $havingAt($s0, "drive")){$run.thing=bot;if(bot.drive.driver===me){if(!bot.drive.parked){go.x=go.z=0;move(own,dt)}return};};$run.thing=$t;
  if(own.walk.hiddenCab||own.walk.duck){own.walk.hiddenCab=false;own.walk.duck=0}
  
  if(own.kit?.below&&own.shopActive&&own.at.x>10){go.x=go.z=go.vy=0;return}
  if (dt === 0 || own.at.parent !== null) { if (go.x !== 0 || go.z !== 0) go.x = go.z = 0; return; }
  
  const hand = own.walk, push = Math.max(1, Math.hypot(hand.move.right, hand.move.forward)) * (hand.slow.held ? 2.6 : 1), right = hand.move.right / push, forward = hand.move.forward / push;
  if (pointer.touch && !asked) { asked = true; $later("pad.js", () => import("./pad.js")).then((file) => { pad = file; }); }
  if (pad?.pressed() || hand.jump.pressed) wants = LATE; else if (wants > 0) wants -= dt;
  if (!go.airborne) stood = LATE; else if (stood > 0) stood -= dt;
  brace(own)
  if (wants <= 0 && right === 0 && forward === 0 && go.x === 0 && go.z === 0 && !go.airborne && !own.onRearGate) return;
  const turn = mainCamera?.rotation?.y || 0, sin = Math.sin(turn), cos = Math.cos(turn);
  const wx = (right * cos - forward * sin) * RUN, wz = (-right * sin - forward * cos) * RUN, gain = 1 - Math.exp(-dt * EASE);
  const vx = go.x + (wx - go.x) * gain, vz = go.z + (wz - go.z) * gain;
  
  go.x = Math.abs(wx - vx) < .01 ? wx : vx; go.z = Math.abs(wz - vz) < .01 ? wz : vz;
  
  if(go.x*go.x+go.z*go.z>.016){
    const diff=Math.atan2(-go.x,-go.z)-own.rotation.y
    $z(own.rotation.y+=$adds(Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-dt*23))))
  }
  
  if (wants > 0 && stood > 0) { go.vy = LEAP; wants = 0; stood = 0; }
  else if (go.airborne) { if (go.vy > 0 && hand.jump.released) go.vy *= .5; $z(go.vy -= $adds(HEAVY * dt)); }
  const fell = go.airborne ? -go.vy : 0;
  if(own.kit?.below){go.x*=.98;go.z*=.98;go.vy=0;wants=0}
  const beforeX=own.at.x,beforeY=own.at.y,beforeZ=own.at.z
  move(own, dt);
  own.onRearGate=false
  tread(own,beforeX,beforeY,beforeZ)
  brace(own)
  if(own.kit?.below&&own.at.x>10){
   const a=own.at,dx=a.x-24,r=Math.max(.001,Math.hypot(dx,a.z)),u=Math.max(7.52,Math.min(10.25,r))/r
   a.x=24+dx*u;a.z*=u;a.y=2.26
  }else if(own.kit?.below){const a=own.at;a.x=Math.min(3.12,Math.max(-3.12,a.x));a.z=Math.min(5,Math.max(-.88,a.z))}
  if (fell > SOFT && !go.airborne) haptic(fell > HARD ? "heavy" : "soft");;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("walk.js",$m,{"step":"each","game":true});
