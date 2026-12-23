import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./herleans.js";$run.rule=3;avatarHerHeel.wgsl=`fn avatarHerHeel(knee: f32) -> f32 {
  return max((-knee), 0.0);
}`;avatarHerWalk.wgsl=`const list_1bhw9wl: vec4f = vec4f(1.2, (-0.55), (-0.02), 0.0);
const list_5x20y9: vec4f = vec4f(0.3, 0.25, 0.01, 0.6);
const list_tsa9l5: vec4f = vec4f(2.2, (-0.05), 0.13, 0.0);
fn avatarHerWalk(own: f32) -> vec4f {
  let k: f32 = floor(((own * 127.5) + 0.25));
  let walk: f32 = (k - (3.0 * floor((k / 3.0))));
  return select(select(list_1bhw9wl, list_5x20y9, (walk < 1.5)), list_tsa9l5, (walk < 0.5));
}`;

import { HERO, avatarHerLeans, avatarHerWay } from "./stances.js";
export { avatarHerLeans };

export function avatarHerHeel(knee) {
  return Math.max(-knee, 0);
}


export function avatarHerWalk(own) {
  const k = Math.floor(own * 127.5 + 0.25), walk = k - 3 * Math.floor(k / 3);
  return walk < 0.5 ? [2.2, -0.05, 0.13, 0] : walk < 1.5 ? [0.3, 0.25, 0.01, 0.6] : [1.2, -0.55, -0.02, 0];
}

export const leansAt = (own, hero) => avatarHerLeans(hero ? HERO.way : avatarHerWay(own)[0]);
export const leantBy = (of, leans, ease) => [of[0] + leans[0] * ease, of[1] + leans[1], of[2] + leans[2], of[3]];

;$run.rule=2;$module("avatar/herleans.js",$m,{});
