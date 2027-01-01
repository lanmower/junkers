import{changedAt as $changedAt,destroy,goneAt as $goneAt,module as $module,on,spawnAt as $spawnAt}from"../../../spawn/core/world.mjs";import{mainCamera}from"../../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./planes.js";$run.rule=3;const $s0=$site("boxes/planes.js",7,0),$s1=$site("boxes/planes.js",7,1),$s2=$site("boxes/planes.js",7,2),$s3=$site("boxes/planes.js",8,3),$s4=$site("boxes/planes.js",9,4),$s5=$site("boxes/planes.js",20,5);
import "./plane.js";
import { mended } from "./words.js";

const WENT = new Set(); let near = null; export const looks = (f) => { near = f; };
on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  let all = false; for (const t of $changedAt($s0, 0, "at", "camera")) all ||= t === mainCamera; for (const t of $changedAt($s1, "size", "camera")) all ||= t === mainCamera; for (const t of $changedAt($s2, "view", "camera")) all ||= t === mainCamera;
  for (const x of $changedAt($s3, 0, "at", "boxes/plane")) if (!all) WENT.add(x["boxes/plane"].on);
  mended($goneAt($s4, "boxes/plane"));
  $run.rule=2;if (all) near?.(); else if (WENT.size !== 0) { near?.(WENT); WENT.clear(); } return "loop";
}finally{$run.rule=$r;$run.thing=$t}});
export const ends = (p) => { if (p.thing?.["boxes/plane"]) destroy(p.thing); };
export function says(p, first, count) {
  const q = p.thing?.["boxes/plane"], { on, how, deep } = p;
  if (q !== undefined) {
    if (first !== q.first) q.first = first;
    if (count !== q.count) q.count = count;
    if (how !== q.how) q.how = how;
    if (deep !== q.deep) q.deep = deep;
  } else if (count) p.thing = $spawnAt($s5, { at: [on, 0, 0, 0], size: [1, 1, 0], "boxes/plane": { on, first, count, how, deep } });
}

;$run.rule=2;$module("boxes/planes.js",$m,{});
