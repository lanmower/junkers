import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./straps.js";$run.rule=3;


import { mix } from "./person.js";
import { cross, dot, norm, sub } from "../lib/vectors.mjs";

export function hull(P) { const Q = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), turns = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = (L) => { const H = []; for (const p of L) { while (H.length > 1 && turns(H[H.length - 2], H[H.length - 1], p) <= 0) H.pop(); H.push(p); } H.pop(); return H; }; return half(Q).concat(half(Q.reverse())); }


export function tightOver(way, dressed, { step, reach, lift, off, half, snug = false, tied = null }) {
  const [A, V, B] = way, n = norm(cross(sub(V, A), sub(B, V))), e1 = norm(sub(B, A)), e2 = cross(n, e1), to2 = (p) => { const d = sub(p, A); return [dot(d, e1), dot(d, e2)]; }, long9 = dot(sub(B, A), e1), F = [];
  for (let i = 0; i < dressed.n; i++) { const x = dressed.at[i * 3] - A[0], y = dressed.at[i * 3 + 1] - A[1], z = dressed.at[i * 3 + 2] - A[2]; if (Math.abs(x * n[0] + y * n[1] + z * n[2]) < reach && (!(snug || tied) || Math.abs(x * e1[0] + y * e1[1] + z * e1[2] - long9 / 2) < long9 / 2 + (tied ? -0.002 : 0.004))) F.push([x * e1[0] + y * e1[1] + z * e1[2], x * e2[0] + y * e2[1] + z * e2[2], dressed.own?.[i] ?? -1]); } if (F.length < 8) return [];
  const fast = tied ? [A, B].map((p) => [...to2(p), -1]) : []; F.push(...fast);
  const H = hull(F), N = H.length; if (N < 3) return []; let long = 0; const L = H.map((p, i) => { const q = H[(i + 1) % N], l = Math.hypot(q[0] - p[0], q[1] - p[1]), o = [p, q, l, long]; long += l; return o; });
  const nearest = (q) => { let best = 9, t = 0; for (const [a, b, l, s] of L) { const k = Math.min(1, Math.max(0, ((q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1])) / (l * l || 1e-12))), d = Math.hypot(q[0] - mix(a[0], b[0], k), q[1] - mix(a[1], b[1], k)); if (d < best) { best = d; t = s + k * l; } } return t; };
  const on = (t0) => { const t = ((t0 % long) + long) % long; let k = L.length - 1; while (k && L[k][3] > t) k--; const [a, b, l, s] = L[k], f = l ? (t - s) / l : 0; return [mix(a[0], b[0], f), mix(a[1], b[1], f), (b[1] - a[1]) / (l || 1), -(b[0] - a[0]) / (l || 1)]; };
  
  const tA = nearest(to2(A)), tB = nearest(to2(B)), tV = nearest(to2(V)), fore = (a, b) => (((b - a) % long) + long) % long, past = (a, b) => (fore(a, tV) <= fore(a, b) ? 0 : 2 * Math.min(fore(b, tV), fore(tV, a))), left = fore(tA, tB) + past(tA, tB) <= fore(tB, tA) + past(tB, tA), all = left ? fore(tA, tB) : fore(tB, tA), m = Math.max(2, Math.ceil(all / step)), raw = [];
  for (let i = 0; i <= m; i++) { const q = on(tA + (left ? 1 : -1) * (all * i) / m); raw.push(q); }
  const loose = raw.map((_, i) => Math.max(0, ...fast.map((f, e) => { const k = tied[e] ? H.indexOf(f) : -1; return k < 0 ? 0 : Math.max(0, 1 - (all * (e ? m - i : i)) / m / (L[left === !e ? k : (k + N - 1) % N][2] || 1e-9)); })));
  
  const O = raw.map((_, i) => { let x = 0, y = 0; for (const [k, w] of [[-2, 1], [-1, 2], [0, 3], [1, 2], [2, 1]]) { const q = raw[Math.min(m, Math.max(0, i + k))]; x += w * q[2]; y += w * q[3]; } const l = Math.hypot(x, y) || 1; return [x / l, y / l]; });
  const S = raw.map((q, i) => { const out = norm(e1.map((v, k) => O[i][0] * v + O[i][1] * e2[k])), p = A.map((v, k) => v + q[0] * e1[k] + q[1] * e2[k]), [x, y] = O[i]; let low = -9; if (snug) for (const f of F) { const a = f[0] - q[0], b = f[1] - q[1]; if (Math.abs(a * y - b * x) < 0.012) low = Math.max(low, a * x + b * y); } const down = low > -0.08 ? Math.min(0, low) : 0, at = [q[0] + x * down, q[1] + y * down]; let on = -1, near = 9; for (const f of F) { if (f === fast[0] || f === fast[1]) continue; const d = (f[0] - at[0]) ** 2 + (f[1] - at[1]) ** 2; if (d < near) { near = d; on = f[2]; } } return { p: p.map((v, k) => v + out[k] * (lift + down)), out, on, lean: 0, loose: loose[i] }; });
  
  for (const s of S) { const a = off(...s.p.map((v, k) => v + n[k] * half)), b = off(...s.p.map((v, k) => v - n[k] * half)), c = off(...s.p); s.lean = a && b ? (1 - s.loose) * Math.min(0.85, Math.max(-0.85, (b[0] - a[0]) / (2 * half))) : 0; s.low = Math.max(snug && c ? -reach : 0, lift * 0.6 - Math.min(a ? a[0] + s.lean * half : 9, b ? b[0] - s.lean * half : 9, c ? c[0] : 9)); }
  return S.map((s, i) => { let lean = 0, low = -reach, w = 0; const c9 = [0, 0, 0], r = Math.min(2, i, m - i); for (let k = -r; k <= r; k++) for (let e = 0; e < 3; e++) c9[e] += (S[i + k].p[e] * (3 - Math.abs(k))) / (r === 2 ? 9 : r ? 7 : 3); for (const k of [-2, -1, 0, 1, 2]) { const q = S[Math.min(m, Math.max(0, i + k))], g = 3 - Math.abs(k); lean += q.lean * g; low = Math.max(low, q.low - Math.abs(k) * 0.002); w += g; } lean /= w; const c = 1 / Math.hypot(1, lean), side = norm(n.map((v, k) => c * (v + s.out[k] * lean))), out = norm(s.out.map((v, k) => c * (v - n[k] * lean))); return { p: c9.map((v, k) => v + s.out[k] * Math.min(0.012, low)), out, side, on: s.on, loose: s.loose }; });
}


export function laidStrap(S, { wide, thick, edge, stud, fine, point, slims, frame }, tri) {
  const w = wide, t = thick, in9 = -0.35 * t - 0.007,  P = fine ? [[-w, in9, -1, 0], [-w, 0.45 * t, -0.9, 0.35], [-w * 0.86, t, -0.3, 0.95], ...(edge ? [[-w * 0.7, t * 1.04, 0, 1]] : []), [0, t * 1.1, 0, 1], ...(edge ? [[w * 0.7, t * 1.04, 0, 1]] : []), [w * 0.86, t, 0.3, 0.95], [w, 0.45 * t, 0.9, 0.35], [w, in9, 1, 0]] : [[-w, in9, -0.9, 0.3], [-w * 0.9, t, -0.35, 0.94], [w * 0.9, t, 0.35, 0.94], [w, in9, 0.9, 0.3]], K = P.length;
  const at = (s, [x, y, a, b]) => ({ p: s.p.map((v, k) => v + s.side[k] * x + s.out[k] * y), n: norm(s.side.map((v, k) => v * a + s.out[k] * b)), s }), left = new Float64Array(S.length); for (let i = S.length - 1; i--; ) left[i] = left[i + 1] + Math.hypot(...sub(S[i].p, S[i + 1].p)); const rows = S.map((s, i) => { const t9 = i / (S.length - 1), e9 = slims ? Math.min(1, left[i] / slims[0]) : 1, k = point ? (t9 < 0.35 ? 0.72 + 0.8 * t9 : (1 - t9) / 0.65 + 0.04) : mix(slims ? slims[1] : 1, 1, e9 * e9 * (3 - 2 * e9)); return P.map(([x, y, a, b]) => at(s, [x * k, y < 0 || point ? y : y * (0.4 + 0.6 * k), a, b])); });
  const right = dot(cross(sub(S[1].p, S[0].p), S[0].side), S[0].out) > 0; for (let i = 0; i + 1 < rows.length; i++) for (let k = 0; k + 1 < K; k++) { const a = rows[i][k], b = rows[i][k + 1], c = rows[i + 1][k + 1], d = rows[i + 1][k], e = !!edge && fine && (k < 3 || k > K - 5); if (right) { tri(a, d, c, e); tri(a, c, b, e); } else { tri(a, c, d, e); tri(a, b, c, e); } }
  
  if (stud) { const s = S[Math.min(S.length - 1, Math.max(1, Math.round(S.length * 0.2)))], r = wide * 0.42, along = cross(s.side, s.out), N = 8, ring = (k, h) => Array.from({ length: N }, (_, i) => { const a = (i / N) * 2 * Math.PI, w = s.side.map((v, e) => v * Math.cos(a) + along[e] * Math.sin(a)); return { p: s.p.map((v, e) => v + w[e] * r * k + s.out[e] * (thick + r * h)), n: norm(w.map((v, e) => v * k + s.out[e] * (1.05 - k * 0.7))), s }; }), A = ring(1, 0), B = ring(0.7, 0.38), top = { p: s.p.map((v, e) => v + s.out[e] * (thick + r * 0.5)), n: s.out, s }, turns = dot(cross(s.side, along), s.out) > 0; for (let i = 0; i < N; i++) { const j = (i + 1) % N, F = [[A[i], A[j], B[j]], [A[i], B[j], B[i]], [B[i], B[j], top]]; for (const [a, b, c] of F) if (turns) tri(a, b, c, 2); else tri(a, c, b, 2); } }
  
  if (frame) {
    const N = S.length - 1, s = S[N], y = norm(sub(s.p, S[N - 1].p)), a = wide * (slims?.[1] ?? 1) + wide * 0.2, b = wide * 0.62, r = wide * 0.15, c = wide * 0.22, lies = thick * 0.5, turns = dot(cross(s.side, y), s.out) > 0, put = (p, q, h, m) => ({ p: s.p.map((v, e) => v + s.side[e] * p + y[e] * (q - b * 0.05) + s.out[e] * h), n: norm(s.side.map((v, e) => v * m[0] + y[e] * m[1] + s.out[e] * m[2])), s }), quad = (A, B, C, D) => { if (turns) { tri(A, B, C, 3); tri(A, C, D, 3); } else { tri(A, C, B, 3); tri(A, D, C, 3); } };
    const L = [[a - c, -b], [a, c - b], [a, b - c], [a - c, b], [c - a, b], [-a, b - c], [-a, c - b], [c - a, -b]], way = L.map(([p, q]) => { const l = Math.hypot(p / a, q / b); return [p / a / l, q / b / l]; }), ring = L.map(([p, q], i) => { const [m, n] = way[i], at = (d, h, o, up) => put(p - m * d, q - n * d, lies + h, [m * o, n * o, up]); return [at(0, -r, 1, 0.2), at(0, r * 0.7, 0.8, 0.6), at(r * 0.5, r * 1.5, 0.2, 1), at(r * 1.5, r * 1.5, -0.2, 1), at(r * 2, -r * 0.5, -1, 0.3)]; });
    for (let i = 0; i < 8; i++) for (let k = 0; k < 4; k++) { const A = ring[i], B = ring[(i + 1) % 8]; quad(A[k], B[k], B[k + 1], A[k + 1]); }
    const bar = (p) => [[-r, -r, -1, 0.2], [-r * 0.6, r * 1.1, -0.5, 0.9], [r * 0.6, r * 1.1, 0.5, 0.9], [r, -r, 1, 0.2]].map(([q, h, n, up]) => put(p, q, lies + h, [0, n, up])), A = bar(-a + r), B = bar(a - r); for (let k = 0; k < 3; k++) quad(A[k], B[k], B[k + 1], A[k + 1]);
  }
  
  if (fine) for (const [R, s, back] of [[rows[0], S[0], true], [rows[rows.length - 1], S[S.length - 1], false]]) { const n = norm(sub(s.p, S[back ? 1 : S.length - 2].p)), E = R.map((c) => ({ ...c, n })); for (let k = 1; k + 1 < K; k++) if (right === back) tri(E[0], E[k], E[k + 1], false); else tri(E[0], E[k + 1], E[k], false); }
}

;$run.rule=2;$module("avatar/straps.js",$m,{});
