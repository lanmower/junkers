import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./fronts.js";$run.rule=3;

import { clamp } from "./person.js";
const TAU = 2 * Math.PI;


export function frontLine(down, x0, at, out) {
  const R = down.length - 1, x1 = Math.sin(at * TAU) * out(at, R);
  return Float64Array.from(down, (t, j) => { const x = x0 + (x1 - x0) * t * t; let a = at * t; for (let it = 0; it < 4; it++) a = Math.asin(Math.min(0.9, x / Math.max(0.03, out(a, j)))) / TAU; return a; });
}

export function goreLine(rows, x0, out) {
  const broad = (j) => { let m = 0; for (let q = 1; q <= 24; q++) m = Math.max(m, Math.sin((q / 96) * TAU) * out(q / 96, j)); return m; }, part = x0 / broad(0);
  return Float64Array.from({ length: rows }, (_, j) => { const x = part * broad(j); let a = 0.1; for (let it = 0; it < 8; it++) a = Math.asin(Math.min(0.95, x / Math.max(0.03, out(a, j)))) / TAU; return a; });
}

export const onGore = (a, from, to) => { const t = a - Math.round(a), m = Math.abs(t); return m >= 0.25 ? a : Math.round(a) + Math.sign(t) * (m <= from ? (m * to) / from : to + ((m - from) * (0.25 - to)) / (0.25 - from)); };

export function turnsOn(a, d, out) {
  const at = (u) => { const r = out(u); return [Math.sin(u * TAU) * r, Math.cos(u * TAU) * r]; }, p = at(a); let s = d / (TAU * Math.max(0.03, out(a)));
  for (let it = 0; it < 3; it++) { const q = at(a + s); s *= Math.abs(d) / Math.max(1e-6, Math.hypot(q[0] - p[0], q[1] - p[1])); } return s;
}

export const columnAt9 = (k, bins, a, span, n, s0, s1) => { const n0 = s0 > 0 ? n : 0, n1 = s1 > 0 ? n : 0; return k < n0 ? a + (s0 * k) / n0 : k > bins - n1 ? a + span - (s1 * (bins - k)) / n1 : a + s0 + ((k - n0) / (bins - n0 - n1)) * (span - s0 - s1); };

export function fromEdges(P, K, R, free) {
  const D = new Float32Array(K * (R + 1)), run = new Float64Array(K);
  for (let j = 0; j <= R; j++) { const g = j * K; for (let k = 1; k < K; k++) { const a = (g + k - 1) * 3, b = a + 3; run[k] = run[k - 1] + Math.hypot(P[b] - P[a], P[b + 1] - P[a + 1], P[b + 2] - P[a + 2]); } const lo = free(j, 0), hi = free(j, 1); for (let k = 0; k < K; k++) D[g + k] = Math.min(lo ? run[k] : 9, hi ? run[K - 1] - run[k] : 9); }
  return D;
}


export function edgeRuns(hem, side, R, bins, from, id) {
  const n = hem.pts.length - 1, up = (s) => Array.from({ length: R - from[s] + 1 }, (_, e) => side(s ? bins : 0, from[s] + e)), [A, B] = [up(0), up(1)], turn = (edge, at) => { const p = hem.pts[at], q = edge[edge.length - 1], l = Math.hypot(...[0, 1, 2].map((e) => p.in[e] + q.in[e])) || 1; q.in = p.in = [0, 1, 2].map((e) => (p.in[e] + q.in[e]) / l); };
  turn(A, 0); turn(B, n); B.reverse(); const m = A.length - 1; hem.of = [id, m, m + n, 0];
  return [{ kind: "side", pts: A, shut: false, of: [id, 0, m, 0] }, hem, { kind: "side", pts: B, shut: false, of: [id, m + n, m + n + B.length - 1, 0] }];
}

export function drawnIn(x, z, to) { const r = Math.hypot(x, z) || 1, a = x * (1 + (to / r - 1) * (x / r) ** 2); return [a, Math.sign(z) * Math.sqrt(Math.max(0, to * to - a * a))]; }

export function edgeOn(runs, y) {
  let x = null;
  for (const { pts } of runs) for (let k = 1; k < pts.length; k++) { const a = pts[k - 1].p, b = pts[k].p, p = a[1] - y, q = b[1] - y; if (p * q > 0 || p === q || a[2] < 0) continue; const at = Math.abs(a[0] + ((b[0] - a[0]) * p) / (p - q)); if (x === null || at < x) x = at; }
  return x;
}

;$run.rule=2;$module("avatar/fronts.js",$m,{});
