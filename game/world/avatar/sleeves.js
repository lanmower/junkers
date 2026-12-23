import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./sleeves.js";$run.rule=3;


import { clamp, mix, smooth } from "./person.js";
import { armhole } from "./armhole.js";
import { taut } from "./fall.js";
import { opensRound } from "./hangs.js";

export const WEB = 0.5;

const FORE = 0.12;
const TAU = 2 * Math.PI, CELL = 0.01, FROM = -0.05, ROWS = 71, WAYS = 32;

const FAR = Math.log(1e4);

export const ROOT = 0.02, TUCK = [0.008, 0.004];

export const PAST = 0.045, BARED = 0.15;
const rootAt = (an) => { let lo = -0.06, hi = 0.14; const u = 0.06 * Math.cos(an); for (let i = 0; i < 14; i++) { const a = (lo + hi) / 2; if (armhole(0.148 + (a + u) * Math.SQRT1_2, 1.335 + (u - a) * Math.SQRT1_2) < -0.007) lo = a; else hi = a; } return lo; };

export function seamOf(edge, bins) {
  const on = edge.map(([a, u, z, i]) => ({ an: (Math.atan2(z, u) + TAU) % TAU, a, u, z, i })).sort((p, q) => p.an - q.an), n = on.length;
  return Array.from({ length: bins }, (_, k) => {
    const an = (k / bins) * TAU; let q = on.findIndex((p) => p.an >= an); if (q < 0) q = 0; const B = on[q], A = on[(q + n - 1) % n], wide = (B.an - A.an + TAU) % TAU, f = wide > 1e-6 ? ((an - A.an + TAU) % TAU) / wide : 1, by = new Map();
    for (const [p, s] of [[A, 1 - f], [B, f]]) for (let e = 0; e < 4; e++) if (p.i.w[e] * s > 0) by.set(p.i.b[e], (by.get(p.i.b[e]) ?? 0) + p.i.w[e] * s);
    return [mix(A.a, B.a, f), Math.hypot(mix(A.u, B.u, f), mix(A.z, B.z, f)), by];
  });
}

export function bonesBy(from, to, f) { const by = new Map(); for (const [m, s] of [[from, 1 - f], [to, f]]) { let all = 0; for (const v of m.values()) all += v; if (all > 0) for (const [b, v] of m) by.set(b, (by.get(b) ?? 0) + (v / all) * s); } return by; }

export function downArm(by, most, arms) { let a = 0, t = 0; for (const [b, v] of by) if (arms.has(b)) a += v; else t += v; if (!(a > 0) || t <= most * (a + t)) return a + t > 0 ? Math.min(most, t / (a + t)) : most; for (const [b, v] of by) by.set(b, v * (a + t) * (arms.has(b) ? (1 - most) / a : most / t)); return most; }

export const opened = (q) => (q <= 0 ? 0 : q < 1 ? q ** 1.6 : q);

export function armOf(n, on, at) {
  const r = new Float32Array(ROWS * WAYS), near = Array.from({ length: ROWS }, () => []), P = new Float32Array(n * 3), row = (a) => clamp(Math.round((a - FROM) / CELL), 0, ROWS - 1);
  for (let i = 0; i < n; i++) { const own = on(i); if (!own) continue; const [a, u, z] = at(i), e = Math.hypot(u, z), an = Math.atan2(z, u); P[i * 3] = a; P[i * 3 + 1] = an; P[i * 3 + 2] = e; near[row(a)].push(i); if (e > 0.2) continue; const to = own === 1 ? Math.min(a + 0.012, rootAt(an) + 0.02) : a + 0.012; const q = ((Math.round((an / TAU) * WAYS) % WAYS) + WAYS) % WAYS; for (let j = row(a - 0.012); j <= row(to); j++) if (e > r[j * WAYS + q]) r[j * WAYS + q] = e; }
  
  for (let j = 0; j < ROWS; j++) { const o = j * WAYS, s = r.slice(o, o + WAYS); let some = 0; for (let q = 0; q < WAYS; q++) some += s[q] > 0; if (some < 4) { if (j) r.copyWithin(o, o - WAYS, o); continue; } for (let q = 0; q < WAYS; q++) if (!s[q]) { let b = 1, f = 1; while (!s[(q - b + WAYS) % WAYS]) b++; while (!s[(q + f) % WAYS]) f++; r[o + q] = mix(s[(q - b + WAYS) % WAYS], s[(q + f) % WAYS], b / (b + f)); } }
  { let j = 0; while (j < ROWS && !r[j * WAYS]) j++; for (let k = 0; k < j; k++) r.copyWithin(k * WAYS, j * WAYS, (j + 1) * WAYS); }
  
  for (let it = 0; it < 2; it++) { const s = r.slice(); for (let j = 0; j < ROWS; j++) for (let q = 0; q < WAYS; q++) { const o = j * WAYS; r[o + q] = Math.max(s[o + q], (s[o + ((q + 1) % WAYS)] + s[o + ((q + WAYS - 1) % WAYS)]) / 2, j && j < ROWS - 1 ? (s[o - WAYS + q] + s[o + WAYS + q]) / 2 : 0); } }
  const reach = (a, an) => { const v = clamp((a - FROM) / CELL, 0, ROWS - 1.001), j = Math.floor(v), u = (((an / TAU) % 1) + 1) % 1 * WAYS, q = Math.floor(u) % WAYS, p = (q + 1) % WAYS, g = u - Math.floor(u); return mix(mix(r[j * WAYS + q], r[j * WAYS + p], g), mix(r[(j + 1) * WAYS + q], r[(j + 1) * WAYS + p], g), v - j); };
  
  const sums = new Float64Array(256), goes = (a, an, bones, shares, to) => { const said = [], R = Math.max(0.03, reach(a, an)); let all = 0; for (let w = 2; w < 33 && all < 1e-3; w *= 2) for (let is = 5e-5 * w * w, j = row(a - w * CELL); j <= row(a + w * CELL); j++) for (const i of near[j]) { const along = P[i * 3] - a, out = P[i * 3 + 2] - R; let q = along * along + (out * out) / 2; if (q > FAR * is) continue; const d = Math.abs(P[i * 3 + 1] - an) % TAU, t = R * Math.min(d, TAU - d); q += t * t; if (q > FAR * is) continue; const s = Math.exp(-q / is); all += s; for (let k = i * 4; k < i * 4 + 4; k++) { const g = shares[k]; if (g > 0) { const b = to(bones[k]); if (!sums[b]) said.push(b); sums[b] += s * g; } } } const by = new Map(); for (const b of said) { by.set(b, sums[b]); sums[b] = 0; } return by; };
  return { reach, goes };
}


export function sleeve({ arm, a0, a1, wide, from = 0, bend = 0, bins, rows, TT, under, hem, torn = false, seed, seam = Array.from({ length: bins }, (_, k) => [a0, arm.reach(a0, (k / bins) * TAU)]) }) {
  const K = bins + 1, r = new Float32Array(K * (rows + 1)), at = [], lies = [], len = a1 - a0, b0 = Math.max(a0, from, bend), q0 = opened((b0 - a0) / len), folds = Math.min(Math.floor(bins / 5), Math.max(4, Math.round(4 + 8 * wide))), s1 = seed * 6.1, s2 = seed * 9.7 + 1, deep = wide > 0 ? 0.004 + 0.05 * wide : 0.004,  body = (a) => { let most = 0; for (let an = 2; an < 4.4; an += 0.2) most = Math.max(most, -Math.cos(an) * arm.reach(a, an)); return most + (wide > 0 ? 0.014 : 0.006); };
  const as = [], falls = new Float32Array(K), root = Float32Array.from({ length: bins + 1 }, (_, k) => (wide > 0 ? seam[k % bins][0] - a0 : 0));
  
  const opens = wide > 0 ? taut(Array.from({ length: bins }, (_, k) => { const an = (k / bins) * TAU; return 0.045 + wide * (opensRound(an, 1) + FORE * Math.max(0, Math.sin(an))); })).map((v) => v - 0.045) : null;
  for (let j = 0; j <= rows; j++) { const row = []; let inner = 0, room = 0; for (let k = 0; k <= bins; k++) {
    const t = TT[j], a = a0 + len * t + root[k] * (1 - t) ** 2, an = ((k % bins) / bins) * TAU, o = Math.max(0, opened(t) - q0) / (bend ? 1 - q0 : 1), lobe = 0.5 - 0.5 * Math.cos(folds * (an + 0.28 * Math.sin(2 * an + s1) + 0.16 * Math.sin(3 * an + s2))), back = Math.max(0, -Math.sin(an));
    
    let tight = arm.reach(a, an); if (!(wide > 0) && a > 0.4) for (let d = -0.02; d < 0.015; d += 0.01) tight = Math.max(tight, arm.reach(a + d, an)); if (a <= from) tight -= 0.004;
    
    if (wide > 0) falls[k] = tight = Math.max(tight, len * t > 0.06 && a > 0.06 ? falls[k] - 0.1 * (a - as[(j - 1) * K + k]) : 0);
    
    if (wide > 0 && len * t < 0.07) tight = mix(seam[k % bins][1] - 0.002 - (j ? 0 : TUCK[1]), tight, smooth(0, 0.07, len * t));
     const over9 = under(a, k), R = Math.max(tight + 0.002 + 0.004 * smooth(0, 0.3, t), wide > 0 ? 0 : mix(arm.reach(a0, an) + 0.002, 0, smooth(0, 1.3, t)), tight + 0.002 + (opens ? o * opens[k % bins] : 0) + deep * o ** 0.8 * (lobe - 0.4), over9 + 0.007 * smooth(0, 0.2, t) + (wide > 0 ? 0.013 * smooth(0.35, 0.65, t) : 0)); r[j * K + k] = R; inner = Math.max(inner, -Math.cos(an) * R); if (k === bins >> 1) room = body(a) + (over9 > 0 ? 0.009 + 0.016 * smooth(0.4, 0.8, t) : 0);
    as.push(a); const down = a + t * t * 0.1 * wide * back; row.push([(torn ? Math.min(down, a1 + 0.1 * wide * back - hem(an) - 0.002 * (rows - j)) : down - hem(an) * t) -  (over9 > 0 ? t * t * Math.max(0, a1 - WEB + 0.02) * (0.5 + 0.5 * Math.cos(an - Math.PI / 4)) : 0), Math.cos(an) * R, Math.sin(an) * R]); lies.push(mix(0.97, 0.5 + 0.5 * lobe, smooth(0.15, 0.6, t)));
  }
    
    const to = Math.min(inner, room); for (const [a, u, v] of row) at.push([a, u < 0 ? -to * (-u / inner) ** mix(0.15, 1, to / inner) : u, v]);
  }
  return { r, at, lies, as };
}

;$run.rule=2;$module("avatar/sleeves.js",$m,{});
