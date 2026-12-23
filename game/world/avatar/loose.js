import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./loose.js";$run.rule=3;looseBend.wgsl=`fn looseBend(j: f32, c: f32) -> f32 {
  return select(select((c * (1.2 - (0.6 * c))), (1.7 * c), (j < 1.5)), (1.5 * c), (j < 0.5));
}`;loosePast.wgsl=`fn loosePast(c: f32) -> f32 {
  let t: f32 = min(1.0, max(0.0, ((c - 0.5) / 0.5)));
  return ((t * t) * (3.0 - (2.0 * t)));
}`;

export const LIES = [[[-0.311, -0.325, 0.162], [-0.179, -0.402, -0.035], [-0.092, -0.166, 0.031]], [[-0.006, 0.223, 0.149], [0.013, 0.081, 0.055], [0.036, 0.048, -0.032]]];

export function looseBend(j, c) { return j < 0.5 ? 1.5 * c : j < 1.5 ? 1.7 * c : c * (1.2 - 0.6 * c); }
export function loosePast(c) { const t = Math.min(1, Math.max(0, (c - 0.5) / 0.5)); return t * t * (3 - 2 * t); }

;$run.rule=2;$module("avatar/loose.js",$m,{});
