import{module as $module,on}from"../../../spawn/core/world.mjs";import{detail,gpu}from"../../../spawn/draw/gpu.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./calm.js";$run.rule=3;

import { shortLine } from "../light/now.js";





let lit = false, calm = 0, asks = 20000, drew = 0, was = 0;
on("draw", () => {
  if (gpu.benchmark <= shortLine()) return "rest";
  const at = performance.now(), by = at - drew; calm = Math.max(0, Math.min(lit ? 8000 : asks, calm + (by > (was > 30 ? 40 : 30) ? -4 * Math.min(100, by) : by))); drew = at; was = by;
  if (lit ? calm === 0 || detail <= 0.25 : calm === asks && detail > 0.5) { if (lit) asks *= 4; lit = !lit; }
});

export const bare = () => (lit ? Infinity : shortLine());
export const passes = [{ label: "surfaces lit", shader: "fragment", target: ["scene", "depth"], plainer: "lit", slower: shortLine, quicker: bare }];

;$run.rule=2;$module("frame/calm.js",$m,{});
