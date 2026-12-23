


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
