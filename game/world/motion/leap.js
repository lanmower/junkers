import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./leap.js";$run.rule=3;motionLeap.wgsl=`fn motionLeap(dt: f32) -> f32 {
  return (1.0 + (150.0 * dt));
}`;
export function motionLeap(dt) { return 1 + 150 * dt; }

;$run.rule=2;$module("motion/leap.js",$m,{});
