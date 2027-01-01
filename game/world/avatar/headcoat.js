import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./headcoat.js";$run.rule=3;
import * as head from "./head.js";
export { attributes, lods, detailRange } from "./head.js";
export const pipeline = { ...head.pipeline }, ahead = head.ahead;
export { tables } from "./made.js";
export const schema = {};
export const local = true;
export const listed = [];
export const stands = true;
export const mesh = (m, lod, thing) => { const a = thing.avatar; return a === undefined || a.paint === 0 || (!a.home && a.cells === 128) ? (m.none?.(), 0) : head.headed(m, lod, a.headed || a.drawn, a.home, a.home && a.head, a.cells, () => a.drawn); };
export const shader = head.coat;

;$run.rule=2;$module("avatar/headcoat.js",$m,{});
