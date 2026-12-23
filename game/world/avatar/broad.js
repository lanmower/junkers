import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./broad.js";$run.rule=3;

import { oklab, oklabOf } from "../light/oklab.mjs";

const OTHERS = 2, UNLIKE = 0.1, SHADE = 0.3, PASSES = 2, OWN = 1.6, PIECE = 0.25, look = (c) => { const [l, a, b] = oklabOf(...c.map((v) => (v / 255) ** 2.2)), by = 0.8 / Math.max(0.35, l); return [l * SHADE, a * by, b * by]; }, far2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;

const U = 1 / 16000, THROUGH = 0.003, DEEP = 0.06, CLOSE = 0.045, PIT = [0, 1.43, 0.06], THROAT = 0.1, LEAST = 0.006, HALF = 0.4;

const LIT = 0.9;
const litOf = (said, w, at) => { const l = [], sum = [0, 0, 0]; let all = 0, had = 0; for (let i = 0; i < w.length; i++) if (at(i)) { l.push(i); all += w[i]; } const light = (i) => said[i * 4 + 1] + 2 * said[i * 4 + 2] + said[i * 4 + 3]; l.sort((a, b) => light(b) - light(a)); for (const i of l) { if (had >= all * LIT) break; had += w[i]; for (let e = 0; e < 3; e++) sum[e] += said[i * 4 + 1 + e] * w[i]; } return had > 0 ? sum.map((v) => Math.round(v / had)) : null; };

export function broadly(g, { own, whole }) {
  const N = g.n, { P, CP, c: C, said } = g, is = new Uint8Array(N), room = new Float32Array(C / 3), w = new Float32Array(N), tones = own.map((c) => c && look(c)), mids = tones.slice(), all = [];
  for (let f = 0; f < C; f += 3) { const [a, b, d] = [CP[f] * 3, CP[f + 1] * 3, CP[f + 2] * 3], ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[d] - P[a], vy = P[d + 1] - P[a + 1], vz = P[d + 2] - P[a + 2], s = (room[f / 3] = Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx)); for (let k = f; k < f + 3; k++) w[CP[k]] += s; }
  for (let i = 0; i < N; i++) { const k = said[i * 4]; if (k < 3 && tones[k]) is[i] = k; else { const c = Array.from(said.subarray(i * 4 + 1, i * 4 + 4)); is[i] = 255; all.push({ i, c, w: w[i], p: look(c) }); } }
  const lit = own.map((c, k) => c && litOf(said, w, (i) => said[i * 4] === k) );
  const near = (p) => mids.reduce((m, q, k) => (q && (m < 0 || far2(p, q) < far2(p, mids[m])) ? k : m), -1), off = (q) => { const m = near(q.p); return m < 0 ? 9 : far2(q.p, mids[m]); };
  while (all.length && mids.length < 3 + OTHERS) { const q = all.reduce((a, b) => (b.w * off(b) > a.w * off(a) ? b : a)); if (off(q) < UNLIKE ** 2) break; mids.push(q.p); }
  for (let it = 0; it < 6; it++) { const sum = mids.map(() => [0, 0, 0, 0]); for (const q of all) { const s = sum[near(q.p)]; s[3] += q.w; q.p.forEach((v, e) => (s[e] += v * q.w)); } for (let k = 3; k < mids.length; k++) if (sum[k][3] > 0) mids[k] = [0, 1, 2].map((e) => sum[k][e] / sum[k][3]); }
  for (const q of all) is[q.i] = Math.max(0, near(q.p)); const others = mids.slice(3).map((m) => all.reduce((a, b) => (far2(b.p, m) < far2(a.p, m) ? b : a)).c);
  const K = mids.length, most = new Float32Array(N * K), by = mids.map((_, k) => (k === 0 ? OWN : 1)), area = (of) => { const sum = new Float64Array(K); for (let i = 0; i < N; i++) sum[of[i]] += w[i]; return sum; };
  const broad = () => { const to = is.slice(); for (let it = 0; it < PASSES; it++) { most.fill(0); for (let f = 0; f < C; f += 3) { const s = room[f / 3], [a, b, d] = [CP[f], CP[f + 1], CP[f + 2]]; for (const [i, j, e] of [[a, b, d], [b, d, a], [d, a, b]]) { most[i * K + to[j]] += s; most[i * K + to[e]] += s; } } for (let i = 0; i < N; i++) { let k = to[i]; for (let e = 0; e < K; e++) if (most[i * K + e] * by[e] > most[i * K + k] * by[k]) k = e; to[i] = k; } } return to.map((k) => (by[k] > 0 ? k : 0)); };
  const before = area(is), after = area(broad()); for (let k = 1; k < K; k++) if (after[k] < PIECE * before[k]) by[k] = 0;
  return { is: broad(), others, lit, over: lies(g, whole) };
}

function lies(g, h) {
  const { P, CP, c: C, n: N } = h, F = C / 3, way = new Float32Array(F * 3), out = new Float32Array(N * 3), room = new Float32Array(N), G = 0.02 / U, cells = new Map(), cell = (x, y, z) => ((Math.floor(x / G) + 512) * 1024 + Math.floor(y / G) + 512) * 1024 + Math.floor(z / G) + 512;
  for (let f = 0; f < F; f++) {
    const [a, b, d] = [CP[f * 3] * 3, CP[f * 3 + 1] * 3, CP[f * 3 + 2] * 3], ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[d] - P[a], vy = P[d + 1] - P[a + 1], vz = P[d + 2] - P[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1; way.set([x / l, y / l, z / l], f * 3);
    for (const q of [a, b, d]) { out[q] += x; out[q + 1] += y; out[q + 2] += z; room[q / 3] += l; }
    const lo = [0, 1, 2].map((e) => Math.floor(Math.min(P[a + e], P[b + e], P[d + e]) / G) * G), hi = [0, 1, 2].map((e) => Math.max(P[a + e], P[b + e], P[d + e]));
    for (let i = lo[0]; i <= hi[0]; i += G) for (let j = lo[1]; j <= hi[1]; j += G) for (let k = lo[2]; k <= hi[2]; k += G) { const at = cell(i, j, k), had = cells.get(at); if (had) had.push(f); else cells.set(at, [f]); }
  }
  const behind = (i) => {
    const o = i * 3, l = Math.hypot(out[o], out[o + 1], out[o + 2]) || 1, d = [out[o] / l, out[o + 1] / l, out[o + 2] / l];
    for (let s = 0; s <= DEEP / U; s += G / 3) for (const f of cells.get(cell(P[o] - d[0] * s, P[o + 1] - d[1] * s, P[o + 2] - d[2] * s)) ?? []) {
      const n = f * 3, v = [CP[n] * 3, CP[n + 1] * 3, CP[n + 2] * 3], a = way[n] * d[0] + way[n + 1] * d[1] + way[n + 2] * d[2]; if (a < 0.3 || v.includes(o)) continue;
      const t = ((P[o] - P[v[0]]) * way[n] + (P[o + 1] - P[v[0] + 1]) * way[n + 1] + (P[o + 2] - P[v[0] + 2]) * way[n + 2]) / a; if (t * U < THROUGH || t * U > DEEP) continue;
      const q = [P[o] - d[0] * t, P[o + 1] - d[1] * t, P[o + 2] - d[2] * t]; if ([0, 1, 2].every((e) => { const A = v[e], B = v[(e + 1) % 3], ux = P[B] - P[A], uy = P[B + 1] - P[A + 1], uz = P[B + 2] - P[A + 2], x = q[0] - P[A], y = q[1] - P[A + 1], z = q[2] - P[A + 2]; return (uy * z - uz * y) * way[n] + (uz * x - ux * z) * way[n + 1] + (ux * y - uy * x) * way[n + 2] >= 0; })) return true;
    }
    return false;
  };
  const apart9 = (A, i, B, j) => (A[i * 3] - B[j * 3]) ** 2 + (A[i * 3 + 1] - B[j * 3 + 1]) ** 2 + (A[i * 3 + 2] - B[j * 3 + 2]) ** 2, by = (i, j) => apart9(P, i, P, j) < (CLOSE / U) ** 2 && out[i * 3] * out[j * 3] + out[i * 3 + 1] * out[j * 3 + 1] + out[i * 3 + 2] * out[j * 3 + 2] > 0;
  const all = Array.from({ length: N }, (_, i) => i), had = all.filter(behind), wide = all.map((i) => had.some((j) => by(i, j))), bare = all.filter((i) => !wide[i]), over = all.map((i) => wide[i] && !bare.some((j) => by(i, j))); for (const i of had) over[i] = true;
  const first = all.slice(), top = (i) => { while (first[i] !== i) i = first[i] = first[first[i]]; return i; }, sum = new Float32Array(N), begins = new Uint8Array(N);
  for (let f = 0; f < C; f += 3) for (let k = 0; k < 3; k++) { const a = CP[f + k], b = CP[f + ((k + 1) % 3)]; if (over[a] && over[b]) first[top(a)] = top(b); }
  for (const i of all) if (over[i]) { const t = top(i); sum[t] += (room[i] / 6) * U * U; if (Math.hypot(P[i * 3] * U - PIT[0], P[i * 3 + 1] * U - PIT[1], P[i * 3 + 2] * U - PIT[2]) < THROAT) begins[t] = 1; }
  const has = new Float32Array(g.n), of = new Float32Array(g.n); for (const i of all) { let k = 0; for (let j = 1; j < g.n; j++) if (apart9(P, i, g.P, j) < apart9(P, i, g.P, k)) k = j; of[k] += room[i]; if (over[i] && begins[top(i)] && sum[top(i)] >= LEAST) has[k] += room[i]; }
  return Uint8Array.from(has, (v, i) => +(v > HALF * of[i]));
}

const STEP = 0.06;
export function shadedAs(c, at, lit) { const of = (c) => oklabOf(...Array.from(c, (v) => (v / 255) ** 2.2)), [l, a, b] = of(c), to = Math.min(0.98, Math.max(0.1, l + STEP + of(at)[0] - of(lit)[0])); return oklab(to, a, b).map((v) => Math.round(255 * Math.min(1, Math.max(0, v)) ** (1 / 2.2))); }

;$run.rule=2;$module("avatar/broad.js",$m,{});
