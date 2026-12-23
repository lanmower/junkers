import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./framing.js";$run.rule=3;
import { smooth } from "./person.js"; import { skull } from "./hats.js"; import { wayAt } from "./tresses.js";
const U = 1 / 16000, LOW = 1.3, STEP = 0.01, BINS = 44, EDGE = 0.076, EYE = 1.6;

const sides = new WeakMap(), kept = (by, P, make) => { let at = by.get(P.buffer); if (!at) by.set(P.buffer, (at = new Map())); const its = `${P.byteOffset}/${P.length}`; let is = at.get(its); if (is === undefined) at.set(its, (is = make())); return is; };

export function framed(g) {
  const turn = g.tress ? null : kept(sides, g.P, () => turns(g)), net = (q) => q && { ...q, ...kept(turn.nets, q.P, () => goes(q, turn)) };
  return turn === null ? g : { ...net(g), lo: net(g.lo), old: net(g.old) };
}

function turns(g) {
  const all = [new Float32Array(BINS), new Float32Array(BINS)], far = [0, 0], EYE9 = Math.round((EYE - LOW) / STEP); let fringe = 0, end = 9;
  for (let o = 0; o + 2 < g.P.length; o += 3) {
    const x = g.P[o] * U, y = g.P[o + 1] * U, w = g.P[o + 2] * U + 0.005, j = Math.round((y - LOW) / STEP), s = x < 0 ? 0 : 1; if (y < end) end = y; if (y > 1.615 && y < 1.65 && Math.abs(x) < 0.02 && w > 0.08) fringe++; if (j < 0 || j > EYE9 || w < EDGE) continue;
    if (y > 1.54 && Math.abs(x) > 0.045 && w > far[s]) far[s] = w; const a = Math.atan2(Math.abs(x), w), by = Math.acos(EDGE / Math.hypot(x, w)) - a; if (by > all[s][j]) all[s][j] = by;
  }
  if (fringe > 3 || Math.max(...far) < 0.08) return null; const on = end < 1.33;
  for (const [s, t] of all.entries()) {
    if (far[s] < 0.08) { t.fill(0); continue; }
    for (let k = 0; k < 2; k++) { const was = t.slice(); for (let j = 0; j <= EYE9; j++) { let sum = 0; for (let i = j - 4; i <= j + 4; i++) { const of = (e) => was[Math.min(EYE9, Math.max(0, e))]; sum += k ? of(i) : Math.max(of(i), of(i - 1), of(i + 1)); } t[j] = sum / 9; } }
    for (let j = 0; j < BINS; j++) { const y = LOW + j * STEP; t[j] = t[Math.min(j, EYE9)] * smooth(1.73, EYE, y) * (on ? smooth(1.38, 1.47, y) : 1); }
  }
  return Object.assign(all, { hems: on ? null : hems(g), nets: new WeakMap() });
}

const WAYS = 16, round = (a) => Math.min(WAYS - 1, (Math.abs(a) / Math.PI) * WAYS);
function hems(g) {
  const all = [0, 1].map(() => new Float32Array(WAYS).fill(9)); for (let o = 0; o + 2 < g.P.length; o += 3) { const y = g.P[o + 1] * U, t = all[g.P[o] < 0 ? 0 : 1], k = Math.floor(round(Math.atan2(Math.abs(g.P[o]) * U, g.P[o + 2] * U + 0.005))); if (y < 1.53 && y < t[k]) t[k] = y; }
  return all.map((t) => (at) => { const q = Math.max(0, at - 0.5), k = Math.min(WAYS - 2, Math.floor(q)), a = t[k], b = t[k + 1]; return a > 8 || b > 8 ? Math.min(a, b) : a + (b - a) * Math.min(1, q - k); });
}
function goes(g, turn) {
  const P = g.P.slice(), O = g.way?.slice(), N = P.length / 3, A = new Float32Array(N), D = new Float32Array(N), T = new Float32Array(N), q = [0, 0, 0], edge = [0, 1].map(() => new Float32Array(BINS).fill(9)), off = [0, 1].map(() => new Float32Array(BINS).fill(9));
  const at = (t, y) => { const q = Math.min(BINS - 1.001, Math.max(0, (y - LOW) / STEP)), j = Math.floor(q); return t[j] + (t[j + 1] - t[j]) * (q - j); }, place = (i) => [P[i * 3] * U, P[i * 3 + 1] * U, P[i * 3 + 2] * U + 0.005], bin = (y) => Math.min(BINS - 1, Math.max(0, Math.round((y - LOW) / STEP)));
  for (let i = 0; i < N; i++) {
    const [x, y, w] = place(i), e = x < 0 ? 0 : 1, a = Math.atan2(Math.abs(x), w), s = at(turn[e], y) * Math.min(1, (Math.PI - a) / 2.4); if (y < LOW || s < 1e-3) continue;
    const v = y - 1.6, d = Math.hypot(x, v, w), j = bin(y); D[i] = d - skull(x, v, w, d); A[i] = a + s; T[i] = s * (x < 0 ? -1 : 1); if (A[i] < edge[e][j]) edge[e][j] = A[i];
  }
  
  for (let i = 0; i < N; i++) if (T[i]) { const e = T[i] < 0 ? 0 : 1, j = bin(P[i * 3 + 1] * U); if (A[i] < edge[e][j] + 0.3 && D[i] < off[e][j]) off[e][j] = D[i]; }
  const close = off.map((t, e) => t.map((_, j) => { let sum = 0, n = 0; for (let i = Math.max(0, j - 2); i <= Math.min(BINS - 1, j + 2); i++) if (t[i] < 9) { sum += Math.min(0.018, Math.max(0, t[i] - 0.004)); n++; } return (n ? sum / n : 0) * Math.min(1, turn[e][j] / 0.3); }));
  for (let i = 0; i < N; i++) if (T[i]) {
    const [x, y, w] = place(i), e = x < 0 ? 0 : 1, c = Math.cos(T[i]), n = Math.sin(T[i]), v = y - 1.6, d = Math.hypot(x, v, w), x1 = x * c + w * n, w1 = w * c - x * n, k = (D[i] - at(close[e], y) * smooth(edge[e][bin(y)] + 1.1, edge[e][bin(y)] + 0.25, A[i]) * smooth(1.46, 1.51, y) + skull(x1, v, w1, d)) / d;
    const own = turn.hems?.[e](round(A[i] - Math.abs(T[i]))) ?? 9, up = own > 8 || y > 1.52 ? 0 : Math.max(0, Math.min(1.5, turn.hems[e](round(A[i]))) - own) * smooth(1.52, own, y);
    P[i * 3] = Math.round((x1 * k) / U); P[i * 3 + 1] = Math.round((1.6 + v * k + up) / U); P[i * 3 + 2] = Math.round((w1 * k - 0.005) / U);
    if (O) { wayAt(O, i, q, 0); const a = q[0] * c + q[2] * n, b = q[1], h = q[2] * c - q[0] * n, l = Math.abs(a) + Math.abs(b) + Math.abs(h), fold = (u, o) => (h < 0 ? (1 - Math.abs(o / l)) * (u < 0 ? -1 : 1) : u / l); O[i * 2] = Math.round((fold(a, b) + 1) * 127.5); O[i * 2 + 1] = Math.round((fold(b, a) + 1) * 127.5); }
  }
  return { P, way: O };
}

;$run.rule=2;$module("avatar/framing.js",$m,{});
