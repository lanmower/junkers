import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./fur.js";$run.rule=3;

import { clamp, mix, smooth } from "./person.js";
import { norm } from "../lib/vectors.mjs";
import { formOf } from "./forms.js";
import { WIDE } from "./strands.js";
const add = (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];

export function tailOf(tone, tone2, matter) {
  const P = [[0, 0, 0.01], [0, -0.06, -0.08], [0.01, -0.1, -0.17], [0.025, -0.07, -0.26], [0.04, 0.02, -0.33], [0.05, 0.12, -0.38], [0.055, 0.19, -0.47]], own = { shape: "curve", matter, turn: [0, 0, 0] };
  return [{ ...own, points: P.slice(0, 6), r: [0.034, 0.054, 0.079, 0.092, 0.088, 0.046], tone }, { ...own, points: [P[4], P[5], P[6]], r: [0.084, 0.07, 0.018], tone: tone2, over: true }];
}

export function furred(s, form, many) {
  const { C, long } = formOf(s.shape === "cone" ? { ...s, shape: "curve", points: [s.at, s.at.map((v, e) => mix(v, s.to[e], 0.5) - (e === 1 ? 0.012 : 0)), s.to] } : s), n = C.length, P = [], N = [], A = [], U = [], at = (y) => { const q = clamp(y, 0, long); let k = 0; while (k < n - 2 && C[k + 1].y < q) k++; const a = C[k], b = C[k + 1], f = clamp((q - a.y) / (b.y - a.y || 1e-6)), m = (u, v) => [0, 1, 2].map((e) => mix(u[e], v[e], f)), past = y - q, way = norm(m(a.way, b.way)); return { c: add(m(a.c, b.c), way, past), way, n: norm(m(a.n, b.n)), b: norm(m(a.b, b.b)), r: mix(a.r, b.r, f), bend: add(b.way, a.way, -1).map((v) => v / (b.y - a.y || 1)) }; };
  const wide = Math.max(...C.map((q) => q.r)), few = many > 2 ? 0.7 : 1, dice = (i, k) => { const x = Math.sin(i * 12.99 + k * 78.2) * 43758.5; return x - Math.floor(x); };
  
  const L = form > 3 ? 0 : Math.max(4, Math.round(clamp((2 * Math.PI * wide) / 0.055, 5, 11) * [1, 0.8, 0.5][form - 1] * few)), M = L ? 2 * L : 4, rows = Math.max(L ? 4 : 3, Math.round(long / (wide * [0.26, 0.45, 0.8, 1.4][form - 1]) * few)), end = Math.min(0.75 * wide, 0.12 * long);
  const lines = Array.from({ length: M }, (_, i) => {
    const k = i >> 1, ridge = L && i & 1, d = dice(k, 1), e = dice(k, 2), long9 = long + end * (L ? (ridge ? 0.3 + 0.7 * d : -0.55 + 0.3 * e) : 0.4), gap = (2 * Math.PI) / (L || M);
    return Array.from({ length: rows + 1 }, (_, j) => {
      const t = j / rows, y = t * long9, q = at(y), far = smooth(0.1, 1, t), wander = L ? (ridge ? 0.12 : 0.3) * gap * Math.sin(6.5 * t + 6.3 * d) * smooth(0, 0.2, t) : 0, a = (L ? (k + (ridge ? 0.5 : 0)) : i) * gap + wander + 0.8 * t;
      const o = [0, 1, 2].map((e) => q.n[e] * Math.sin(a) + q.b[e] * Math.cos(a)), open = clamp(1 - 1.5 * q.r * (q.bend[0] * o[0] + q.bend[1] * o[1] + q.bend[2] * o[2])), h = L ? open * ((2.6 * t * (0.8 + 0.4 * d) + e + (ridge ? 0 : 0.5)) % 1) : 0, r = (few < 1 ? 1.22 : 1.1) * q.r * mix(0.72, 1, smooth(0, ridge ? 0.1 : 0.22, t)) * (L ? (ridge ? 0.97 + 0.24 * h * h * smooth(0.05, 0.3, t) : 0.93 - 0.08 * far + 0.03 * h) : 1) * Math.sqrt(Math.max(0, 1 - smooth(1 - (end * 1.5) / long9, 1, t) ** 2));
      return { p: add(q.c, o, r), o, way: q.way, high: !L || ridge ? 1 : 0.65, across: ((L ? k + (ridge ? 0.5 : 0) : i) * gap * wide) / WIDE };
    });
  });
  const way = (i, j) => { const a = lines[(i + M - 1) % M][j].p, b = lines[(i + 1) % M][j].p, c = lines[i][Math.min(rows, j + 1)].p, d = lines[i][Math.max(0, j - 1)].p, u = [0, 1, 2].map((e) => b[e] - a[e]), v = [0, 1, 2].map((e) => c[e] - d[e]), x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], o = lines[i][j].o, l = Math.hypot(...x); return l < 1e-9 ? lines[i][j].way : norm(add(o.map((v) => v * 0.6), x, (x[0] * o[0] + x[1] * o[1] + x[2] * o[2] < 0 ? -1 : 1) / l)); };
  const ways = lines.map((l, i) => l.map((_, j) => way(i, j))), put = (i, j) => { const q = lines[i % M][j]; P.push(...q.p); N.push(...ways[i % M][j]); A.push(q.high); U.push(q.across + (i === M ? (2 * Math.PI * wide) / WIDE : 0), 1); };
  for (let i = 0; i < M; i++) for (let j = 0; j < rows; j++) { put(i, j); put(i + 1, j); put(i + 1, j + 1); if (j + 1 < rows || lines[i][rows].p.some((v, e) => Math.abs(v - lines[(i + 1) % M][rows].p[e]) > 1e-5)) { put(i, j); put(i + 1, j + 1); put(i, j + 1); } }
  const m = P.length / 3; return turnedOut({ s: { ...s, matter: "hair" }, n: m / 3, P: new Float32Array(P), N: new Float32Array(N), E: new Float32Array(m), U: new Float32Array(U), A: new Float32Array(A) });
}

function turnedOut(o) { const { P, N, A } = o; let s = 0; for (let i = 0; i < P.length; i += 9) { const u = [0, 1, 2].map((e) => P[i + 3 + e] - P[i + e]), v = [0, 1, 2].map((e) => P[i + 6 + e] - P[i + e]); s += (u[1] * v[2] - u[2] * v[1]) * N[i] + (u[2] * v[0] - u[0] * v[2]) * N[i + 1] + (u[0] * v[1] - u[1] * v[0]) * N[i + 2]; } if (s < 0) for (let i = 0; i < P.length; i += 9) { for (const L of [P, N]) for (let e = 0; e < 3; e++) [L[i + 3 + e], L[i + 6 + e]] = [L[i + 6 + e], L[i + 3 + e]]; [A[i / 3 + 1], A[i / 3 + 2]] = [A[i / 3 + 2], A[i / 3 + 1]]; } return o; }


export function lock(j, k) { const s = Math.sin(j * 12.9898 + k * 78.233) * 43758.5453, d = s - Math.floor(s); return (j + k) & 1 ? [-0.55 - 0.3 * d, 0.7] : [0.65 + 0.55 * d, 1]; }

;$run.rule=2;$module("avatar/fur.js",$m,{});
