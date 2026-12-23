import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./girths.js";$run.rule=3;
import { clamp } from "./person.js";
const WAYS = 24, ROW = 0.004, TURN = Math.PI * 2, kept = new WeakMap(), nth = (a, f) => Float32Array.from(a).sort()[Math.round(f * (a.length - 1))];

export function bandOf(g, U) {
  const was = kept.get(g); if (was) return was;
  let low = 9, top = -9; for (let o = 1; o < g.n * 3; o += 3) { low = Math.min(low, g.P[o] * U); top = Math.max(top, g.P[o] * U); }
  
  const R = Math.ceil((top - low) / ROW) + 1, on = new Uint8Array(R * WAYS), v = new Float64Array(9);
  for (let c = 0; c < g.c; c += 3) { for (let k = 0; k < 9; k++) v[k] = g.P[g.CP[c + ((k / 3) | 0)] * 3 + (k % 3)] * U;
    const long = Math.max(Math.hypot(v[0] - v[3], v[1] - v[4], v[2] - v[5]), Math.hypot(v[3] - v[6], v[4] - v[7], v[5] - v[8]), Math.hypot(v[0] - v[6], v[1] - v[7], v[2] - v[8])), m = Math.max(1, Math.ceil(long / ROW));
    for (let a = 0; a <= m; a++) for (let b = 0; b <= m - a; b++) { const p = a / m, q = b / m, r = 1 - p - q, w = Math.atan2(r * v[0] + p * v[3] + q * v[6], r * v[2] + p * v[5] + q * v[8]) / TURN; on[Math.floor((r * v[1] + p * v[4] + q * v[7] - low) / ROW) * WAYS + (Math.floor((w + 1) * WAYS) % WAYS)] = 1; } }
  
  let best = 0, seed = 0; const round = Array.from({ length: R }, (_, k) => on.subarray(k * WAYS, (k + 1) * WAYS).reduce((s, x) => s + x, 0)), most = Math.min(20, Math.max(...round));
  for (let k = 0; k < R; k++) { let e = k; while (e < R && round[e] >= most) e++; if (e - k > best) { best = e - k; seed = (k + e - 1) >> 1; } k = e; }
  
  const tops = [], lows = []; for (let w = 0; w < WAYS; w++) { let k = seed, h = 0; while (!on[k * WAYS + w] && h < R) { h++; k = clamp(seed + (h & 1 ? -1 : 1) * ((h + 1) >> 1), 0, R - 1); } let u = k, d = k; while (u + 1 < R && (on[(u + 1) * WAYS + w] || on[Math.min(u + 2, R - 1) * WAYS + w])) u++; while (d > 0 && (on[(d - 1) * WAYS + w] || on[Math.max(d - 2, 0) * WAYS + w])) d--; tops.push(low + (u + 1) * ROW); lows.push(low + d * ROW); }
  const at = (w) => ((w + 0.5) / WAYS) * TURN, slope = [nth(tops, 0.5), 0, 0];
  for (let t = 0; t < 3; t++) { const d = tops.map((_, w) => clamp(tops[w] - slope[0] - slope[1] * Math.cos(at(w)) - slope[2] * Math.sin(at(w)), -0.02, 0.02)); for (let w = 0; w < WAYS; w++) { slope[1] += (2 / WAYS) * d[w] * Math.cos(at(w)); slope[2] += (2 / WAYS) * d[w] * Math.sin(at(w)); } }
  const lean = (a) => slope[1] * Math.cos(a) + slope[2] * Math.sin(a), y1 = nth(tops.map((y, w) => y - lean(at(w))), 0.25), y0 = Math.min(y1 - 0.012, nth(lows.map((y, w) => y - lean(at(w))), 0.75)), c = (y1 + y0) / 2, band = { c, own: (y1 - y0) / 2, line: (a) => c + lean(a), top };
  kept.set(g, band); return band;
}

export function alongOf(band, to, half) { const reach = band.top > 1.3;
  return (y, a) => { const line = band.line(a), d = clamp(y - line, -band.own, band.own), e = to - band.c + line + (d * half) / band.own, rest = y - line - d;
    return e + (rest > 0 && reach ? (rest * (band.top - e)) / (band.top - line - band.own) : rest); }; }

export const HIGHS = Array.from({ length: 48 }, (_, i) => 1.44 - 0.02 * i);
const ringed = (R, a) => { const u = (((a / TURN) % 1) + 1) * R.length - 0.5, k = Math.floor(u), n = R.length; return R[k % n] + (R[(k + 1) % n] - R[k % n]) * (u - k); };
const atHeight = (stack, y, a) => { const q = clamp((HIGHS[0] - y) / 0.02, 0, HIGHS.length - 1.001), k = Math.floor(q); return ringed(stack[k], a) * (1 - q + k) + ringed(stack[k + 1], a) * (q - k); };


export function roundBy(made, worn) { return (x, y, z) => { const r = Math.hypot(x, z), a = Math.atan2(x, z), r0 = atHeight(made, y, a); return r > 1e-5 && r0 > 0 ? 1 + ((atHeight(worn, y, a) - r0) * Math.min(1, r / r0)) / r : 1; }; }

;$run.rule=2;$module("avatar/girths.js",$m,{});
