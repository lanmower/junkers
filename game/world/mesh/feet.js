import{parts}from"../../../spawn/draw/gpu.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./feet.js";$run.rule=3;

export function feet(t) {
  if (t.size === undefined) return 0;
  const ps = parts(t);
  for (let k = 0; k < ps.length; k++) if (ps[k].model !== undefined) return 0;
  return t.size.y / 2;
}

;$run.rule=2;$module("mesh/feet.js",$m,{});
