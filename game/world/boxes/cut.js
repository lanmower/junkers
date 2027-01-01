import{goneAt as $goneAt,module as $module,on,spawnAt as $spawnAt}from"../../../spawn/core/world.mjs";import{run as $run,site as $site}from"../../../spawn/core/run.mjs";import*as $m from"./cut.js";$run.rule=3;const $s0=$site("boxes/cut.js",9,0),$s1=$site("boxes/cut.js",11,1);
import { SHEER } from "../frame/over.js";
import { screened } from "./screened.js";
import { mended } from "./words.js";
export { local, listed, schema, vertexCount, pointerEvents, screenDamage } from "./mid.js";
export const instances = "boxes_cut_count";
export const pipeline = { ...SHEER };
export const shader = screened("boxes_cut_first", "boxes_inks_cut");
on("draw", () => mended($goneAt($s0, "boxes/cut")));
export const of = (t) => t["boxes/cut"];
export const stands = (z, first, count) => $spawnAt($s1, { at: [0, 0, 0, z], "boxes/cut": { first, count } });

;$run.rule=2;$module("boxes/cut.js",$m,{});
