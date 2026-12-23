import{adds as $adds,run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./streaks.js";$run.rule=3;const $z=(v)=>{$run.add=0;return v};

import { clamp, smooth } from "./person.js"; import { avatarHash } from "./prints.js";

export function streakOn(take, many, across) { const half = many < 64 ? Math.max(0.3, Math.min(0.8 / many, 0.5)) : 1; return take > 0 && Math.abs(across - 0.5 - (0.5 - Math.min(half, 0.5)) * 0.8 * (take - 2)) < half; }

function foldsBack(p, C, lock, down, n) {
  const S = new Float64Array(n * 16), folds = new Uint8Array(n), far = (a, b) => Math.hypot(S[a + 1] / S[a] - S[b + 1] / S[b], S[a + 2] / S[a] - S[b + 2] / S[b], S[a + 3] / S[a] - S[b + 3] / S[b]);
  for (let i = 0; i < C.length; i++) { const v = C[i], o = (lock[v] * 4 + (down[v] >> 6)) * 4; S[o]++; for (let e = 0; e < 3; e++) S[o + 1 + e] += p[v * 3 + e]; }
  for (let k = 0; k < n; k++) { let first = -1, last = -1, way = 0; for (let o = k * 16; o < k * 16 + 16; o += 4) { if (!S[o]) continue; if (last < 0) first = o; else way += far(last, o); last = o; } if (first >= 0 && far(first, last) < 0.6 * way) folds[k] = 1; }
  return folds;
}

export function streaked(p, C, lock, side, open, many, mid, down = null) {
  const n = many.length, skin = new Float64Array(n), takes = new Uint8Array(n), lines = new Map(), folds = down && foldsBack(p, C, lock, down, n);
  for (let f = 0; f < C.length; f += 3) {
    const [a, b, c] = [C[f] * 3, C[f + 1] * 3, C[f + 2] * 3], u = [0, 1, 2].map((e) => p[b + e] - p[a + e]), v = [0, 1, 2].map((e) => p[c + e] - p[a + e]), big = Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) / 2;
    const x = (p[a] + p[b] + p[c]) / 3 - mid[0], z = (p[a + 2] + p[b + 2] + p[c + 2]) / 3 - mid[2], r = Math.hypot(x, z), q = Math.atan2(x, z) * 4.5, i = Math.floor(q), seen = big * open[C[f]], k = lock[C[f]], half = Math.sqrt(big) / 2; skin[k] += seen;
    if (avatarHash([i, 20]) < 0.75) continue; const on = seen * clamp((0.0035 + half - (Math.abs(q - i - 0.5) * 0.02 * r) / 0.09) / (2 * half)) * smooth(0.025, 0.05, r); if (!on) continue;
    const l = lines.get(i) ?? { of: new Float64Array(n), at: new Float64Array(n), left: 0 }; lines.set(i, l); l.of[k] += on; $z(l.at[k] += $adds((on * (side[C[f]] + side[C[f + 1]] + side[C[f + 2]])) / 765)); $z(l.left += $adds(on));
  }
  const wide = skin.map((s, k) => s * (many[k] > 63 ? 1 : Math.min(1, 1.6 / many[k])));
  for (const { of, at, left } of lines.values()) {  let more = 0.55 * left; for (const k of Array.from(of, (_, k) => k).filter((k) => of[k] > 0 && !takes[k] && !folds?.[k]).sort((a, b) => of[b] - of[a])) { if (more < wide[k] / 2) continue; takes[k] = 1 + Math.min(2, Math.floor((3 * at[k]) / of[k])); more -= wide[k]; } }
  return takes;
}


const U = 1 / 16000, CELL = 0.02, SEG = 16, FAR = 0.27;

const cornered = (p) => { const ux = p[3] - p[0], uy = p[4] - p[1], uz = p[5] - p[2], vx = p[6] - p[0], vy = p[7] - p[1], vz = p[8] - p[2]; return [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx, ux, uy, uz, vx, vy, vz]; };
export function streakLines(G, takes) {
  const X = [], of = [], p = new Float64Array(9), s = new Float64Array(3), q = new Float64Array(6), lo = [9, 9, 9], hi = [-9, -9, -9];
  for (let f = 0; f < G.c; f += 3) {
    const k = G.lock[G.C[f]], many = G.many[k]; if (takes[k] === 0 || many > 63) continue; const half = Math.min(0.8 / (many & 31), 0.5), mid = 0.5 + (0.5 - half) * 0.8 * (takes[k] - 2); let n = 0;
    for (let e = 0; e < 3; e++) { const v = G.C[f + e]; s[e] = G.side[v] / 255 - mid; for (let i = 0; i < 3; i++) p[e * 3 + i] = G.P[v * 3 + i] * U; }
    for (let e = 0; e < 3; e++) { const o = (e + 1) % 3, a = s[e], b = s[o]; if (a < 0 === b < 0) continue; const t = a / (a - b); for (let i = 0; i < 3; i++) q[n * 3 + i] = p[e * 3 + i] + (p[o * 3 + i] - p[e * 3 + i]) * t; n++; } if (n < 2) continue;
    const [nx, ny, nz, ux, uy, uz, vx, vy, vz] = cornered(p), nn = nx * nx + ny * ny + nz * nz; if (nn < 1e-16) continue;
    
    const a = s[1] - s[0], b = s[2] - s[0], wx = a * vx - b * ux, wy = a * vy - b * uy, wz = a * vz - b * uz, Ax = (wy * nz - wz * ny) / nn, Ay = (wz * nx - wx * nz) / nn, Az = (wx * ny - wy * nx) / nn, l = Math.hypot(Ax, Ay, Az); if (!(l > 0)) continue;
    const w = clamp(l / half, 70, 650) / l, m = 1 / Math.sqrt(nn), d = [q[3] - q[0], q[4] - q[1], q[5] - q[2]], c = d.map((v, e) => q[e] + v / 2); of.push(k); X.push(q[0], q[1], q[2], ...d, d[0] * d[0] + d[1] * d[1] + d[2] * d[2], Ax * w, Ay * w, Az * w, nx * m, ny * m, nz * m, ...c); for (let e = 0; e < 3; e++) { lo[e] = Math.min(lo[e], c[e]); hi[e] = Math.max(hi[e], c[e]); }
  }
  
  const long = new Float64Array(256), over = new Float64Array(256); for (let i = 0; i < of.length; i++) { const o = i * SEG, l = Math.sqrt(X[o + 6]); long[of[i]] += l; over[of[i]] += l / Math.hypot(X[o + 7], X[o + 8], X[o + 9]); }
  for (let i = 0; i < of.length; i++) { const o = i * SEG, w = long[of[i]] / (over[of[i]] || 1) / Math.hypot(X[o + 7], X[o + 8], X[o + 9]); for (let e = 7; e < 10; e++) X[o + e] *= w; }
  
  const all = [...new Set(of)].sort((a, b) => long[b] - long[a]), told = [];
  for (const k of all) { let by = 0; const on = []; for (let i = 0; i < of.length; i++) if (of[i] === k) { const o = i * SEG; on.push(i); if (told.some((j) => { const q = j * SEG; return Math.hypot(X[o + 13] - X[q + 13], X[o + 14] - X[q + 14], X[o + 15] - X[q + 15]) < 0.012 && X[o + 10] * X[q + 10] + X[o + 11] * X[q + 11] + X[o + 12] * X[q + 12] > 0.3; })) by += Math.sqrt(X[o + 6]); } if (by <= long[k] / 2) told.push(...on); }
  const n = lo.map((v, e) => Math.max(0, Math.floor((hi[e] - v) / CELL) + 1)), grid = new Int32Array(n[0] * n[1] * n[2]).fill(-1), chain = new Int32Array(of.length);
  for (const i of told) { const [x, y, z] = lo.map((v, e) => Math.floor((X[i * SEG + 13 + e] - v) / CELL)), at = (x * n[1] + y) * n[2] + z; chain[i] = grid[at]; grid[at] = i; }
  return { X: Float64Array.from(X), of: Uint8Array.from(of), lo, n, grid, chain };
}


export function underLines({ X, of, lo, n, grid, chain }, P, C) {
  const m = C.length / 3, run = new Uint8Array(C.length), many = new Uint8Array(m), sum = new Float64Array(256), mine = new Int32Array(m).fill(-1), first = new Int32Array(of.length).fill(-1), p = new Float64Array(9), I = new Float64Array(9), r = [0, 0, 0], at = [], hits = []; let h = 0;
  const corners = (f) => { for (let e = 0; e < 3; e++) for (let i = 0; i < 3; i++) p[e * 3 + i] = P[C[f * 3 + e] * 3 + i] * U; }, cell = (v, i) => Math.floor((v - lo[i]) / CELL);
  
  for (let f = 0; f < m; f++) {
    corners(f); const x0 = Math.max(0, cell(Math.min(p[0], p[3], p[6]) - 0.01, 0)), x1 = Math.min(n[0] - 1, cell(Math.max(p[0], p[3], p[6]) + 0.01, 0)), y0 = Math.max(0, cell(Math.min(p[1], p[4], p[7]) - 0.01, 1)), y1 = Math.min(n[1] - 1, cell(Math.max(p[1], p[4], p[7]) + 0.01, 1)), z0 = Math.max(0, cell(Math.min(p[2], p[5], p[8]) - 0.01, 2)), z1 = Math.min(n[2] - 1, cell(Math.max(p[2], p[5], p[8]) + 0.01, 2)); if (x0 > x1 || y0 > y1 || z0 > z1) continue;
    let [nx, ny, nz] = cornered(p); const l = Math.sqrt(nx * nx + ny * ny + nz * nz); if (l < 1e-9) continue; nx /= l; ny /= l; nz /= l;
    for (let e = 0; e < 9; e += 3) { const c = (e + 3) % 9, dx = p[c] - p[e], dy = p[c + 1] - p[e + 1], dz = p[c + 2] - p[e + 2]; I[e] = ny * dz - nz * dy; I[e + 1] = nz * dx - nx * dz; I[e + 2] = nx * dy - ny * dx; }
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let i = grid[(x * n[1] + y) * n[2] + z]; i >= 0; i = chain[i]) {
      const o = i * SEG; if (X[o + 10] * nx + X[o + 11] * ny + X[o + 12] * nz < 0.1) continue;
      
      const high = (X[o + 13] - p[0]) * nx + (X[o + 14] - p[1]) * ny + (X[o + 15] - p[2]) * nz; if (high < -0.006 || high > 0.02) continue;
      
      let t0 = 0, t1 = 1;
      for (let e = 0; e < 9 && t1 > t0; e += 3) { const g = (X[o] - p[e]) * I[e] + (X[o + 1] - p[e + 1]) * I[e + 1] + (X[o + 2] - p[e + 2]) * I[e + 2], w = X[o + 3] * I[e] + X[o + 4] * I[e + 1] + X[o + 5] * I[e + 2]; if (w > 1e-11) t0 = Math.max(t0, -g / w); else if (w < -1e-11) t1 = Math.min(t1, -g / w); else if (g < 0) t1 = -1; }
      if (t1 <= t0) continue; if (first[i] < 0) at.push(i); hits.push(f, t0, t1, Math.abs(high), first[i]); first[i] = h; h += 5;
    }
  }
  
  const got = [], next = new Int32Array(h / 5), whose = new Int32Array(h / 5);
  for (const i of at) { got.length = 0; for (;;) { let q = -1; for (let j = first[i]; j >= 0; j = hits[j + 4]) if (hits[j + 3] >= 0 && (q < 0 || hits[j + 3] < hits[q + 3])) q = j; if (q < 0) break; hits[q + 3] = -1; let t0 = hits[q + 1], t1 = hits[q + 2]; for (let j = 0; j < got.length; j += 2) { if (got[j + 1] <= t0 || got[j] >= t1) continue; if (got[j] - t0 > t1 - got[j + 1]) t1 = got[j]; else t0 = got[j + 1]; } if (t1 - t0 < 1e-6) continue; got.push(t0, t1); hits[q + 1] = t0; hits[q + 2] = t1; const f = hits[q]; whose[q / 5] = i; next[q / 5] = mine[f]; mine[f] = q; } }
  const met = [], on = [];
  for (let f = 0; f < m; f++) {
    if (mine[f] < 0) continue; met.length = on.length = 0; for (let q = mine[f]; q >= 0; q = next[q / 5]) { const i = whose[q / 5], k = of[i]; if (sum[k] === 0) met.push(k); sum[k] += (hits[q + 2] - hits[q + 1]) * Math.sqrt(X[i * SEG + 6]); }
    let k = -1, long = 0, wide = 0; for (const j of met) { if (sum[j] > long) { long = sum[j]; k = j; } sum[j] = 0; }
    
    for (let q = mine[f]; q >= 0; q = next[q / 5]) { const i = whose[q / 5], o = i * SEG; if (of[i] !== k) continue; wide = o + 7; for (let e = 1; e < 3; e++) { const t = hits[q + e]; on.push(X[o] + X[o + 3] * t, X[o + 1] + X[o + 4] * t, X[o + 2] + X[o + 5] * t, t > 0 && t < 1 ? 10 : 1); } }
    let A = 0, B = 0, far = 0; for (let a = 0; a < on.length; a += 4) for (let b = a + 4; b < on.length; b += 4) { const x = on[a] - on[b], y = on[a + 1] - on[b + 1], z = on[a + 2] - on[b + 2], l = (x * x + y * y + z * z) * (on[a + 3] * on[b + 3]) ** 2; if (l > far) { far = l; A = a; B = b; } } if (far === 0) continue;
    corners(f); const [nx, ny, nz] = cornered(p), dx = on[B] - on[A], dy = on[B + 1] - on[A + 1], dz = on[B + 2] - on[A + 2], wx = ny * dz - nz * dy, wy = nz * dx - nx * dz, wz = nx * dy - ny * dx, w = Math.hypot(X[wide], X[wide + 1], X[wide + 2]) / Math.hypot(wx, wy, wz);
    for (let e = 0; e < 3; e++) r[e] = ((p[e * 3] - on[A]) * wx + (p[e * 3 + 1] - on[A + 1]) * wy + (p[e * 3 + 2] - on[A + 2]) * wz) * w;
    
    { let way = 0, q = null; for (let e = 0; e < 3; e++) { const c = (e + 1) % 3; if (r[e] < 0 === r[c] < 0) continue; const t = r[e] / (r[e] - r[c]), at = [0, 1, 2].map((i) => p[e * 3 + i] + (p[c * 3 + i] - p[e * 3 + i]) * t); if (q) way = Math.hypot(at[0] - q[0], at[1] - q[1], at[2] - q[2]); q = at; } if (long < way / 2) continue; }
    const most = Math.max(Math.abs(r[0]), Math.abs(r[1]), Math.abs(r[2])), s = (many[f] = clamp(Math.ceil((0.8 / FAR) * most), 3, 31)), by = Math.min(0.8 / s, FAR / most); for (let e = 0; e < 3; e++) run[f * 3 + e] = Math.round(255 * (0.5 + r[e] * by));
  }
  return { run, many };
}

export function streakedFar(near, far) {
  const takes = new Uint8Array(far.n), across = far.across.slice(), all = [], had = new Uint8Array(near.n), P = near.P, Q = far.P;
  for (let i = 0; i < near.n; i++) if (near.tone[i] === 4) for (let j = 0; j < far.n; j++) { let sum = 0; for (let k = near.from[i] * 3; k < near.from[i + 1] * 3; k += 3) { let best = Infinity; for (let q = far.from[j] * 3; q < far.from[j + 1] * 3; q += 3) best = Math.min(best, (P[k] - Q[q]) ** 2 + (P[k + 1] - Q[q + 1]) ** 2 + (P[k + 2] - Q[q + 2]) ** 2); sum += Math.sqrt(best); } all.push([sum / near.count[i], i, j]); }
  for (const [, i, j] of all.sort((a, b) => a[0] - b[0])) { if (had[i] || takes[j]) continue; had[i] = 1; takes[j] = 2; let wide = 0; for (let k = far.from[j]; k < far.from[j + 1]; k++) wide = Math.max(wide, far.W[k]); if (across[j] < 64) across[j] = clamp(Math.round(wide * 0.119), 2, 31); }
  return { ...far, takes, across };
}

;$run.rule=2;$module("avatar/streaks.js",$m,{});
