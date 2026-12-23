import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./ease.js";$run.rule=3;avatarEase.wgsl=`fn avatarEase(ease: f32, heft: f32) -> vec4f {
  let bow: f32 = (ease * (1.0 - heft));
  return vec4f(((0.022 * ease) * (1.0 - (0.5 * heft))), ((-0.055) * bow), (0.13 * bow), ((-0.05) * bow));
}`;avatarEaseHand.wgsl=`fn avatarEaseHand(ease: f32, heft: f32) -> vec3f {
  let e: f32 = (ease * (1.0 - (0.5 * heft)));
  return vec3f((0.11 * e), ((-0.035) * e), (0.1 * e));
}`;avatarStands.wgsl=`fn avatarStands(live: f32, heft: f32, small: f32, bone: f32, she: f32, he: f32) -> vec2f {
  return vec2f((((((0.04 * live) + (0.06 * heft)) - (0.12 * small)) - (0.16 * bone)) + ((0.006 * she) - (0.006 * he))), ((((((-0.045) * live) + (0.12 * heft)) + (0.1 * small)) + (0.34 * bone)) - (0.01 * she)));
}`;avatarOut.wgsl=`fn avatarOut(x: f32, side: f32) -> f32 {
  let d: f32 = (x - side);
  return (0.5 * ((x + side) + sqrt(((d * d) + 0.0004))));
}`;avatarDown.wgsl=`fn avatarDown(x: f32, y: f32, out: f32) -> f32 {
  return (-sqrt(max((((y * y) + (x * x)) - (out * out)), 0.04)));
}`;avatarRound.wgsl=`fn avatarRound(wide: f32, side: f32, t: f32) -> f32 {
  return (((side + wide) * sqrt(max((1.0 - (t * t)), 0.0))) - wide);
}`;avatarRests.wgsl=`fn avatarRests(wide: f32, side: f32, deep: f32, y: f32, z: f32, bow: f32) -> vec3f {
  let n: f32 = ((wide + 0.11) / (side + wide));
  let need: f32 = sqrt(max((1.0 - (n * n)), 0.0));
  let s: f32 = min(1.0, max(0.0, (((need * deep) - 0.309) / 0.07400000000000001)));
  let t: f32 = (need * (1.0 - ((s * s) * (3.0 - (2.0 * s)))));
  return vec3f(t, (y - 0.012), max(z, (((t * deep) - (y * sin(bow))) / cos(bow))));
}`;


export { avatarFoot, avatarLists, avatarOwnHand } from "./leans.js";

export function avatarEase(ease, heft) {
  const bow = ease * (1 - heft);
  return [0.022 * ease * (1 - 0.5 * heft), -0.055 * bow, 0.13 * bow, -0.05 * bow];
}

export function avatarEaseHand(ease, heft) {
  const e = ease * (1 - 0.5 * heft);
  return [0.11 * e, -0.035 * e, 0.1 * e];
}

export function avatarStands(live, heft, small, bone, she, he) {
  return [0.04 * live + 0.06 * heft - 0.12 * small - 0.16 * bone + (0.006 * she - 0.006 * he), -0.045 * live + 0.12 * heft + 0.1 * small + 0.34 * bone - 0.01 * she];
}

export function avatarOut(x, side) {
  const d = x - side;
  return 0.5 * (x + side + Math.sqrt(d * d + 0.0004));
}
export function avatarDown(x, y, out) {
  return -Math.sqrt(Math.max(y * y + x * x - out * out, 0.04));
}




const CLEAR = 0.11, REACH = [0.309, 0.383];


export function avatarRound(wide, side, t) {
  return (side + wide) * Math.sqrt(Math.max(1 - t * t, 0)) - wide;
}


export function avatarRests(wide, side, deep, y, z, bow) {
  const n = (wide + CLEAR) / (side + wide), need = Math.sqrt(Math.max(1 - n * n, 0)), s = Math.min(1, Math.max(0, (need * deep - REACH[0]) / (REACH[1] - REACH[0]))), t = need * (1 - s * s * (3 - 2 * s));
  return [t, y - 0.012, Math.max(z, (t * deep - y * Math.sin(bow)) / Math.cos(bow))];
}

;$run.rule=2;$module("avatar/ease.js",$m,{});
