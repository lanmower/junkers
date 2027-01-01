import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./strands.js";$run.rule=3;avatarSide.wgsl=`fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarSide(e: f32, wide: f32, far: f32) -> f32 {
  let w: f32 = max(wide, (3.0 * far));
  return ((wide / w) * smooth__1yus4sk((1.0 - w), 1.0, e));
}`;avatarTress.wgsl=`fn avatarSide_19yn3te(e: f32, wide: f32, far: f32) -> f32 {
  let w: f32 = max(wide, (3.0 * far));
  return ((wide / w) * smooth__1yus4sk((1.0 - w), 1.0, e));
}
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarHash_1j47qj0(p: vec2f) -> f32 {
  let x: f32 = (p[0] * 123.34);
  let y: f32 = (p[1] * 456.21);
  let qx: f32 = (x - floor(x));
  let qy: f32 = (y - floor(y));
  let d: f32 = ((qx * (qx + 45.32)) + (qy * (qy + 45.32)));
  let v: f32 = ((qx + d) * (qy + d));
  return (v - floor(v));
}
fn mix__1mm36jn(a: f32, b: f32, t: f32) -> f32 {
  return (a + ((b - a) * t));
}
fn avatarTress(s: f32, v: f32, id: f32, many: f32, px: f32, far: f32) -> vec4f {
  let own: f32 = avatarHash_1j47qj0(vec2f(id, 3.7));
  let q: f32 = ((((s * many) * 0.5) + (own * 5.0)) + (0.3 * sin(((v * 4.2) + (own * 40.0)))));
  let i: f32 = floor(q);
  let f: f32 = (q - i);
  let fine: f32 = (1.0 - smooth__1yus4sk(0.22, 0.6, ((px * many) * 0.5)));
  let a: f32 = avatarHash_1j47qj0(vec2f(i, (id + 11.3)));
  let b: f32 = avatarHash_1j47qj0(vec2f((i + 1.0), (id + 11.3)));
  let ga: f32 = ((0.25 + (0.75 * a)) * (0.62 + (0.38 * sin((((v * 7.0) * (0.5 + a)) + (a * 39.0))))));
  let gb: f32 = ((0.25 + (0.75 * b)) * (0.62 + (0.38 * sin((((v * 7.0) * (0.5 + b)) + (b * 39.0))))));
  let l: f32 = max(0.0, (1.0 - (2.2 * f)));
  let r: f32 = max(0.0, ((2.2 * f) - 1.2));
  let e: f32 = abs(((2.0 * s) - 1.0));
  return vec4f(((0.5 * fine) * ((gb * r) - (ga * l))), (((1.0 - ((fine * 0.24) * (((ga * l) * l) + ((gb * r) * r)))) + (0.16 * (own - 0.5))) + (0.26 * (0.5 - (e * e)))), mix__1mm36jn(0.5, a, fine), (1.0 - avatarSide_19yn3te(e, 0.4, far)));
}
fn avatarHash(p: vec2f) -> f32 {
  let x: f32 = (p[0] * 123.34);
  let y: f32 = (p[1] * 456.21);
  let qx: f32 = (x - floor(x));
  let qy: f32 = (y - floor(y));
  let d: f32 = ((qx * (qx + 45.32)) + (qy * (qy + 45.32)));
  let v: f32 = ((qx + d) * (qy + d));
  return (v - floor(v));
}`;avatarPlait.wgsl=`fn avatarHash_1j47qj0(p: vec2f) -> f32 {
  let x: f32 = (p[0] * 123.34);
  let y: f32 = (p[1] * 456.21);
  let qx: f32 = (x - floor(x));
  let qy: f32 = (y - floor(y));
  let d: f32 = ((qx * (qx + 45.32)) + (qy * (qy + 45.32)));
  let v: f32 = ((qx + d) * (qy + d));
  return (v - floor(v));
}
fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarPlait(s: f32, along: f32, long: f32, id: f32, px: f32) -> vec4f {
  let q: f32 = (s * 4.0);
  let i: f32 = floor(q);
  let f: f32 = (q - i);
  let odd: f32 = (i - (2.0 * floor((i / 2.0))));
  let p: f32 = (((((along * 1000.0) / long) + (select((1.0 - f), f, (odd > 0.5)) * 0.9)) + (0.5 * odd)) + avatarHash_1j47qj0(vec2f(id, 9.1)));
  let g: f32 = (p - floor(p));
  let fine: f32 = (1.0 - smooth__1yus4sk(0.2, 0.5, (px * 4.0)));
  let a: f32 = ((2.0 * g) - 1.0);
  let b: f32 = ((2.0 * f) - 1.0);
  let edge: f32 = max((a * a), ((b * b) * 0.8));
  return vec4f(((fine * 0.7) * b), ((((fine * 0.9) * a) * a) * a), (1.0 - (fine * ((0.6 * smooth__1yus4sk(0.45, 1.0, edge)) + (0.1 * avatarHash_1j47qj0(vec2f(floor(p), (i + id))))))), (1.0 - (fine * smooth__1yus4sk(0.5, 1.0, edge))));
}
fn avatarHash(p: vec2f) -> f32 {
  let x: f32 = (p[0] * 123.34);
  let y: f32 = (p[1] * 456.21);
  let qx: f32 = (x - floor(x));
  let qy: f32 = (y - floor(y));
  let d: f32 = ((qx * (qx + 45.32)) + (qy * (qy + 45.32)));
  let v: f32 = ((qx + d) * (qy + d));
  return (v - floor(v));
}`;avatarWound.wgsl=`fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn avatarSide_19yn3te(e: f32, wide: f32, far: f32) -> f32 {
  let w: f32 = max(wide, (3.0 * far));
  return ((wide / w) * smooth__1yus4sk((1.0 - w), 1.0, e));
}
fn avatarHash_1j47qj0(p: vec2f) -> f32 {
  let x: f32 = (p[0] * 123.34);
  let y: f32 = (p[1] * 456.21);
  let qx: f32 = (x - floor(x));
  let qy: f32 = (y - floor(y));
  let d: f32 = ((qx * (qx + 45.32)) + (qy * (qy + 45.32)));
  let v: f32 = ((qx + d) * (qy + d));
  return (v - floor(v));
}
fn mix__1mm36jn(a: f32, b: f32, t: f32) -> f32 {
  return (a + ((b - a) * t));
}
fn avatarWound(s: f32, turns: f32, id: f32, px: f32, far: f32) -> vec4f {
  let p: f32 = ((turns + (0.8 * s)) + (0.35 * sin(((turns * 0.9) + (avatarHash_1j47qj0(vec2f(id, 9.1)) * 30.0)))));
  let i: f32 = floor(p);
  let a: f32 = (p - i);
  let deep: f32 = mix__1mm36jn((0.35 + (0.65 * avatarHash_1j47qj0(vec2f(i, (id + 4.7))))), (0.35 + (0.65 * avatarHash_1j47qj0(vec2f((i + 1.0), (id + 4.7))))), a);
  let fine: f32 = ((1.0 - smooth__1yus4sk(0.12, 0.45, px)) * deep);
  let e: f32 = ((2.0 * s) - 1.0);
  return vec4f(((((-0.3) * e) * e) * e), ((0.24 * fine) * sin((a * 6.2832))), (1.0 - ((0.2 * fine) * (0.5 + (0.5 * cos((a * 6.2832)))))), (1.0 - avatarSide_19yn3te(abs(e), 0.5, far)));
}
fn avatarHash(p: vec2f) -> f32 {
  let x: f32 = (p[0] * 123.34);
  let y: f32 = (p[1] * 456.21);
  let qx: f32 = (x - floor(x));
  let qy: f32 = (y - floor(y));
  let d: f32 = ((qx * (qx + 45.32)) + (qy * (qy + 45.32)));
  let v: f32 = ((qx + d) * (qy + d));
  return (v - floor(v));
}`;avatarTressTone.wgsl=`fn smooth__1yus4sk(from_: f32, to: f32, value: f32) -> f32 {
  let t: f32 = clamp__1izd6cj(((value - from_) / (to - from_)), 0.0, 1.0);
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn clamp__1izd6cj(value: f32, low: f32, high: f32) -> f32 {
  return select(select(value, high, (value > high)), low, (value < low));
}
fn mix__1mm36jn(a: f32, b: f32, t: f32) -> f32 {
  return (a + ((b - a) * t));
}
fn avatarTressTone(r: f32, g: f32, b: f32, t: f32, light: f32, inner: f32, open: f32, wide: f32, thin: f32, night: f32) -> vec3f {
  let deep: f32 = (mix__1mm36jn(0.6, 1.0, smooth__1yus4sk(0.0, 0.22, t)) * mix__1mm36jn(0.34, 1.12, smooth__1yus4sk(0.15, 0.85, open)));
  let shade: f32 = (deep * light);
  let lum: f32 = (((0.2126 * r) + (0.7152 * g)) + (0.0722 * b));
  let pale: f32 = smooth__1yus4sk(0.15, 0.6, lum);
  let dark: f32 = (1.0 - smooth__1yus4sk(0.008, 0.07, lum));
  let most: f32 = max(r, max(g, max(b, 0.01)));
  let R: f32 = (r / most);
  let G: f32 = (g / most);
  let B: f32 = (b / most);
  let seen: f32 = (light * mix__1mm36jn(1.0, (light - 0.05), pale));
  let more: f32 = ((0.35 * (1.0 - shade)) * (1.0 - dark));
  let hue: f32 = min(1.0, (4.0 * more));
  let side: f32 = mix__1mm36jn(0.36, 1.06, inner);
  let own: f32 = (1.0 + (((0.42 * wide) + (0.45 * thin)) * (1.0 - (0.55 * pale))));
  let k: f32 = ((((night * pow(most, more)) * mix__1mm36jn(shade, mix__1mm36jn((0.42 + (0.58 * shade)), ((0.42 + (0.58 * deep)) * seen), pale), max(pale, (0.35 + (0.4 * dark))))) * side) * own);
  let over: f32 = ((((0.012 * wide) + (0.045 * thin)) * (1.0 - (0.6 * pale))) * shade);
  let sky: f32 = ((((night * dark) * (0.0025 + (0.007 * wide))) * (0.3 + (0.7 * shade))) * side);
  let up: f32 = ((0.3 * sky) + (0.12 * over));
  let on: f32 = ((0.7 * sky) + (0.88 * over));
  return vec3f(min(0.97, ((((r * k) * mix__1mm36jn(1.0, R, hue)) + (R * on)) + up)), min(0.97, ((((g * k) * mix__1mm36jn(1.0, G, hue)) + (G * on)) + up)), min(0.97, ((((b * k) * mix__1mm36jn(1.0, B, hue)) + (B * on)) + up)));
}`;



import { mix, smooth } from "./person.js";
import { avatarHash } from "./prints.js";
import { AWAY } from "./lockways.js";
export const WIDE = 1.2;
export const STRANDS = `fn avatarStrand(q: f32, wide: f32, px: f32) -> vec2f { let x = q / wide - 0.5; let a = floor(x); let f = x - a; let k = clamp(0.75 * px / wide, 0.06, 0.5); let h = mix(avatarHash(vec2f(a, wide * 1000.0)), avatarHash(vec2f(a + 1.0, wide * 1000.0)), smoothstep(0.5 - k, 0.5 + k, f)); return mix(vec2f(h, abs(2.0 * f - 1.0)), vec2f(0.5), smoothstep(0.25, 0.6, px / wide)); }
fn avatarStrandsLit(q: f32, light: f32) -> vec4f {
  let px = fwidth(q); let a = avatarStrand(q, 0.007, px); let b = avatarStrand(q, 0.0026, px); let hi = clamp((light - 1.0) / 0.3, 0.0, 1.0); let lo = clamp((1.0 - light) / 0.6, 0.0, 1.0); let e = 0.07 + 0.4 * smoothstep(0.1, 0.5, px / 0.007);
  return vec4f(smoothstep(-e, e, hi - (0.14 + 0.4 * a.x + 0.16 * (1.0 - a.y) + 0.16 * b.x + 0.1 * (1.0 - b.y))), smoothstep(-e, e, lo - (0.12 + 0.34 * (1.0 - a.x) + 0.26 * a.y + 0.16 * b.x)), a.x, b.x);
}
fn avatarStrands(q: f32, said: f32, height: f32) -> vec4f {
  let px = fwidth(q); let w = fwidth(height); let close = said > 1.0 && said < 1.5; let y = (said - 1.0) * 71.43 + 0.618 * floor(q / 0.0019); let r = floor(y);
  let a = avatarStrand(q + select(0.0, 0.0703 * r, close), select(0.007, 0.0019, close), px); let b = avatarStrand(q + select(0.0, 0.0703 * (r + 1.0), close), select(0.0026, 0.0019, close), px); let s = select(step(0.5, said), 0.0, close);
  let e = 1.0 - a.y; let g = select(1.0, mix(a.x, b.x, smoothstep(0.2, 1.0, y - r)) * (1.0 - 0.45 * e * e), close);
  return vec4f(smoothstep(-0.35, 0.4, g) * smoothstep(-1.0, 1.0, (height - 0.333 - s * (0.07 * (a.x - 0.5) + 0.05 * (a.y - 0.5))) / max(0.03, 0.8 * w)), max(select(0.0, 0.4 * smoothstep(0.45, 0.85, g), close), smoothstep(-1.0, 1.0, (height - 0.667 - s * (0.16 * (a.x - 0.5) + 0.1 * (a.y - 0.5) + 0.06 * (b.x - 0.5))) / max(0.05, 0.8 * w))), a.x, b.x);
}`;

export function avatarSide(e, wide, far) { const w = Math.max(wide, 3 * far); return (wide / w) * smooth(1 - w, 1, e); }


export function avatarTress(s, v, id, many, px, far) {
  const own = avatarHash([id, 3.7]), q = s * many * 0.5 + own * 5 + 0.3 * Math.sin(v * 4.2 + own * 40), i = Math.floor(q), f = q - i, fine = 1 - smooth(0.22, 0.6, px * many * 0.5);
  const a = avatarHash([i, id + 11.3]), b = avatarHash([i + 1, id + 11.3]), ga = (0.25 + 0.75 * a) * (0.62 + 0.38 * Math.sin(v * 7 * (0.5 + a) + a * 39)), gb = (0.25 + 0.75 * b) * (0.62 + 0.38 * Math.sin(v * 7 * (0.5 + b) + b * 39));
  const l = Math.max(0, 1 - 2.2 * f), r = Math.max(0, 2.2 * f - 1.2), e = Math.abs(2 * s - 1);
  return [0.5 * fine * (gb * r - ga * l), 1 - fine * 0.24 * (ga * l * l + gb * r * r) + 0.16 * (own - 0.5) + 0.26 * (0.5 - e * e), mix(0.5, a, fine), 1 - avatarSide(e, 0.4, far)];
}

export function avatarPlait(s, along, long, id, px) {
  const q = s * 4, i = Math.floor(q), f = q - i, odd = i - 2 * Math.floor(i / 2), p = (along * 1000) / long + (odd > 0.5 ? f : 1 - f) * 0.9 + 0.5 * odd + avatarHash([id, 9.1]), g = p - Math.floor(p), fine = 1 - smooth(0.2, 0.5, px * 4), a = 2 * g - 1, b = 2 * f - 1, edge = Math.max(a * a, b * b * 0.8);
  return [fine * 0.7 * b, fine * 0.9 * a * a * a, 1 - fine * (0.6 * smooth(0.45, 1, edge) + 0.1 * avatarHash([Math.floor(p), i + id])), 1 - fine * smooth(0.5, 1, edge)];
}

export function avatarWound(s, turns, id, px, far) {
  const p = turns + 0.8 * s + 0.35 * Math.sin(turns * 0.9 + avatarHash([id, 9.1]) * 30), i = Math.floor(p), a = p - i, deep = mix(0.35 + 0.65 * avatarHash([i, id + 4.7]), 0.35 + 0.65 * avatarHash([i + 1, id + 4.7]), a), fine = (1 - smooth(0.12, 0.45, px)) * deep, e = 2 * s - 1;
  return [-0.3 * e * e * e, 0.24 * fine * Math.sin(a * 6.2832), 1 - 0.2 * fine * (0.5 + 0.5 * Math.cos(a * 6.2832)), 1 - avatarSide(Math.abs(e), 0.5, far)];
}

export function avatarTressTone(r, g, b, t, light, inner, open, wide, thin, night) {
  
  const deep = mix(0.6, 1, smooth(0, 0.22, t)) * mix(0.34, 1.12, smooth(0.15, 0.85, open)), shade = deep * light, lum = 0.2126 * r + 0.7152 * g + 0.0722 * b, pale = smooth(0.15, 0.6, lum), dark = 1 - smooth(0.008, 0.07, lum), most = Math.max(r, g, b, 0.01), R = r / most, G = g / most, B = b / most;
  
  
  const seen = light * mix(1, light - 0.05, pale), more = 0.35 * (1 - shade) * (1 - dark), hue = Math.min(1, 4 * more), side = mix(0.36, 1.06, inner), own = 1 + (0.42 * wide + 0.45 * thin) * (1 - 0.55 * pale), k = night * most ** more * mix(shade, mix(0.42 + 0.58 * shade, (0.42 + 0.58 * deep) * seen, pale), Math.max(pale, 0.35 + 0.4 * dark)) * side * own, over = (0.012 * wide + 0.045 * thin) * (1 - 0.6 * pale) * shade, sky = night * dark * (0.0025 + 0.007 * wide) * (0.3 + 0.7 * shade) * side, up = 0.3 * sky + 0.12 * over, on = 0.7 * sky + 0.88 * over;
  return [Math.min(0.97, r * k * mix(1, R, hue) + R * on + up), Math.min(0.97, g * k * mix(1, G, hue) + G * on + up), Math.min(0.97, b * k * mix(1, B, hue) + B * on + up)];
}

export const TRESS = `${avatarSide.wgsl}
${avatarTress.wgsl}
${avatarPlait.wgsl}
${avatarWound.wgsl}
${avatarTressTone.wgsl}
struct Tress_ { tone: vec3f, n: vec3f, ao: f32 }
// (a lock's way where a pixel is, in the world: as its corner says it (lockways.js), turned as the face there is turned from its rest. rest: the place on the body at rest, at: in the world. What of it stands out of the face goes with it: left out, each face of a net has a way of its own, and its light is hewn)
fn avatarLockRuns(said: vec2f, rest: vec3f, at: vec3f) -> vec3f {
  let q = said - ${AWAY}.0; let r = dot(q, q); let d = vec3f(2.0 * q.x, r - 1.0, 2.0 * q.y) / (1.0 + r); let x = dpdx(rest); let y = dpdy(rest); let a = dot(x, x); let b = dot(x, y); let c = dot(y, y); let e = vec2f(dot(d, x), dot(d, y)); let X = dpdx(at); let Y = dpdy(at); let m = cross(x, y); let M = cross(X, Y); let f = max(a * c - b * b, 1.0e-24);
  return (X * (e.x * c - e.y * b) + Y * (e.y * a - e.x * b)) / f + M * (dot(d, m) * inverseSqrt(max(f * dot(M, M), 1.0e-36)));
}
// size: how many strands are seen across it, and over 63 what it is: 1 wound, 2 plaited, 3 plaited and seen flat, and then how many turns or strands there are from its root to its tip; runs: avatarLockRuns; v: to the eye
fn avatarLockLit(uv: vec2f, runs: vec3f, size: u32, at: vec3f, n: vec3f, v: vec3f, key: vec3f, first: vec3f, second: vec3f, open: f32) -> Tress_ {
  let id = floor(uv.x * 0.5 + 0.01); /* (a place at its very side says twice its number, and rounded down that is the lock before it) */ let s = clamp(uv.x - 2.0 * id, 0.0, 1.0); let t = clamp(uv.y - 4.0, 0.0, 1.0); let kind = size >> 6u; /* (a pale hair's strands are finer: each is seen) */ let many = f32(size & select(63u, 31u, kind == 0u)) * select(1.0, 1.0 + 0.9 * first.g, kind == 0u); let dpx = dpdx(at); let px = fwidth(uv.x); let far = max(px, 50.0 * length(dpx)); let cols = select(1.0, 0.5, kind == 3u); var g = vec4f(0.0); var rise = 0.0; if (kind > 0u) { var p = vec4f(0.0); if (kind == 1u) { p = avatarWound(s, t * many, id, px, far); } else { p = avatarPlait(s * cols, t * many, 1000.0, id, px * cols); } g = vec4f(p.x, p.z, 0.5, 0.35 + 0.65 * p.w); rise = p.y; } else { g = avatarTress(s, t, id, many, px, far); }
  let p2 = cross(dpdy(at), n); let A = (p2 * dpdx(uv.x) + cross(n, dpx) * dpdy(uv.x)) * sign(dot(dpx, p2));
  /* (it is laid into the plane the smooth way it faces stands on) */ let flat_ = runs - n * dot(runs, n); let along = flat_ * inverseSqrt(max(dot(flat_, flat_), 1.0e-20)); let side = cross(along, n); let way = normalize(n - side * sign(dot(side, A)) * g.x * 0.9 + along * rise);
  // (the light along it: a broad band and a narrow one where the lock lies across the way between the eye and the sun, each strand's a little up or down)
  // (each by the square of how far the lock's way leans from it, so no root, no unit way and no power is asked for)
  let lies = along + way * (0.34 * (g.z - 0.5) + 0.06); let of_ = 1.0 / dot(lies, lies); let c = dot(lies, key); let x = max(1.0 - c * c * of_, 0.0); let x2 = x * x; let x4 = x2 * x2; let x8 = x4 * x4; let x16 = x8 * x8; let broad = x4 * x2 * x; let narrow = x16 * x16 * x8 * x4 * x;
  /* (and no light of the sun where the head is between: with the sun behind it that way between turns round within a hand's width) */ let nk = dot(n, key); let lit9 = smoothstep(-0.1, 0.5, 2.0 * dot(key, v) * nk - dot(n, v)); let faces = smoothstep(-0.1, 0.6, nk) * lit9;
  /* (a second tone comes in where a lock ends, or, where the whole lock is of it, from its root on and less at its sides, each strand's a little sooner or later: a highlight, and no tape) */ var comes = smoothstep(0.54, 0.82, t); if (kind == 0u && (size & 32u) != 0u) { comes = smoothstep(0.1, 0.42, t + 0.3 * (g.z - 0.5)) * (1.0 - 0.55 * smoothstep(0.55, 1.0, abs(2.0 * s - 1.0))); } /* (the sky's blue on fair hair is green, and a blond was moss on her shaded side: what the sun does not reach keeps its warmth. What it does reach has the two lights along it on nearly all of it, so it is so much darker under them: hair was three times as bright in the sun as a shirt of its own tone, brown hair orange and fair hair white) */ let tone = mix(first, second, comes) * (0.72 + vec3f(0.28, 0.16, 0.21) * (1.0 - faces));
  /* (and the sky's, from above, where the sun does not reach: a head seen from its shaded side has its locks by it) */ let c2 = dot(lies, v) + 1.3 * lies.y; let y = max(1.0 - c2 * c2 * of_ / (2.69 + 2.6 * v.y), 0.0); let y3 = y * y * y; let sky = 1.1 * y3 * y3 * (1.0 - faces);
  /* (the sky's light on dark hair is for its shade: in the sun it is as dark as it is said, but for the band of light along it, which is the sun's own: without it black hair is one flat black) */ let night = 1.0 - 0.62 * lit9 * (1.0 - smoothstep(0.008, 0.07, avatarLuma(tone)));
  return Tress_(avatarTressTone(tone.r, tone.g, tone.b, t, g.y, g.w, open, broad * faces + sky, narrow * faces * (0.55 + 0.9 * g.z), night), way, mix(0.8, 1.0, open));
}
// (as a game's own copy of art.js may ask it: its way is each face's own slope of uv.y, and along_ meters from its root)
fn avatarLock(uv: vec2f, along_: f32, size: u32, at: vec3f, n: vec3f, key: vec3f, first: vec3f, second: vec3f, open: f32) -> Tress_ {
  let dpx = dpdx(at); let p2 = cross(dpdy(at), n); return avatarLockLit(uv, (p2 * dpdx(uv.y) + cross(n, dpx) * dpdy(uv.y)) * sign(dot(dpx, p2)), size, at, n, n, key, first, second, open);
}`;

;$run.rule=2;$module("avatar/strands.js",$m,{});
