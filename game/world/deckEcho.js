import{module as $module,spawnAt as $spawnAt,time}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./deckEcho.js";$run.rule=3;const $s0=$site("deckEcho.js",24,0);import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"


export const schema={rig:'thing',start:'time',mode:'u8',grade:'u8'}
const wind='cdn/sfx-fast-ratcheting-hand-winch-straining-steel-cable-groans-two-seconds.mp3'
const rip='cdn/sfx-short-sharp-metal-rip-snapped-rivets-and-heavy-clank.mp3'
const ring='cdn/sfx-one-deep-resonant-bronze-diving-bell-strike-decays-two-seconds.mp3'
const knock='cdn/sfx-single-clear-metallic-knock-on-hollow-brass-pipe-with-bright-ringing-decay.mp3'
const hose='cdn/sfx-pressure-valve-opens-water-gurgles-through-metal-pipe-one-second.mp3'
export function step(e){
 const q=e.deckEcho,t=q.rig,now=time.now,a=now-q.start
 if(!t?.drive||a<0)return
 const b=t.at,o=e.at
 const cue=(n,when,file,pos,gain,rate)=>{
  if(a<when||(e.heardDeck&n))return
  e.heardDeck=(e.heardDeck||0)|n
  if(a-when<.55)sound(file,pos,{gain,rate})
 }
 if(q.mode===7){
  cue(1,.19,wind,t,1,.94);cue(2,1.48,rip,e,1.35,.87);cue(4,2.69,tape.load,t,.95,.73)
  if(a<.44||a>2.81||t.drive.deck!==7)return
  let v=e.freeBarrel
  if(!v)v=e.freeBarrel=$spawnAt($s0, {at:[1,o.x,o.y,o.z],rotation:[0,0,0],size:[5,3.2,5],color:[.625,0,0],impostor:1,livery:t.drive.model,rivets:{cells:6400},plateAngle:0,ends:q.start+2.82})
  const u=Math.min(1,Math.max(0,(a-1.48)/1.28)),k=.5-.5*Math.cos(u*Math.PI)
  v.at.x=o.x+(b.x-o.x)*k;v.at.z=o.z+(b.z-o.z)*k
  v.at.y=o.y+(b.y+3.2-o.y)*k+1.7*Math.sin(u*Math.PI)+.05*Math.sin(a*54)*(1-k)
  v.rotation.y=Math.atan2(b.x-o.x,b.z-o.z);v.rotation.z=.42+4.8*k;v.rotation.x=.65+.34*Math.sin(a*7)
 }else if(q.mode===8){
  cue(1,.38,tape.load,t,.95,.64);cue(2,.49,ring,t,.76,1.12)
  if(!q.grade)return
  
  
  const d=Math.hypot(o.x-b.x,o.z-b.z),f=Math.min(1,13/Math.max(.01,d))
  const at=[1,b.x+(o.x-b.x)*f,b.y+1,b.z+(o.z-b.z)*f]
  for(let i=0;i<q.grade;i++)cue(4<<i,1.02+d*.006+i*.42,knock,at,1.35-i*.15,1.4-.21*q.grade+.06*i)
 }else if(q.mode===9){cue(1,.06,tape.valve,t,.68,1.22);cue(2,.26,q.grade?tape.seat:tape.scrub,e,.8,1.2)}
 else if(q.mode===10)cue(1,.29,hose,e,.95,1)
 else {cue(1,.36,tape.crunch,e,1.1,.64);cue(2,.85,tape.shale,e,1,.83);cue(4,1.15,knock,e,1,1.27)}
}

;$run.rule=2;$module("deckEcho.js",$m,{"step":"each","game":true});
