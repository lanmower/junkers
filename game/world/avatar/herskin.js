import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./herskin.js";$run.rule=3;herBlood.wgsl=`fn avatarStrange_j6qlw1(own: vec3f) -> f32 {
  return max((1.0 - smooth__1yus4sk(0.07, 0.2, (own[1] / max(max(own[0], own[2]), 0.001)))), (1.0 - smooth__1yus4sk(0.55, 0.85, (own[0] / max(max(own[1], own[2]), 0.001)))));
}
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarBloodShows_767hxg(own: vec3f) -> f32 {
  let red: f32 = (1.0 - (own[1] / max(own[0], 0.001)));
  return ((smooth__1yus4sk(0.02, 0.36, red) * (1.0 - avatarStrange_j6qlw1(own))) * (1.05 + max((1.0 - (1.7 * (((0.2126 * own[0]) + (0.7152 * own[1])) + (0.0722 * own[2])))), 0.0)));
}
fn headSpot_1h1ls0q(x: f32, y: f32) -> f32 {
  let a: f32 = max(0.0, ((1.0 - (x * x)) - (y * y)));
  return (a * a);
}
fn mix__1mm36jn(a: f32, b: f32, t: f32) -> f32 {
  return (a + ((b - a) * t));
}
fn herBlood(uv: vec2f, own: vec3f, much: f32) -> vec3f {
  let x: f32 = (abs((uv[1] - 0.4484)) * 532.0);
  let y: f32 = (uv[0] * 347.0);
  let deep: f32 = (1.0 - smooth__1yus4sk(0.03, 0.5, (((0.2126 * own[0]) + (0.7152 * own[1])) + (0.0722 * own[2]))));
  let eared: f32 = (1.0 - smooth__1yus4sk(0.2, 0.85, length(vec2f(((x - 138.0) / 21.0), ((y - 139.2) / 27.0)))));
  let near: f32 = ((((((((((0.7 - (0.35 * much)) * headSpot_1h1ls0q((x / 36.0), ((y - 168.0) / 18.0))) + ((0.24 - (0.14 * much)) * headSpot_1h1ls0q(((x - 76.0) / 42.0), ((y - 168.0) / 32.0)))) + (0.3 * headSpot_1h1ls0q((x / 30.0), ((y - 252.0) / 16.0)))) + (0.35 * headSpot_1h1ls0q(((x - 51.0) / 34.0), ((y - 120.0) / 14.0)))) + ((0.45 * eared) * (1.0 - (0.7 * much)))) + (0.6 * headSpot_1h1ls0q(((x - 136.5) / 7.0), ((y - 139.0) / 14.0)))) + (much * ((0.1 * headSpot_1h1ls0q((x / 84.0), ((y - 226.0) / 62.0))) + (((0.1 * smooth__1yus4sk(74.0, 112.0, x)) * smooth__1yus4sk(60.0, 110.0, y)) * (1.0 - smooth__1yus4sk(236.0, 262.0, y)))))) - ((0.3 - (0.15 * much)) * headSpot_1h1ls0q((x / 80.0), ((y - 58.0) / 36.0)))) - ((0.3 * (1.0 - much)) * headSpot_1h1ls0q(((x - 62.0) / 46.0), ((y - 240.0) / 34.0))));
  let rose: f32 = ((((((((0.3 - (0.1 * deep)) * headSpot_1h1ls0q((x / 30.0), ((y - 168.0) / 22.0))) + ((0.3 - (0.06 * deep)) * headSpot_1h1ls0q(((x - 72.0) / 42.0), ((y - 166.0) / 32.0)))) + (0.12 * headSpot_1h1ls0q(((x - 112.0) / 40.0), ((y - 148.0) / 44.0)))) + (0.15 * headSpot_1h1ls0q(((x - 56.0) / 34.0), ((y - 120.0) / 16.0)))) + (0.25 * headSpot_1h1ls0q((x / 34.0), ((y - 254.0) / 18.0)))) + (0.2 * headSpot_1h1ls0q(((x - 76.0) / 36.0), ((y - 168.0) / 27.0)))) + (0.3 * headSpot_1h1ls0q(((x - 104.0) / 40.0), ((y - 108.0) / 46.0))));
  let lies: f32 = ((1.0 - avatarStrange_j6qlw1(own)) * ((near * (1.0 - ((0.55 * (1.0 - deep)) * (1.0 - much)))) + (much * rose)));
  let neck: f32 = (0.18 * avatarBloodShows_767hxg(own));
  let under: f32 = smooth__1yus4sk(262.0, 300.0, y);
  let lit: f32 = (1.0 + (much * (((0.18 * headSpot_1h1ls0q((x / 13.0), ((y - 168.0) / 13.0))) + (0.08 * headSpot_1h1ls0q((x / 9.0), ((y - 136.0) / 34.0)))) + (0.09 * headSpot_1h1ls0q(((x - 76.0) / 36.0), (((y - 164.0) + (0.3 * (x - 66.0))) / 18.0))))));
  return vec3f((lit * mix__1mm36jn(pow(mix__1mm36jn(1.06, 1.2, deep), lies), (1.0 + (neck * (-0.05))), under)), (lit * mix__1mm36jn(pow(0.8, lies), (1.0 + (neck * (-0.36))), under)), (lit * mix__1mm36jn(pow(0.77, lies), (1.0 + (neck * (-0.33))), under)));
}
fn headSpot(x: f32, y: f32) -> f32 {
  let a: f32 = max(0.0, ((1.0 - (x * x)) - (y * y)));
  return (a * a);
}`;
import { mix, smooth } from "./person.js";
import { avatarStrange, STRANGE } from "./strange.js";
import { avatarBloodShows, BLOODS, headSpot, NECKBLOOD } from "./blood.js";

export const SKINSAYS = `
${avatarStrange.wgsl}
fn avatarSkinSays(own: vec3f, free: bool, much: f32) -> f32 { let hers = much * (1.0 - ${STRANGE("own")}); return mix(avatarSkinRough(own, free), mix(0.56, 0.47, smoothstep(0.06, 0.3, avatarLuma(own))), hers) + floor(8.0 * hers + 0.5); }
fn avatarSkinSaid(says: f32) -> vec2f { let hers = floor(says); return vec2f(says - hers, 1.0 + 0.045 * hers); }
`;



export function herBlood(uv, own, much) {
  const x = Math.abs(uv[1] - 0.4484) * 532, y = uv[0] * 347, deep = 1 - smooth(0.03, 0.5, 0.2126 * own[0] + 0.7152 * own[1] + 0.0722 * own[2]), eared = 1 - smooth(0.2, 0.85, Math.hypot((x - 138) / 21, (y - 139.2) / 27));
  const near = (0.7 - 0.35 * much) * headSpot(x / 36, (y - 168) / 18) + (0.24 - 0.14 * much) * headSpot((x - 76) / 42, (y - 168) / 32) + 0.3 * headSpot(x / 30, (y - 252) / 16) + 0.35 * headSpot((x - 51) / 34, (y - 120) / 14) + 0.45 * eared * (1 - 0.7 * much) + 0.6 * headSpot((x - 136.5) / 7, (y - 139) / 14)
    + much * (0.1 * headSpot(x / 84, (y - 226) / 62) + 0.1 * smooth(74, 112, x) * smooth(60, 110, y) * (1 - smooth(236, 262, y))) - (0.3 - 0.15 * much) * headSpot(x / 80, (y - 58) / 36) - 0.3 * (1 - much) * headSpot((x - 62) / 46, (y - 240) / 34);
  const rose = (0.3 - 0.1 * deep) * headSpot(x / 30, (y - 168) / 22) + (0.3 - 0.06 * deep) * headSpot((x - 72) / 42, (y - 166) / 32) + 0.12 * headSpot((x - 112) / 40, (y - 148) / 44) + 0.15 * headSpot((x - 56) / 34, (y - 120) / 16) + 0.25 * headSpot(x / 34, (y - 254) / 18) + 0.2 * headSpot((x - 76) / 36, (y - 168) / 27) + 0.3 * headSpot((x - 104) / 40, (y - 108) / 46);
  const lies = (1 - avatarStrange(own)) * (near * (1 - 0.55 * (1 - deep) * (1 - much)) + much * rose), neck = NECKBLOOD * avatarBloodShows(own), under = smooth(262, 300, y), lit = 1 + much * (0.18 * headSpot(x / 13, (y - 168) / 13) + 0.08 * headSpot(x / 9, (y - 136) / 34) + 0.09 * headSpot((x - 76) / 36, (y - 164 + 0.3 * (x - 66)) / 18));
  return [lit * mix(Math.pow(mix(1.06, 1.2, deep), lies), 1 + neck * BLOODS[0], under), lit * mix(Math.pow(0.8, lies), 1 + neck * BLOODS[1], under), lit * mix(Math.pow(0.77, lies), 1 + neck * BLOODS[2], under)];
}
export const HERSKIN = `${SKINSAYS}${herBlood.wgsl}
fn herGlow(uv: vec2f) -> f32 {
  let x = abs(uv.y - 0.4484) * 532.0; let y = uv.x * 347.0;
  return min(headSpot((x - 76.0) / 36.0, (y - 164.0 + 0.3 * (x - 66.0)) / 17.0) + 0.9 * headSpot(x / 13.0, (y - 168.0) / 14.0) + 0.45 * headSpot(x / 46.0, (y - 62.0) / 28.0) + 0.5 * headSpot(x / 20.0, (y - 254.0) / 13.0), 1.0) - 0.9 * headSpot((x - 60.0) / 36.0, (y - 137.0) / 17.0);
}
`;

;$run.rule=2;$module("avatar/herskin.js",$m,{});
