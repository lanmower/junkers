import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./capes.js";$run.rule=3;


import { clamp, mix, smooth } from "./person.js";
const CELL = 0.01, NX = 89, NZ = 81, X0 = -0.44, Z0 = -0.4, TAU = 2 * Math.PI;

export const CLASPED = 0.34;

const LIES = 0.02;

export function aboveOf(tris, at, low, sewn = []) {
  const top = new Float32Array(NX * NZ).fill(-9), by = new Int32Array(NX * NZ).fill(-1); let under = null;
  const laid = (tris, at, own) => { for (let f = 0; f < tris.length; f += 3) {
    const a = tris[f], b = tris[f + 1], c = tris[f + 2], ya = at[a * 3 + 1], yb = at[b * 3 + 1], yc = at[c * 3 + 1]; if (!(Math.min(ya, yb, yc) > low)) continue;
    const ax = at[a * 3], az = at[a * 3 + 2], bx = at[b * 3], bz = at[b * 3 + 2], cx = at[c * 3], cz = at[c * 3 + 2], n = Math.max(1, Math.ceil((1.5 * Math.max(Math.hypot(ax - bx, az - bz), Math.hypot(bx - cx, bz - cz), Math.hypot(cx - ax, cz - az))) / CELL));
    for (let i = 0; i <= n; i++) for (let j = 0; i + j <= n; j++) { const u = i / n, v = j / n, w = 1 - u - v, p = Math.round((ax * w + bx * u + cx * v - X0) / CELL), q = Math.round((az * w + bz * u + cz * v - Z0) / CELL), o = q * NX + p; if (p < 0 || q < 0 || p >= NX || q >= NZ) continue; const y = ya * w + yb * u + yc * v; if (y > top[o] && !(under && y > under[o] + LIES)) { top[o] = y; by[o] = own ? (w >= u && w >= v ? a : u >= v ? b : c) : -1; } }
  } };
  laid(tris, at, true);  under = sewn.length ? top.slice() : null; for (const l of sewn) laid(l.idx, l.at, false);
  return { top, by };
}
const cellOf = (x, z) => [clamp((x - X0) / CELL, 0, NX - 1.001), clamp((z - Z0) / CELL, 0, NZ - 1.001)];


export function mantle({ above, gap, far, wide, N, ring = [0.06, 0.062, -0.006], from = 1, clasped = CLASPED }) {
  const { top, by } = above, [rx, rz, cz] = ring, peak = (x, z) => { const [a, b] = cellOf(x, z); return top[Math.round(b) * NX + Math.round(a)]; };
  
  const M = 48, root = new Float32Array(M), high = new Float32Array(M); for (let k = 0; k < M; k++) { const a = (k / M) * TAU, s = Math.sin(a), c = Math.cos(a); let t = from, was = peak(s * rx * t, c * rz * t + cz); for (; t < 1.9; t += 0.1) { const y = peak(s * rx * (t + 0.12), c * rz * (t + 0.12) + cz); if (y > 0 && was > 0 && was - y < 0.0105) break; was = y; } root[k] = t; high[k] = was; }
  const ringed = (r, a) => { const u = (((a / TAU) % 1) + 1) % 1 * M, k = Math.floor(u) % M; return mix(r[k], r[(k + 1) % M], u - Math.floor(u)); };
  { const w = root.slice(); for (let k = 0; k < M; k++) root[k] = Math.max(w[k], w[(k + 1) % M], w[(k + M - 1) % M]); } for (let it = 0; it < 4; it++) { const w = root.slice(); for (let k = 0; k < M; k++) root[k] = 0.5 * w[k] + 0.25 * (w[(k + 1) % M] + w[(k + M - 1) % M]); }
  
  const C = new Float32Array(NX * NZ).fill(-9), low = new Float32Array(NX * NZ).fill(-9); for (let b = 0; b < NZ; b++) for (let a = 0; a < NX; a++) { const o = b * NX + a; if (top[o] < 0) continue; const x = X0 + a * CELL, z = Z0 + b * CELL, w = Math.atan2(x / rx, (z - cz) / rz), t = Math.hypot(x / rx, (z - cz) / rz), R = ringed(root, w); if (t < R) { const p = peak(Math.sin(w) * rx * R, Math.cos(w) * rz * R + cz); low[o] = Math.min(top[o], p > 0 ? p : top[o]) + gap; } else low[o] = top[o] + gap; C[o] = low[o]; }
  for (let it = 0; it < 10; it++) for (let b = 1; b < NZ - 1; b++) for (let a = 1; a < NX - 1; a++) { const o = b * NX + a; if (low[o] < 0 || !(low[o - 1] > 0 && low[o + 1] > 0 && low[o - NX] > 0 && low[o + NX] > 0)) continue; C[o] = Math.max(low[o], (C[o - 1] + C[o + 1] + C[o - NX] + C[o + NX]) / 4); }
  const at = (x, z) => { const u = clamp((x - X0) / CELL, 0, NX - 1.001), v = clamp((z - Z0) / CELL, 0, NZ - 1.001), a = Math.floor(u), b = Math.floor(v), o = b * NX + a; let s = 0, n = 0; for (let k = 0; k < 4; k++) { const i = k & 1, j = k >> 1, y = C[o + j * NX + i]; if (!(y > 0)) continue; const w = (i ? u - a : 1 - u + a) * (j ? v - b : 1 - v + b); s += w * y; n += w; } return n > 0.35 ? s / n : null; };
  
  const across = (q) => (q / (N - 1)) * 2 - 1, round = (q) => Math.PI + across(q) * (Math.PI - clasped), put = (q, R) => [Math.sin(round(q)) * rx * R, Math.cos(round(q)) * rz * R + cz], high9 = (q, R) => at(...put(q, R)) ?? -9,
    
    near9 = (q, R) => { for (let d = 0; d < 1; d += 0.05) for (const r of [R + d, R - d]) if (r > 0.65 && high9(q, r) > 0) return r; return R; };
  
  let fold = Array.from({ length: N }, (_, q) => { let R = near9(q, ringed(root, round(q)) + 0.04); for (let t = R; t < R + 0.6; t += 0.04) if (high9(q, t) > high9(q, R) + 0.0005) R = t; return R; }); for (let it = 0; it < 8; it++) fold = fold.map((v, q) => 0.5 * v + 0.25 * (fold[Math.max(0, q - 1)] + fold[Math.min(N - 1, q + 1)]));
  const lines = Array.from({ length: N }, (_, q) => { const u = across(q), n = round(q), a = Math.PI + u * wide, s = Math.sin(a), c = Math.cos(a); const from = put(q, near9(q, fold[q])); let y; const least = Math.max(0.09, Math.hypot(from[0], from[1]) + 0.02); let r = least; while ((y = at(s * r, c * r)) === null && r > 0.05) r -= 0.004; y ??= at(from[0], from[1]) ?? 1.36; for (; r < far; r += 0.004) { const y2 = at(s * (r + 0.004), c * (r + 0.004)); if (y2 === null || (y - y2 > 0.0062 && r > Math.max(0.1, least))) break; y = y2; } return { u, a, way: [Math.sin(n), Math.cos(n)], from, r, y }; });
  for (const k of ["r", "y"]) for (let it = 0; it < 12; it++) { const was = lines.map((l) => l[k]); lines.forEach((l, q) => { l[k] = 0.5 * was[q] + 0.25 * (was[Math.max(0, q - 1)] + was[Math.min(N - 1, q + 1)]); }); }
  
  const edge = lines.map((l) => at(l.from[0], l.from[1]) ?? l.y), top9 = lines.map((l, q) => [0.06, 0.12, 0.18, 0.25].reduce((m, s) => Math.max(m, at(mix(l.from[0], Math.sin(l.a) * l.r, s), mix(l.from[1], Math.cos(l.a) * l.r, s)) ?? m), edge[q]));  let calm = top9.map((y, q) => { let m = y; for (let a = from > 1 ? q : 0; a < q; a++) for (let b = q + 1; b < N; b++) m = Math.max(m, mix(top9[a], top9[b], (q - a) / (b - a))); return m; }); for (let it = 0; it < 12; it++) calm = calm.map((y, q) => Math.max(top9[q], 0.5 * y + 0.25 * (calm[Math.max(0, q - 1)] + calm[Math.min(N - 1, q + 1)])));
  for (const [k, l] of lines.entries()) {
    const to = [Math.sin(l.a) * l.r, Math.cos(l.a) * l.r], y0 = calm[k], up = y0 - edge[k]; l.y = Math.max(l.y, (at(to[0], to[1]) ?? l.y));
    
    const fore = 0.16 * smooth(0.45, 1, Math.abs(l.u)) * smooth(1.2, -0.2, Math.cos(l.a) * 3);
    l.place = (s) => { const x = mix(l.from[0], to[0], s), z = mix(l.from[1], to[1], s) + fore * s * (1 - s), y9 = at(x, z), y = y9 === null ? y9 : y9 + up * Math.max(0, 1 - 4 * s); return [x, s <= 0 ? y0 : y === null ? mix(y0, l.y, s) : mix(y, Math.max(y, l.y), smooth(0.8, 1, s)), z]; };
    const [p, q] = cellOf(to[0] * 0.96, to[1] * 0.96); l.by = by[Math.round(q) * NX + Math.round(p)];
  }
  return Object.assign(lines, { at });
}

;$run.rule=2;$module("avatar/capes.js",$m,{});
