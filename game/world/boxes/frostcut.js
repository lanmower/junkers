import{goneAt as $goneAt,module as $module,on,spawnAt as $spawnAt}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./frostcut.js";$run.rule=3;const $s0=$site("boxes/frostcut.js",9,0),$s1=$site("boxes/frostcut.js",11,1);
import { SHEER } from "../frame/over.js";
import { drawn } from "./frost.js";
import { mended } from "./words.js";
export { local, listed, schema, vertexCount, pointerEvents } from "./mid.js";
export const instances = "boxes_frostcut_count";
export const pipeline = SHEER;
export const shader = drawn("boxes_frostcut_first", "boxes_shape");
on("draw", () => mended($goneAt($s0, "boxes/frostcut")));
export const of = (t) => t["boxes/frostcut"];
export const stands = (z, first, count) => $spawnAt($s1, { at: [0, 0, 0, z], "boxes/frostcut": { first, count } });

;$run.rule=2;$module("boxes/frostcut.js",$m,{});
