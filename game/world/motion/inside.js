import{module as $module,on}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./inside.js";$run.rule=3;

import { slept, stoodIn } from "../lib/inside.mjs";
import { eye } from "../lib/eye.mjs";


const out = [], said = new Set(), left = new Set(), ends = (t) => { left.delete(t); const b = t["motion/body"]; if (b) b.stood = 0; sees(t); };

export const sees = (t) => { if (said.delete(t) && t["camera/inside"]) t["camera/inside"] = false; };

export const enters = (t) => {const $r=$run.rule,$t=$run.thing;try{ if (!t["motion/body"]) return; if (!out.includes(t)) out.push(t); $run.rule=2;if (!t["camera/inside"]) { said.add(t); t["camera/inside"] = !eye.headless?.(t); };$run.rule=$r; t["motion/body"].stood = 1; }finally{$run.rule=$r;$run.thing=$t}};

export const stands = (t) => out.includes(t);
$run.rule=2;const stood = (eye.stood = on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  $run.rule=2;const all = stoodIn(stood.news);
  for (let i = out.length; i-- > 0; ) {
    const t = out[i];
    if (t["motion/body"]?.stood) { if (all[i] === t || all.includes(t)) { left.delete(t); continue; } if (!left.has(t)) { left.add(t); continue; } }
    ends(t); out[i] = out[out.length - 1]; out.pop();
  }
  if (out.length - left.size !== all.length) for (let i = 0; i < all.length; i++) if (out[i] !== all[i] && !out.includes(all[i])) enters(all[i]);
  return left.size !== 0 ? undefined : (slept && stood.wait) || "pace";
}finally{$run.rule=$r;$run.thing=$t}}, "lib/inside.mjs"));;$run.rule=3;
on("end", () => { while (out.length) ends(out.pop()); });

;$run.rule=2;$module("motion/inside.js",$m,{});
