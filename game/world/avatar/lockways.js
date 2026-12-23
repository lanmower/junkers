import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lockways.js";$run.rule=3;



const KNOTS = 12, SUMS = 8; let S = new Float64Array(KNOTS * SUMS), D = new Float64Array(KNOTS * 3), E = new Float64Array(KNOTS * 3); 

export const AWAY = 8;
export function said(x, y, z) { const l = Math.hypot(x, y, z) || 1, u = 1 / Math.max(0.15, 1 - y / l); return [AWAY + (x / l) * u, AWAY + (z / l) * u]; }
export function waysOf(p, lock, down, n, locks) {
  const from = new Uint32Array(locks + 1), list = new Uint32Array(n), out = new Float32Array(2 * n); for (let i = 0; i < n; i++) from[lock[i] + 1]++; for (let k = 0; k < locks; k++) from[k + 1] += from[k]; const next = from.slice(); for (let i = 0; i < n; i++) list[next[lock[i]]++] = i;
  for (let k = 0; k < locks; k++) {
    const a = from[k], b = from[k + 1]; if (a === b) continue; S.fill(0);
    for (let j = a; j < b; j++) { const i = list[j], o = i * 3, t = (down[i] / 255) * (KNOTS - 1); for (let q = Math.max(0, Math.ceil(t - 2)), to = Math.min(KNOTS - 1, Math.floor(t + 2)); q <= to; q++) { const d = t - q, w = 1.0001 - Math.abs(d) / 2, e = q * SUMS; S[e] += w; S[e + 1] += w * d; for (let c = 0; c < 3; c++) { S[e + 2 + c] += w * p[o + c]; S[e + 5 + c] += w * d * p[o + c]; } } }
    for (let q = 0; q < KNOTS; q++) for (let c = 0, e = q * SUMS; c < 3; c++) D[q * 3 + c] = S[e] > 0 ? S[e + 5 + c] - (S[e + 1] * S[e + 2 + c]) / S[e] : 0;
    for (let it = 0; it < 2; it++) { for (let q = 0; q < KNOTS; q++) { const l = Math.hypot(D[q * 3], D[q * 3 + 1], D[q * 3 + 2]) || 1; for (let c = 0; c < 3; c++) D[q * 3 + c] /= l; } for (let q = 0; q < KNOTS; q++) for (let c = 0; c < 3; c++) E[q * 3 + c] = (D[Math.max(0, q - 1) * 3 + c] + 2 * D[q * 3 + c] + D[Math.min(KNOTS - 1, q + 1) * 3 + c]) / 4; D.set(E); }
    let up = 0, low = 0; for (let q = 0; q < KNOTS; q++) { up = Math.max(up, D[q * 3 + 1]); low = Math.min(low, D[q * 3 + 1]); } const s = up > -low ? -1 : 1;
    for (let j = a; j < b; j++) { const i = list[j], t = (down[i] / 255) * (KNOTS - 1), q = Math.min(KNOTS - 2, Math.floor(t)), f = t - q, at = (c) => s * (D[q * 3 + c] * (1 - f) + D[q * 3 + 3 + c] * f); out.set(said(at(0), at(1), at(2)), 2 * i); }
  }
  return out;
}

;$run.rule=2;$module("avatar/lockways.js",$m,{});
