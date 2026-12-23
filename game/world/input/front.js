import{page,pointer}from"../../../spawn/device/device.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./front.js";$run.rule=3;



export function drawn(ray) {const $r=$run.rule,$t=$run.thing;try{
  const at = pointer.at, x = ray[4], y = ray[5], z = ray[6];
  $run.rule=2;if (at === null || at === undefined) { ray[7] = page.picked() ? Infinity : -Infinity; return null; }
  
  
  ray[7] = at.space !== ray[0] ? -Infinity : ((((at.x - ray[1]) * x + (at.y - ray[2]) * y + (at.z - ray[3]) * z) / (x * x + y * y + z * z)) * 1025) / 1024;
  return pointer.thing;
}finally{$run.rule=$r;$run.thing=$t}}

export function nth(t, seen) { let n = 0; for (let p = seen; p !== null && p !== undefined; p = p.at?.parent) { if (p === t) return n; n++; } return Infinity; }

;$run.rule=2;$module("input/front.js",$m,{});
