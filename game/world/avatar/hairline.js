import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hairline.js";$run.rule=3;avatarScalp.wgsl=`fn avatarHairIn_3u8utb(x: f32, y: f32, z: f32) -> f32 {
  let round_: f32 = (atan2(abs(x), z) * 57.29578);
  let up: f32 = (atan2(y, length(vec2f(x, z))) * 57.29578);
  let line: f32 = avatarHairAt_zm5h52(round_);
  let steep: f32 = ((avatarHairAt_zm5h52((round_ + 2.0)) - line) / 2.0);
  let over: f32 = (up - line);
  return max((over / sqrt((1.0 + (steep * steep)))), (over - 12.0));
}
fn avatarHairAt_zm5h52(round_: f32) -> f32 {
  return (((((35.0 - (3.0 * smooth__1yus4sk(22.0, 40.0, round_))) - (25.0 * smooth__1yus4sk(32.0, 60.0, round_))) - (26.0 * smooth__1yus4sk(67.0, 86.0, round_))) + (20.0 * smooth__1yus4sk(85.0, 91.0, round_))) - (54.5 * smooth__1yus4sk(88.0, 176.0, round_)));
}
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn mix__1mm36jn(a: f32, b: f32, t: f32) -> f32 {
  return (a + ((b - a) * t));
}
fn avatarScalp(x: f32, y: f32, z: f32, cut: f32, hairs: f32, dots: f32) -> f32 {
  let deep: f32 = avatarHairIn_3u8utb(x, y, z);
  let round_: f32 = (atan2(abs(x), z) * 57.29578);
  let up: f32 = (atan2(y, length(vec2f(x, z))) * 57.29578);
  let from_: f32 = mix__1mm36jn((-5.8), (-5.1), hairs);
  let grown: f32 = smooth__1yus4sk(from_, (from_ + 10.0), deep);
  let behind: f32 = smooth__1yus4sk(100.0, 150.0, round_);
  let low: f32 = mix__1mm36jn((-9.0), (-34.0), behind);
  let side: f32 = smooth__1yus4sk(40.0, 62.0, round_);
  let left: f32 = clamp__1izd6cj(((up - low) / mix__1mm36jn(38.0, 48.0, behind)), 0.0, 1.0);
  let faded: f32 = smooth__1yus4sk(0.0, 1.0, (left + (((0.5 * (dots - 0.5)) * (1.0 - left)) * smooth__1yus4sk(0.0, 0.12, left))));
  let burn: f32 = ((smooth__1yus4sk(64.0, 72.0, round_) * (1.0 - smooth__1yus4sk(90.0, 96.0, round_))) * (1.0 - smooth__1yus4sk((-20.0), 14.0, up)));
  return (((grown * grown) * (1.0 - (0.85 * burn))) * mix__1mm36jn(1.0, (0.94 * faded), (cut * side)));
}`;

import { clamp, mix, smooth } from "./person.js";

export function avatarHairAt(round) { return 35 - 3 * smooth(22, 40, round) - 25 * smooth(32, 60, round) - 26 * smooth(67, 86, round) + 20 * smooth(85, 91, round) - 54.5 * smooth(88, 176, round); }

export function avatarHairIn(x, y, z) { const round = Math.atan2(Math.abs(x), z) * 57.29578, up = Math.atan2(y, Math.hypot(x, z)) * 57.29578, line = avatarHairAt(round), steep = (avatarHairAt(round + 2) - line) / 2, over = up - line; return Math.max(over / Math.sqrt(1 + steep * steep), over - 12); }

export function avatarScalp(x, y, z, cut, hairs, dots) {
  const deep = avatarHairIn(x, y, z), round = Math.atan2(Math.abs(x), z) * 57.29578, up = Math.atan2(y, Math.hypot(x, z)) * 57.29578, from = mix(-5.8, -5.1, hairs), grown = smooth(from, from + 10, deep), behind = smooth(100, 150, round), low = mix(-9, -34, behind), side = smooth(40, 62, round), left = clamp((up - low) / mix(38, 48, behind), 0, 1), faded = smooth(0, 1, left + 0.5 * (dots - 0.5) * (1 - left) * smooth(0, 0.12, left));
  
  
  const burn = smooth(64, 72, round) * (1 - smooth(90, 96, round)) * (1 - smooth(-20, 14, up));
  return grown * grown * (1 - 0.85 * burn) * mix(1, 0.94 * faded, cut * side);
}

;$run.rule=2;$module("avatar/hairline.js",$m,{});
