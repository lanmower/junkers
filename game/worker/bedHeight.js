import{time}from"../../spawn/device/worker.mjs";import {height} from "./land/land.js"


export function bedHeight(t){
 const p=t.at,x=p.x,z=p.z,old=t.bedSample
 if(old&&old.x===x&&old.z===z&&old.sample===height&&time.now<old.until&&time.now>=old.at)return old.y
 const y=height(1,x,z)
 t.bedSample={x,z,sample:height,y,at:time.now,until:time.now+5+Math.abs(x*13.1-z*17.3)%4}
 return y
}
