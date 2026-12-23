import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./loud.js";$run.rule=3;

import { EAR, FROM, lies } from "./sound.js";
import { GROUPS } from "./start.js";
export const LEVEL = new Float64Array(1);
export function louds(t, group) {
  const f = FROM, e = EAR; let l = 0;
  if (lies(t) && f[0] === e[0]) { const to = GROUPS[group]?.near ?? 1, x = f[4] - e[1], y = f[5] - e[2], z = f[6] - e[3]; l = to / Math.max(to, x || y || z ? Math.sqrt(x * x + y * y + z * z + f[7] * f[7]) : 0); }
  LEVEL[0] = l;
}

;$run.rule=2;$module("sound/loud.js",$m,{});
