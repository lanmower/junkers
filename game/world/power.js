import{module as $module,time}from"../../spawn/core/world.mjs";import{adds as $adds,law as $law,run as $run}from"../../spawn/core/run.mjs";import*as $m from"./power.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"

export function pressure(t,p,dt,pressed,note){
 const m=t.drive,k=p.kit,b=m.boiler
 if(!b)return
 if(pressed&&b===1){m.lungs=!m.lungs;note(m.lungs?'FINS OPEN · WALK ONLY':'FINS FOLDED · GALLOP','valve')}
 if(b===2&&pressed){
  if(m.charge<.18)note('BRAKE TO WIND DRUM','stone')
  else if(m.speed<-.1||m.water<=0||m.fuel<=0||m.jammed||m.braced||m.deckUntil>time.now||m.launchAt>0)note('DRIVE NOT READY','stone')
  else{
   const power=m.charge;m.boostUntil=time.now+.4+power*.94;m.charge=0
   m.speed=Math.min(52/3.6,m.speed+power*5.7)
   m.ignited=true;m.fired=time.now
   note('DRUM KICK · '+Math.round(power*100)+'%','load');sound(tape.drive,t,{gain:.2,rate:1.7}).stop(.35)
  }
 }
 if(b===3){
  if(pressed)note(k.sap?'COIL · 36 M PER BATCH':'PICK ALOE TO DISTILL','seat')
  if(!k.sap||!m.water||!m.fuel||m.jammed)return
  $z(k.brew+=$law(Math.abs(m.speed)*dt/36))
  if(k.brew>=1){$z(k.sap -= $adds(1));$z(k.cans += $adds(1));k.brew=0;note('+1 SHINE · BATCH DRAWN','valve');sound(tape.load)}
  m.brew=k.brew
 }
}
export function boilerHint(t,p){const m=t.drive
 if(m.boiler===1)return m.lungs?'FOLD FINS · ½ WATER':'OPEN FINS'
 if(m.boiler===2)return time.now<m.boostUntil?'KICKING':(m.charge>=.18?'KICK ':'BRAKE ')+Math.round(m.charge*100)+'%'
 return p.kit.sap?'BREW '+Math.floor(m.brew*100)+'%':'NEED ALOE'
}

;$run.rule=2;$module("power.js",$m,{"game":true});
