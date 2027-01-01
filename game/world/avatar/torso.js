import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./torso.js";$run.rule=3;
import { clamp, mix, smooth } from "./person.js";

const SIGNS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
export const tableOf = ([much, s], rows, ways) => { const T = new Float64Array(rows * ways), n = rows + ways, at = Float64Array.from({ length: n * much.length }, (_, i) => (SIGNS.indexOf(s[i * 2]) * 64 + SIGNS.indexOf(s[i * 2 + 1]) - 2048) / 2047); much.forEach((m, k) => { for (let a = 0; a < rows; a++) for (let b = 0; b < ways; b++) T[a * ways + b] += m * at[k * n + a] * at[k * n + rows + b]; }); return T; };

export const rod = (a, b, c, d, f) => b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));

export function readOf(T, rows, ways, lowest, step, whole = false) {
  const turn = whole ? ways / (2 * Math.PI) : (ways - 1) / Math.PI, on = whole ? (k) => (k + ways) % ways : (k) => (k < 0 ? -k : k < ways ? k : 2 * ways - 2 - k);
   const R = new Float64Array(ways); let was = NaN, o0 = 0, o1 = 0, o2 = 0, o3 = 0, f = 0; const at = (q) => { const b = on(q); if (R[b] !== R[b]) R[b] = rod(T[o0 + b], T[o1 + b], T[o2 + b], T[o3 + b], f); return R[b]; };
  return (y, way) => { if (y !== was) { const u = clamp((y - lowest) / step, 0, rows - 1.001), j = u | 0; was = y; f = u - j; o0 = Math.max(0, j - 1) * ways; o1 = j * ways; o2 = (j + 1) * ways; o3 = Math.min(rows - 1, j + 2) * ways; R.fill(NaN); } const v = (whole ? way - Math.floor(way / (2 * Math.PI)) * 2 * Math.PI : Math.abs(way)) * turn, k = v | 0; return rod(at(k - 1), at(k), at(k + 1), at(k + 2), v - k); };
}


export const told = (y, way) => { const top = mix(1.365, 1.27, smooth(1.2, 2, way)); return smooth(1.045, 1.085, y) * mix(smooth(top, top - mix(0.02, 0.045, smooth(0.9, 1.3, way)), y), 0.5 * (smooth(1.32, 1.2, y) + smooth(1.43, 1.34, y)), smooth(1.9, 2.9, way)); };

export const joins = (x, y) => smooth(0.065, 0.09, x) * smooth(0.216, 0.177, x) * smooth(1.248, 1.295, y) * smooth(1.405, 1.385, y);




const RIBS = [
  156, 146, 138, 132, 109,  79,  71,
  158, 151, 138, 128, 107,  85,  79,
  153, 150, 138, 127, 112,  96,  89,
  150, 152, 145, 135, 124, 103,  96,
  144, 156, 163, 152, 141, 108,  96,
  138, 152, 164, 163, 156, 120, 104,
  129, 144, 160, 164, 161, 127, 109,
   105, 121, 144, 159, 163, 129, 109,
   76,  90, 121, 150, 155, 122, 103,
   56,  65,  95, 144, 137, 103,  89
];
const base = readOf(RIBS, RIBS.length / 7, 7, 1.02, 0.04);
const LOWEST = 1.04, STEP = 0.01, ROWS = 34, WAYS = 37;
let thorax = null;
export function torsoOf(F, relief) {
  thorax ??= Float64Array.from({ length: ROWS * WAYS }, (_, i) => base(LOWEST + STEP * Math.floor(i / WAYS), Math.PI * (i % WAYS) / (WAYS - 1)) / 1000);
  const T = thorax.slice();
  const start = Math.floor((F.bellyTop - LOWEST) / STEP), end = Math.ceil((F.top - LOWEST) / STEP);
  for (let k = 0; k < WAYS; k++) {
    const angle = k * Math.PI / (WAYS - 1), arc = angle * (0.143 + F.deep * 0.433);
    if (angle >= Math.PI / 2) break;
    
    
    const lateral = smooth(Math.PI / 2, Math.PI / 4.9, angle);
    const crown = base(F.up, angle) / 1000;
    for (let j = Math.max(0, start - 2); j < Math.min(ROWS, end + 3); j++) {
      const index = j * WAYS + k, v = lateral * relief(arc, LOWEST + j * STEP);
      T[index] += F.deep * v + (crown - T[index]) * v * v;
    }
  }
  return readOf(T, ROWS, WAYS, LOWEST, STEP);
}

export const aheadOf = (ring) => (x, y) => { let lo = 0, hi = 1.5; const most = ring(y, hi) * Math.sin(hi); if (x >= most) return Math.max(0, ring(y, hi) * Math.cos(hi) - 4 * (x - most)); for (let k = 0; k < 14; k++) { const w = (lo + hi) / 2; if (ring(y, w) * Math.sin(w) < x) lo = w; else hi = w; } return ring(y, lo) * Math.cos(lo); };

;$run.rule=2;$module("avatar/torso.js",$m,{});
