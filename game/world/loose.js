import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./loose.js";$run.rule=3;import {height} from "./land/land.js"
import {sound} from "./sound/sound.js"
import {tape} from "./recordings.js"
export const schema={x:'f32',y:'f32',z:'f32',dx:'f32',dz:'f32',yaw:'f32',start:'time',duration:'f32',rest:'bool'}
export function step(t){
 const s=t.loose
 if(s.rest)return
 const age=Math.max(0,time.now-s.start),u=Math.min(1,age/s.duration),bounce=Math.max(0,Math.min(1,(age-s.duration)/.21))
 const f=.88*u+.12*bounce,x=s.x+s.dx*f,z=s.z+s.dz*f
 const ground=height(1,x,z)-.035
 t.at.x=x;t.at.z=z;t.at.y=Math.max(ground,s.y+(ground-s.y)*u+4.9*s.duration*s.duration*u*(1-u))+.42*bounce*(1-bounce)
 t.rotation.y=s.yaw+Math.sign(s.dx)*.16*f
 if(u===1&&!t.clink){t.clink=true;sound(tape.seat,t,{rate:1.1+s.duration,gain:.21});sound(tape.sand,t,{gain:.3})}
 if(bounce===1)s.rest=true
}

;$run.rule=2;$module("loose.js",$m,{"step":"each","game":true});
