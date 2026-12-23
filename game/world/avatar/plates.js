import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./plates.js";$run.rule=3;



import { clamp, mix, smooth } from "./person.js";
import { hull } from "./straps.js";
import { cross, dot, norm, sub } from "../lib/vectors.mjs";
const TAU = 2 * Math.PI;

function rayTo(H, x, y) { let far = 0; for (let i = 0, n = H.length; i < n; i++) { const a = H[i], b = H[(i + 1) % n], ex = b[0] - a[0], ey = b[1] - a[1], q = x * ey - y * ex; if (Math.abs(q) < 1e-12) continue; const r = (a[0] * ey - a[1] * ex) / q, k = (a[0] * y - a[1] * x) / q; if (k >= -1e-6 && k <= 1 + 1e-6 && r > far) far = r; } return far; }
const LEVELS = 16, WAYS = 36;


export function wayRound9(cloud, A, B, front, t0, t1, spans = null) {
  const d = norm(sub(B, A)), f = norm(sub(front, d.map((v) => v * dot(front, d)))), s = cross(d, f), step = (t1 - t0) / (LEVELS - 1), rows = Array.from({ length: LEVELS }, () => []);
  for (let i = 0; i < cloud.n; i++) { const p = [cloud.at[i * 3] - A[0], cloud.at[i * 3 + 1] - A[1], cloud.at[i * 3 + 2] - A[2]], t = dot(p, d), q = (t - t0) / step; if (cloud.arm && cloud.arm.has[i] && (t > cloud.arm.from || dot(p, f) < 0)) continue; for (let j = Math.max(0, Math.ceil(q - 1)); j <= Math.min(LEVELS - 1, Math.floor(q + 1)); j++) rows[j].push([dot(p, s), dot(p, f), i]); }
  const g = new Float32Array(LEVELS * WAYS); rows.forEach((P, j) => { if (P.length < 6) return; const H = hull(P); if (H.length > 2) for (let k = 0; k < WAYS; k++) g[j * WAYS + k] = rayTo(H, Math.sin((k / WAYS) * TAU), Math.cos((k / WAYS) * TAU));  if (spans !== null) { const far = new Float32Array(WAYS); for (const [x, y] of P) { const q = (Math.atan2(x, y) / TAU) * WAYS, o = Math.hypot(x, y); for (let k = Math.ceil(q - 1); k <= q + 1; k++) { const c = (k + WAYS) % WAYS; if (o > far[c]) far[c] = o; } } for (let k = 0; k < WAYS; k++) if (far[k] > 0) { const a = Math.min(k, WAYS - k) / WAYS * TAU, o = j * WAYS + k; g[o] = mix(g[o], far[k], smooth(0.4, 0.8, a) * smooth(1.9, 1.5, a)); } } });
  
  for (let j = 1; j < LEVELS; j++) if (!g[j * WAYS]) g.copyWithin(j * WAYS, (j - 1) * WAYS, j * WAYS); for (let j = LEVELS - 2; j >= 0; j--) if (!g[j * WAYS]) g.copyWithin(j * WAYS, (j + 1) * WAYS, (j + 2) * WAYS); if (!(g[0] > 0)) return null;
  
  let e = g.slice(); for (let it = 0; it < (spans === null ? 12 : 4); it++) { const was = e; e = new Float32Array(g.length); for (let j = 0; j < LEVELS; j++) for (let k = 0; k < WAYS; k++) { const o = j * WAYS, up = Math.max(0, j - 1) * WAYS, down = Math.min(LEVELS - 1, j + 1) * WAYS; e[o + k] = Math.max(g[o + k], 0.3 * was[o + k] + 0.2 * (was[o + ((k + 1) % WAYS)] + was[o + ((k + WAYS - 1) % WAYS)]) + 0.15 * (was[up + k] + was[down + k])); } }
  if (spans !== null) for (let k = 0; k < WAYS; k++) { const H = []; for (let j = 0; j < LEVELS; j++) { const v = e[j * WAYS + k]; while (H.length > 1 && (H[H.length - 1][1] - H[H.length - 2][1]) * (j - H[H.length - 2][0]) <= (v - H[H.length - 2][1]) * (H[H.length - 1][0] - H[H.length - 2][0])) H.pop(); H.push([j, v]); } for (let i = 1; i < H.length; i++) for (let j = H[i - 1][0] + 1; j < H[i][0]; j++) e[j * WAYS + k] = mix(e[j * WAYS + k], mix(H[i - 1][1], H[i][1], (j - H[i - 1][0]) / (H[i][0] - H[i - 1][0])), spans); }
   if (spans !== null) for (let j = LEVELS - 2; j >= 0; j--) for (let k = 0; k < WAYS; k++) { const o = j * WAYS + k; e[o] = Math.max(e[o], (e[o + WAYS] - 0.4 * step) * smooth(1.4, 1.8, (Math.min(k, WAYS - k) / WAYS) * TAU)); }
  const at = (a, t) => { const x = Math.sin(a), y = Math.cos(a); return [A.map((v, k) => v + d[k] * t), s.map((v, k) => v * x + f[k] * y)]; };
  const r = (a, t) => { const q = clamp((t - t0) / step, 0, LEVELS - 1.001), j = Math.floor(q), v = q - j, w = ((((a / TAU) % 1) + 1) % 1) * WAYS, k = Math.floor(w) % WAYS, u = w - Math.floor(w), k1 = (k + 1) % WAYS; return mix(mix(e[j * WAYS + k], e[j * WAYS + k1], u), mix(e[(j + 1) * WAYS + k], e[(j + 1) * WAYS + k1], u), v); };
  const near = (a, t) => { const P = rows[clamp(Math.round((t - t0) / step), 0, LEVELS - 1)], o = r(a, t), x = Math.sin(a) * o, y = Math.cos(a) * o; let b = 9, is = -1; for (const p of P) { const l = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (l < b) { b = l; is = p[2]; } } return is; };
  return { d, at, r, near, tell: (p) => { const q = sub(p, A), x = dot(q, s), y = dot(q, f); return [Math.atan2(x, y), dot(q, d), Math.hypot(x, y)]; } };
}

export function bandOn(R, a, t, w, lift) { const [c, n] = R.at(a, t), r0 = R.r(a, t - w), r1 = R.r(a, t + w), r = Math.max(R.r(a, t), (r0 + r1) / 2) + lift; return { p: c.map((v, k) => v + n[k] * r), out: norm(n.map((v, k) => 2 * w * v + (r0 - r1) * R.d[k])), side: norm(R.d.map((v, k) => 2 * w * v + (r1 - r0) * n[k])), on: R.near(a, t) }; }

const ROLLS = [[[0, 0.15], [0.35, 0.95], [1.3, 0.95], [1.8, 0]], [[0, 0.7], [1.2, 0.9], [1.7, 0]], [[0, 0.4]]], rolled = (K, e) => { for (let i = 1; i < K.length; i++) if (e <= K[i][0]) return mix(K[i - 1][1], K[i][1], (e - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K.length > 1 ? 0 : K[0][1]; };


export function sheet(R, o, fine, tri) {
  const { marks, half, out, lap = 0.0035, roll = 0.0045, keels = [], behind = false, over = false, dim = null, studs = [] } = o, cols = (o.cols ?? [24, 14, 8])[fine], rows = (o.rows ?? [4, 2, 1])[fine], B = behind ? Math.PI : 0, K = ROLLS[fine], shut = !half, rim = roll ? K.map(([e]) => e * roll) : [0], N = marks.length - 1;
  
  const U = []; if (shut) for (let k = 0; k <= cols; k++) U.push({ s: -1 + (2 * k) / cols }); else { for (const e of [-1, ...rim]) U.push({ s: -1, e }); for (let k = 1; k < cols; k++) U.push({ s: -1 + (2 * k) / cols }); for (const e of [...rim.slice().reverse(), -1]) U.push({ s: 1, e }); }
  
  const V = over ? [{ m: 0, q: 0 }] : [-1, ...rim].map((e) => ({ m: 0, q: 0, e, up: true })); for (let m = 0; m < N; m++) { for (let k = 1; k < rows; k++) V.push({ m, q: k / rows }); if (m < N - 1) V.push({ m, q: 1, low: true }, { m: m + 1, q: 0, step: true }); } for (const e of [...rim.slice().reverse(), -1]) V.push({ m: N - 1, q: 1, e, up: false });
  const G = V.map((v) => U.map((u) => {
    const s = u.s, long = marks[N](s) - marks[0](s), w = Math.sign(long), t0 = marks[v.m](s), t1 = marks[v.m + 1](s); let t = mix(t0, t1, v.q), e1 = 9; if (v.e !== undefined) { e1 = Math.max(0, v.e); t += (v.up ? 1 : -1) * w * e1; } else e1 = Math.min(Math.abs(t - marks[0](s)), Math.abs(marks[N](s) - t)); if (v.step) t += w * 0.0012;
    let a, e2 = 9; if (shut) a = s * Math.PI; else { const h = half(t), r = R.r(s * h + B, t) + 1e-4; e2 = u.e !== undefined ? Math.max(0, u.e) : 9; a = u.e !== undefined ? s * Math.max(0, h - e2 / r) : s * Math.max(0.01, h - (rim[rim.length - 1] + 0.001) / r); }
    const inner = v.e === -1 || u.e === -1, e = Math.min(e1, e2), [c, n] = R.at(a + B, t), q9 = v.step ? 0 : v.q, r = R.r(a + B, t) + (inner ? -0.0015 : out(a, t, s) + (v.m < N - 1 || v.low ? lap * q9 * q9 : 0) + (roll ? roll * rolled(K, e) : 0)); return { p: c.map((x, k) => x + n[k] * r), out: n, a: a + B, t, e, dark: inner ? 1 : v.step ? 0.5 : dim ? dim(t, s) : 0, own: {} };
  }));
  
  
  if (fine === 0) for (const [s, t] of studs) { const a = half(t) * s, [c, n] = R.at(a + B, t), h = R.r(a + B, t) + out(a, t, s), p = c.map((v, k) => v + n[k] * h), w = cross(R.d, n), q = roll * 1.1, at = (k, r, up) => { const x = Math.cos((k * TAU) / 6), y = Math.sin((k * TAU) / 6), g = norm(n.map((v, e) => v * (1.2 - r) + (R.d[e] * x + w[e] * y) * r)); return { p: p.map((v, e) => v + (R.d[e] * x + w[e] * y) * q * r + n[e] * up * q), n: g, a: a + B, t, e: 0, dark: 0, own: {} }; }; for (let k = 0; k < 6; k++) { const A = at(k, 1, 0), C = at(k + 1, 1, 0), E = at(k + 1, 0.62, 0.62), F = at(k, 0.62, 0.62); tri(A, C, E, true); tri(A, E, F, true); tri(F, E, at(k, 0, 0.75), true); } }
  const I = V.length - 1, J = U.length - 1, face = []; let flip = 0; for (let i = 0; i < I; i++) for (let j = 0; j < J; j++) { const n = cross(sub(G[i + 1][j + 1].p, G[i][j].p), sub(G[i + 1][j].p, G[i][j + 1].p)); face.push(n); flip += dot(n, G[i][j].out); } const turn = flip < 0 ? -1 : 1, unit = face.map((n) => norm(n.map((v) => v * turn))), keel = new Set(keels.map((s) => U.reduce((b, u, k) => (Math.abs(u.s - s) < Math.abs(U[b].s - s) ? k : b), 0)));
  const faced = (i, j, ci, cj) => { const own = unit[ci * J + cj], n = [0, 0, 0]; for (const y of [i - 1, i]) for (const x0 of [j - 1, j]) { const x = shut ? (x0 + J) % J : x0; if (y < 0 || y >= I || x < 0 || x >= J || (keel.has(j) && x !== cj)) continue; const q = unit[y * J + x]; if (dot(q, own) > 0.77) for (let k = 0; k < 3; k++) n[k] += face[y * J + x][k] * turn; } return norm(n); };
  for (let i = 0; i < I; i++) for (let j = 0; j < J; j++) { const c = [[i, j], [i, j + 1], [i + 1, j + 1], [i + 1, j]].map(([y, x]) => ({ ...G[y][x], n: faced(y, x, i, j) })), edge = roll > 0 && fine < 2 && (c[0].e + c[2].e) / 2 < rim[rim.length - 1] - 1e-6; const [a, b, d, e] = turn > 0 ? [0, 1, 2, 3] : [0, 3, 2, 1]; tri(c[a], c[b], c[d], edge); tri(c[a], c[d], c[e], edge); }
}

export const GIRDED = { shins: Math.PI, guards: 1.35, thighs: 1.75, knees: 1.3 };
const peak = (a, w) => Math.max(0, 1 - Math.abs(a) / w);

export const SHEETS = {
  
  
  shins: (R, t0, t1, g, u, whole, alone, size, arm, tight) => { const l = t1 - t0; if (tight) { const up = t0 - 0.07 * u, foot = t0 + 0.062 * u, soft = (a) => Math.max(0, Math.cos(a)); return [
      { marks: [(s) => t0 + (0.03 - 0.022 * s * s) * u, (s) => t1 + (0.012 * peak(s, 0.5) - 0.02 * smooth(0.4, 1, Math.abs(s))) * u], half: (t) => mix(2.0, 1.7, smooth(0, 0.6, (t - t0) / l)), rows: [10, 5, 3], roll: 0.004, out: (a, t) => { const v = (t - t0) / l; return 0.6 * g + u * (0.004 * soft(a) ** 6 + 0.006 * smooth(0.85, 1.02, v) * soft(a)); } },
       { marks: [(s) => up + 0.004 * u * s * s, (s) => foot - 0.004 * u * s * s], half: (t) => 0.95 * (1 - 0.84 * Math.abs((2 * (t - up)) / (foot - up) - 1) ** 1.8), rows: [10, 5, 3], cols: [14, 8, 5], roll: 0.003, bends: (t) => mix(0.6, 0, clamp((t - t0) / (0.1 * u) + 0.4, 0, 1)), out: (a, t) => { const v = (t - t0) / u; return mix(-0.004 * u, 0.6 * g + u * (0.004 * soft(a) ** 6 + mix(0.0045, 0.0005, smooth(0.03, 0.044, v))), smooth(-0.05, 0.02, v)) + 0.007 * u * soft(a * 1.4) ** 2 * Math.max(0, 1 - (v / 0.042) ** 2); } },
      ...[0.2, 0.6].map((v) => strap(R, mix(t0, t1, v), 1.75, u, 0.6 * g + 0.002 * u))]; }  const fits = (v) => g * mix(whole ? 1 : 0.7, 0.35, smooth(0.25, 0.8, v)); return [{ marks: [(s) => t0 - (0.036 * peak(s, 0.34) - (whole ? 0.014 : 0.03) * smooth(0.5, 1, Math.abs(s))) * u, (s) => mix(t0, t1, 0.7) + 0.012 * u * peak(s, 0.4), () => mix(t0, t1, 0.86), (s) => t1 - (whole ? 0 : 0.016) * u * smooth(0.3, 1, Math.abs(s))], ...(!whole && { half: (t) => mix(1.7, GIRDED.guards, smooth(0, 0.8, (t - t0) / l)) }), keels: [0], out: (a, t) => { const v = (t - t0) / l; return fits(v) + u * (0.011 * peak(a, 0.62) * smooth(-0.12, 0.08, v) + 0.009 * smooth(0.82, 1, v) * Math.max(0, Math.cos(a)) + 0.005 * smooth(0.12, -0.06, v)); } }, ...(whole ? [] : [[0.2, 1.66], [0.58, 1.46]].map(([v, h]) => strap(R, mix(t0, t1, v), h, u, fits(v) + 0.002 * u)))]; },
  
  forearms: (R, t0, t1, g, u, whole) => { const l = t1 - t0; return [{ marks: [(s) => t0 - 0.024 * u * peak(s, 0.5) + 0.008 * u * smooth(0.5, 1, Math.abs(s)), () => mix(t0, t1, 0.66), () => mix(t0, t1, 0.83), () => t1], half: whole ? null : () => 2.2, keels: [0], roll: 0.004, out: (a, t) => { const v = (t - t0) / l; return g * 0.8 + u * (0.0065 * peak(a, 0.7) * smooth(1, 0.7, v) + 0.008 * smooth(0.3, -0.1, v)); } }, ...(whole ? [] : [0.22, 0.6].map((v) => strap(R, mix(t0, t1, v), 2.15, u)))]; },
  
  arms: (R, t0, t1, g, u) => { const l = t1 - t0; return [{ marks: [(s) => t0 - 0.03 * u * peak(s, 0.9), () => mix(t0, t1, 0.36), () => mix(t0, t1, 0.68), () => t1], half: (t) => mix(1.75, 2.1, (t - t0) / l), keels: [0], lap: 0.006, out: (a, t) => { const v = (t - t0) / l; return g + u * (0.006 * peak(a, 0.8) + 0.008 * smooth(0.5, 0, v) * peak(a, 1.6)); } }, strap(R, mix(t0, t1, 0.8), 2.05, u)]; },
  thighs: (R, t0, t1, g, u) => { const l = t1 - t0; return [{ marks: [(s) => t0 + (0.006 - 0.018 * peak(s, 0.9)) * u, () => mix(t0, t1, 0.72), (s) => t1 - 0.012 * u * smooth(0.4, 1, Math.abs(s))], half: () => GIRDED.thighs, keels: [0], out: (a, t) => { const v = (t - t0) / l; return g + u * (0.008 * peak(a, 0.6) + 0.005 * smooth(0.8, 1, v)); } }, ...[0.25, 0.65].map((v) => strap(R, mix(t0, t1, v), 1.7, u))]; },
  
  knees: (R, t0, t1, g, u) => { const l = t1 - t0, cup = (a, v) => Math.max(0, 1 - (a / 1.25) ** 2) * Math.max(0, 1 - (2 * v - 1) ** 2); return [{ marks: [(s) => t0 + 0.012 * u * smooth(0.3, 1, Math.abs(s)), (s) => mix(t0, t1, 0.52), (s) => t1 - 0.016 * u * smooth(0.3, 1, Math.abs(s))], half: () => GIRDED.knees, keels: [0],  bends: (t) => mix(0.7, 0.3, clamp((t - t0) / l, 0, 1)), lap: 0.002, cols: [16, 10, 6], rows: [4, 2, 1], out: (a, t) => { const v = (t - t0) / l; return g + u * (0.02 * cup(a, v) + 0.004 * peak(a, 0.5)); } },  ...[0.1, 0.9].map((v) => ({ ...strap(R, mix(t0, t1, v), 1.2, u), bends: (t, a) => mix(v < 0.5 ? 0.96 : 0.04, mix(0.7, 0.3, v), smooth(2.1, GIRDED.knees, Math.PI - Math.abs(a - Math.PI))) }))]; },
  
  shoulders: (R, t0, t1, g, u) => { const l = t1 - t0; return [{ marks: [(s) => t0 + 0.03 * u * smooth(0.35, 1, Math.abs(s)), (s) => mix(t0, t1, 0.56) + 0.01 * u * peak(s, 0.8), (s) => mix(t0, t1, 0.78) + 0.01 * u * peak(s, 0.8), (s) => t1 + 0.01 * u * peak(s, 0.8)], half: () => 1.6, keels: [0], lap: 0.007, out: (a, t) => { const v = (t - t0) / l; return g + u * (0.012 * smooth(0, 0.35, v) * smooth(1.2, 0.5, v) + 0.005 * peak(a, 0.9)); } }, strap(R, mix(t0, t1, 0.85), 1.55, u)]; },
  
  pauldrons: (R, t0, t1, g, u, whole, alone, size) => { const l = t1 - t0, k = size * u; return [{ marks: [(s) => t0 + 0.05 * u * smooth(0.3, 1, Math.abs(s)), (s) => mix(t0, t1, 0.58) + 0.012 * u * peak(s, 0.8), (s) => mix(t0, t1, 0.73) + 0.013 * u * peak(s, 0.8), (s) => mix(t0, t1, 0.87) + 0.014 * u * peak(s, 0.8), (s) => t1 + 0.015 * u * peak(s, 0.8)], half: (t) => mix(1.55, 1.8, clamp((t - t0) / l, 0, 1)), keels: [0], lap: 0.0075, roll: 0.0055, cols: [20, 12, 8], rows: [6, 3, 2], out: (a, t) => { const v = clamp((t - t0) / l, 0, 1), round = Math.max(0, Math.cos(a * 0.8)); return g + k * round * (0.026 * Math.sin(Math.PI * Math.min(1, v / 0.62)) ** 0.8 + 0.014 * smooth(0.5, 1, v) + 0.006 * smooth(0.14, 0, v)); }, sits: (t) => 0.6 * smooth(0.75, 0.3, (t - t0) / l) }, strap(R, mix(t0, t1, 0.85), 1.75, u)]; },
  
  wraps: (R, t0, t1, g, u) => { const n = 7, step = (t1 - t0) / n; return [{ marks: Array.from({ length: n + 1 }, (_, i) => (s) => t0 + step * (i + 0.5 * s)), lap: 0.0028, roll: 0.0016, soft: true, cols: [20, 12, 8], rows: [2, 1, 1], out: (a, t) => 0.35 * g + 0.0012 * u * Math.sin(5 * a + 90 * t) }]; },
  
  hips: (R, t0, t1, g, u) => { const l = t1 - t0, dip = (s) => 0.5 + 0.5 * Math.cos(s * TAU); return [{ marks: [() => t0, (s) => mix(t0, t1, 0.3 + 0.05 * dip(s)), (s) => mix(t0, t1, 0.58 + 0.08 * dip(s)), (s) => mix(t0, t1, 0.84 + 0.16 * dip(s))], keels: [0], lap: 0.005, cols: [28, 18, 12], soft: true, out: (a, t) => g * 0.7 + 0.02 * u * smooth(0, 1, (t - t0) / l) }]; },
  
  chest: (R, t0, t1, g, u, whole, alone, size, arm = () => 9, tight = false, { top = 0, close = false } = {}) => {
    const l = t1 - t0, at = (v) => mix(t0, t1, v); let pit = 0.15 * u; for (let t = 0.26 * u; t > 0.08 * u; t -= 0.01 * u) if (arm(t) < 1.3) { pit = t; break; }
    const wayOf = (x, t, from) => { let a = 0.6; for (let k = 0; k < 4; k++) a = Math.asin(Math.min(0.96, x / R.r(a + from, t))); return a; }, sides = (to, behind) => { const a0 = [0, 1, 2, 3].map((k) => wayOf((behind ? 0.098 : 0.104) * u, top + ((pit - top) * k) / 3, behind ? Math.PI : 0)); return (t) => { const v = clamp((t - top) / (pit - top), 0, 1) * 3, k = Math.min(2, Math.floor(v)), q = clamp((t - pit + (behind ? 0.17 : 0.085) * u) / ((behind ? 0.24 : 0.14) * u), 0, 1); return mix(mix(a0[k], a0[k + 1], v - k), behind || alone ? to : to - 0.22 * smooth(pit + 0.13 * u, pit + 0.04 * u, t), q * q * (3 - 2 * q)); }; }, flare = (t) => 0.013 * smooth(0.84, 1, (t - t0) / l) ** 2;
    const edge = (s) => at(0.64) + 0.035 * u * peak(s, 0.9) - 0.0175 * u, neck = (s, deep) => top + u * deep * Math.max(0, 1 - (s / 0.66) ** 2), ridge = (a, t) => (close ? 0.004 * Math.max(0, Math.cos(a * 2)) : 0.017 * peak(a, 0.6)) * smooth(top, top + 0.08 * u, t) * smooth(t1, at(0.6), t);
    const front = sides(alone ? 1.3 : 1.64), keels = [];
    return [{ marks: [(s) => edge(s) - 0.012 * u, () => t1], over: true, half: () => (alone ? 1.3 : 1.64), keels, soft: true, rows: [4, 3, 1], cols: [16, 12, 8], roll: 0.005, dim: (t, s) => 0.8 * smooth(0.03 * u, 0, t - edge(s)), out: (a, t) => g * 0.75 + u * (ridge(a, t) + flare(t)) },
      { marks: [(s) => neck(s, 0.058), edge], half: front, keels, soft: true, rows: [10, 5, 3], cols: [16, 12, 8], roll: 0.006, studs: [-0.86, -0.5, 0.5, 0.86].map((s) => [s, edge(s) - 0.016 * u]), out: (a, t) => g * 0.75 + u * (0.0065 * smooth(top, at(0.5), t) + ridge(a, t)) },
       ...(alone ? [0.5, 0.8].map((v) => ({ ...strap(R, at(v), 1.25, u), soft: true })) : [{ marks: [(s) => neck(s, 0.022), () => at(0.66), () => t1], behind: true, half: sides(1.54, true), lap: 0.006, soft: true, rows: [7, 4, 2], cols: [10, 8, 7], roll: 0.005, out: (a, t, s) => g * 0.5 + u * (flare(t) + 0.012 * smooth(0.3, 1, Math.abs(s)) * smooth(pit + 0.16 * u, pit, t)) }])];
  },
};


const strap = (R, t, half, u, far = 0.005 * u) => ({ marks: [() => t - 0.009 * u, () => t + 0.009 * u], half: () => Math.PI - half + 0.12, behind: true, roll: 0, lap: 0, cols: [10, 8, 5], rows: [1, 1, 1], strap: true, out: (a, t, s) => far - 0.011 * u * smooth(0.76, 1, Math.abs(s)) });

;$run.rule=2;$module("avatar/plates.js",$m,{});
