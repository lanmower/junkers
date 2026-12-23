import{mainCamera}from"../../spawn/draw/gpu.mjs";import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./fitter.js";$run.rule=3;import {pose} from "./motion/motion.js"
export const schema='u8'
export function step(t){const $r=$run.rule,$t=$run.thing;try{
 const side=t.fitter===1?1:-1,cam=mainCamera?.at
 if(!cam||cam.space!==2||cam.x<10)return
 const p=mainCamera?.eye?.own,age=time.now-(p?.shopBolt??-4)
 const busy=age>=0&&age<1.25
 const phase=busy?Math.sin(age*19):Math.sin(time.now*2.1+side)
 const swing=busy?.86+.18*phase:.41+.13*phase
 $run.rule=2;pose(t,'chest',-.18*swing,.16*side*swing,0,.95,true)
 pose(t,'head',-.17-.18*swing,.13*phase,0,.95,true)
 pose(t,'leftUpperArm',-.92*swing,.1,-.23,.95,true)
 pose(t,'rightUpperArm',-.83*swing,-.14,.24,.94,true)
 pose(t,'leftLowerArm',-.94*swing,0,0,.97,true)
 pose(t,'rightLowerArm',-.39-.76*swing,0,0,.95,true);$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("fitter.js",$m,{"step":"each","game":true});
