import{goneAt as $goneAt,module as $module,on,spawnAt as $spawnAt}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./full.js";$run.rule=3;const $s0=$site("boxes/full.js",12,0),$s1=$site("boxes/full.js",14,1);



import { SHEER } from "../frame/over.js";
import { screened } from "./screened.js";
import { mended } from "./words.js";
export { local, listed, schema, vertexCount, pointerEvents, screenDamage } from "./mid.js";
export const instances = "boxes_full_count";
export const pipeline = { ...SHEER };
export const shader = screened("boxes_full_first", "boxes_inks");
on("draw", () => mended($goneAt($s0, "boxes/full")));
export const of = (t) => t["boxes/full"];
export const stands = (z, first, count) => $spawnAt($s1, { at: [0, 0, 0, z], "boxes/full": { first, count } });

;$run.rule=2;$module("boxes/full.js",$m,{});
