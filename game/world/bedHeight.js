import{module as $module,time}from"../../spawn/core/world.mjs";import{run as $run}from"../../spawn/core/run.mjs";import*as $m from"./bedHeight.js";$run.rule=3;import {height} from "./land/land.js"


export function bedHeight(t){
 const p=t.at,x=p.x,z=p.z,old=t.bedSample
 if(old&&old.x===x&&old.z===z&&old.sample===height&&time.now<old.until&&time.now>=old.at)return old.y
 const y=height(1,x,z)
 t.bedSample={x,z,sample:height,y,at:time.now,until:time.now+5+Math.abs(x*13.1-z*17.3)%4}
 return y
}

;$run.rule=2;$module("bedHeight.js",$m,{"game":true});
