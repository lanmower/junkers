import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./law.js";$run.rule=3;handEnd.wgsl=`fn handEnd(a: f32, b: f32, middle: f32, fist: f32) -> f32 {
  let u: f32 = min(1.0, max(0.0, ((a - 0.6) / 0.4)));
  let s: f32 = ((u * u) * (3.0 - (2.0 * u)));
  return (b * ((0.6666666666666666 * middle) + ((fist - (0.6666666666666666 * middle)) * s)));
}`;handAside.wgsl=`fn handAside(a: f32, open: f32, shut: f32) -> f32 {
  let u: f32 = min(1.0, max(0.0, ((a - 0.2) / 0.8)));
  return (open + ((((shut - open) * u) * u) * (3.0 - (2.0 * u))));
}`;handRoad.wgsl=`fn handRoad(x: f32) -> vec4f {
  let a: f32 = min(1.0, max(0.0, (x / 0.25)));
  let b: f32 = min(1.0, max(0.0, ((x - 0.25) / 0.35)));
  let c: f32 = min(1.0, max(0.0, ((x - 0.6) / 0.4)));
  return vec4f((1.0 - a), (a - b), (b - c), c);
}`;

export const HAND_END = 2 / 3, HAND_EARLY = 0.6, HAND_SIDE = 0.2;

export function handEnd(a, b, middle, fist) { const u = Math.min(1, Math.max(0, (a - HAND_EARLY) / (1 - HAND_EARLY))), s = u * u * (3 - 2 * u); return b * (HAND_END * middle + (fist - HAND_END * middle) * s); }

export function handAside(a, open, shut) { const u = Math.min(1, Math.max(0, (a - HAND_SIDE) / (1 - HAND_SIDE))); return open + (shut - open) * u * u * (3 - 2 * u); }

export const HAND_EASE = 0.25, HAND_WIDE = 0.6;
export function handRoad(x) { const a = Math.min(1, Math.max(0, x / HAND_EASE)), b = Math.min(1, Math.max(0, (x - HAND_EASE) / (HAND_WIDE - HAND_EASE))), c = Math.min(1, Math.max(0, (x - HAND_WIDE) / (1 - HAND_WIDE))); return [1 - a, a - b, b - c, c]; }

;$run.rule=2;$module("hands/law.js",$m,{});
