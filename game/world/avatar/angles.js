import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./angles.js";$run.rule=3;
const e = [0, 0, 0];
export const euler = (q) => { const x = -q[0], y = q[1], z = -q[2], w = q[3], s = 2 * (x * w - y * z); e[0] = Math.asin(Math.max(-1, Math.min(1, s))); e[1] = Math.atan2(2 * (x * z + y * w), 1 - 2 * (x * x + y * y)); e[2] = Math.atan2(2 * (x * y + z * w), 1 - 2 * (x * x + z * z)); return e; };

;$run.rule=2;$module("avatar/angles.js",$m,{});
