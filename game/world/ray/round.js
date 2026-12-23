import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./round.js";$run.rule=3;





import { FORE, fore } from "./fore.js";
export const ROUND = { x: 0, z: 0, lo: 0, hi: 0, r: 0, ux: 0, uz: 0, flat: false, d: 0, most: 0, nx: 0, nz: 0, met: false, in: false, loose: false, sinks: false, deep: 0 };
export function ahead(x, z, r) { FORE[0] = x; FORE[1] = z; FORE[2] = r; return fore(ROUND); }

;$run.rule=2;$module("ray/round.js",$m,{});
