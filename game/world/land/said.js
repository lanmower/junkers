import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./said.js";$run.rule=3;groundShares_.wgsl=`fn lies_cbs3go(x: f32, y: f32, z: f32, up: f32, deep: f32) -> vec2f {
  let r: f32 = sqrt(((x * x) + (z * z)));
  let rock: f32 = max((1.0 - ease_18akcq5(0.57, 0.89, up)), (ease_18akcq5(5.5, 11.0, y) * 0.93));
  let grit: f32 = (1.0 - ease_18akcq5(0.78, 3.8, (((wash_aqhgxh(x, z) + (1.48 * noise2_12cj35x((x * 0.19), (z * 0.19)))) + (0.54 * noise2_12cj35x((x * 0.81), (z * 0.81)))) + (0.28 * noise2_12cj35x((x * 2.2), (z * 2.2))))));
  let apron: f32 = (1.0 - ease_18akcq5(8.65, 12.7, (r + (1.25 * noise2_12cj35x((x * 0.29), (z * 0.29))))));
  return vec2f(((1.0 - rock) * max(apron, (ease_18akcq5(8.0, 13.0, r) * grit))), rock);
}
fn wash_aqhgxh(x: f32, z: f32) -> f32 {
  let n: f32 = ((x - (7.2 * sin((z * 0.069)))) + (3.7 * sin((z * 0.124))));
  let e: f32 = ((z - (8.4 * sin((x * 0.061)))) - (3.0 * sin((x * 0.137))));
  let bend: f32 = (162.0 + (19.0 * sin(((x + z) * 0.034))));
  return min(abs(n), min(abs(e), (abs((sqrt(((x * x) + (z * z))) - bend)) + 1.3)));
}
fn ease_18akcq5(a: f32, b: f32, x: f32) -> f32 {
  let t: f32 = min(1.0, max(0.0, ((x - a) / (b - a))));
  return ((t * t) * (3.0 - (2.0 * t)));
}
fn noise2_12cj35x(x: f32, y: f32) -> f32 {
  let xf: f32 = floor(x);
  let yf: f32 = floor(y);
  let xi: i32 = jsInt(xf);
  let yi: i32 = jsInt(yf);
  let a: f32 = (x - xf);
  let b: f32 = (y - yf);
  let x0: i32 = (xi * 668265261);
  let x1: i32 = ((xi + 1) * 668265261);
  let y0: i32 = ((yi * 374761393) ^ (-1062045947));
  let y1: i32 = (((yi + 1) * 374761393) ^ (-1062045947));
  let u: f32 = (((a * a) * a) * ((a * ((a * 6.0) - 15.0)) + 10.0));
  let v: f32 = (((b * b) * b) * ((b * ((b * 6.0) - 15.0)) + 10.0));
  var p: f32 = 0.0;
  var q: f32 = 0.0;
  {
    var k: i32 = 0;
    loop {
      if !(k < 4) { break; }
      let i: i32 = (k & 1);
      let j: i32 = (k >> 1u);
      let g: u32 = way_1uujukf((select(x0, x1, (i == 1)) ^ select(y0, y1, (j == 1))));
      let n: f32 = ((X2_o7dqz3[g] * (a - f32(i))) + (Y2_1dcm0vz[g] * (b - f32(j))));
      let w: f32 = select((1.0 - u), u, (i == 1));
      p = select(p, q, (k == 2));
      q = (select(q, 0.0, (k == 2)) + (w * n));
      continuing {
        k = k + 1;
      }
    }
  }
  return (p + (v * (q - p)));
}
fn jsInt(v: f32) -> i32 { let t = trunc(v); if (abs(t) < 2147483648.0) { return i32(t); } return bitcast<i32>(u32(t - floor(t / 4294967296.0) * 4294967296.0)); }
const X2_o7dqz3: array<f32, 16> = array<f32, 16>(1.3992981910705566, 1.214424967765808, 0.8446666598320007, 0.3463154733181, (-0.2047591209411621), (-0.7246609926223755), (-1.1342397928237915), (-1.3711408376693726), (-1.3992981910705566), (-1.214424967765808), (-0.8446666598320007), (-0.3463154733181), 0.2047591209411621, 0.7246609926223755, 1.1342397928237915, 1.3711408376693726);
const Y2_1dcm0vz: array<f32, 16> = array<f32, 16>(0.2047591209411621, 0.7246609926223755, 1.1342397928237915, 1.3711408376693726, 1.3992981910705566, 1.214424967765808, 0.8446666598320007, 0.3463154733181, (-0.2047591209411621), (-0.7246609926223755), (-1.1342397928237915), (-1.3711408376693726), (-1.3992981910705566), (-1.214424967765808), (-0.8446666598320007), (-0.3463154733181));
fn way_1uujukf(h: i32) -> u32 {
  return (bitcast<u32>(((h ^ bitcast<i32>((bitcast<u32>(h) >> 15u))) * 739982445)) >> 28u);
}
fn groundShares_(x: f32, y: f32, z: f32, up: f32, deep: f32, space: f32, open: f32) -> vec2f {
  return lies_cbs3go(x, y, z, up, deep);
}`;


import * as GROUND from "./ground.js";
import { OFF } from "./over.js";
const NONE = {};

export const LEAST = 8;
export function sideOf() { return GROUND.chunkSize ?? 8; }






export const DEEP = 2 ** 24;
export const lacked = { n: 0, x: 0, y: 0, z: 0, column: 0, asks: 0 };
export const LESS = typeof GROUND.land === "function" && /^(function\s*\w*)?\(\w+,(\w+),\w+,(\w+)(,\w+)*\)(=>|\{return\s)\3-\2;?}?$/.test(`${GROUND.land}`.replace(/\s*(\W)\s*/g, "$1"));
export function lands() { return GROUND.none !== true && (voxels() || typeof GROUND.land === "function"); }
export function voxels() { return typeof GROUND.voxel === "function"; }
export function cube(x, y, z, top, up, space) { const b = sideOf() / LEAST, i = Math.round((x + OFF) / b), j = Math.round((y + OFF) / b), k = Math.round((z + OFF) / b); return j >= top ? null : GROUND.voxel(i, j, k, handed(i, k, space), up, space) ?? null; }

function isCube(i, j, k, top, held, space) { return j < top && (GROUND.voxel(i, j, k, held, 0, space) ?? null) !== null; }

export function solids(S, o, i, j, k, n, top, space) { const held = handed(i, k, space); for (let q = 0; q <= n; q++) S[o + q] = isCube(i, j + q, k, top, held, space) ? 1 : 0; }

const asked = { of: GROUND.column, place: NaN, said: null }, AT = new Float64Array(3);
function handed(i, k, space) {
  if (GROUND.column === undefined) return 0;
  if (i !== AT[0] || k !== AT[1] || space !== asked.place) { asked.said = GROUND.column(i, k, space); AT[0] = i; AT[1] = k; asked.place = space; }
  return asked.said === AT ? AT[2] : asked.said;
}

export function cubesOf(at, wide) { const b = sideOf() / LEAST, first = Math.ceil((at - wide / 2) / b - 1e-6), last = Math.ceil((at + wide / 2) / b - 1e-6) - 1; return last < first ? [Math.round(at / b) * b, b] : [((first + last) / 2) * b, (last - first + 1) * b]; }
export function land(x, y, z, column, cell, space, ax, ay, az) {
  if (!LESS) lacked.asks++;
  let c; c = column;
  if (typeof GROUND.voxel === "function") return ofCubes(x, y, z, c, cell, space);
  const v = LESS ? +(column - y) : ax === undefined || az === undefined ? +GROUND.land(+x, +y, +z, c, cell, space) : ay === undefined ? +GROUND.land(ax, +y, az, c, cell, space) : +GROUND.land(ax, ay, az, c, cell, space); return v > -DEEP && v < DEEP ? v : +odd(v, +x, +y, +z, c, cell, space);
}
function ofCubes(x, y, z, column, cell, space) {
  const b = sideOf() / LEAST, o = cell > 0 ? 0 : OFF, v = y / b, j = Math.round((y + o) / b), f = Math.max(v - j + 0.5, 0);
  if (j >= column) return Math.min((column - 0.5 - v) * b, 0);
  const i = Math.round((x + o) / b), k = Math.round((z + o) / b), held = handed(i, k, space), solid = isCube(i, j, k, column, held, space), is = solid ? 1 : -1;
  if (cell > 0) return is * Math.min(f, 1 - f) * b;
  return is * Math.min(isCube(i, j + 1, k, column, held, space) === solid ? 2 - f : 1 - f, isCube(i, j - 1, k, column, held, space) === solid ? 1 + f : f) * b;
}
function odd(v, x, y, z, column, cell, space) {
  if (v >= DEEP || v <= -DEEP) return Math.max(-DEEP, Math.min(DEEP, v));
  lacked.n++; lacked.x = x; lacked.y = y; lacked.z = z; lacked.column = column;
  const e = sideOf() / LEAST / 1024, w = +GROUND.land(x + e, y, z + e, GROUND.column === undefined ? 0 : GROUND.column(x + e, z + e, space), cell, space);
  return w > -DEEP && w < DEEP ? w : -e;
}
export function column(x, z, space, ax, az) {
  if (typeof GROUND.voxel === "function") {
    const b = sideOf() / LEAST, t = GROUND.top(Math.round((x + OFF) / b), Math.round((z + OFF) / b), space); if (t > -DEEP && t < DEEP) return t;
    if (!(t >= DEEP || t <= -DEEP)) { lacked.n++; lacked.x = +x; lacked.y = NaN; lacked.z = +z; }
    return t >= DEEP ? DEEP : -DEEP;
  }
  if (GROUND.column === undefined) return 0;
  if (x !== AT[0] || z !== AT[1] || space !== asked.place) { const c = ax === undefined || az === undefined ? GROUND.column(+x, +z, space) : GROUND.column(ax, az, space); AT[0] = x; AT[1] = z; asked.place = space; if (typeof c === "number") { asked.said = AT; return (AT[2] = c); } asked.said = c; }
  if (asked.said === AT) return AT[2];
  return asked.said;
}
export function surfacesOf() { return GROUND.surfaces ?? NONE; }
export function painted() { return (GROUND.shader ?? "").includes("groundOver("); }


export function groundShares_(x, y, z, up, deep, space, open) { if (GROUND.lies === undefined) return 0; return GROUND.lies(x, y, z, up, deep, space, open); }

const ONE = [0]; export function shares(x, y, z, up, deep, space, open) { const s = groundShares_(x, y, z, up, deep, space, open) ?? NONE; if (typeof s !== "number") return s; ONE[0] = s; return ONE; }
export function ofShader() { return groundShares_.wgsl; }
export function shaded() { return typeof GROUND.lies !== "function" || !!ofShader(); }
export function carried() { return lied() !== 0 && (!shaded() || (GROUND.shader ?? "").includes("landLies(")); }
export function lied() { const n = Object.keys(surfacesOf()).length; return typeof GROUND.lies !== "function" || voxels() || n === 0 || n > 12 ? 0 : n > 6 ? 4 : n > 3 ? 2 : 1; }

;$run.rule=2;$module("land/said.js",$m,{});
