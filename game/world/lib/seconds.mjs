import{gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./seconds.mjs";$run.rule=3;




import { eye, focusPlace, seconds } from "./eye.mjs";
const HELD = 16, AHEAD = HELD / 2, slots = [], least = new Float64Array(1), SEEN = new Float64Array(6);

const turns = (o, w) => { if (w === null) return; const over = w[0] * SEEN[o] + w[1] * SEEN[o + 1] + w[2] * SEEN[o + 2] + w[3], sq = w[0] ** 2 + w[1] ** 2 + w[2] ** 2; if (over < 0 && sq > 0) for (let k = 0, n = (2 * over) / sq; k < 3; k++) SEEN[o + k] -= n * w[k]; };
const off = (o, f) => Math.max((SEEN[o] - f[1]) ** 2 + (SEEN[o + 2] - f[3]) ** 2, ((SEEN[o + 1] - f[2]) / 3) ** 2);
export function stands() {const $r=$run.rule,$t=$run.thing;try{
  const cameras = gpu.cameras;
  if (cameras.length + seconds.length === 0) return;
  $run.rule=2;for (let i = 0; i < cameras.length; i++) {
    const c = cameras[i], space = c.space, fov = c.fov, rx = c.rotation[0], ry = c.rotation[1];
    if (fov < 0) continue; 
    const k = Math.cos(rx), far = fov > 0 ? AHEAD : c.size[2] / 2; SEEN.set(c.at); SEEN[3] = c.at[0] - k * Math.sin(ry) * far; SEEN[4] = c.at[1] + Math.sin(rx) * far; SEEN[5] = c.at[2] - k * Math.cos(ry) * far; turns(0, c.clip); turns(3, c.clip);
    let to = null, free = null; least[0] = HELD * HELD;
    for (let j = 0; j < slots.length; j++) {
      const s = slots[j], f = s.focus;
      if (s.met === 0) free ??= s;
      else if (f[0] === space) { const d = off(3, f); if (d < least[0]) { least[0] = d; to = s; } }
    }
    
    if (space === eye.space && Math.min(off(3, focusPlace), fov > 0 ? off(0, focusPlace) : Infinity) < (to === null ? HELD * HELD : AHEAD * AHEAD)) continue;
    if (to !== null && to.met === 2) continue;
    if ((to ??= free) === null) slots.push((to = { n: slots.length + 1, space: 0, x: 0, y: 0, z: 0, focus: new Float64Array(4), met: 0 }));
    to.met = 2; to.space = to.focus[0] = space; to.x = c.at[0]; to.y = c.at[1]; to.z = c.at[2]; to.focus[1] = SEEN[3]; to.focus[2] = SEEN[4]; to.focus[3] = SEEN[5];
  }
  let n = 0;
  for (let k = 0; k < slots.length; k++) { const o = slots[k]; if (o.met === 2) seconds[n++] = o; o.met >>= 1; }
  seconds.length = n;;$run.rule=$r;
}finally{$run.rule=$r;$run.thing=$t}}

;$run.rule=2;$module("lib/seconds.mjs",$m,{});
