import{changedAt as $changedAt,destroy,goneAt as $goneAt,module as $module,on,spawnAt as $spawnAt}from"../../../spawn/core/world.mjs";import{mainCamera}from"../../../spawn/draw/gpu.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./planes.js";$run.rule=3;const $s0=$site("boxes/planes.js",9,0),$s1=$site("boxes/planes.js",9,1),$s2=$site("boxes/planes.js",9,2),$s3=$site("boxes/planes.js",10,3),$s4=$site("boxes/planes.js",10,4),$s5=$site("boxes/planes.js",11,5),$s6=$site("boxes/planes.js",11,6),$s7=$site("boxes/planes.js",21,7),$s8=$site("boxes/planes.js",21,8);
import { pipeline as PLANE } from "./plane.js";
import { mended } from "./words.js";
import "./planemid.js";
export const ran = () => PLANE.ran === true;

const WENT = new Set(); let near = null; export const looks = (f) => { near = f; };
on("draw", () => {const $r=$run.rule,$t=$run.thing;try{
  let all = false; for (const t of $changedAt($s0, 0, "at", "camera")) all ||= t === mainCamera; for (const t of $changedAt($s1, "size", "camera")) all ||= t === mainCamera; for (const t of $changedAt($s2, "view", "camera")) all ||= t === mainCamera;
  for (const x of $changedAt($s3, 0, "at", "boxes/planemid")) if (!all) WENT.add(x["boxes/planemid"].on); for (const x of $changedAt($s4, 0, "at", "boxes/plane")) if (!all) WENT.add(x["boxes/plane"].on);
  mended($goneAt($s5, "boxes/planemid")); mended($goneAt($s6, "boxes/plane"));
  $run.rule=2;if (all) near?.(); else if (WENT.size !== 0) { near?.(WENT); WENT.clear(); } return "loop";
}finally{$run.rule=$r;$run.thing=$t}});
export function says(p, first, n, asks) {
  const t = p.on, how = p.how, deep = p.deep;
  for (let part = 0; part < 2; part++) {
    
    const x = p.things[part], q = x === null ? undefined : part === 0 ? x["boxes/planemid"] : x["boxes/plane"], count = part === p.part ? n : 0;
    if (part < p.part) { if (q !== undefined) destroy(x); p.things[part] = null; }
    else if (q !== undefined) { if (q.first !== first) q.first = first; if (q.count !== count) q.count = count; if (q.how !== how) q.how = how; if (q.deep !== deep) q.deep = deep; }
    else if (count || part & asks) p.things[part] = part === 0 ? $spawnAt($s7, { at: [t, 0, 0, 0], size: [1, 1, 0], "boxes/planemid": { on: t, first, count, how, deep } }) : $spawnAt($s8, { at: [t, 0, 0, 0], size: [1, 1, 0], "boxes/plane": { on: t, first, count, how, deep } });
  }
}

;$run.rule=2;$module("boxes/planes.js",$m,{});
