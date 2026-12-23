import{module as $module,time}from"../../spawn/core/world.mjs";import{adds as $adds,run as $run}from"../../spawn/core/run.mjs";import*as $m from"./cavernAudio.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"

const steel='cdn/sfx-single-workboot-heel-strike-on-hollow-steel-catwalk-grating-brief-metallic-ring.mp3'
const peen='cdn/sfx-one-sharp-blacksmith-hammer-strike-on-steel-anvil-ringing-through-vast-mine-echo-tail.mp3'
const wrench='cdn/sfx-single-short-socket-wrench-ratchet-zip-and-stop-dry-steel-teeth.mp3'
const tools='cdn/sfx-mechanic-sorting-small-spanners-and-bolts-in-tin-tray-brief-delicate-clinks.mp3'
const cage='cdn/sfx-short-mine-lift-winding-chain-whirr-then-heavy-brake-clunk-one-second.mp3'
const mill='cdn/sfx-reciprocating-mine-pump-belt-turning-with-distant-rhythmic-metallic-squeaks-and-air-pulses-loop.mp3'
const strings='cdn/music-spacious-underground-frontier-instrumental-sparse-plucked-resonator-guitar-and-sustained-bowed-glass-no-drums-loop.mp3'
const finn=[2,28.84,1,-2.56],nell=[2,19.23,1,2.86],door=[2,2.6,1.5,-2.65],pip=[2,-2.35,1,-2.45]
let boot=0
export function metalStep(x,y,z,side,ring){
 const at=[2,x,.13+y,z],v=Math.sin(++boot*13.25)
 sound(steel,at,{gain:.105+.012*v,rate:(ring?.94:1.13)+side*.043+v*.05})
 if(side>0)sound(tape.cloth,at,{gain:.035,rate:1.17})
}


const test=[tape.valve,tape.load,tools],pitch=[1.11,.79,.96]
const fit=[[0,tape.load,.36,.87],[.17,wrench,.24,1.06],[.4,wrench,.26,1.23],[.58,wrench,.28,1.43],[.79,null,.23,1],[1.04,tape.seat,.39,1.28],[1.23,tape.load,.26,1.38]]
const beats=[.48,.46,3.61,.79,2.33,.56,.5,.74,4.31]
let hall=null
export function cavern(p,dt){
 if(!p.kit?.below||p.at.space!==2){
  if(hall){hall.music.stop(1);hall.pump.stop(.22);hall=null}
  return
 }
 const now=time.now,shop=p.at.x>10
 if(!hall)hall={shop,beat:0,next:now+.67,bench:now+2.36,count:0,bolt:null,
  music:sound(strings,null,{group:'music',gain:0}),pump:sound(mill,null,{gain:0})}
 const h=hall
 if(shop!==h.shop){
  h.shop=shop;h.next=now+1.18;h.bench=now+2.07
  sound(cage,null,{gain:.33,rate:shop?.98:1.13})
  sound(tape.valve,null,{gain:.13,rate:1.28})
 }
 const near=shop?1:Math.max(0,1-Math.hypot(p.at.x-2.35,p.at.z+1.25)/6.8)
 if(shop&&p.shopBolt!=null&&h.bolt!==p.shopBolt){h.bolt=p.shopBolt;h.slot=p.shopSlot??0;h.index=0}
 const elapsed=h.bolt==null?99:now-h.bolt
 const fitting=shop&&elapsed>=0&&elapsed<1.42
 const duck=fitting?.38:1
 $z(h.music.gain+=$adds(((shop?.068:.078)*duck-h.music.gain)*(1-Math.exp(-dt*.85))))
 $z(h.pump.gain+=$adds(((shop?.145:.027+.063*near)*duck-h.pump.gain)*(1-Math.exp(-dt*4))))
 if(fitting){
  while(h.index<fit.length&&elapsed>=fit[h.index][0]){
   const [t,clip,gain,rate]=fit[h.index++]
   if(elapsed-t<.16)sound(clip||test[h.slot],null,{gain,rate:rate*pitch[h.slot]})
  }
  h.next=now+.49;h.bench=now+1.23;return
 }
 if(now>=h.next){
  const i=h.beat
  sound(peen,shop?finn:door,{gain:(shop?.41:.18+.14*near)*(i%3===0?1:.77),rate:(shop?.98:.79)+.046*Math.sin(i*17)})
  h.next=now+beats[i];h.beat=(i+1)%beats.length
 }
 if(now>=h.bench){
  const i=$z(h.count += $adds(1))
  sound(i%3===0?tools:shop?wrench:tape.cloth,shop?nell:pip,{gain:shop?.23:.115,rate:1+.14*Math.cos(i*4)})
  h.bench=now+3.4+1.64*Math.sin(i*9.1)
 }
}

;$run.rule=2;$module("cavernAudio.js",$m,{"game":true});
