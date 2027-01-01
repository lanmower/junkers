import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./blood.js";$run.rule=3;headSpot.wgsl=`fn headSpot(x: f32, y: f32) -> f32 {
  let a: f32 = max(0.0, ((1.0 - (x * x)) - (y * y)));
  return (a * a);
}`;avatarBloodShows.wgsl=`fn avatarStrange_j6qlw1(own: vec3f) -> f32 {
  return max((1.0 - smooth__1yus4sk(0.07, 0.2, (own[1] / max(max(own[0], own[2]), 0.001)))), (1.0 - smooth__1yus4sk(0.55, 0.85, (own[0] / max(max(own[1], own[2]), 0.001)))));
}
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarBloodShows(own: vec3f) -> f32 {
  let red: f32 = (1.0 - (own[1] / max(own[0], 0.001)));
  return ((smooth__1yus4sk(0.02, 0.36, red) * (1.0 - avatarStrange_j6qlw1(own))) * (1.05 + max((1.0 - (1.7 * (((0.2126 * own[0]) + (0.7152 * own[1])) + (0.0722 * own[2])))), 0.0)));
}`;avatarBloomOf.wgsl=`fn avatarFour_1r0m45k(a: vec4f, b: vec4f, c: vec4f, d: vec4f) -> vec4f {
  return vec4f((((a[0] + b[0]) + c[0]) + d[0]), (((a[1] + b[1]) + c[1]) + d[1]), (((a[2] + b[2]) + c[2]) + d[2]), (((a[3] + b[3]) + c[3]) + d[3]));
}
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarLimbOn_1q8n9cq(b: f32, w: f32, from_: f32, many: f32, end: f32, ends: f32, joint: f32) -> vec4f {
  let at: f32 = select((b - from_), (3.0 * (b - 170.0)), (((from_ == 12.0) && (b >= 170.0)) && (b < 172.0)));
  let is: bool = ((at >= 0.0) && (at < many));
  let third: f32 = (at - (3.0 * floor((at / 3.0))));
  return vec4f(select(0.0, w, (is && (third == 0.0))), select(0.0, w, (is && (third == 1.0))), select(0.0, w, ((is && (third == 2.0)) || ((b >= end) && (b < (end + ends))))), select(0.0, w, ((b >= joint) && (b < (joint + 2.0)))));
}
fn avatarTrunkOn_rb4qum(b: f32, w: f32) -> vec4f {
  return vec4f(select(0.0, w, ((b >= 164.0) && (b < 166.0))), select(0.0, w, ((b >= 4.0) && (b < 6.0))), select(0.0, w, ((b == 3.0) || (b == 50.0))), select(0.0, w, (((b >= 1.0) && (b < 3.0)) || ((b > 50.0) && (b <= 52.0)))));
}
fn avatarBloomOf(b: vec4f, w: vec4f, n: vec3f, side: f32, bloom: f32) -> vec4f {
  let arm: vec4f = avatarFour_1r0m45k(avatarLimbOn_1q8n9cq(b[0], w[0], 6.0, 6.0, 20.0, 30.0, 158.0), avatarLimbOn_1q8n9cq(b[1], w[1], 6.0, 6.0, 20.0, 30.0, 158.0), avatarLimbOn_1q8n9cq(b[2], w[2], 6.0, 6.0, 20.0, 30.0, 158.0), avatarLimbOn_1q8n9cq(b[3], w[3], 6.0, 6.0, 20.0, 30.0, 158.0));
  let leg: vec4f = avatarFour_1r0m45k(avatarLimbOn_1q8n9cq(b[0], w[0], 12.0, 6.0, 162.0, 2.0, 160.0), avatarLimbOn_1q8n9cq(b[1], w[1], 12.0, 6.0, 162.0, 2.0, 160.0), avatarLimbOn_1q8n9cq(b[2], w[2], 12.0, 6.0, 162.0, 2.0, 160.0), avatarLimbOn_1q8n9cq(b[3], w[3], 12.0, 6.0, 162.0, 2.0, 160.0));
  let on: vec4f = avatarFour_1r0m45k(avatarTrunkOn_rb4qum(b[0], w[0]), avatarTrunkOn_rb4qum(b[1], w[1]), avatarTrunkOn_rb4qum(b[2], w[2]), avatarTrunkOn_rb4qum(b[3], w[3]));
  let elbow: f32 = smooth__1yus4sk(0.0, 1.0, ((4.0 * (arm[0] + (0.5 * arm[3]))) * (arm[1] + (0.5 * arm[3]))));
  let thigh: f32 = (leg[0] + (0.5 * leg[3]));
  let low: f32 = (leg[1] + (0.5 * leg[3]));
  let knee: f32 = (smooth__1yus4sk(0.0, 1.0, ((4.0 * low) * (1.0 - low))) * (1.0 - leg[2]));
  let out: f32 = (0.7071 * ((side * n[0]) + n[1]));
  let inner: f32 = max(((-side) * n[0]), 0.0);
  let ahead: f32 = max(n[2], 0.0);
  let behind: f32 = max((-n[2]), 0.0);
  let wide: f32 = abs(n[0]);
  let upper: f32 = ((arm[0] + (0.5 * on[0])) + (0.5 * arm[3]));
  let fore: f32 = (arm[1] + (0.5 * arm[3]));
  let chest: f32 = (on[2] + (0.5 * on[0]));
  let point: f32 = (elbow * smooth__1yus4sk((-0.1), 1.0, ((0.95 * (-n[2])) + (0.1 * out))));
  let cup: f32 = (knee * smooth__1yus4sk((-0.5), 1.0, ((0.94 * n[2]) - ((0.35 * side) * n[0]))));
  let crest: f32 = ((((leg[1] * ahead) * ahead) * ahead) * (1.0 - knee));
  let inward: f32 = ((1.0 - out) / 2.0);
  let outside: f32 = (out + ((bloom * inward) * inward));
  let much: f32 = (((((((((((chest * ((0.1 + (0.15 * ahead)) + (0.2 * wide))) + (on[3] * ((0.4 * wide) - (0.3 * ahead)))) + (0.18 * on[1])) + (upper * ((0.35 * outside) - 0.05))) + (0.26 * point)) + (fore * ((0.3 * outside) - 0.02))) + (0.4 * arm[2])) + (0.22 * cup)) + ((0.12 * knee) * behind)) + ((thigh + low) * (0.06 - (0.25 * inner)))) + (leg[2] * (0.15 + ((0.35 * leg[2]) * behind))));
  let more: f32 = (((((((((on[3] * ((0.1 - (0.1 * wide)) + (0.1 * ahead))) + (upper * ((0.13 * outside) + 0.08))) + (0.06 * point)) + (0.08 * fore)) + (0.14 * cup)) + ((0.04 * knee) * behind)) + ((thigh + low) * (0.1 + (0.06 * wide)))) + (0.09 * leg[2])) + (((1.2 * low) * leg[2]) * wide));
  let fold: f32 = (((4.0 * upper) * chest) * bloom);
  return vec4f((much + (bloom * more)), ((((((0.06 * bloom) * ((((on[3] + upper) + fore) + thigh) + low)) + (0.4 * crest)) + (((0.2 * thigh) * ahead) * ahead)) - (0.08 * point)) - (0.15 * cup)), (min((((((0.8 * upper) * max(n[1], 0.0)) + crest) + ((((0.5 * thigh) * ahead) * ahead) * ahead)) + ((0.4 * fore) * max(out, 0.0))), 1.0) - fold), (1.0 - on[1]));
}`;


import { BONES, BI, smooth } from "./person.js";
import * as rigged from "./rigged.js";
import { avatarStrange } from "./strange.js";
const THIGHS = rigged.THIGHS ?? 999, HINGES = rigged.HINGES ?? 999, TOES = rigged.TOES ?? 999, SHOULDERS = rigged.SHOULDERS ?? 999, ARM = BI.leftUpperArm, LEG = BI.leftUpperLeg, HAND = BI.leftThumb, MANY = BONES.length, FINGERS = MANY - HAND, CHEST = BI.chest, HIPS = BI.hips, NECK = BI.neck;

export const BLOODS = [-0.05, -0.36, -0.33];
export const BLOODED = (much) => `avatarBlooded(${much})`;

export const NECKBLOOD = 0.18;

export function headSpot(x, y) { const a = Math.max(0, 1 - x * x - y * y); return a * a; }

export function avatarBloodShows(own) { const red = 1 - own[1] / Math.max(own[0], 0.001); return smooth(0.02, 0.36, red) * (1 - avatarStrange(own)) * (1.05 + Math.max(1 - 1.7 * (0.2126 * own[0] + 0.7152 * own[1] + 0.0722 * own[2]), 0)); }
export const BLOODSHOWS = `
${avatarBloodShows.wgsl}
`;

function avatarLimbOn(b, w, from, many, end, ends, joint) {
  const at = from === LEG && b >= THIGHS && b < THIGHS + 2 ? 3 * (b - THIGHS) : b - from, is = at >= 0 && at < many, third = at - 3 * Math.floor(at / 3);
  return [is && third === 0 ? w : 0, is && third === 1 ? w : 0, (is && third === 2) || (b >= end && b < end + ends) ? w : 0, b >= joint && b < joint + 2 ? w : 0];
}

function avatarTrunkOn(b, w) {
  return [b >= SHOULDERS && b < SHOULDERS + 2 ? w : 0, b >= NECK && b < NECK + 2 ? w : 0, b === CHEST || b === MANY ? w : 0, (b >= HIPS && b < HIPS + 2) || (b > MANY && b <= MANY + 2) ? w : 0];
}
function avatarFour(a, b, c, d) { return [a[0] + b[0] + c[0] + d[0], a[1] + b[1] + c[1] + d[1], a[2] + b[2] + c[2] + d[2], a[3] + b[3] + c[3] + d[3]]; }

export function avatarBloomOf(b, w, n, side, bloom) {
  const arm = avatarFour(avatarLimbOn(b[0], w[0], ARM, LEG - ARM, HAND, FINGERS, HINGES), avatarLimbOn(b[1], w[1], ARM, LEG - ARM, HAND, FINGERS, HINGES), avatarLimbOn(b[2], w[2], ARM, LEG - ARM, HAND, FINGERS, HINGES), avatarLimbOn(b[3], w[3], ARM, LEG - ARM, HAND, FINGERS, HINGES));
  const leg = avatarFour(avatarLimbOn(b[0], w[0], LEG, 6, TOES, 2, HINGES + 2), avatarLimbOn(b[1], w[1], LEG, 6, TOES, 2, HINGES + 2), avatarLimbOn(b[2], w[2], LEG, 6, TOES, 2, HINGES + 2), avatarLimbOn(b[3], w[3], LEG, 6, TOES, 2, HINGES + 2));
  const on = avatarFour(avatarTrunkOn(b[0], w[0]), avatarTrunkOn(b[1], w[1]), avatarTrunkOn(b[2], w[2]), avatarTrunkOn(b[3], w[3]));
  
  const elbow = smooth(0, 1, 4 * (arm[0] + 0.5 * arm[3]) * (arm[1] + 0.5 * arm[3])), thigh = leg[0] + 0.5 * leg[3], low = leg[1] + 0.5 * leg[3], knee = smooth(0, 1, 4 * low * (1 - low)) * (1 - leg[2]);
  
  const out = 0.7071 * (side * n[0] + n[1]), inner = Math.max(-side * n[0], 0), ahead = Math.max(n[2], 0), behind = Math.max(-n[2], 0), wide = Math.abs(n[0]);
  
  const upper = arm[0] + 0.5 * on[0] + 0.5 * arm[3], fore = arm[1] + 0.5 * arm[3], chest = on[2] + 0.5 * on[0];
  const point = elbow * smooth(-0.1, 1, 0.95 * -n[2] + 0.1 * out), cup = knee * smooth(-0.5, 1, 0.94 * n[2] - 0.35 * side * n[0]), crest = leg[1] * ahead * ahead * ahead * (1 - knee);
  
  
  
  
  const inward = (1 - out) / 2, outside = out + bloom * inward * inward;
  const much = chest * (0.1 + 0.15 * ahead + 0.2 * wide) + on[3] * (0.4 * wide - 0.3 * ahead) + NECKBLOOD * on[1] + upper * (0.35 * outside - 0.05) + 0.26 * point + fore * (0.3 * outside - 0.02) + 0.4 * arm[2]
    + 0.22 * cup + 0.12 * knee * behind + (thigh + low) * (0.06 - 0.25 * inner) + leg[2] * (0.15 + 0.35 * leg[2] * behind);
  const more = on[3] * (0.1 - 0.1 * wide + 0.1 * ahead) + upper * (0.13 * outside + 0.08) + 0.06 * point + 0.08 * fore + 0.14 * cup + 0.04 * knee * behind + (thigh + low) * (0.1 + 0.06 * wide) + 0.09 * leg[2] + 1.2 * low * leg[2] * wide;
  
  
  
  const fold = 4 * upper * chest * bloom;
  return [much + bloom * more, 0.06 * bloom * (on[3] + upper + fore + thigh + low) + 0.4 * crest + 0.2 * thigh * ahead * ahead - 0.08 * point - 0.15 * cup, Math.min(0.8 * upper * Math.max(n[1], 0) + crest + 0.5 * thigh * ahead * ahead * ahead + 0.4 * fore * Math.max(out, 0), 1) - fold, 1 - on[1]];
}

export function avatarBloodOf(b, w, n, side) { return avatarBloomOf(b, w, n, side, 0); }

export const ROSY = 0.7;
export const BLOOD = `${BLOODSHOWS}${avatarBloomOf.wgsl}
fn avatarBlooded(much: f32) -> vec3f { return 1.0 + much * vec3f(${BLOODS.join(", ")}); }
fn avatarBloom(b: vec4u, w: vec4f, n: vec3f, side: f32, bloom: f32) -> vec4f { return avatarBloomOf(vec4f(b), w, n, side, bloom); }
fn avatarBloodOf(b: vec4f, w: vec4f, n: vec3f, side: f32) -> vec4f { return avatarBloomOf(b, w, n, side, 0.0); }
fn avatarBlood(b: vec4u, w: vec4f, n: vec3f, side: f32) -> vec4f { return avatarBloodOf(vec4f(b), w, n, side); }
fn avatarRosy(more: vec4u) -> f32 { return select(0.0, f32(more.z) / 255.0, (more.y & 1u) != 0u); }
`;

;$run.rule=2;$module("avatar/blood.js",$m,{});
