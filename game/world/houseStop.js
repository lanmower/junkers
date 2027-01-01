import{module as $module,nearAt as $nearAt}from"../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../spawn/core/run.mjs";import*as $m from"./houseStop.js";$run.rule=3;const $s0=$site("houseStop.js",9,0);

function gap(x,z){
 const u=Math.abs(x)-4.42,v=Math.abs(z-.73)-3.71
 return Math.hypot(Math.max(0,u),Math.max(0,v))+Math.min(0,Math.max(u,v))
}
export function houseSweep(t,range=28){
 const walls=[]
 for(const h of $nearAt($s0, t.at,range,'wreck'))if(h.wreck.kind===22||h.wreck.kind===23)walls.push({x:h.at.x,z:h.at.z,c:Math.cos(h.rotation.y),s:Math.sin(h.rotation.y),scale:h.size.x})
 if(!walls.length)return null
 const radius=t.trike?1.21:t.bike?.52:[4.55,3.52,5.92,5.08][t.drive.model]
 return (x,z,dx,dz)=>{
  for(const h of walls){
   const X=x-h.x,Z=z-h.z,u=(X*h.c-Z*h.s)/h.scale,v=(X*h.s+Z*h.c)/h.scale
   const start=gap(u,v),end=gap(u+(dx*h.c-dz*h.s)/h.scale,v+(dx*h.s+dz*h.c)/h.scale)
   if(end*h.scale<radius&&end<start-1e-8)return true
  }
  return false
 }
}

;$run.rule=2;$module("houseStop.js",$m,{"game":true});
