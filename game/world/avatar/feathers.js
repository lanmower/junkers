import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./feathers.js";$run.rule=3;




import { clamp, mix, smooth } from "./person.js";
import { norm } from "../lib/vectors.mjs";

const ARM = [[-0.03, -0.02, 0.01], [-0.034, 0.14, 0.024], [-0.018, 0.25, 0.034], [0.07, 0.295, 0.038], [0.2, 0.32, 0.037], [0.33, 0.395, 0.035], [0.46, 0.46, 0.03], [0.585, 0.445, 0.006]];

export const CROWN = [0.135, 0.302];

function along(L, t) { const q = clamp(t) * (L.length - 1), k = Math.min(L.length - 2, Math.floor(q)), f = q - k, p = L[Math.max(0, k - 1)], a = L[k], b = L[k + 1], n = L[Math.min(L.length - 1, k + 2)]; return a.map((_, e) => 0.5 * (2 * a[e] + (b[e] - p[e]) * f + (2 * p[e] - 5 * a[e] + 4 * b[e] - n[e]) * f * f + (3 * a[e] - p[e] - 3 * b[e] + n[e]) * f * f * f)); }

const BOWED = 0.12, FACED = 0.15, RAISED = 0.4, arm = (t) => along(ARM, t), bowed = ([a, b, c]) => [a, b, c - (a < 0 ? 0.68 * a : BOWED * a * a)];

const ENDS = [[0.69, 0.38], [0.735, 0.21], [0.755, 0.02], [0.74, -0.18], [0.67, -0.39], [0.565, -0.63], [0.445, -0.85], [0.315, -0.82], [0.2, -0.72], [0.085, -0.64], [-0.025, -0.56]], HUB = [[0.45, 0.36], [0.37, 0.27], [0.29, 0.17], [0.23, 0.11], [0.175, 0.07], [0.125, 0.04], [0.08, 0.03], [0.04, 0.03], [-0.04, 0.05]], hand = (q) => smooth(1, 0.28, q);

const ROWS = [{ n: 15, wide: 0.06, c: 0, tone: 0 }, { n: 9, from: 0.86, to: 0.07, long: 0.46, wide: 0.066, c: 0.018, tone: 0 }, { n: 10, from: 0.89, to: 0.06, long: 0.3, wide: 0.055, c: 0.03, tone: 0 }, { n: 11, from: 0.92, to: 0.05, long: 0.18, wide: 0.046, c: 0.04, tone: 1, top: true },
  { n: 9, from: 0.86, to: 0.07, long: 0.44, wide: 0.066, c: -0.018, tone: 0, under: true }, { n: 10, from: 0.89, to: 0.06, long: 0.25, wide: 0.055, c: -0.03, tone: 1, under: true }, { n: 11, from: 0.92, to: 0.05, long: 0.15, wide: 0.044, c: -0.04, tone: 1, under: true, top: true }];

const OPEN = ENDS.map((e, i) => { const a = ENDS[Math.max(0, i - 1)], b = ENDS[Math.min(ENDS.length - 1, i + 1)]; return Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1]) / (i && i < ENDS.length - 1 ? 2 : 1) / 0.19); }).map((v) => [v]);

export function feathered(form, put, low = 9, light = [1, 1]) {
  const near = form === 1, mid = form === 2, far = form > 2, rows = near || mid ? ROWS : form === 3 ? [ROWS[0], ROWS[3], ROWS[5]] : [ROWS[0]];
  rows.forEach((R, r) => { const n = Math.max(4, Math.round(R.n * (near ? 1 : mid ? 0.85 : (form === 3 ? 0.67 : 0.5) * (r ? 1 : 0.9)))), wide = (R.wide * R.n) / n; for (let i = 0; i < n; i++) feather(R, r % 2 ? (i + 0.5) / n : i / (n - 1), i, wide, r); });
  limb();
  function feather(R, q, i, wide, r) {
    
     const t = r ? mix(R.from, R.to, q) : 0.85 * (1 - q), f = r ? 0.55 * q : q, hub = along(HUB, f), root = r || far ? arm(t) : hub, end = along(ENDS, f), from = r ? hub : root, down = Math.min(1, (from[1] + low) / Math.max(1e-3, from[1] - end[1])), L = [end[0] - from[0], end[1] - from[1]].map((v) => (end[1] < from[1] ? v * down : v)), l = Math.hypot(L[0], L[1]), way = [L[0] / l, L[1] / l], side = [-way[1], way[0]], less = 0.55 + 0.45 * smooth(1, 0.45, t), long = (r ? R.long * less : l) * (1 + 0.05 * Math.sin(i * 2.4 + r)), up = R.under ? -1 : 1, over = R.top ? 0.2 : Math.min(0.5, (ROWS[r ? ROWS.indexOf(R) + 1 : 1].long * less) / long), bow = 0.075 * long * (1 - 0.7 * q), lift = 0.02 * (1 - q), broad = wide * (r ? 1 + 0.6 * (along(OPEN, f)[0] - 1) : along(OPEN, f)[0]);
    
    const tip = Math.min(0.5, ((r ? 1.5 : 1.7) * broad) / long), to = 1 - tip, big = !r || R.long > 0.4, round = big ? [to, to + 0.55 * tip, to + 0.9 * tip, 1] : [to, to + 0.75 * tip, 1], steps = near ? (r ? [0.1, ...round] : [0.02, 0.36, ...round]) : mid ? (big ? [0.1, to, to + 0.75 * tip, 1] : [0.15, to + 0.3 * tip, 1]) : [0.05, to + 0.3 * tip, 1],
      w9 = (s) => broad * (0.5 + 0.5 * smooth(0, 0.35, s)) * (1 - (r ? 0.25 : 0.5) * clamp((s - 0.35) / 0.65)) * Math.sqrt(1 - clamp((s - to) / tip) ** 2);
    
    const lineOf = (o) => steps.map((s) => { const out = 4 * s * (1 - s) * bow, at = [root[0] + way[0] * long * s + side[0] * out, root[1] + way[1] * long * s + side[1] * out, R.c + (r ? up * lift * s * s : 0.05 * long * s * s)], w = w9(s), h = w * 0.3, k = FACED * side[0], shut = 0.5 + 0.5 * side[0], pale = smooth(over - 0.2, over + 0.2, s), end = s > 0.8 ? 2.25 * (s - 0.8) : 0;
      return [[-1, 0], [0, 1], [1, 0]].map(([x, m]) => { const e = x * 0.6 + o * k, f = o * (0.5 + 2 * BOWED * at[0]); return { p: bowed([at[0] + side[0] * x * w, at[1] + side[1] * x * w, at[2] + o * m * h - x * w * FACED * shut]), n: norm([side[0] * e + way[0] * end + f, side[1] * e + way[1] * end + (o < 0 ? RAISED : 0.4 * RAISED) * light[R.tone], o]), ao: (0.5 + 0.5 * pale) * (1 - 0.5 * clamp(1.6 * o * x * shut)), pale: pale * light[R.tone] }; }); });
    const turn = hand(t < 0.5 ? 1 : 1 - (t - 0.5) / 0.5 * 0.75), as = (P) => ({ ...P, tone: R.tone, hand: turn });
    for (const o of r ? [up] : [1, -1]) { const line = lineOf(o), face = (A, B, C) => put(o > 0 ? [as(A), as(C), as(B)] : [as(A), as(B), as(C)]);
      for (let j = 0; j + 1 < line.length; j++) { const A = line[j], B = line[j + 1], ends = j + 2 === line.length; for (const e of [0, 1]) { const P = A[e], Q = A[e + 1], S = B[e + 1], T = B[e]; if (ends) face(P, Q, B[1]); else { face(P, Q, S); face(P, S, T); } } } }
  }
  
  function limb() {
    const N = near ? 7 : mid ? 6 : form === 3 ? 4 : 3, K = near ? 7 : mid ? 6 : 4, rings = Array.from({ length: N + 1 }, (_, i) => { const t = i / N, c = arm(t), d = arm(Math.min(1, t + 0.02)), e = arm(Math.max(0, t - 0.02)), l = Math.hypot(d[0] - e[0], d[1] - e[1]) || 1, side = [-(d[1] - e[1]) / l, (d[0] - e[0]) / l]; return Array.from({ length: K }, (_, k) => { const a = (k / K) * 2 * Math.PI, r = c[2], x = Math.cos(a), y = Math.sin(a); const w = x * r - (form > 2 && x < 0 ? 0.11 * Math.sin(Math.PI * Math.min(1, 0.12 + t)) ** 0.5 : 0); return { p: bowed([c[0] + side[0] * w, c[1] + side[1] * w, 0.012 + y * r * 0.85 - 0.02 * smooth(0.12, 0, t)]), n: norm([side[0] * x, side[1] * x, y]), ao: 1, pale: light[1], tone: 1, hand: hand(t < 0.5 ? 1 : 1 - ((t - 0.5) / 0.5) * 0.75) }; }); });
    for (let i = 0; i < N; i++) for (let k = 0; k < K; k++) { const a = rings[i][k], b = rings[i][(k + 1) % K], c = rings[i + 1][(k + 1) % K], d = rings[i + 1][k]; put([a, b, c]); put([a, c, d]); }
  }
}

;$run.rule=2;$module("avatar/feathers.js",$m,{});
