import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./strange.js";$run.rule=3;avatarStrange.wgsl=`fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarStrange(own: vec3f) -> f32 {
  return max((1.0 - smooth__1yus4sk(0.07, 0.2, (own[1] / max(max(own[0], own[2]), 0.001)))), (1.0 - smooth__1yus4sk(0.55, 0.85, (own[0] / max(max(own[1], own[2]), 0.001)))));
}`;import { smooth } from "./person.js";


export function avatarStrange(own) { return Math.max(1 - smooth(0.07, 0.2, own[1] / Math.max(Math.max(own[0], own[2]), 1.0e-3)), 1 - smooth(0.55, 0.85, own[0] / Math.max(Math.max(own[1], own[2]), 1.0e-3))); }

export const STRANGE = (own) => `avatarStrange(${own})`;

;$run.rule=2;$module("avatar/strange.js",$m,{});
