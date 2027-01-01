import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./fastened.js";$run.rule=3;



import { v3, clamp, mix, smooth, fy, MATTER as M } from "./person.js";
import * as cuts from "./cuts.js";
import { edgeOf, closesAt, stuffsOf } from "./sewn.js";
import { breakOf, sewsCollar, zipsOn } from "./collars.js";
import { TAPE, TEETH, SIDE, SLIDER, toothed } from "./zipped.js";


const PULLED = 0.0024;
const SEAM = (matter) => (matter === M.knit ? 0.034 : matter === M.leather ? 0.012 : 0.016), STITCH = 0.0045, told = (m) => clamp(Math.round(m * 2550), 0, 254);

export const metalTone = ([r, g, b]) => { const hi = Math.max(r, g, b), lo = Math.min(r, g, b), s = hi ? (hi - lo) / hi : 0; return (hi > 150 && s > 0.35 && s < 0.85 && r === hi && g > 0.58 * r && g < 0.9 * r && b === lo) || (hi > 150 && hi < 236 && s < 0.1); };
const AXES = { front: [2, 0, 1, 1], back: [2, 0, 1, -1], left: [0, 2, 1, 1], right: [0, 2, 1, -1] };


function hungSide(cloths, ang) {
  const D = [Math.sin(ang), 0, Math.cos(ang)], X = [D[2], 0, -D[0]];
   const turned = cloths.map(() => []);
  return { D, X, cloths, look: (u0, u1, v0, v1) => {
    const T = [], face = (c, vs, a, b, e) => T.push({ c, vs, a, b, e, l: (b[0] - a[0]) * (e[1] - a[1]) - (e[0] - a[0]) * (b[1] - a[1]), from: Math.min(a[0], b[0], e[0]) - 1e-5, to: Math.max(a[0], b[0], e[0]) + 1e-5 }); for (const [n, c] of cloths.entries()) { const { p, K, R } = c, seen = turned[n], at = (v) => (seen[v] ??= [v3.dot(p[v], X), p[v][1], v3.dot(p[v], D)]); for (let j = 0; j < R; j++) for (let k = 0; k + 1 < K; k++) { const a = j * K + k, b = a + 1, d = a + K, e = d + 1; if (Math.max(p[a][1], p[b][1]) < v0 || Math.min(p[d][1], p[e][1]) > v1) continue; const Q = [at(a), at(b), at(d), at(e)]; if (Q.some((q) => q[2] <= 0) || Q.every((q) => q[0] < u0) || Q.every((q) => q[0] > u1)) continue; face(c, [a, d, e], Q[0], Q[2], Q[3]); face(c, [a, e, b], Q[0], Q[3], Q[1]); } }
    return (u, v) => { let most = -9, on = null; for (const { c, vs, a, b, e, l, from, to } of T) { if (u < from || u > to || Math.abs(l) < 1e-12) continue; const s = ((u - a[0]) * (e[1] - a[1]) - (e[0] - a[0]) * (v - a[1])) / l, t = ((b[0] - a[0]) * (v - a[1]) - (u - a[0]) * (b[1] - a[1])) / l; if (s < -1e-6 || t < -1e-6 || s + t > 1.000001) continue; const z = a[2] + s * (b[2] - a[2]) + t * (e[2] - a[2]); if (z > most) { most = z; on = [c, vs, [1 - s - t, s, t]]; } }
      if (!on) return null; const [c, vs, ks] = on, [P0, P1, P2] = vs.map((i) => c.p[i]), n = v3.norm(v3.cross(v3.sub(P1, P0), v3.sub(P2, P0)));
      return [[0, 1, 2].map((e) => X[e] * u + D[e] * most + (e === 1 ? v : 0)), v3.dot(n, D) < 0 ? v3.mul(n, -1) : n, { ...c.goes(vs, ks), hung: c.fall }]; };
  } };
}

function outlined(corners, n) {
  const out = [], N = corners.length;
  corners.forEach(([x, y, r], k) => {
    const a = corners[(k + N - 1) % N], b = corners[(k + 1) % N], ax = a[0] - x, ay = a[1] - y, bx = b[0] - x, by = b[1] - y, la = Math.hypot(ax, ay), lb = Math.hypot(bx, by), d = Math.min(r, la * 0.45, lb * 0.45);
    if (!(d > 0.0005) || !n) { out.push([x, y]); return; }
    const p = [x + (ax / la) * d, y + (ay / la) * d], q = [x + (bx / lb) * d, y + (by / lb) * d];
    for (let j = 0; j <= n; j++) { const t = j / n, u = 1 - t; out.push([u * u * p[0] + 2 * u * t * x + t * t * q[0], u * u * p[1] + 2 * u * t * y + t * t * q[1]]); }
  });
  for (let k = out.length - 1; k >= 0; k--) { const p = out[k], q = out[(k + 1) % out.length], m = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / (n > 1 ? 0.045 : n ? 0.08 : 1)); for (let j = m - 1; j > 0; j--) out.splice(k + 1, 0, [mix(p[0], q[0], j / m), mix(p[1], q[1], j / m)]); }
  let turn = 0; out.forEach((p, k) => { const q = out[(k + 1) % out.length]; turn += p[0] * q[1] - p[1] * q[0]; });
  return turn < 0 ? out.reverse() : out;
}

function insideOf(L, x, y) { let d = 9; for (let k = 0; k < L.length; k++) { const [ax, ay] = L[k], [bx, by] = L[(k + 1) % L.length], ux = bx - ax, uy = by - ay, l = Math.hypot(ux, uy); if (l > 1e-6) d = Math.min(d, (ux * (y - ay) - uy * (x - ax)) / l); } return d; }

function inset(L, d) {
  return L.map(([x, y], k) => {
    const N = L.length, a = L[(k + N - 1) % N], b = L[(k + 1) % N], n = (p, q) => { const ux = q[0] - p[0], uy = q[1] - p[1], l = Math.hypot(ux, uy) || 1; return [-uy / l, ux / l]; }, n1 = n(a, [x, y]), n2 = n([x, y], b), mx = n1[0] + n2[0], my = n1[1] + n2[1], l2 = mx * mx + my * my;
    return l2 < 0.2 ? [x, y] : [x + (2 * d * mx) / l2, y + (2 * d * my) / l2];
  });
}

export function fastening(S, C) {
  let skirts = null; const spot9 = [0, 0, 0], { lo, NP, armW, legW, std, worn } = C,  far = C.lod > 2, NB = C.beside(),   rims = [],  hid = new Uint8Array(NP), laid9 = [], hide = (mask, deep) => { laid9.push(mask); if (lo) { if (deep) C.hides(new Uint8Array(NP), deep); return; } for (let i = 0; i < NP; i++) if (mask[i]) for (let k = NB.from[i], e = k + NB.n[i]; k < e; k++) if (hid[NB.to[k]] && !mask[NB.to[k]]) { mask[i] = 0; break; } for (let i = 0; i < NP; i++) if (mask[i]) hid[i] = 1; C.hides(mask, deep); };
  
  const slid = (i, ...ways) => Math.hypot(...ways.map((w) => w.reduce((s, v, e) => s + v * (worn(i, e) - std[i * 3 + e]), 0)));
  
  const net = (pts, by, idx, o, at9 = laid9.length) => (far && sized(pts) < 0.026 ? null : C.waits((gone, sums, inn) => { if (C.tied && pts.every(C.tied)) return; o.lies?.(pts, by);  const L = o.fore; let into = (p) => p,  behind = () => 0; if (sums) { const deep9 = (q, f) => q.down?.[0].reduce((m, i, e) => m + f(i) * q.down[1][e], 0) ?? 0,  sunk = (q) => { const d = deep9(q, (i) => sums[i]), k = C.layBack ? deep9(q, inn) : d; return [k, Math.max(0, d - k)]; },  all = L?.sunk ? pts.map((p) => L.of(L.sunk, p[1])) : by.map(sunk), goes = (p, q, k) => { const is = q.on ?? []; return k ? v3.sub(p, v3.mul(v3.norm([0, 1, 2].map((e) => is.reduce((s, i) => s + C.ow[i * 3 + e], 0))), k)) : p; }; if (L?.of && !L.over) L.sunk ??= L.at.map((row) => sunk(row[1][1])); if (C.layBack) o = { ...o, back: all.map((k) => k[1]) }; pts = pts.map((p, v) => goes(p, by[v], all[v][0])); into = (p, q) => goes(p, q, sunk(q)[0]); if (C.layBack && L?.over) behind = (q) => sunk(q)[1]; }  if (L && C.before) { const at9 = L.ups ? null : L.at.map((row) => row.map(([p, q]) => { C.putBy(into(p, q), q, spot9); return [spot9[0], spot9[1], spot9[2], behind(q)]; }));  if (at9 && L.over) { const Y = at9.flat().map((s) => s[1]); L.over = [Math.floor(Math.min(...Y) * 10 - 0.3) / 10, Math.ceil(Math.max(...Y) * 10 + 0.3) / 10]; } L.ups ??= at9.map((row) => [row.reduce((m, [x9, y9, z9, far9]) => { const d = C.before(x9, y9, L.over, far9) + 0.0014 - (z9 - far9); return d > m && d < (L.over ? 0.045 : 0.008) ? d : m; }, 0)]); if (L.ups.some(([d]) => d > 0)) pts = pts.map((p) => [p[0], p[1], p[2] + (L.of ? L.of(L.ups, p[1]) : L.ups[0])[0]]); } let F = idx; const past = laid9.slice(at9); if (gone || past.length) { const out = (v) => by[v].on?.every((i) => gone?.[i] || past.some((m) => m[i])); F = []; for (let f = 0; f < idx.length; f += 3) if (!(out(idx[f]) && out(idx[f + 1]) && out(idx[f + 2]))) F.push(idx[f], idx[f + 1], idx[f + 2]); } if (F.length) S.net(pts, by, F, o); }));
  const sized = (pts) => { let d = 0; for (let k = 1; k < pts.length; k++) d = Math.max(d, Math.abs(pts[k][0] - pts[0][0]), Math.abs(pts[k][1] - pts[0][1]), Math.abs(pts[k][2] - pts[0][2])); return d; };
  
  
  const amid = (...L) => { const of = new Map(); for (const [i, s] of L) { const B = i.rides ?? i.b, W = i.shares ?? i.w; for (let e = 0; e < 4; e++) if (W?.[e] * s > 0) of.set(B[e], (of.get(B[e]) ?? 0) + W[e] * s); } const l = [...of].sort((g, h) => h[1] - g[1]).slice(0, 4), all = l.reduce((s, g) => s + g[1], 0); return all > 0 ? { rides: [0, 1, 2, 3].map((e) => l[e]?.[0] ?? 0), shares: [0, 1, 2, 3].map((e) => (l[e]?.[1] ?? 0) / all) } : null; };
  const ride = (q) => { q[2].on = q[3]; q[2].down = q[3] && [q[3], q[4]]; return q[2]; }, on = (q, h = 0) => [h ? v3.add(q[0], v3.mul(q[1], h)) : q[0], q[1], ride(q)];
  const rings = (R, K) => { const idx = []; for (let r = 0; r + 1 < R; r++) for (let k = 0; k < K; k++) { const a = r * K + k, b = r * K + ((k + 1) % K); idx.push(a, b, b + K, a, b + K, a + K); } return idx; }, fan = (idx, from, K, mid) => { for (let k = 0; k < K; k++) idx.push(from + k, from + ((k + 1) % K), mid); return idx; };
  
  const about = (side, legs, u0, u1, v0, v1) => { const [ax, o] = AXES[side], s = AXES[side][3], list = [], U = [], V = [], cells = new Map(), far = Math.sqrt(C.apart) + 0.002, cell = far / 2; for (let i = 0; i < NP; i++) { if (!NB.n[i] || (armW[i] > 0.35 && (side === "left" || side === "right" || Math.abs(std[i * 3]) > 0.13)) || (legs && legW[i] < 0.3) || (ax === 0 && s * std[i * 3] <= 0)) continue; const u = worn(i, o), v = worn(i, 1); if (u > u0 - far && u < u1 + far && v > v0 - far && v < v1 + far) { list.push(i); U.push(u); V.push(v); } } list.by = (u, v) => { const a = Math.floor(u / cell), b = Math.floor(v / cell), k = a * 4096 + b; let is = cells.get(k); if (!is) cells.set(k, (is = list.filter((_, q) => U[q] > a * cell - far && U[q] < (a + 1) * cell + far && V[q] > b * cell - far && V[q] < (b + 1) * cell + far))); return is; }; return list; };
  
  
  
  function laid([u0, v0], side, legs, L, turn = 0) {
    const H = side.look ? side : null, [ax, o, , s] = H ? [] : AXES[side], D = H ? H.D : [0, 1, 2].map((e) => (e === ax ? s : 0)), X = H ? H.X : [0, 1, 2].map((e) => (e === o ? 1 : 0)), ct = Math.cos(turn), st = Math.sin(turn), to = (a, b) => [u0 + a * ct - b * st, v0 + a * st + b * ct], xs = L.map((p) => p[0]), ys = L.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), reach = Math.hypot(Math.max(-x0, x1), Math.max(-y0, y1)), from = H ? [] : about(side, legs, u0 - reach, u0 + reach, v0 - reach, v0 + reach);
    if (!H && from.length < 3) return null;
    const look = H?.look(u0 - reach, u0 + reach, v0 - reach, v0 + reach), n = lo ? 3 : 5, all = Array.from({ length: n * n }, (_, i) => [mix(x0, x1, Math.floor(i / n) / (n - 1)), mix(y0, y1, (i % n) / (n - 1))]);
     const met = new Map(), once = (f) => (a, b) => { let m = met.get(a); if (!m) met.set(a, (m = new Map())); let q = m.get(b); if (q === undefined) m.set(b, (q = f(a, b))); return q; };
    
    const q0 = (H ? look(u0, v0) : S.seen(u0, v0, side, legs, from.by(u0, v0))) ?? null; if (!q0) return null; const onto = (p, q) => (H ? look(v3.dot(p, X), p[1]) ?? q : S.onto(p, q[2])), A = [0, 1, 2].map((e) => X[e] * ct + (e === 1 ? st : 0)), B = [0, 1, 2].map((e) => (e === 1 ? ct : 0) - X[e] * st), go = (q, way, l) => (l ? onto(v3.add(q[0], v3.mul(v3.norm(v3.sub(way, v3.mul(q[1], v3.dot(way, q[1])))), l)), q) : q), da = (x1 - x0) / (n - 1), db = (y1 - y0) / (n - 1), m = n >> 1, Q = [];
    Q[m * n + m] = go(go(q0, A, (x0 + x1) / 2), B, (y0 + y1) / 2); for (const t of [1, -1]) for (let j = m + t; j >= 0 && j < n; j += t) Q[m * n + j] = go(Q[m * n + j - t], B, t * db); for (let j = 0; j < n; j++) for (const t of [1, -1]) for (let i = m + t; i >= 0 && i < n; i += t) Q[i * n + j] = go(Q[(i - t) * n + j], A, t * da);
     const N = n + 2, K = Array.from({ length: N * N }, () => [0, 0, 0]), past = (f, t, g) => { for (let e = 0; e < 3; e++) K[f][e] = 2 * K[t][e] - K[g][e]; }; Q.forEach((q, k) => { K[(Math.floor(k / n) + 1) * N + (k % n) + 1] = q[0]; }); for (let i = 1; i <= n; i++) { past(i * N, i * N + 1, i * N + 2); past(i * N + N - 1, i * N + N - 2, i * N + N - 3); } for (let j = 0; j < N; j++) { past(j, N + j, 2 * N + j); past((N - 1) * N + j, (N - 2) * N + j, (N - 3) * N + j); }
    const w = (t) => [(1 - t) ** 3 / 6, (3 * t ** 3 - 6 * t * t + 4) / 6, (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6, t ** 3 / 6], w1 = (t) => [-((1 - t) ** 2) / 2, (3 * t * t - 4 * t) / 2, (-3 * t * t + 2 * t + 1) / 2, (t * t) / 2];
    const face = (a, b) => { const x = (a - x0) / da, y = (b - y0) / db, i = clamp(Math.floor(x), 0, n - 2), j = clamp(Math.floor(y), 0, n - 2), U = w(x - i), V = w(y - j), U1 = w1(x - i), V1 = w1(y - j), p = [0, 0, 0], pa = [0, 0, 0], pb = [0, 0, 0]; for (let k = 0; k < 4; k++) for (let l = 0; l < 4; l++) { const q = K[(i + k) * N + j + l]; for (let e = 0; e < 3; e++) { p[e] += U[k] * V[l] * q[e]; pa[e] += U1[k] * V[l] * q[e]; pb[e] += U[k] * V1[l] * q[e]; } } const g = v3.cross(pa, pb), t = v3.dot(v3.cross(A, B), D) < 0 ? -1 : 1, way = v3.len(g) > 1e-7 ? v3.mul(v3.norm(g), t) : D; return [p, way, way, pa, pb]; };
    const of = (p) => { const k = Q.reduce((m, q, k) => { const d = (q[0][0] - p[0]) ** 2 + (q[0][1] - p[1]) ** 2 + (q[0][2] - p[2]) ** 2; return d < m[1] ? [k, d] : m; }, [-1, 0.0036])[0]; if (k < 0) return null; let [a, b] = all[k]; for (let t = 0; t < 2; t++) { const [c, , , pa, pb] = face(a, b), d = v3.sub(p, c); a += (v3.dot(d, pa) / (v3.dot(pa, pa) || 1)) * da; b += (v3.dot(d, pb) / (v3.dot(pb, pb) || 1)) * db; } return [a, b]; };
    const under = once((a, b) => { const [p] = face(a, b), k = clamp(Math.round((a - x0) / da), 0, n - 1) * n + clamp(Math.round((b - y0) / db), 0, n - 1); return onto(p, Q[k]); });
    const out9 = (p, a, b) => { const f = face(a, b); return [v3.dot(v3.sub(p, f[0]), f[2]), f[2]]; }, mine = []; let up = 0; for (const [a, b] of L) { up = Math.max(up, out9(under(a, b)[0], a, b)[0]); } for (const i of from) { const p = [worn(i, 0), worn(i, 1), worn(i, 2)], ab = of(p); if (!ab) continue; const [a, b] = ab, [k, way] = out9(p, a, b), d = insideOf(L, a, b); if (d > -0.03 && k > -0.03) { mine.push([i, a, b, k, way]); if (d > -0.003) up = Math.max(up, k); } } up = Math.min(up, 0.015) + (lo ? 0.0045 : 0.0008);
    const at = (a, b, h) => { const [p, w, way] = face(a, b); return [v3.add(v3.add(p, v3.mul(way, up)), v3.mul(w, h)), w]; };
    
    const P = { at, see: under, L,  fore: side === "front" ? { at: [L.map(([a, b]) => [at(a, b, 0)[0], ride(under(a, b))])], ups: null } : null, foot: (a, b) => clamp(Math.max(...[-0.01, 0, 0.01].map((e) => out9(under(a + e, b)[0], a + e, b)[0])) - up, -0.02, 0) };
    
    P.net = (L, high, o, { walls = null, shade = 0.42,  goes = null } = {}) => {
       if (look || !far) L = L.flatMap((p, k) => { const q = L[(k + 1) % L.length], m = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / (lo ? 0.045 : 0.02))); return Array.from({ length: m }, (_, e) => [mix(p[0], q[0], e / m), mix(p[1], q[1], e / m)]); });
      const K = L.length, H = typeof high === "function" ? high : () => high, pts = [], by = [], ao = [], edge = [], strip = [], seam = SEAM(o.matter), slim = insideOf(L, 0, 0) < 0.0115, wide = Math.max(...L.map((p) => Math.min(9, Math.hypot(p[0], p[1])))), mid = L.reduce((m, p) => [m[0] + p[0] / K, m[1] + p[1] / K], [0, 0]);
       const out = [], spots = [], rides = (a, b, q) => { spots.push([a, b]); const way = goes?.(a, b); return way ? { ...ride(q), ...way } : ride(q); }, lay = (a, b, h, sh, d) => { const q = under(a, b), [p] = at(a, b, h), [u, v] = to(a, b); if (d > 0.002) { const ea = a > mid[0] ? -0.004 : 0.004, eb = b > mid[1] ? -0.004 : 0.004, n = v3.norm(v3.cross(v3.sub(at(a + ea, b, H(a + ea, b))[0], p), v3.sub(at(a, b + eb, H(a, b + eb))[0], p))); out[pts.length] = v3.dot(n, q[1]) < 0 ? v3.mul(n, -1) : n; } pts.push(p); by.push(rides(a, b, q)); ao.push(sh); edge.push(slim ? 254 : told(seam + d - STITCH)); strip.push([u, v]); };
      for (const [a, b] of inset(L, -0.0015)) { const q = under(a, b), w = walls?.(a, b), [u, v] = to(a, b); if (w > 0) pts.push(at(a, b, w - 0.003)[0]); else pts.push(v3.add(q[0], v3.mul(q[1], -0.0008))); by.push(rides(a, b, q)); ao.push(shade); edge.push(254); strip.push([u, v]); }
      for (const [a, b] of L) lay(a, b, H(a, b) * 0.72, 0.86, 0);
      const idx = rings(2, K), lip = lo ? 0.005 : 0.003, ring = (d, sh = 1) => { const r = pts.length; for (const [a, b] of d < 0.1 ? (d ? inset(L, d) : L) : L.map((p) => [mix(p[0], mid[0], d), mix(p[1], mid[1], d)])) lay(a, b, H(a, b) * (d ? 1 : 0.72), sh, insideOf(L, a, b)); return r; }, join = (a, b) => { for (let k = 0; k < K; k++) { const k1 = (k + 1) % K; idx.push(a + k, a + k1, b + k1, a + k, b + k1, b + k); } };
      let was = K; if (!far) { was = ring(lip); join(K, was); } if (!far && wide > (lo ? 0.085 : 0.045)) { const r = ring(0.5); join(was, r); was = r; } const m9 = pts.length; lay(mid[0], mid[1], H(mid[0], mid[1]), 1, insideOf(L, mid[0], mid[1])); fan(idx, was, K, m9);
       for (let k = K; k < pts.length; k++) rims.push(pts[k]);
      
      const mask = new Uint8Array(NP), rise = new Map(); let any = false; for (const [i, a, b, k9, way] of mine) { const d = insideOf(L, a, b), h = H(a, b);  if (d > 0.003) { const c9 = v3.dot([0, 1, 2].map((e) => C.ow[i * 3 + e]), way), g9 = Math.max(0, up + h - k9), x9 = v3.norm(v3.sub(X, v3.mul(way, v3.dot(X, way)))); if (d > 0.003 + slid(i, x9, v3.cross(way, x9)) + (g9 * Math.sqrt(Math.max(0, 1 - c9 * c9))) / Math.max(c9, 0.05)) mask[i] = any = true; } if (h < 0.012) { const [p, n] = at(a, b, h); rise.set(i, clamp(v3.dot(v3.sub(p, [worn(i, 0), worn(i, 1), worn(i, 2)]), n), 0, 0.014) * smooth(-0.03, -0.012, d)); } } if (any) hide(mask);  const [p9] = under(0, 0), far9 = (wide + 0.02) ** 2; for (const c of side.cloths ?? []) c.under?.((i) => { const q = c.p[i], ab = (q[0] - p9[0]) ** 2 + (q[1] - p9[1]) ** 2 + (q[2] - p9[2]) ** 2 < far9 ? of(q) : null; return ab ? 0.85 * (insideOf(L, ...ab) + 0.012) : 0; }); if (rise.size) { C.lifts([...rise.keys()], (i) => rise.get(i)); met.clear(); }
      net(pts, by, idx, { ...o, ao, edge, strip, out, signs: true, fore: P.fore });
       return (a, b) => { for (const x of [a, a * 0.88]) for (let f = 0; f < idx.length; f += 3) { const p = spots[idx[f]], q = spots[idx[f + 1]], r = spots[idx[f + 2]], d = (q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1]); if (Math.abs(d) < 1e-9) continue; const u = ((x - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (b - p[1])) / d, v = ((q[0] - p[0]) * (b - p[1]) - (x - p[0]) * (q[1] - p[1])) / d; if (u < 0 || v < 0 || u + v > 1) continue; return amid([by[idx[f]], 1 - u - v], [by[idx[f + 1]], u], [by[idx[f + 2]], v]); } return null; };
    };
    return P;
  }
  
  const frameAt = (q, way) => { const n = q[1], x = v3.norm(v3.sub(way, v3.mul(n, v3.dot(way, n)))), y = v3.cross(n, x); return (a, b, h) => v3.add(q[0], v3.add(v3.mul(x, a), v3.add(v3.mul(y, b), v3.mul(n, h)))); };
  
  function button(q, r, high, o) {
    
    if (C.told) { C.told(q[0], q[2], o.tone); return; }
    const K = lo ? 6 : 10, f = frameAt(q, Math.abs(q[1][1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]), pts = [], by = [], ao = [], edge = [], R = lo ? [[1, -0.001, 0.45, 0], [0.92, high, 1, 60]] : [[1.04, -0.001, 0.4, 0], [1, high * 0.7, 0.9, 20], [0.84, high, 1, 110], [0.62, high * 0.62, 0.72, 0]];
    for (const [k, h, sh, e] of R) for (let j = 0; j < K; j++) { const a = ((j + 0.5) / K) * 6.28319; pts.push(f(Math.cos(a) * r * k, Math.sin(a) * r * k, h)); by.push(q[2]); ao.push(sh); edge.push(e); }
    pts.push(f(0, 0, lo ? high : high * 0.66)); by.push(q[2]); ao.push(lo ? 1 : 0.85); edge.push(0);  const sits = (h) => (o.sits ? { sits: h } : null); net(pts, by, fan(rings(R.length, K), (R.length - 1) * K, K, R.length * K), { ...o, ao, edge, ...sits(R.reduce((s, e) => s + e[1], 0) / R.length) });
    if (!lo && o.matter !== M.metal && r > 0.006) { const p2 = [], b2 = [], i2 = []; for (const [x, y] of [[0.26, 0.26], [-0.26, 0.26], [-0.26, -0.26], [0.26, -0.26]]) { const b = p2.length; for (const [a, c] of [[-0.11, -0.11], [0.11, -0.11], [0.11, 0.11], [-0.11, 0.11]]) { p2.push(f((x + a) * r, (y + c) * r, high * 0.66 + 0.0004)); b2.push(q[2]); } i2.push(b, b + 1, b + 2, b, b + 2, b + 3); } net(p2, b2, i2, { ...o, tone: o.tone.map((v) => v * 0.35), tone2: o.tone, ao: p2.map(() => 0.6), edge: p2.map(() => 0), ...sits(high * 0.66 + 0.0004) }); }
  }
  
  function plate(q, way, a, b, thick, o, up = 0, sewn = false,  round = 0.5) { const seam = SEAM(o.matter), r = Math.min(a, b) * round; const L = outlined([[-a, -b, r], [a, -b, r], [a, b, r], [-a, b, r]], lo ? 1 : round > 1 ? 4 : 2), K = L.length, f = frameAt(q, way), pts = [], by = [], ao = [], edge = []; for (const [d, h, sh, e] of [[0, up, 0.45, 0], [0, up + thick * 0.7, 0.95, 160], [Math.min(a, b) * 0.22, up + thick, 1, 30]]) for (const [x, y] of d ? inset(L, d) : L) { pts.push(f(x, y, h)); by.push(q[2]); ao.push(sh); edge.push(sewn ? told(seam + d - STITCH) : e); } pts.push(f(0, 0, up + thick)); by.push(q[2]); ao.push(1); edge.push(sewn ? told(seam + Math.min(a, b)) : 0); net(pts, by, fan(rings(3, K), 2 * K, K, 3 * K), { ...o, ao, edge }); }
  
  
  function frame(q, way, a, b, o, prong = true, foot = b) {
    const bar = clamp(0.2 * Math.min(a, b), 0.0022, 0.0055), f = frameAt(q, way), n = far ? 0 : lo ? 1 : 3, out = outlined([[-a - bar, -foot - bar, bar * 1.6], [a + bar, -b - bar, bar * 1.6], [a + bar, b + bar, bar * 1.6], [-a - bar, foot + bar, bar * 1.6]], n), K = out.length, pts = [], by = [], ao = [], edge = [];
    const R = far ? [[0, 0.004, 1, 120], [2, 0.004, 1, 120]] : lo ? [[0, -0.001, 0.5, 0], [0, 0.0045, 1, 120], [2, 0.0045, 1, 120], [2, -0.001, 0.4, 0]] : [[0, -0.001, 0.45, 0], [0, 0.003, 0.9, 60], [0.5, 0.0055, 1, 170], [1.5, 0.0055, 1, 170], [2, 0.003, 0.8, 60], [2, -0.001, 0.35, 0]];
    for (const [d, h, sh, e] of R) for (const [x, y] of d ? inset(out, d * bar) : out) { pts.push(f(x, y, h)); by.push(q[2]); ao.push(sh); edge.push(e); }
    net(pts, by, rings(R.length, K), { ...o, ao, edge });
    if (prong && !far) { const w = bar * 0.62, P = [], B = [], A = [], E = [], m = lo ? [-1, 1] : [-1, 0, 1]; for (const [x, h] of [[-a - bar * 1.6, 0.004], [-a, 0.0075], [a * 0.6, 0.0062], [a + bar * 1.2, 0.0068], [a + bar * 1.9, 0.0035]]) for (const c of m) { P.push(f(x, c * w, h - (c ? 0.0016 : 0))); B.push(q[2]); A.push(c ? 0.75 : 1); E.push(c ? 0 : 140); } net(P, B, S.grid(5, m.length), { ...o, ao: A, edge: E }); }
  }
  
  
  
  function taut(c, m, rows, mine, { K = far ? 16 : lo ? 24 : 48, stiff = 1, pull = 0.00014, skirt = 0.16, sinks = 0,  sewn = false,  swings = false,  sloped = false,  slung = false,  drop = 0 } = {}) {
    const falls = C.behind ? C.bells().reduce((m, b) => Math.max(m, b.y0), -9) : 9;
    const wide9 = 0.25 + Math.max(...rows.map(Math.abs)), ez = Math.abs(m[2]) < 0.9 ? v3.norm(v3.sub([0, 0, 1], v3.mul(m, m[2]))) : [1, 0, 0], ex = v3.cross(m, ez), BINS = 72, sec = rows.map(() => new Float32Array(BINS)), who = rows.map(() => new Int32Array(BINS).fill(-1)), P = new Float32Array(NP * 3), has = new Uint8Array(NP);  for (let i = 0, o = 0; i < NP; i++, o += 3) if (NB.n[i] && Math.abs((std[o] - c[0]) * m[0] + (std[o + 1] - c[1]) * m[1] + (std[o + 2] - c[2]) * m[2]) < wide9 && mine(i)) { has[i] = 1; const x = worn(i, 0) - c[0], y = worn(i, 1) - c[1], z = worn(i, 2) - c[2]; P[i * 3] = x * ex[0] + y * ex[1] + z * ex[2]; P[i * 3 + 1] = x * ez[0] + y * ez[1] + z * ez[2]; P[i * 3 + 2] = x * m[0] + y * m[1] + z * m[2]; }
    
    let hung9 = false; const least9 = Math.min(...rows), most9 = Math.max(...rows); for (let i = 0; i < NP; i++) if (has[i]) for (let k = NB.from[i], e = k + NB.n[i]; k < e; k++) { const j = NB.to[k]; if (j < i || !has[j]) continue; const hi = P[i * 3 + 2], hj = P[j * 3 + 2]; if ((hi > most9 && hj > most9) || (hi <= least9 && hj <= least9)) continue; rows.forEach((v, r) => { if (hi > v === hj > v) return; const t = (v - hi) / (hj - hi), x = mix(P[i * 3], P[j * 3], t), y = mix(P[i * 3 + 1], P[j * 3 + 1], t), l = Math.hypot(x, y), b = Math.floor((Math.atan2(x, y) / 6.28319 + 1) * BINS) % BINS; if (l > sec[r][b]) { sec[r][b] = l; who[r][b] = t < 0.5 ? i : j; } }); }
     const cloths = slung ? C.bells().filter((b) => b.cloth) : [], clothBy = (a) => { const d = [0, 1, 2].map((e) => ex[e] * Math.sin(a) + ez[e] * Math.cos(a)), flat = Math.hypot(d[0], d[2]), H = hungSide(cloths.map((b) => b.cloth), Math.atan2(d[0], d[2])), s = v3.dot(m, H.X), ys = [0.06, 0.34].flatMap((l) => [rows[0], rows.at(-1)].map((v) => c[1] + m[1] * v + d[1] * l)), look = H.look(-0.02, 0.02, Math.min(...ys), Math.max(...ys)); return (v) => { let l = 0.16, q = null; for (let n = 0; n < 3; n++) { q = look(s * v, c[1] + m[1] * v + d[1] * l); if (!q) return null; l = (v3.dot(q[0], H.D) - v * v3.dot(m, H.D)) / flat; } return [l, q[2]]; }; };
    if (cloths.length) for (let b = 0; b < BINS; b++) { const at = clothBy(((b + 0.5) / BINS) * 6.28319); rows.forEach((v, r) => { const q = who[r][b] >= 0 ? at(v) : null; if (q && q[0] > sec[r][b]) { sec[r][b] = q[0]; hung9 = true; } }); }
    const slopes = sloped ? sec[0].map((l, b) => (who[0][b] < 0 || who[rows.length - 1][b] < 0 ? 0 : (sec[rows.length - 1][b] - l) / (rows[rows.length - 1] - rows[0]))) : null, goes9 = cloths.length ? C.goesIn() : null,  low9 = Math.min(...rows) - 0.014, high9 = Math.max(...rows) + 0.014; for (const [most, all] of [[0.05, rims], [skirt, slung ? C.skirts(true) : (skirts ??= C.skirts())]]) for (const p of all) { const q = v3.sub(p, c), v = v3.dot(q, m); if (v <= low9 || v >= high9) continue; const x = v3.dot(q, ex), y = v3.dot(q, ez),  in9 = goes9 && all === rims && Math.abs(v) < 0.1 ? Math.max(...cloths.map((b) => (p[1] < b.y0 && p[1] > b.y1 ? goes9(b, p[1], Math.atan2(p[0], p[2])) : 0))) : 0, l = Math.hypot(x, y) + in9, b = Math.floor((Math.atan2(x, y) / 6.28319 + 1) * BINS) % BINS; rows.forEach((u, r) => { if (all !== rims && Math.abs(u - v) < 0.014) hung9 = true; const l9 = slopes ? l + (u - v) * slopes[b] : l; if (Math.abs(u - v) < 0.014 && l9 > sec[r][b] && l9 < sec[r][b] + most && who[r][b] >= 0) sec[r][b] = l9; }); }
     if (hung9 || !C.behind) sinks = 0; let any = true; rows.forEach((_, r) => { const s = sec[r], w = who[r], full = []; for (let b = 0; b < BINS; b++) if (w[b] >= 0) full.push(b); if (full.length < 8) { any = false; return; } for (let b = 0; b < BINS; b++) if (w[b] < 0) { let p = 1, q = 1; while (w[(b - p + BINS) % BINS] < 0) p++; while (w[(b + q) % BINS] < 0) q++; const B0 = (b - p + BINS) % BINS, B1 = (b + q) % BINS, d0 = (p * 6.28319) / BINS, d1 = (q * 6.28319) / BINS; s[b] = d0 + d1 < 3 ? (s[B0] * s[B1] * Math.sin(d0 + d1)) / (s[B0] * Math.sin(d0) + s[B1] * Math.sin(d1)) : mix(s[B0], s[B1], p / (p + q)); } for (let b = 0; b < BINS; b++) if (w[b] < 0) { let p = 1; while (w[(b + p) % BINS] < 0 && w[(b - p + BINS) % BINS] < 0) p++; w[b] = w[(b + p) % BINS] >= 0 ? w[(b + p) % BINS] : w[(b - p + BINS) % BINS]; } }); if (!any) return null;
    const ringIn = (s, a) => { const u = (((a / 6.28319) % 1) + 1) * BINS - 0.5, i = Math.floor(u), t = u - i; return mix(s[((i % BINS) + BINS) % BINS], s[(((i + 1) % BINS) + BINS) % BINS], t); };
    
    const hull = Float32Array.from(sec[rows.length >> 1]), turn9 = Math.cos(6.28319 / BINS); for (let it = 0, goes = true; it < 200 && goes; it++) { goes = false; for (let b = 0; b < BINS; b++) { const p = hull[b ? b - 1 : BINS - 1], q = hull[b + 1 < BINS ? b + 1 : 0], was = hull[b]; hull[b] = Math.max(was, (2 * p * q * turn9) / (p + q)); if (hull[b] !== was) goes = true; } }
    const FINE = 720, len = new Float64Array(FINE + 1); for (let f = 1, r0 = ringIn(hull, 0), x0 = r0 * Math.sin(0), y0 = r0 * Math.cos(0); f <= FINE; f++) { const a = (f / FINE) * 6.28319, r1 = ringIn(hull, a), x1 = r1 * Math.sin(a), y1 = r1 * Math.cos(a); len[f] = len[f - 1] + Math.hypot(x1 - x0, y1 - y0); x0 = x1; y0 = y1; }
    const ang = [], all = len[FINE]; for (let k = 0, f = 0; k < K; k++) { const l = (all * k) / K; while (len[f + 1] < l) f++; ang.push(((f + (l - len[f]) / (len[f + 1] - len[f] || 1)) / FINE) * 6.28319); }
    const cloth = rows.map((_, r) => ang.map((a) => ringIn(sec[r], a))), R = cloth.map((l) => l.slice()), gap = (k) => (ang[(k + 1) % K] - ang[k] + 6.28319) % 6.28319, press = pull * (48 / K) ** 2;
    
    const raise = (l9, k, d0, t, a, b) => { const k1 = (k + 1) % K, d1 = gap(k) - d0, u = d0 / (d0 + d1), p = mix(a[k], b[k], t), q = mix(a[k1], b[k1], t), more = l9 - ((p * q * Math.sin(d0 + d1)) / (p * Math.sin(d0) + q * Math.sin(d1) || 1)); if (!(more > 0 && d1 > 0)) return; const to = mix(p, q, u) + more, four = [[a, k, (1 - t) * (1 - u)], [a, k1, (1 - t) * u], [b, k, t * (1 - u)], [b, k1, t * u]], short = four.map(([l, e]) => Math.max(0, to - l[e])), up = [0, 0, 0, 0]; for (let n = 0, left = more; n < 4 && left > 1e-6; n++) { const free = four.map(([, , w], j) => (up[j] < short[j] ? w : 0)), by = left / free.reduce((m, w) => m + w * w, 0); left = more; free.forEach((w, j) => { if (w) up[j] = Math.min(short[j], up[j] + by * w); left -= four[j][2] * up[j]; }); } four.forEach(([l, e], j) => { l[e] += up[j]; }); };
    R.forEach((l, r) => { for (let b = 0; b < BINS; b++) { const a = ((b + 0.5) / BINS) * 6.28319; let k = 0; while (k + 1 < K && ang[k + 1] <= a) k++; raise(sec[r][b], k, (a - ang[k] + 6.28319) % 6.28319, 0, l, l); } });
    
    const top9 = rows.length - 1, columnOf = (x, y) => { const a = (Math.atan2(x, y) + 6.28319) % 6.28319; let k = 0; while (k + 1 < K && ang[k + 1] <= a) k++; return [k, (a - ang[k] + 6.28319) % 6.28319]; }, column = (i) => columnOf(P[i * 3], P[i * 3 + 1]);
    if (top9) for (let i = 0; i < NP; i++) { const v = P[i * 3 + 2]; if (!has[i] || v < rows[0] || v > rows[top9]) continue; let r = 0; while (r + 1 < top9 && rows[r + 1] < v) r++; raise(Math.hypot(P[i * 3], P[i * 3 + 1]), ...column(i), (v - rows[r]) / (rows[r + 1] - rows[r]), R[r], R[r + 1]); }
    
    const way9 = ang.map((_, k) => { const d0 = gap((k + K - 1) % K), d1 = gap(k); return [Math.sin(d0 + d1), Math.sin(d0), Math.sin(d1)]; }); if (sewn) stiff = 0; else for (const l of R) { const was = l.slice(); for (let it = 0, goes = true; it < 90 && goes; it++) { goes = false; for (let k = 0; k < K; k++) { const p = l[k ? k - 1 : K - 1], q = l[k + 1 < K ? k + 1 : 0], [s2, s0, s1] = way9[k], to = Math.max(was[k], (p * q * s2) / (p * s0 + q * s1 || 1) - press); if (to !== l[k]) { l[k] = to; goes = true; } } } }
    
    if (!sewn) for (const l of R) { const was = ang.map((a, k) => [Math.sin(a) * l[k], Math.cos(a) * l[k]]), W = Math.ceil((0.075 * K) / all), arcs = was.map((p, k) => { const a = was[(k + K - 1) % K], b = was[(k + 1) % K], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, r = Math.min(C.behind ? 0.045 : 0.0625, l[k]); return [p[0] + ((b[1] - a[1]) / d) * r, p[1] - ((b[0] - a[0]) / d) * r, r]; }); arcs.forEach(([x, y, r], k) => { for (let j = -W; j <= W; j++) { const e = (k + j + K) % K, b = Math.sin(ang[e]) * x + Math.cos(ang[e]) * y, q = b * b - x * x - y * y + r * r; if (q > 0) l[e] = Math.max(l[e], b + Math.sqrt(q)); } }); }
    
    if (stiff && rows.length > 1) for (let k = 0; k < K; k++) { const a = R[0][k], b = R[rows.length - 1][k], L = (r) => mix(a, b, (rows[r] - rows[0]) / (rows[rows.length - 1] - rows[0])); let more = 0; rows.forEach((_, r) => { more = Math.max(more, R[r][k] - L(r) - (C.behind ? 0.004 : 0)); }); rows.forEach((_, r) => { R[r][k] = mix(R[r][k], L(r) + more, stiff); }); }
    
    if (sinks) for (const l of R) for (let k = 0; k < K; k++) l[k] -= sinks;
    
    const mid9 = (rows[0] + rows[top9]) / 2, tilt = ang.map((_, k) => (top9 ? (R[top9][k] - R[0][k]) / (rows[top9] - rows[0]) : 0)), theirs = (r, k) => { const a = ang[k], l = R[r][k]; return C.put(...[0, 1, 2].map((e) => c[e] + (ex[e] * Math.sin(a) + ez[e] * Math.cos(a)) * l + m[e] * rows[r]), who[r][Math.floor((a / 6.28319) * BINS) % BINS], [0, 0, 0]); }, spread = ang.map((_, k) => (top9 ? v3.len(v3.sub(theirs(top9, k), theirs(0, k))) : 1)), told = tilt.map((_, k) => 1 / Math.hypot(1, [1, 4, 6, 4, 1].reduce((m, w, e) => m + (w / 16) * tilt[(k + e - 2 + K) % K], 0))), usual = spread.map((l, k) => l * told[k]).sort((a, b) => a - b)[K >> 1],  lean = spread.map((l, k) => Math.max(usual / l, C.held ? told[k] * smooth(1.28, 1.38, c[1] + (ex[1] * Math.sin(ang[k]) + ez[1] * Math.cos(ang[k])) * R[0][k]) : 0)), over9 = (r, k) => mid9 + (rows[r] - mid9) * lean[k],  across = (l9, v, k) => { let r = 0; while (r + 2 < rows.length && rows[r + 1] < v) r++; return top9 ? mix(l9[r][k], l9[r + 1][k], clamp((v - rows[r]) / (rows[r + 1] - rows[r]))) : l9[0][k]; }, drawn = (l9, r, k) => across(l9, over9(r, k), k);
    const spot = (k, r, h) => { const a = ang[k], l = drawn(R, r, k) + h, x = Math.sin(a) * l, y = Math.cos(a) * l, v = over9(r, k); return [0, 1, 2].map((e) => c[e] + ex[e] * x + ez[e] * y + m[e] * v); }, under = (k, r) => { const a = ang[k], l = Math.min(drawn(cloth, r, k), drawn(R, r, k)) - 0.001, v = over9(r, k); return [0, 1, 2].map((e) => c[e] + ex[e] * Math.sin(a) * l + ez[e] * Math.cos(a) * l + m[e] * v); };
    
    const i0 = who[rows.length >> 1][0], at0 = [worn(i0, 0), worn(i0, 1), worn(i0, 2)], looks9 = [], drawn2 = [0, 1, 2].map((e) => { const p = at0.slice(); p[e] += 0.1; return v3.len(v3.sub(C.put(...p, i0, [0, 0, 0]), C.put(...at0, i0, [0, 0, 0]))) ** 2; }), rides = rows.map((_, r) => ang.map((a, k) => { const p = spot(k, r, 0), q = S.onto(p, who[r][Math.floor((a / 6.28319) * BINS) % BINS]), n = q[1], h = v3.dot(v3.sub(p, q[0]), n), d = n.map((v, e) => v / drawn2[e]), foot = v3.sub(p, v3.mul(d, h / v3.dot(n, d))); const i = ride(v3.len(v3.sub(foot, q[0])) > 0.005 ? S.onto(foot, q[2]) : q); if (!swings || p[1] >= falls) return i; const on = cloths.length ? (looks9[k] ??= clothBy(a))(over9(r, k)) : null; if (on) return { ...i, ...on[1] }; const { rides, shares } = C.hangsBy(...p, i); return { ...i, rides, shares }; }));  if (cloths.length) { const reach = (m) => Math.min((K >> 1) - 1, Math.round((m * K) / all)), W = reach(0.3), N = reach(0.1), most = (m, n) => { const l = [...m].sort((a, b) => b[1] - a[1]), less = l[n]?.[1] ?? 0; return l.slice(0, n).map(([i, v]) => [i, v - less]); }, goes = ang.map((_, k) => { const legs = new Map(), holds = new Map(); let hips = 0; for (let j = -W; j <= W; j++) for (const l of rides) { const q = l[(k + j + K) % K], B = q.rides ?? q.b, S9 = q.shares ?? q.w, near = N + 1 - Math.abs(j); for (let e = 0; e < 4; e++) { if (!(S9[e] > 0)) continue; const [on, hold] = C.goesAs(B[e]), s = S9[e] * (W + 1 - Math.abs(j)); if (hold < 0) legs.set(on, (legs.get(on) ?? 0) + s); else { hips += s; if (near > 0) holds.set(hold, (holds.get(hold) ?? 0) + S9[e] * near); } } } const two = most(holds, 2), of = two.reduce((s, [, v]) => s + v, 0) || 1, l = [...most(legs, 2), ...two.map(([i, v]) => [i, (hips * v) / of])], sum = l.reduce((s, [, v]) => s + v, 0); return [[0, 1, 2, 3].map((e) => l[e]?.[0] ?? 0), [0, 1, 2, 3].map((e) => (l[e]?.[1] ?? 0) / sum)]; }); for (const l of rides) l.forEach((q, k) => { [q.rides, q.shares] = goes[k]; }); }
     for (let k = 0; k < K; k++) { const mine9 = rides.map((l) => l[k]), down = [mine9.flatMap((q) => q.down[0]), mine9.flatMap((q) => q.down[1].map((x) => x / rows.length))]; for (const q of mine9) q.down = down; }
    
    const outs = ang.map((_, k) => { const mid = rows.length >> 1, p = spot((k + K - 1) % K, mid, 0), q = spot((k + 1) % K, mid, 0), d = v3.norm(v3.sub(q, p)), n = v3.norm(v3.cross(m, d)); return v3.dot(n, v3.sub(spot(k, mid, 0), c)) < 0 ? v3.mul(n, -1) : n; });
    const far = (k, r, h) => v3.add(spot(k, r, 0), v3.mul(outs[k], h)), step = all / K;
    const place = (s, v, h) => { const u = ((s / step) % K + K) % K, k = Math.floor(u) % K, k1 = (k + 1) % K, t = u - Math.floor(u), top = rows.length - 1, r = rows.findLastIndex((x, j) => j < top && (j === 0 || x <= v)), e = clamp((v - rows[r]) / (rows[r + 1] - rows[r] || 1)), p = v3.mix(v3.mix(far(k, r, h), far(k, r + 1, h), e), v3.mix(far(k1, r, h), far(k1, r + 1, h), e), t), on = v3.norm(v3.sub(far(k1, r, 0), far(k, r, 0))), n0 = v3.mix(outs[k], outs[k1], t), n1 = v3.norm(v3.cross(v3.sub(far(k, top, 0), far(k, 0, 0)), on)), n = v3.dot(n1, n0) < 0 ? v3.mul(n1, -1) : n1; return [p, n, rides[e < 0.5 ? r : r + 1][t < 0.5 ? k : k1], on]; };
    const at = (f) => { let best = 9e9, s9 = 0; for (let s = 0; s < all; s += 0.004) { const v = f(far(Math.round(s / step) % K, rows.length >> 1, 0)); if (v < best) { best = v; s9 = s; } } return s9; };
    return { K, all, step, rows, sunk: sinks, at, far, under, rides, place, round: (thick, from = 0, to = K, gather = null) => { const beside9 = (i) => (std[i * 3 + 1] < falls ? 0 : 0.012), mask = new Uint8Array(NP),  deep = new Float32Array(NP), on = [], sure = new Map(), low9 = rows[0] - 0.02, high9 = rows[top9] + 0.02, into = (x, y, v) => { const [k, a9] = columnOf(x, y),  s9 = (k + a9 / (gap(k) || 1) - from + 2 * K) % K, n9 = to - from, ends = n9 < K ? (s9 < n9 ? Math.min(s9, n9 - s9) : Math.max(n9 - s9, s9 - K)) * step : 9, g = lean[k] * (gather?.(k) ?? 1); return [Math.min(v - mid9 - (rows[0] - mid9) * g, mid9 + (rows[top9] - mid9) * g - v), ends, k]; }; for (let i = 0; i < NP; i++) if (has[i] && P[i * 3 + 2] > low9 && P[i * 3 + 2] < high9) { const v = P[i * 3 + 2], [d, ends, k] = into(P[i * 3], P[i * 3 + 1], v); if (ends < -step) continue;  const over = Math.min(across(R, v, k), across(R, v, (k + 1) % K)) - Math.hypot(P[i * 3], P[i * 3 + 1]); const in9 = Math.min(d, ends) - 0.01 - Math.max(0, over - 0.005); if (in9 > 0 && in9 > slid(i, m)) mask[i] = 1; deep[i] = C.behind ? Math.max(0, 0.85 * (Math.min(d, ends) + beside9(i))) : Math.max(0, Math.min(d, ends)); on.push(i); sure.set(i, smooth(-0.02, -0.006, d)); }  for (const { cloth } of cloths) cloth.under?.((i) => { const q = v3.sub(cloth.p[i], c), v = v3.dot(q, m); if (!(v > low9 - drop && v < high9)) return 0; const [x, y] = [v3.dot(q, ex), v3.dot(q, ez)], [d, ends] = into(x, y, v); return 0.85 * (Math.min(drop ? Math.max(d, into(x, y, v + drop)[0]) : d, ends) + 0.012); }, 0.03); if (!on.length) return;  for (const i of on) for (let e = NB.from[i], z = e + NB.n[i]; e < z; e++) { const j = NB.to[e]; if (!has[j] || (j < i && sure.has(j))) continue; const [d, ends] = into((P[i * 3] + P[j * 3]) / 2, (P[i * 3 + 1] + P[j * 3 + 1]) / 2, (P[i * 3 + 2] + P[j * 3 + 2]) / 2), m = Math.min(d, ends); const m9 = C.behind ? 0.85 * (m + Math.min(beside9(i), beside9(j))) : m; if (m9 > deep[i]) deep[i] = m9; if (m9 > deep[j]) deep[j] = m9; } hide(mask, deep);  C.lifts(on, (i) => { const [k, d] = column(i), v = P[i * 3 + 2]; return clamp(mix(across(R, v, k), across(R, v, (k + 1) % K), d / (gap(k) || 1)) + thick - Math.hypot(P[i * 3], P[i * 3 + 1]), thick, 0.03) * sure.get(i); }); } };
  }
  
  
  function strapped(B, thick, o, { fold = null, gather = null, seams = true, from = 0, to = B.K,  over = null } = {}) {
    thick = Math.max(thick, C.proud ?? 0);
    const { K, rows } = B, n = rows.length, W = n + 2, pts = [], by = [], ao = [], edge = [], strip = [], seam = SEAM(o.matter), shut = to - from >= K, f0 = Math.floor(from), N = Math.ceil(to) - f0 + 1;
     const turned = (k, e) => { const i = e ? e - 1 : 1; return v3.mix(B.under(k, e), B.under(k, i), Math.min(0.5, 0.007 / Math.abs(rows[i] - rows[e]))); };
    for (let q = 0; q < N; q++) { const k = (f0 + q) % K, u = clamp(f0 + q, from, to), s = (u - from) * B.step, mid = (f) => (u === f0 + q ? f(k) : v3.mix(f(k), f((f0 + q + Math.sign(u - f0 - q) + K) % K), Math.abs(u - f0 - q))); for (let r = -1; r <= n; r++) { const e = clamp(r, 0, n - 1), rim = r < 0 || r === n, f = fold?.(k, e), wide = Math.min(rows[e] - rows[0], rows[n - 1] - rows[e]); const p = mid((k) => (rim ? turned(k, e) : B.far(k, e, thick * (e === 0 || e === n - 1 ? 0.8 : 1) + (f?.[0] ?? 0)))), g = n > 2 ? gather?.(k) ?? 1 : 1; pts.push(g < 1 ? v3.mix(B.far(k, n >> 1, rim ? 0 : thick), p, g) : p); by.push(B.rides[e][k]); ao.push(rim ? 0.35 : (e === 0 || e === n - 1 ? 0.88 : 1) * (f?.[1] ?? 1));  edge.push(!seams ? 254 : told(seam + (seams === true ? wide - STITCH : seams(k, wide)))); strip.push([rows[e] - rows[0], s]); } }
      B.round(thick + (fold ? Math.max(...rows.flatMap((_, r) => Array.from({ length: K }, (_, k) => fold(k, r)[0]))) : 0), from, to, n > 2 ? gather : null);
     const out = pts.map((p, v) => { const r = (v % W) - 1; if (r !== 0 && r !== n - 1) return null; const i = r ? -1 : 1, q = Math.floor(v / W), side = v3.norm(v3.sub(p, pts[v + i])), n9 = v3.norm(v3.cross(v3.sub(pts[Math.min(N - 1, q + 1) * W + r + 1], pts[Math.max(0, q - 1) * W + r + 1]), side)); return v3.norm(v3.add(v3.mul(n9, v3.dot(n9, v3.sub(p, pts[v - i])) < 0 ? -1 : 1), v3.mul(side, 0.45))); });
    net(pts, by, S.grid(N, W), { ...o, ao, edge, strip, rows: W, shut, out, flip: undefined, lies: over && laidOn(over, Array.from({ length: N }, (_, q) => [B.place(clamp(f0 + q, from, to) * B.step, 0, 0), q * W, B.step / 2, (rows[n - 1] - rows[0]) / 2])) });
  }
  
  function down(x, y0, y1, row, o, sewn, on = null,  ends9 = false,  bell = null) {
     const G = ends9 || C.girt(), b0 = G ? G[0] - G[1] + 0.008 : 9, b1 = G ? G[0] + G[1] - 0.008 : 9, step = lo ? 0.05 : 0.02,  hung = C.lod === 2 && !!C.skirted?.(), goesIn = (G && C.lod === 2) || hung ? (y) => (G && Math.abs(y - G[0]) < G[1] + 0.08) || (hung && y < 1.01) : null, ys = (a, b) => { if (goesIn) { const r = [a]; for (let y = a; y < b; r.push(y)) { y += goesIn(y) || goesIn(y + step) ? 0.02 : step; if (y > b - 0.008) y = b; } return r; } const n = Math.max(1, Math.ceil((b - a) / step)); return Array.from({ length: n + 1 }, (_, k) => mix(a, b, k / n)); }, Y = b0 > y1 || b1 < y0 ? ys(y0, y1) : [...(b0 > y0 + 0.01 ? ys(y0, b0) : []), ...(b1 < y1 - 0.01 ? ys(b1, y1) : [])], wide = Math.max(...row.map((r) => Math.abs(r[0]))), from = about("front", false, x - wide, x + wide, y0, y1), Q = on?.Q ?? [],  front = (x, y) => { const q = bell && y < bell.y0 ? bell.at(x, y) : S.seen(x, y, "front", false, from.by(x, y)); return q && q[1][2] > 0 ? q : null; }, top = (y) => Math.max(...[0, -wide, wide].map((e) => front(x + e, y)?.[0][2] ?? -9)), pts = [], by = [], ao = [], edge = [], strip = [], seam = SEAM(o.matter);
    if (!on) { for (const y of Y) { const q = front(x, y); if (q) Q.push([y, top(y), q]); } if (Q.length < 3) return; const was = Q.map((q) => q[1]);  for (let it = 0; it < 12; it++) for (let k = 1; k + 1 < Q.length; k++) Q[k][1] = clamp((Q[k - 1][1] + Q[k + 1][1]) / 2 - 0.0002, was[k], was[k] + 0.003);  for (let k = 0; k + 1 < Q.length; k++) { const [a, b] = [Q[k], Q[k + 1]]; if (b[0] - a[0] < 0.004 || (Math.abs(a[0] - b0) < 1e-6 && Math.abs(b[0] - b1) < 1e-6)) continue; let most = 0.0008, add = null; for (const t of [0.25, 0.5, 0.75]) { const y = mix(a[0], b[0], t), d = top(y) - mix(a[1], b[1], t), q = d > most ? front(x, y) : null; if (q) { most = d; add = [y, top(y), q]; } } if (add) Q.splice(k-- + 1, 0, add); } if (ends9 && !ends9[2]) Q.splice(0, Math.max(0, Q.findIndex((q) => q[0] > b1 - 1e-6))); }
    Q.forEach(([y, z, q], k) => { const a = Q[Math.max(0, k - 1)], b = Q[Math.min(Q.length - 1, k + 1)], n = v3.norm([0, -(b[1] - a[1]), b[0] - a[0]]); for (const [e, h, sh] of row) { pts.push(v3.add([x + e, y, z], v3.mul(n, h > 0 ? h + 0.0012 : h))); by.push(ride(q)); ao.push(sh); edge.push(sewn ? told(seam + (wide - Math.abs(e)) - 0.0035) : 254); strip.push([x + e, y]); } });
    const fore = on?.fore ?? { at: Q.map((_, k) => [1, row.length >> 1, row.length - 2].map((e) => [pts[k * row.length + e], by[k * row.length + e]])), ups: null, sunk: null, of: (V, y) => { let k = 0; while (k + 2 < Q.length && Q[k + 1][0] < y) k++; const t = clamp((y - Q[k][0]) / (Q[k + 1][0] - Q[k][0] || 1)); return V[k].map((v, e) => mix(v, V[k + 1][e], t)); } }, hole = Q.findIndex((q, k) => k + 1 < Q.length && Math.abs(q[0] - b0) < 1e-6 && Math.abs(Q[k + 1][0] - b1) < 1e-6); net(pts, by, S.grid(Q.length, row.length).filter((_, f, I) => { const r = Math.min(...[0, 1, 2].map((e) => Math.floor(I[f - (f % 3) + e] / row.length))); return r !== hole || hole < 0; }), { ...o, ao, edge, strip, rows: row.length, fore, asLaid: o.print === 1 && !sewn });
    const face = (y) => { let k = 0; while (k + 2 < Q.length && Q[k + 1][0] < y) k++; const a = Q[k], b = Q[k + 1], t = clamp((y - a[0]) / (b[0] - a[0] || 1)); const n = v3.norm([0, a[1] - b[1], b[0] - a[0]]); return [v3.add([x, y, mix(a[1], b[1], t)], v3.mul(n, 0.0012)), n,  { ...ride((t < 0.5 ? a : b)[2]), ...amid([a[2][2], 1 - t], [b[2][2], t]) }]; }; face.Q = Q; face.fore = fore; return face;
  }
  
  
  function slit([xa, ya], [xb, yb], s, o, welt = 0, H = null,  way = null) {
    const look = H?.look(Math.min(xa, xb) - 0.03, Math.max(xa, xb) + 0.03, Math.min(ya, yb) - 0.03, Math.max(ya, yb) + 0.03), onto = (p, q) => (H ? look(v3.dot(p, H.X), p[1]) ?? q : S.onto(p, q[2]));
    const M = far ? 2 : lo ? 4 : welt ? 7 : 10, seam = SEAM(o.matter), e9 = welt || 0.0005, row = [...(welt ? [[-welt - 0.0008, -0.0004, 0.32], [-welt, 0.0016, 0.95], [0, 0.002, 1]] : [[-0.0125, 0.0002, 1], [-0.011, 0.0013, 1]]), [e9 - 0.001, welt ? 0.0018 : 0.0026, 1], [e9 + 0.0001, 0.0004, 0.28], [e9 + 0.004, 0.0003, 0.6], [e9 + 0.007, -0.0004, 0.95]], Q = [], pts = [], by = [], ao = [], edge = [], strip = [];
    for (let k = 0; k <= M; k++) { const [x, y] = way?.(k / M) ?? [mix(xa, xb, k / M), mix(ya, yb, k / M)], q = H ? look(x, y) : S.seen(x, y, "front"); if (q) Q.push(q); } if (Q.length < 3) return;
    Q.forEach((q, k) => { const a = Q[Math.max(0, k - 1)][0], b = Q[Math.min(Q.length - 1, k + 1)][0], way = v3.norm(v3.sub(b, a)), out = v3.mul(v3.norm(v3.cross(q[1], way)), s), left = Math.min(v3.len(v3.sub(Q[Q.length - 1][0], q[0])), welt ? v3.len(v3.sub(Q[0][0], q[0])) : 9), up = welt ? 1 : smooth(0, 0.02, left); for (const [d, h, sh] of row) { const p = on(onto(v3.add(q[0], v3.mul(out, d)), q)); pts.push(v3.add(p[0], v3.mul(p[1], (h > 0 ? h * (0.4 + 0.6 * up) : h) + (lo ? 0.0042 : 0.0012)))); by.push(p[2]); ao.push(mix(1, sh, 0.35 + 0.65 * up)); edge.push(d < e9 && !lo ? told(seam + Math.min(welt ? welt - 0.0025 - Math.abs(d) : d + 0.0065, left - (welt ? 0.0025 : 0.004))) : 254); strip.push([d, k * 0.014]); } });
     net(pts, by, S.grid(Q.length, row.length), { ...o, cell: 106, ao, edge, strip, rows: row.length });
  }
  
  function tongue(T, s0, s1, hw, h, o, holes = 0, from = 0) {
    const d = Math.sign(s1 - s0), N = lo ? 4 : 8, pts = [], by = [], ao = [], edge = [], strip = [], seam = SEAM(o.matter), row = [[-1, -0.001, 0.4], [-1, 0.0022, 0.9], [0, 0.0026, 1], [1, 0.0022, 0.9], [1, -0.001, 0.4]]; for (let k = 0; k <= N; k++) { const t = k / N, s = mix(s0, s1, t < 0.75 ? t : 0.75 + 0.25 * Math.sin(((t - 0.75) / 0.25) * 1.5708)), left = Math.abs(s1 - s), w = hw * Math.sqrt(Math.max(0.02, 1 - (1 - Math.min(1, left / (hw * 0.9))) ** 2)); for (const [v, e, sh] of row) { const q = T.place(s, v * w, h + e + 0.001); pts.push(q[0]); by.push(q[2]); ao.push(sh * (k === 0 ? 0.7 : 1)); edge.push(told(seam + Math.min(w * (1 - Math.abs(v)), left) - STITCH)); strip.push([v * w, s]); } }
    net(pts, by, S.grid(N + 1, 5), { ...o, ao, edge, strip, rows: 5 }); for (let j = 0; j < holes && !lo; j++) { const q = T.place(s0 + d * (Math.abs(from) + 0.02 + j * 0.02), 0, h + 0.0042), f = frameAt(q, q[3]), P = [], B = []; for (let a = 0; a < 6; a++) { P.push(f(Math.cos(a * 1.0472) * 0.0026, Math.sin(a * 1.0472) * 0.0026, 0)); B.push(q[2]); } net(P, B, [0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 5], { tone: o.tone.map((v) => v * 0.2), matter: M.cloth, flag: 0, ao: P.map(() => 0.4), edge: P.map(() => 0) }); }
  }
  
  const laidOn = (over, each) => (pts, by) => each.forEach(([q, n0, a, b], i) => { const p = C.putBy(q[0], q[2], []), d = v3.mul(q[3], a), e = v3.mul(v3.cross(q[1], q[3]), b), h = over(q[1], p, v3.add(p, d), v3.sub(p, d), v3.add(p, e), v3.sub(p, e)); if (h) for (let v = n0; v < (each[i + 1]?.[1] ?? pts.length); v++) { pts[v] = v3.add(C.putBy(pts[v], q[2], []), v3.mul(q[1], h[0])); by[v] = { ...q[2], b: h[1][0], w: h[1][1], down: null, stood: 1 }; } });
  
  
  function links(at, all, o, over = null, broad = false, disc = 0) {
    const pitch = (far ? 0.034 : lo ? 0.024 : 0.0185) * (broad ? 0.85 : 1), N = Math.round(all / pitch / 2) * 2, K = lo ? 6 : broad ? 10 : 8, a = broad ? 0.0118 : pitch * 0.66, b = broad ? 0.0088 : pitch * 0.36, w = broad ? 0.0027 : pitch * 0.13, [lies, leans] = broad ? [0.88, 0.48] : [1, 0], pts = [], by = [], ao = [], edge = [], idx = [], each = [], put = (p, q, sh, e) => { pts.push(p); by.push(q[2]); ao.push(sh); edge.push(e); };
    for (let i = 0; i < N; i++) { const q = at((i + 0.5) / N), f = frameAt(q, q[3]), n0 = pts.length; each.push([q, n0, a, b]); if (i % 2 && !broad) { for (const [x, c, h] of [[-a * 0.8, 0, 0.0005], [0, -w * 1.2, 0.0015], [0, w * 1.2, 0.0015], [a * 0.8, 0, 0.0005], [-a * 0.35, 0, b * 0.95], [a * 0.35, 0, b * 0.95]]) put(f(x, c, h), q, h > 0.002 ? 1 : 0.5, h > 0.002 ? 150 : 0); for (const v of [0, 1, 4, 1, 5, 4, 1, 3, 5, 0, 4, 2, 2, 4, 5, 2, 5, 3]) idx.push(n0 + v); } else { for (let r = 0; r < 2; r++) for (let k = 0; k < K; k++) { const g = (k / K) * 6.28319, c = Math.cos(g), d = r ? 1.9 * w : 0, x = c * (a - d), v = Math.sin(g) * (b - d); put(f(lies * x - leans * v, leans * x + lies * v, (r ? 0.0012 : 0.0026) + (broad ? 0.0016 * c : 0)), q, r ? 0.6 : 1, r ? 0 : 150); } for (let k = 0; k < K; k++) { const k1 = (k + 1) % K; idx.push(n0 + k, n0 + k1, n0 + K + k, n0 + k1, n0 + K + k1, n0 + K + k); } } }
    if (disc) { const q = at(1), f = frameAt(q, q[3]), n0 = pts.length, M = 2 * K; each.push([q, n0, disc, disc]); for (const [d, h, sh, e] of [[1, 0, 0.5, 0], [1, 0.0036, 1, 150], [0.72, 0.0048, 0.75, 30], [0.6, 0.0036, 1, 0]]) for (let k = 0; k < M; k++) put(f(d * disc * Math.cos((k / M) * 6.28319), d * disc * Math.sin((k / M) * 6.28319), h), q, sh, e); for (let r = 0; r < 3; r++) for (let k = 0; k < M; k++) { const k1 = (k + 1) % M, i = n0 + r * M; idx.push(i + k, i + k1, i + M + k, i + k1, i + M + k1, i + M + k); } for (let k = 2; k < M; k++) idx.push(n0 + 3 * M, n0 + 3 * M + k - 1, n0 + 3 * M + k); }
    net(pts, by, idx, { ...o, ao, edge, lies: far || !over ? null : laidOn(over, each) });
  }
  
  function knot(q, k, o, way = [1, 0, 0]) {
    const f = frameAt(q, way), U = far ? 4 : lo ? 6 : 12, V = far ? 2 : lo ? 4 : 10;
    for (const [tilt, a, hy, hk, up] of far ? [[0.2, 0.019, 0.027, 0.019, 0]] : [[-0.95, 0.0135, 0.029, 0.012, 0.001], [0.24, 0.0165, 0.026, 0.02, 0.002]]) {
      const ct = Math.cos(tilt), st = Math.sin(tilt), pts = [], by = [], ao = [], edge = [], strip = [];
      for (let i = 0; i <= U; i++) for (let j = 0; j <= V; j++) { const an = mix(-1.9, 1.9, i / U), c = Math.cos(an), v = (j / V) * 2 - 1, fold = Math.cos(v * 8.2 + 0.6 + 0.5 * an), r = 1 - 0.34 * Math.abs(v) ** 3 + 0.07 * fold, x = v * a * (0.7 + 0.3 * Math.max(0, c)), y = hy * Math.sin(an) * (0.86 + 0.14 * r); pts.push(f((x * ct - y * st) * k, (x * st + y * ct) * k, (up + hk * c * r) * k)); by.push(q[2]); ao.push(clamp((0.42 + 0.58 * smooth(-0.3, 0.75, c)) * (1 - 0.4 * v ** 4) * (0.8 + 0.2 * fold), 0.2, 1)); edge.push(254); strip.push([v * a * k, hy * an * k]); }
      net(pts, by, S.grid(U + 1, V + 1), { ...o, ao, edge, strip, rows: V + 1 });
    }
  }
  
  function end([x0, y0], side, s, long, wide, out, o, hangs, off = 0, bead = null) {
    const sg = side === "back" ? -1 : 1, M9 = far ? 3 : lo ? 6 : 14, N9 = far || bead ? 2 : lo ? 4 : 10, pts = [], by = [], ao = [], edge = [], strip = [], seam = SEAM(o.matter), q0 = S.seen(x0, y0, side); if (!q0) return; let z = sg * q0[0][2], lean = 0; const I = Array(N9 + 1).fill(q0[2]), reach = Math.abs(out) + wide, from = about(side, false, x0 - reach, x0 + reach, y0 - long, y0);
    
    
    const rows = []; for (let j = 0; j <= M9; j++) {
      const t = j / M9, v = y0 - long * t, drift = bead ? 0 : 0.36 * wide * Math.sin(t * Math.PI);
      const x = x0 + s * (mix(0.003, out, t ** 0.85) + drift);
      const W = bead ? wide : wide * mix(0.36, 0.86, smooth(0, 0.54, t)) * (1 - 0.77 * smooth(0.67, 1, t));
      const on9 = []; let most = -9;  for (let c = 0; c <= N9; c++) { const q = S.seen(x + ((c / N9) * 2 - 1) * W, v, side, false, from.by(x + ((c / N9) * 2 - 1) * W, v)); if (!q) continue; on9.push([(c / N9) * 2 - 1, sg * q[0][2]]); I[c] = ride(q); }  if (on9.length > 1) { const [a, b] = [on9[0], on9.at(-1)]; lean = mix(lean, (b[1] - a[1]) / (b[0] - a[0]) / W, j ? 0.5 : 1); } for (const [e, d] of on9) most = Math.max(most, d - lean * W * e); z = Math.max(most, z - (0.22 * long) / M9); rows.push([t, v, x, W, z, I.slice(), lean]); }
    const foot = rows.at(-1), mid = [foot[2], foot[1], sg * foot[4]]; rows.forEach(([t, v, x, W, z, I, lean]) => { const deep = 0.0052 * (1 - 0.9 * smooth(0.1, 0.8, t)) * Math.min(1, wide / 0.02), dark = 0.5 * (1 - 0.9 * smooth(0.1, 0.8, t)); for (let c = 0; c <= N9; c++) { const e = (c / N9) * 2 - 1, fold = Math.cos(e * 5.6 + s * 0.9 + 1.3 * Math.sin(t * 2.6 + s)), rim = Math.abs(e) === 1, px = x + e * W, py = v - 0.0009 * fold * t + (bead ? 0 : s * 0.35 * W * e * smooth(0.54, 1, t)); pts.push([px, py, sg * (z + lean * W * e + off + (rim ? 0.0008 : 0.0032) + deep * 0.5 * (1 + fold) * (rim ? 0.6 : 1))]); const b = hangs(px, py, sg * (z + lean * W * e), I[c], mid); b.on = I[c].on; b.down = I[c].down; by.push(b); ao.push((1 - dark * 0.5 * (1 - fold)) * (0.4 + 0.6 * smooth(0, 0.22, t)) * (rim ? 0.65 : 1)); edge.push(lo || wide < 0.016 ? 254 : told(seam + Math.min(W * (1 - Math.abs(e)), (1 - t) * long) - STITCH)); strip.push([e * W, t * long]); } });
     for (const { cloth } of C.bells?.() ?? []) cloth?.under?.((v) => { const [px, py, pz] = cloth.p[v], t = (y0 - py) / long; if (t < 0 || t > 1.1 || sg * pz < 0) return 0; const r = rows[Math.min(M9, Math.round(t * M9))]; return 0.85 * (Math.min(r[3] - Math.abs(px - r[2]), (1 - t) * long) + 0.012); });
     C.lifts(from.filter((i) => { const t = (y0 - worn(i, 1)) / long; return t > -0.1 && t < 1.05 && Math.abs(worn(i, 0) - x0 - s * mix(0.003, out, clamp(t) ** 0.85)) < wide + 0.036; }), () => 0.0032 + 0.0052 * Math.min(1, wide / 0.02));
     pts.forEach((p, v) => { rims.push(p); if (v > N9) rims.push(v3.mix(p, pts[v - N9 - 1], 0.5)); });
     const fore = side === "front" ? { over: true, ups: null, at:  Array.from({ length: 2 * M9 + 1 }, (_, q) => Array.from({ length: N9 + 1 }, (_, c) => { const a = (q >> 1) * (N9 + 1) + c; return [q % 2 ? v3.mix(pts[a], pts[a + N9 + 1], 0.5) : pts[a], by[a]]; })), of: (V, y) => { const k = clamp((y0 - y) / long) * M9, j = Math.min(M9 - 1, Math.floor(k)), up = (j) => Math.max(...V.slice(Math.max(0, 2 * j - 1), 2 * j + 2).map((v) => v[0])); return [mix(up(j), up(j + 1), k - j)]; } } : null;
    net(pts, by, S.grid(M9 + 1, N9 + 1), { ...o, ao, edge, strip, rows: N9 + 1, fore });
    if (bead && !lo) {
      const i = pts.length - 1 - N9 / 2, n = [0, 0, sg];
      S.dome([v3.add(pts[i], v3.mul(n, -0.002)), n, by[i]], 0.0068, 0.008, bead);
    }
  }
  
  function loop(q0, [x0, y0], side, s, big, tall, o, droop = 0, cord = 0) {
    const along = v3.norm([Math.abs(q0[1][2]), 0, -q0[1][0] * Math.sign(q0[1][2] || 1)]), falls = (t) => droop * t * t, span = (0.012 + big * 1.2) * along[0], onBody = (m) => S.seen(x0 + s * span * m, y0 - falls(m), side, undefined, undefined, true); let fit = 1; if (!onBody(1)) { let a = 0, b = 1; for (let k = 0; k < 5; k++) { const m = (a + b) / 2; if (onBody(m)) a = m; else b = m; } fit = a; }
    if (cord) {
      
      const pts = [], by = [], ao = [], idx = [], n = far ? 5 : lo ? 8 : 14;
      const path = Array.from({ length: n + 1 }, (_, j) => {
        const u = j * Math.PI / n, t = Math.sin(u);
        const x = s * (0.003 + big * t), y = tall * Math.sin(2 * u) * (0.55 + 0.45 * t) - 0.012 * t * t;
        const p = v3.add(q0[0], [along[0] * x, y, along[2] * x]);
        return [v3.add(p, v3.mul(q0[1], 0.005 + 0.004 * t)), q0[1], q0[2]];
      });
      laceRun(S, path, cord, pts, by, ao, idx);
      net(pts, by, idx, { ...o, ao, edge: pts.map(() => 254) });
      return;
    }
    const M2 = far ? 4 : lo ? 5 : 12, N2 = far ? 3 : lo ? 5 : 11, pts = [], by = [], ao = [], edge = [], strip = []; for (let k = 0; k <= M2; k++) for (let r = 0; r <= N2; r++) { const t = k / M2, v = (r / N2) * 2 - 1, full = Math.sin(Math.PI * Math.min(1, 0.12 + 0.8 * t)), h = tall * (0.3 + 0.7 * full), fold = Math.cos(v * 8.4 + s * 0.5), gathered = (1 - t) ** 1.2, x = s * fit * (0.008 + big * 1.2 * t * (1 - 0.14 * v * v * t)), deep = 0.007 + tall * (droop ? 0.6 : 1.0) * full * Math.sqrt(Math.max(0, 1 - v * v * 0.96)) * (k === M2 ? 0.25 : 1) + 0.0065 * fold * gathered * (0.35 + t); pts.push(v3.add(v3.add(q0[0], [along[0] * x, v * h + (0.18 - 0.5 * t * t) * 0.03 - falls(t), along[2] * x]), v3.mul(q0[1], deep - 1.1 * x * x))); by.push(q0[2]); ao.push(clamp((0.42 + 0.58 * smooth(0, 0.4, t)) * (1 - 0.34 * (1 - fold) * gathered) * (1 - 0.3 * Math.abs(v) ** 3), 0.25, 1)); edge.push(254); strip.push([v * h, x]); }
    net(pts, by, S.grid(M2 + 1, N2 + 1), { ...o, ao, edge, strip, rows: N2 + 1 });
  }
  
  function hung(Q, hw, thick, o,  sewn = false) {
    const n = Q.length, row = [[-1, 0, 0.6], [-1, 1, 0.95], sewn ? [0, 1, 1] : [1, 1, 1], sewn ? [1, 1, 0.95] : [1, 0, 0.6], sewn ? [1, 0, 0.6] : [-1, 0, 0.6]], pts = [], by = [], ao = [], strip = []; let s = 0;
    Q.forEach((q, k) => { const a = Q[Math.max(0, k - 1)][0], b = Q[Math.min(n - 1, k + 1)][0], on9 = v3.norm(v3.sub(b, a)), out = v3.norm(v3.sub(q[1], v3.mul(on9, v3.dot(q[1], on9)))), side = v3.cross(out, on9); if (k) s += v3.len(v3.sub(q[0], a)) / (k + 1 < n ? 2 : 1); for (const [u, h, sh] of row) { pts.push(v3.add(q[0], v3.add(v3.mul(side, u * hw), v3.mul(out, h * thick)))); by.push(q[2]); ao.push(sh); strip.push([u * hw, s]); } });
    net(pts, by, S.grid(n, 5), { ...o, ao, strip, rows: 5, edge: pts.map((_, v) => (sewn ? told(SEAM(o.matter) + hw * (1 - Math.abs(row[v % 5][0])) - STITCH) : 254)) });
  }
  
  function flap(look, y0, long, wide, thick, o) {
    const N = 10, pts = [], by = [], ao = [], edge = [], strip = [], seam = SEAM(o.matter); for (let k = 0; k <= N; k++) { const t = 1 - (1 - k / N) ** 1.5, y = y0 - long * t, b = Math.max(0.002, wide * Math.sqrt(1 - clamp((t - 0.7) / 0.3) ** 2)); for (const [u, h, sh] of [[0, 0, 0.7], [0.09, 1, 1], [0.55, 1, 1], [0.94, 1, 0.95], [1, 0, 0.4]]) { const q = look(u * b, y); if (!q) return; const p = on(q, h * thick + 0.0004); pts.push(p[0]); by.push(p[2]); ao.push(sh); edge.push(told(seam + Math.min(b * (1 - u), y - y0 + long) - STITCH)); strip.push([u * b, y]); } }
    net(pts, by, S.grid(N + 1, 5), { ...o, ao, edge, strip, rows: 5 });
  }
  
  const wide = (y) => { let m = 0.1; for (let i = 0; i < NP; i++) if (NB.n[i] && armW[i] < 0.4 && Math.abs(worn(i, 1) - y) < 0.016) m = Math.max(m, Math.abs(worn(i, 0))); return m; };
  return { hungSide, wide, slit, links, laidOn, knot, end, loop, hung, flap, trunk: (i) => armW[i] < 0.4, clad: (i) => C.over[i.i ?? i] > 0, far, net, laid, outlined, button, plate, frame, taut, strapped, down, tongue, ride, on };
}

export const torn9 = (w) => w.kind === "legs" && w.matter === "denim" && !!w.holes?.some((h) => h.shape === "rip");

export function fastened(F, S, C, w, g, runs, o) {
  const { lo } = C, { t2, cloth, plain, metal } = stuffsOf(w, o), steel = { ...metal, tone: w.closeTone ?? [172, 176, 184] }, band = edgeOf(w)?.wide ?? 0, up = (v) => ({ ...v, tone2: v.tone });
  const open = w.open > 0 ? (y) => cuts.frontAt(w, y, C.half()) : null;
  if (w.close && w.close !== "none" && w.kind === "top") closed(); else if (w.kind === "skirt" && g.hung?.length && !F.far) { if (w.close === "buckles") strapped9(); if (w.close === "zip") zipped9(); if (w.close === "buttons" && C.held === false) buttoned9(); } if (g.sides) laced(g.sides);
   if (g.button) {
    
    
    const both = w.close === "double";
    for (let j = 0; j < (both ? 3 : 1); j++) for (const x of both ? [-0.07, 0.07] : [0]) {
      const q = S.seen(x, g.button - j * 0.042, "front", false);
      if (q) F.button(F.on(q, 0.001), both ? 0.013 : 0.0085, 0.0057, steel);
    }
  }
  
  const FIRST = ["rig", "cargo", "pouch"], taken = [], sides = new Map(), side9 = (ang) => (sides.get(ang) ?? (sides.set(ang, F.hungSide(g.hung, ang)), sides.get(ang))), free = ([x, y], side, L) => { const X = L.map((p) => x + p[0]), Y = L.map((p) => y + p[1]), b = [Math.min(...X), Math.max(...X), Math.min(...Y), Math.max(...Y)], area = (q) => Math.max(0, q[1] - q[0]) * Math.max(0, q[3] - q[2]); if (taken.some(([s, q]) => s === side && area([Math.max(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.min(b[3], q[3])]) > Math.min(area(b), area(q)) / 3)) return false; taken.push([side, b]); return true; };
  for (const k of [...(w.pockets ?? [])].sort((a, b) => (FIRST.indexOf(a) + 4) % 4 - (FIRST.indexOf(b) + 4) % 4)) pocket(k);
  if (g.jeans && g.hung?.length) jeaned();
  if (torn9(w) && !F.far) frayed();
   return () => { for (const k of w.straps ?? []) strap(k); };
  
  function frayed() {
    for (const h of cuts.saidHoles(w, C.held !== false)) if (h.shape === "rip") { const r = 0.8 * h.h, n = Math.max(1, Math.round(r / 0.0055)), side = h.side < 0 ? "back" : "front", s = Math.sign(h.x) || 1; for (let k = 0; k < n; k++) { const v = ((2 * k + 1) / n - 1) * 0.8 * r, a = h.w - r + Math.sqrt(r * r - v * v), d = 0.18 * r * (k % 2 ? 1 : -1); S.band(S.path([[h.x - s * a, h.y + v - d, side, true], [h.x, h.y + v + 0.1 * r, side, true], [h.x + s * a, h.y + v + d, side, true]], 0.02), 0.0012, 0.0014, { tone: w.tone.map((c, q) => c + 0.6 * ([226, 222, 214][q] - c)), matter: o.matter, flag: o.flag }); } }
  }
  
  function jeaned() {
    const [c] = g.hung, HW = 0.0215, top = fy(w.top) - 0.001, T = !g.band ? null : F.taut([0, top - HW, 0], [0, 1, 0], [-HW, 0, HW], (i) => C.armW[i] < 0.4, { skirt: 0, sewn: true }), y0 = top - 2 * HW + 0.002, ahead = side9(0), whole = w.close !== "buttons" && w.close !== "zip";
    if (T) { F.strapped(T, PULLED - 0.0006, cloth); if (!lo) looped(F, T, HW, PULLED + 0.0028, cloth, [-0.055, 0.055, T.all / 2 - 0.1, T.all / 2, T.all / 2 + 0.1]); if (whole) F.button(T.place(0, 0, PULLED), 0.0088, 0.0034, steel); }
    const line = (H, at, n, half, high) => { const look = H.look(-0.01, 0.01, c.y1 - 0.02, c.y0 + 0.02), Q = []; for (let k = 0; k <= n; k++) { const q = look(...at(k / n)); if (q) Q.push(F.on(q, 0.0004)); } if (Q.length > 3) F.hung(Q, half, high, cloth, true); };
    if (whole) { line(ahead, (t) => [0, mix(y0 - 0.088, c.y1 + 0.003, t)], 7, 0.0058, 0.0007); F.flap(ahead.look(-0.02, 0.05, y0 - 0.11, y0 + 0.01), y0, 0.092, 0.027, 0.0014, cloth); }
    line(side9(Math.PI), (t) => [0, mix(y0, c.y1 + 0.003, t)], 16, 0.0058, 0.0007);
    for (const s of [1, -1]) { const H = side9(s * 0.66), q = H.look(-0.03, 0.03, y0 - 0.06, y0)(0, y0 - 0.03); if (!q) continue; const r = Math.hypot(q[0][0], q[0][2]), u = (a) => s * r * Math.sin(mix(0.46, 1.5, 1 - Math.cos(a)) - 0.66); F.slit([u(0), y0], [u(1.5708), y0 - 0.054], s, plain, 0, H, (t) => [u(t * 1.5708), y0 - 0.054 * Math.sin(t * 1.5708)]); }
    if (!w.pockets?.length) pocket("back");
  }
  
  function laced({ low, high, z, half }) {
    if (F.far) return; const N = lo ? 8 : 13, Y = Array.from({ length: N + 1 }, (_, j) => mix(low + 0.035, high - 0.012, j / N)), cord = { tone: w.closeTone ?? w.tone, matter: M.leather, flag: 0 }, r = 0.003;
    for (const side of ["left", "right"]) { const pts = [], by = [], ao = [], idx = [], at = (y, s, h) => { const q = S.seen(z(y, s), y, side); return q && F.on(q, h); };
      for (let j = 0; j < N; j++) for (const s of [1, -1]) { const a = half(Y[j]) + 0.0065, b = half(Y[j + 1]) + 0.0065, qs = [0, 1 / 3, 2 / 3, 1].map((t) => at(mix(Y[j], Y[j + 1], t), s * mix(-a, b, t), [0.0042, 0.0034, 0.0034, 0.0042][Math.round(t * 3)] + (s > 0 && t > 0 && t < 1 ? 0.0012 : 0))); if (qs.some((q) => !q)) continue; laceRun(S, qs, r, pts, by, ao, idx); }
      if (idx.length) F.net(pts, by, idx, { ...cord, ao, edge: pts.map(() => 0) });
      if (!lo) { const P = [], B = [], A = [], I = []; for (const y of Y) for (const s of [1, -1]) { const q = at(y, s * (half(y) + 0.0068), 0.003); if (!q) continue; const n = q[1], x = v3.norm([n[2], 0, -n[0]]), u = v3.cross(n, x), n0 = P.length; for (let e = 0; e < 6; e++) { P.push(v3.add(q[0], v3.add(v3.mul(x, 0.0037 * Math.cos(e * 1.0472)), v3.mul(u, 0.0037 * Math.sin(e * 1.0472))))); B.push(q[2]); A.push(0.6); } P.push(v3.add(q[0], v3.mul(n, 0.0017))); B.push(q[2]); A.push(1); for (let e = 0; e < 6; e++) I.push(n0 + e, n0 + ((e + 1) % 6), n0 + 6); } if (I.length) F.net(P, B, I, { ...steel, tone: [150, 152, 158], ao: A, edge: P.map(() => 60) }); } }
  }
   function half9() { const said = w.strapWide ?? 0.014; return said < 0.02 ? said * 1.25 : 0.025 + (said - 0.02) * 0.5; }
  
  function closed() {
     const hem9 = runs.reduce((m, r) => (r.kind === "hem" ? r.pts.reduce((m, q) => (q.p[2] > 0 && Math.abs(q.p[0]) < Math.abs(m[0]) ? q.p : m), m) : m), [0.02, g.hemY])[1], k = w.close, { top: y1, foot: foot9 } = closesAt( C.held ? w : { ...w, neck: cuts.neckOf(w) }, hem9), bell = g.hung?.[0],  foot = C.held === false && k === "buttons" && bell && w.closeTo < foot9 ? bell.y1 + 0.004 : foot9, hem = Math.max(foot, (hem9 ?? 0) +  (band || (g.trim ? 0.017 : 0)) - (band || g.trim ? 0.0015 : 0),  g.tucked || 0, w.closeTo ?? 0), m = w.closeTone ? (k === "snaps" || (!w.closeMatter && metalTone(w.closeTone)) ? M.metal : w.closeMatter ?? M.plastic) : M.metal, B = { tone: w.closeTone ?? metal.tone, matter: m, flag: 0 }, k9 = g.lapels ? "coat" : w.collar, breaks = breakOf(k9, w), lapels = breaks < 9,  fall = bell && hem < bell.y0 ? { y0: bell.y0, at: F.hungSide(g.hung, 0).look(-0.2, 0.2, hem - 0.02, bell.y0) } : null, coat = open || lapels || ["high", "flared", "fur"].includes(w.collar) || [M.leather].includes(o.matter);
     const belt9 = C.girt(),  strap9 = w.straps?.includes("harness") ? [1.06, half9()] : null,  both = strap9 && belt9?.[0] < strap9[0] && strap9[0] - strap9[1] - belt9[0] - belt9[1] < 0.015 ? [Math.max(strap9[0] + strap9[1] +  0.007, belt9[0] + belt9[1]), belt9[0] - belt9[1]] : null, girt = both ? [(both[0] + both[1]) / 2, (both[0] - both[1]) / 2] : belt9 ?? strap9, stub = !!girt && hem > (hem9 ?? 0) + band + 0.02 && hem < girt[0] && hem > girt[0] - girt[1] - 0.13, low = stub ? Math.min(hem, girt[0] - girt[1] - 0.03) : hem, ends = stub ? girt : both && [...girt, true];
    if (k === "zip") { if (open) for (const r of runs.filter((r) => r.kind === "front")) teeth(r, sewsCollar(k9)); else zip(y1, low, !zipsOn(k9, w), ends, fall); return; }
    if (k === "laces") { across(k, y1, stub ? girt[0] : hem, B, stub ? low : hem, ends); return; }
    
    const two = k === "double", goes = k === "hooks" || k === "toggles" || k === "buckles" || k === "frogs",  corset9 = C.held === false && w.seams === "corset" && k === "buttons", r = k === "snaps" || corset9 ? 0.006 : two ? 0.0105 : coat ? 0.0095 : m === M.metal ? 0.0085 : 0.0066, every = lapels ? 0.095 : two ? 0.1 : corset9 ? 0.036 : 0.085,  each = C.held || lapels || corset9 ? every : clamp((y1 - 0.063 - hem) / 2.02, 0.04, every), ys = []; for (let y = lapels ? Math.max(hem, breaks - 0.02) - 0.014 : y1 - (corset9 ? 0.02 : 0.045); y > hem + 0.018 && ys.length < (lapels ? (two ? 3 : 2) : 9); y -= each) if (!(girt && (stub ? y < girt[0] + girt[1] + r : Math.abs(y - girt[0]) < girt[1] + r)) && !(C.studded && y > 1.17)) ys.push(y);
     const line = !open && !two && F.down(0, low + 0.0015, y1 + 0.004,  [[-0.019, -0.001, 0.7], [-0.016, 0.0013, 0.95], [0, 0.0015, 1], [0.016, 0.0013, 0.95], [0.019, -0.001, 0.7]], g.trim && !goes ? { ...cloth, print: 22, tone2: g.trim } : cloth, true, null, ends, fall);
    if (goes) { across(k, y1, stub ? girt[0] : hem, B); return; }
    for (const y of ys) for (const x of two ? [-1, 1] : [open ? 1 : 0]) { const u = open ? x * (open(y) + (two ? 0.05 : Math.max(0.013, band / 2))) : x * 0.055, h9 = (!line && y < fall?.y0 && fall.at(u, y)) || null, q = line ? line(y) : h9 ?? S.seen(u, y, "front"); if (q) F.button(line ? [v3.add(q[0], v3.mul(q[1], 0.0013)), q[1], q[2]] : F.on(q), r, r * 0.36, line ? { ...B, fore: line.fore } : h9 ? B : { ...B, sits: true }); }
  }
  
  function zip(y1, hem, ends, stub, fall) {
     if (C.lined) { for (let y = y1 - 0.01; y > hem; y -= 0.015) { const q = S.seen(0, y, "front"); if (q) C.told(q[0], q[2], metal.tone, true); } return; }
    const tape = F.down(0, hem, y1, [[-TAPE.half - 0.0005, -0.0005, 0.4], [-TAPE.half, TAPE.high, 0.9], [-TEETH.half, TAPE.high, 0.72], [TEETH.half, TAPE.high, 0.72], [TAPE.half, TAPE.high, 0.9], [TAPE.half + 0.0005, -0.0005, 0.4]], { ...plain, tone: t2, print: 0 }, false, null, stub, fall);
     if (tape && C.told && C.teeth) { for (let y = y1 - 0.01; y > hem; y -= 0.015) { const q = tape(y); if (q) C.told(q[0], q[2], metal.tone, true); } return; }
    if (tape) F.down(0, hem, y1, [[-TEETH.half, TAPE.high, 0.5], [-TEETH.half + 0.001, TEETH.high, 1], [TEETH.half - 0.001, TEETH.high, 1], [TEETH.half, TAPE.high, 0.5]], toothed(metal, lo, C.held !== false), false, tape, stub);
    if (tape && ends) { const at = (y, h) => { const q = tape(y); return [v3.add(q[0], v3.mul(q[1], h)), q[1], q[2]]; }; const own = { ...metal, fore: tape.fore }; F.plate(at(y1 - 0.012, 0.0016), [0, 1, 0], ...SLIDER, own); if (!lo) F.plate(at(y1 - 0.03, 0.0042), [0, 1, 0], 0.0115, 0.0042, 0.002, own); }
  }
  
  function teeth(r, sewn9) { const pts = [], by = [], ao = [], strip = [],  out = C.held === false ? [] : null, row = [[-SIDE.half, 0.0002, 0.5], [-SIDE.half + 0.0005, SIDE.high - 0.0002, 1], [SIDE.half - 0.0007, SIDE.high, 1], [SIDE.half, 0.001, 0.5]]; let s = 0; const every = lo ? 3 : 1, top9 = sewn9 ? (r.pts[0].p[1] > r.pts.at(-1).p[1] ? r.pts[0] : r.pts.at(-1)).p : null,  up9 = (q) => Math.abs(q.in[1]) < 0.6 && !(top9 && v3.len(v3.sub(q.p, top9)) < 0.012), k0 = r.pts.findIndex(up9), k1 = r.pts.findLastIndex(up9), P = r.pts.slice(k0, k1 + 1).filter((_, k) => k % every === 0 || k === k1 - k0); if (k0 < 0) return; if (P.length < 3) return; P.forEach((q, k) => { if (k) s += v3.len(v3.sub(q.p, P[k - 1].p)); for (const [d, h, sh] of row) { pts.push(v3.add(q.p, v3.add(v3.mul(q.in, d), v3.mul(q.n, h + 0.0014)))); by.push(q.i); ao.push(out ? 1 : sh); strip.push([d, s]); if (out) out.push(q.n); } }); F.net(pts, by, S.grid(P.length, row.length), { ...toothed(metal, lo, C.held !== false), ao, strip, out, asLaid: true, edge: pts.map(() => 0) }); }
  
  function across(k, y1, hem, B,  foot = hem, stub = false) {
    const cord = { ...metal, matter: M.cloth, tone: w.closeTone ?? t2 }, girt = C.girt(),  belted = (y, h) => girt !== null && Math.abs(y - girt[0]) < girt[1] + h;
    if (k === "laces") { const wide = C.held === false ? w.closeWide ?? 1 : 1, ys = [], wd = 0.028 * wide; for (let y = y1 - 0.02; y > hem + 0.02; y -= 0.035 * wide) ys.push(y); for (const sx of [1, -1]) { for (let j = 0; j + 1 < ys.length; j++) if (C.held !== false || !belted((ys[j] + ys[j + 1]) / 2, 0.004)) S.band(S.path([[sx * wd * (j % 2 ? 1 : -1), ys[j], "front"], [sx * wd * (j % 2 ? -1 : 1), ys[j + 1], "front"]], 0.02), 0.0032 * Math.sqrt(wide), 0.004, cord); F.down(sx * wd * 1.25, foot, y1, [[-0.0065, 0, 0.4], [-0.006, 0.0018, 1], [0.006, 0.0018, 1], [0.0065, 0, 0.4]].map(([x, h, e]) => [x * wide, h, e]), { ...plain, tone: t2 }, false, null, stub); for (const y of lo ? [] : ys) { const q = S.seen(sx * wd * 1.1, y, "front"); if (q) F.button(F.on(q, 0.0015), 0.0042, 0.0016, B); } } return; }
    if (k === "buckles") { const n = Math.min(5, Math.max(1, Math.floor((y1 - hem) / 0.1))),  sets = [...(w.pockets?.includes("pouch") ? [[1.038, 1.208], [1.232, 1.3]] : []), ...(w.pockets?.includes("rig") ? [[1.124, 1.242]] : [])], hits = (y) => sets.some(([a, b]) => y > a - 0.0119 && y < b + 0.0119), ways = sets.flatMap(([a, b]) => [a - 0.012, b + 0.012]).filter((y) => !hits(y) && y > hem + 0.016 && y < y1 - 0.01), ys = []; for (let j = 0; j < n; j++) { const y0 = y1 - 0.06 - j * ((y1 - hem - 0.1) / Math.max(1, n - 1)), y = !hits(y0) ? y0 : ways.reduce((m, v) => (Math.abs(v - y0) < Math.abs(m - y0) ? v : m), 9); if (y > 2 || ys.some((v) => Math.abs(v - y) < 0.034)) continue; ys.push(y); const P = belted(y, 0.02) ? null : F.laid([0, y], "front", false, F.outlined([[-0.075, -0.011, 0.004], [0.075, -0.011, 0.01], [0.075, 0.011, 0.01], [-0.075, 0.011, 0.004]], lo ? 1 : 2)); if (!P) continue; P.net(P.L, 0.003, up({ ...plain, tone: t2, matter: M.leather })); F.frame([...P.at(0.018, 0, 0.003), F.ride(P.see(0.018, 0))], [1, 0, 0], 0.013, 0.013, { ...metal, fore: P.fore }); } return; }
    
    if (k === "frogs") {
      const top = Math.min(y1 - 0.045, 1.335), foot = hem + 0.028, n = clamp(Math.round((top - foot) / 0.037), 1, 9), knot = 0.0072;
      for (let j = 0; j <= n; j++) { const y = mix(top, foot, j / n); if (belted(y, knot)) continue; const x1 = mix(0.126, 0.098, j / n), ends = [1, -1].map((s) => [s * (x1 - knot), y, "front"]), runs9 = open ? ends.map((e) => [[Math.sign(e[0]) * (open(y) + band / 2), y, "front"], e]) : [ends];
         if (lo) { for (const s of [1, -1]) { const x0 = open ? open(y) + band / 2 : 0, Q = [0, 0.5, 0.84, 1].map((t) => S.seen(s * mix(x0, x1 + knot, t), y, "front")); if (!Q.every(Boolean)) continue; if (C.told) { for (const q of Q) C.told(q[0], q[2], cord.tone); continue; } F.net(Q.flatMap((q, e) => [1, -1].map((d) => v3.add(v3.add(q[0], v3.mul(q[1], 0.005)), [0, d * (e > 1 ? 0.0095 : 0.005), 0]))), Q.flatMap((q) => [q[2], q[2]]), [0, 1, 2].flatMap((e) => { const a = 2 * e, [p, r] = s > 0 ? [1, 2] : [2, 1]; return [a, a + p, a + r, a + 3, a + r, a + p]; }), cord); } continue; }
        for (const r of runs9) S.band(S.path(r, 0.02), 0.0032, 0.0042, cord);
        for (const s of [1, -1]) { const q = S.seen(s * x1, y, "front"); if (!q) continue; { const ring = Array.from({ length: 9 }, (_, e) => S.seen(s * x1 + knot * Math.cos(e * 0.7854), y + knot * Math.sin(e * 0.7854), "front")); if (ring.every(Boolean)) S.band(ring, 0.0026, 0.0042, cord); } F.button(F.on(q), 0.0052, 0.0045, B); } }
      return;
    }
    for (let y = y1 - 0.045; y > hem + 0.02; y -= 0.11) { if (belted(y, k === "toggles" ? 0.008 : 0.01)) continue; S.band(S.path([[-0.034, y, "front"], [0.034, y, "front"]], 0.02), 0.0036, 0.004, cord); const q = S.seen(0, y, "front"); if (q) F.plate(F.on(q, 0.002), [1, 0, 0], k === "toggles" ? 0.017 : 0.008, 0.0055, 0.0075, B); }
  }
  
  function strapped9() {
    const [c] = g.hung, b = C.girt(), y1 = Math.min(c.y0 - 0.06, b ? b[0] - b[1] - 0.03 : 9), y0 = c.y1 + 0.035, n = Math.max(1, Math.min(4, Math.round((y1 - y0) / 0.07) + 1)), leather = up({ ...plain, tone: w.strapTone ?? t2, matter: M.leather, print: 0 });
    for (const s of [1, -1]) { const H = F.hungSide(g.hung, s * 0.5); for (let j = 0; j < n; j++) { const P = F.laid([0, n > 1 ? mix(y1, y0, j / (n - 1)) : y1], H, false, F.outlined([[-0.036, -0.0075, 0.003], [0.036, -0.0075, 0.003], [0.036, 0.0075, 0.003], [-0.036, 0.0075, 0.003]], lo ? 0 : 1)); if (!P) continue; P.net(P.L, 0.0026, leather); F.frame([...P.at(0, 0, 0.0026), F.ride(P.see(0, 0))], H.X, 0.009, 0.0095, steel, !lo); for (const x of [-0.029, 0.029]) F.button([...P.at(x, 0, 0.0026), F.ride(P.see(x, 0))], 0.0036, 0.002, steel); } }
  }
  
  function zipped9() {
    const [c] = g.hung, n = lo ? 8 : 18, look = F.hungSide(g.hung, 0).look(-0.03, 0.03, c.y1 - 0.02, c.y0 + 0.02), b = C.girt(), Q = []; for (let k = 0; k <= n; k++) { const y = mix(Math.min(c.y0 - 0.02, b ? b[0] - b[1] - 0.004 : 9), c.y1 + 0.002, k / n), q = look(0, y); if (q) Q.push([v3.add(q[0], v3.mul(q[1], 0.0004)), q[1], F.ride(q)]); }
    if (Q.length < 4) return; const up9 = (h) => Q.map(([p, o, r]) => [v3.add(p, v3.mul(o, h)), o, r]); F.hung(Q, TAPE.half, TAPE.high, { ...plain, tone: t2, print: 0 }); F.hung(up9(TAPE.high - 0.0004), TEETH.half, TEETH.high - TAPE.high + 0.0004, toothed(metal, lo, C.held !== false)); const [s] = up9(TEETH.high); F.plate([v3.add(s[0], [0, -0.008, 0]), s[1], s[2]], [0, 1, 0], ...SLIDER, metal); if (!lo) F.frame([v3.add(s[0], [0, -0.03, 0]), s[1], s[2]], [0, 1, 0], 0.009, 0.009, metal, false);
  }
  
  function buttoned9() {
    const [c] = g.hung, b = C.girt(), y1 = Math.min(c.y0 - 0.05, b ? b[0] - b[1] - 0.03 : 9), y0 = c.y1 + 0.03, n = Math.max(1, Math.round((y1 - y0) / 0.055)), look = F.hungSide(g.hung, 0).look(-0.03, 0.03, c.y1 - 0.02, c.y0 + 0.02), m = w.closeTone && !metalTone(w.closeTone) ? M.plastic : M.metal;
    for (let k = 0; k <= n; k++) { const q = look(0, mix(y1, y0, k / n)); if (q) F.button([v3.add(q[0], v3.mul(q[1], 0.0008)), q[1], F.ride(q)], 0.0085, 0.003, { tone: w.closeTone ?? metal.tone, matter: m, flag: 0 }); }
  }
  
  function pocket(k) {
    const P = w.pocketTone ? { ...plain, tone: w.pocketTone, print: 0 } : cloth, n = F.far ? 0 : lo ? 1 : 3, low = w.kind === "top" ? ((g.hemY ?? 0) < 0.88 && !w.leg ? 0.045 : 0) + Math.max(0, (g.hemY ?? 0) + 0.085 - 1.0) : 0, box = (a, b, r = 0.007) => F.outlined([[-a, -b, r], [a, -b, r], [a, b, 0.003], [-a, b, 0.003]], n);
    
    const beside = (wide) => Math.max(0.085, open ? open(1.1) + Math.max(band, 0.016) + 0.008 + 1.05 * wide : 0);
    
    const over9 = (y, h) => { const b = C.girt(); return b && b[0] + b[1] > y - h && b[0] - b[1] < y + h ? b[0] + b[1] + h + 0.01 : y; };
    
    const flap = (L0, a, b, drop, high, snap = true) => { const L = F.outlined([[-a, b - drop, 0.011], [a, b - drop, 0.011], [a, b + 0.006, 0.002], [-a, b + 0.006, 0.002]], n), on = (x, y) => (insideOf(L0.L, x, y) > 0 ? high(x, y) : 0), goes = L0.net(L,  (x, y) => mix(high(x, Math.min(y, b - 0.01)) + 0.0035, L0.foot(x, y) + 0.0045, smooth(b - 0.022, b + 0.003, y)), P, { walls: on, shade: 0.34, goes: L0.goes }); if (snap) { const y = b - drop + 0.011, p = L0.at(0, y, high(0, y) + 0.0035), q = L0.see(0, y); F.button([p[0], p[1], { ...F.ride(q), ...goes(0, y) }], 0.0068, 0.003, { ...metal, fore: L0.fore, ...(w.closeTone && { matter: w.close === "buttons" && !metalTone(w.closeTone) ? M.plastic : M.metal }) }); } };
     const lidded = (a, b, r, in9 = 0.01) => F.outlined([[-a, -b, r], [a, -b, r], [a, b - in9, 0.003], [-a, b - in9, 0.003]], n); const flat = (at, side, legs, L, turn, high, how) => { const p = free(at, side, L) ? F.laid(at, side, legs, L, turn) : null; p?.net(p.L, high, P, how); return p; };
     const flapped = (at, side, a, b, wide, drop) => { const all = F.outlined([[-wide, -b, 0.011], [wide, -b, 0.011], [wide, b + 0.006, 0.003], [-wide, b + 0.006, 0.003]], n), p = free(at, side, all) ? F.laid(at, side, false, all) : null; if (!p) return; p.L = lidded(a, b, 0.011, 0.4 * b); p.goes = p.net(p.L, 0.004, P); flap(p, wide, b, drop, () => 0.004); };
    
    const deep = (at, side, legs, a, b, d, lid, drop = 0.034) => { const L9 = lid ? lidded(a, b, 0.012) : box(a, b, 0.012), p = free(at, side, L9) ? F.laid(at, side, legs, L9) : null; if (!p) return; const high = (x, y) => mix(d * mix(1, lid ? 0.45 : 0.2, smooth(-0.2 * b, b, y)) * (0.8 + 0.2 * smooth(1, 0.5, Math.abs(x) / a)), p.foot(x, y) + 0.001, lid ? smooth(b - 0.026, b - 0.002, y) : 0); p.goes = p.net(p.L, high, P, { shade: 0.3 }); if (lid) flap(p, a * 1.05, b, drop, high); };
    if (g.hung?.length && (w.kind === "skirt" || k === "patch" || k === "flap" || k === "slant") && below()) return;
    if (w.kind === "skirt") return;
    if (w.kind === "legs") {
      if (k === "cargo") for (const s of ["left", "right"]) deep([0.005, 0.595], s, true, 0.06, 0.075, 0.021, true);
      else if (k === "back" || k === "patch" || k === "flap") for (const x of [-0.085, 0.085]) { const p = F.laid([x, 0.87], "back", false, F.outlined([[-0.041, -0.03, 0.006], [0, -0.052, 0.004], [0.041, -0.03, 0.006], [0.045, 0.05, 0.002], [-0.045, 0.05, 0.002]], n)); if (!p) continue; p.net(p.L, 0.003, P); if (k === "flap") flap(p, 0.047, 0.05, 0.032, () => 0.003); }
      if (!g.mouths && (k === "slant" || k === "patch")) { const half = F.wide(0.94) - 0.005, top = Math.min(1.0, C.hung() + 0.02), at = (y) => half * mix(0.86, 0.46, (y - 0.868) / 0.132); if (top > 0.9) for (const x of [-1, 1]) F.slit([x * at(top), top], [x * at(0.868), 0.868], x, plain); }
      if (k === "knee") for (const x of [-0.11, 0.11]) { const p = F.laid([x, 0.5], "front", true, box(0.056, 0.072, 0.016)); p?.net(p.L, 0.004, { ...plain, tone: w.pocketTone ?? t2 }); }
      return;
    }
    if (k === "chest") for (const x of w.pocketOne ? [beside(0.038)] : [-beside(0.038), beside(0.038)]) flat([x, 1.235], "front", false, F.outlined([[-0.037, -0.027, 0.006], [0, -0.043, 0.005], [0.037, -0.027, 0.006], [0.038, 0.042, 0.002], [-0.038, 0.042, 0.002]], n), 0, 0.0032);
    if (k === "patch" || k === "flap") for (const s of [-1, 1]) { const at = [s * beside(0.05), over9(1.0 + low, 0.056)]; if (k === "flap") flapped(at, "front", 0.05, 0.05, 0.053, 0.036); else flat(at, "front", false, box(0.05, 0.05, 0.011), 0, 0.004); }
    if (k === "kangaroo") {
      
      const y0 = 1.0 + low, x0 = open ? open(1.0) + Math.max(band, 0.012) + 0.004 : 0, side = (s) => (a, b) => b > -0.012 && s * a > 0.028;
      if (!open) flat([0, y0], "front", false, F.outlined([[-0.112, -0.058, 0.004], [0.112, -0.058, 0.004], [0.112, -0.008, 0.012], [0.076, 0.058, 0.006], [-0.076, 0.058, 0.006], [-0.112, -0.008, 0.012]], n), 0, 0.0055, { open: (a, b) => b > -0.02 && b < 0.055 && Math.abs(a) > 0.075 });
      else for (const s of [-1, 1]) { const hw = Math.max(0.038, (0.125 - x0) / 2), L = [[-hw, -0.058, 0.004], [hw, -0.058, 0.004], [hw, -0.008, 0.012], [hw * 0.3, 0.058, 0.006], [-hw, 0.058, 0.003]].map(([a, b, r]) => [s * a, b, r]); flat([s * (x0 + hw), y0], "front", false, F.outlined(L, n), 0, 0.0055, { open: (a, b) => side(s)(a, b) && b < 0.055 }); }
    }
    
    if (k === "slant") { const y = 1.005 + low - (C.hers ? Math.min(low, 0.024) : 0), far9 = C.hers ? Math.min(beside(0.038) + 0.028, 0.8 * F.wide(y - 0.02)) : Math.max(0.098, beside(0.038)) + 0.028, dx = C.hers ? clamp((far9 - beside(0)) / 2 - 0.004, 0.012, 0.024) : 0.024, x0 = far9 - dx,  dy = Math.sqrt(0.053 ** 2 - dx * dx); for (const x of [-1, 1]) F.slit([x * (x0 - dx), y + dy], [x * (x0 + dx), y - dy], x, P, 0.0085); }
    if (k === "cargo") for (const x of [-beside(0.045), beside(0.045)]) deep([x, 1.22], "front", false, 0.045, 0.056, 0.016, true);
    if (k === "pouch") {
      
       const b = C.girt(), sill = w.straps?.includes("harness") ? 1.038 : Math.max(1.038, (g.hemY ?? 0) + Math.max(band, 0.008) + 0.004, b ? b[0] + b[1] + 0.004 : 0), top = sill < 1.092 ? 1.148 : Math.min(sill + 0.09, 1.222), h = (top - 0.006 - sill) / 2;
      const web = { ...P, print: 0, tone: t2 }; if (top <= 1.163) for (const y of [1.175, 1.2]) { const p = F.laid([0, y], "front", false, box(0.135, 0.008, 0.002)); p?.net(p.L, 0.0022, web); }
      if (h > 0.02) for (const x of [-0.108, -0.036, 0.036, 0.108]) deep([x, sill + h], "front", false, 0.031, h, 0.03, true, Math.min(0.036, 0.75 * h));
      deep([0.078, 1.262], "front", false, 0.048, 0.03, 0.017, false); deep([-0.08, 1.262], "front", false, 0.03, 0.036, 0.022, true, 0.024); deep([0, 1.2], "back", false, 0.1, 0.12, 0.016, false);
    }
    if (k === "rig") { const p = F.laid([0, 1.232], "front", false, box(0.115, 0.01, 0.003)); p?.net(p.L, 0.003, { ...P, print: 0, tone: w.strapTone ?? t2 }); for (const [x, wd] of [[-0.078, 0.03], [-0.013, 0.028], [0.06, 0.038]]) deep([x, 1.168], "front", false, wd, 0.044, 0.028, true, 0.032); }
    
    function below() {
      const [c] = g.hung, b = C.girt(), top = Math.min(c.y0 - (w.kind === "skirt" ? 0.035 : 0.055), 0.955, b ? b[0] - b[1] - 0.014 : 9), room = top - c.y1; if (room < 0.1) return false;
      const k9 = clamp(room / 0.19, 0.62, 1), [a, h] = [0.052 * k9, 0.057 * k9], y = top - h, side = side9, ahead = side(0.66).look(-0.04, 0.04, y - 0.04, y + 0.04)(0, y); if (!ahead) return false;
      const r = Math.hypot(ahead[0][0], ahead[0][2]); let edge = 0; if (w.open > 0) for (const { p, K, R } of g.hung) for (let j = 0; j <= R; j++) for (const v of [j * K, j * K + K - 1]) if (Math.abs(p[v][1] - y) < h + 0.02 && p[v][2] > 0) edge = Math.max(edge, Math.atan2(Math.abs(p[v][0]), p[v][2]));
      const round = clamp(Math.max(0.66, edge && edge + (Math.max(band, 0.016) + 0.01 + a) / r), 0.66, 1.3), two = (f, ang = round) => { for (const s of [-1, 1]) f(side(s * ang), s); };
      if (k === "slant") two((H, s) => F.slit([-s * 0.024, y + 0.047], [s * 0.024, y - 0.047], s, P, 0.0085, H));
      else if (k === "back") two((H) => flat([0, y], H, false, F.outlined([[-0.041, -0.03, 0.006], [0, -0.052, 0.004], [0.041, -0.03, 0.006], [0.045, 0.05, 0.002], [-0.045, 0.05, 0.002]], n), 0, 0.003), Math.PI - Math.min(0.55, 0.085 / r));
      else if (k === "cargo") two((H) => deep([0, Math.max(c.y1 + 0.03 + 0.072 * k9, mix(top, c.y1, 0.52))], H, false, 0.06 * k9, 0.072 * k9, 0.02, true), 1.2);
      else if (k === "pouch") deep([0, y], side(-1.2), false, 0.044, 0.054, 0.032, true);
      else if (k === "kangaroo") flat([0, y], side(0), false, F.outlined([[-0.1, -h, 0.008], [0.1, -h, 0.008], [0.1, h, 0.003], [-0.1, h, 0.003]], n), 0, 0.0045);
      else two((H) => (k === "flap" ? flapped([0, y], H, a, h, a * 1.06, h * 0.72) : flat([0, y], H, false, box(a, h, 0.011), 0, 0.004)));
      return true;
    }
    if (k === "cartridges") for (const x of [-1, 1]) for (let j = 0; j < 5; j++) { const q = S.seen(x * (0.05 + j * 0.018), 1.24, "front"); if (q) F.plate(F.on(q, 0.001), [0, 1, 0], 0.017, 0.0062, 0.009, metal); }
  }
  
  function strap(k) {
    const B = { tone: w.strapTone ?? t2, matter: w.strapMatter ?? M.leather, cell: o.cell, flag: 0 }, hw = half9(), thick = 0.0042,  trunk = (i) => (C.armW[i] < 0.55 || C.std[i * 3 + 1] > 1.32) && (C.std[i * 3 + 1] < 1.2 || Math.abs(C.std[i * 3]) < 0.2) && (C.std[i * 3 + 1] < 1.405 || Math.abs(C.std[i * 3]) > 0.072) && C.std[i * 3 + 1] > 0.88, body = (i) => C.armW[i] < 0.36, SNUG = { stiff: 0.7, pull: 0.005 },  over = hw * 0.08;
    
    const slung = (e, wide, cloth9, fold) => { const a = [0.088 * e, 1.378, 0], y9 = Math.max(1.0, g.tucked ? 0 : g.hemY + wide + 0.016), b = [-e * F.wide(y9), y9, 0], d = v3.norm(v3.sub(a, b)), T = F.taut(v3.mix(a, b, 0.5), [d[1], -d[0], 0], F.far ? [-wide, wide] : wide > 0.03 && !lo ? [-wide, -wide / 2, 0, wide / 2, wide] : [-wide, 0, wide], trunk, { K: F.far ? 18 : lo ? 26 : 56, stiff: fold ? 0.5 : 0.9 });  if (T && C.lined && wide < 0.04) { for (const v of wide > 0.03 ? [-wide / 2, wide / 2] : [0]) for (let s = 0; s < T.all; s += 0.015) { const q = T.place(s, v, 0); C.told(q[0], q[2], cloth9.tone, true); } return null; } if (T) F.strapped(T, fold ? 0.003 : thick, up(cloth9), { fold }); return T; };
    if (k === "sling" || k === "bandolier") { const e = C.slung(), T = slung(e, hw, B); if (!T) return; const s9 = T.place(0.06, 0, 0)[0][1] > T.place(-0.06, 0, 0)[0][1] ? 1 : -1; if (k === "bandolier") { for (let s = -0.15; s < 0.17; s += lo ? 0.036 : 0.021) { const q = T.place(s9 * s, 0, thick); if (q[0][2] > 0) F.plate(q, v3.cross(q[1], q[3]), hw * 0.92, 0.0068, 0.011, { ...metal, tone: w.closeTone ?? [196, 160, 84] }); } } else { const q = T.place(s9 * 0.055, 0, thick); if (!F.far) F.tongue(T, s9 * (0.055 + hw * 0.55), s9 * -0.075, hw * 0.9, thick, up(B), 2, hw * 1.1); F.frame(q, q[3], hw * 0.55, hw + 0.0015, steel); } return; }
    if (k === "cross") { for (const e of [1, -1]) slung(e, hw, B); return; }
    if (k === "sash") { slung(1, 0.042, { ...B, matter: o.matter }, (q, r) => [0.0022 * Math.sin(r * 2.4 + q * 0.12), 0.84 + 0.16 * Math.sin(r * 2.4 + q * 0.12)]); return; }
    if (k === "suspenders" || k === "harness" || k === "overall") {
       const bib = k === "overall",  bibTop = bib ? fy(w.top) : 0,  belt = k === "suspenders" ? C.girt() : null, low = belt ? belt[0] : k === "suspenders" && !g.tucked ? Math.min(1.028, g.hemY ?? 9) : k === "harness" ? 1.055 : 1.028, yF = bib ? bibTop + 0.02 : low,  yB = bib ? bibTop - 0.035 : low, o9 = bib ? up(plain) : up(B);
      for (const e of [1, -1]) { const p = [e * 0.084, 1.03, 0.1], sh = [e * 0.09, 1.378, 0], bk = [e * 0.062, 1.03, -0.1], m = v3.norm(v3.cross(v3.sub(sh, p), v3.sub(bk, p))), T = F.taut([e * 0.078, 1.19, 0], m, [-hw, 0, hw], trunk, { K: F.far ? 18 : lo ? 26 : 52, ...(k === "harness" ? SNUG : { stiff: 0.9, sloped: C.man === true }) }); if (!T) continue;
        
        const y = (k9) => T.far(k9, 1, 0)[1], z = (k9) => T.far(k9, 1, 0)[2]; let top = 0; for (let q = 0; q < T.K; q++) if (y(q) > y(top)) top = q; let a = top, b = top; while (top - a < T.K / 2 && y((a - 1 + T.K) % T.K) > (z((a - 1 + T.K) % T.K) > 0 ? yF : yB)) a--; while (b - top < T.K / 2 && y((b + 1) % T.K) > (z((b + 1) % T.K) > 0 ? yF : yB)) b++; const past = (k9, d, lim) => { const y0 = y((k9 + T.K) % T.K), y1 = y((k9 + d + T.K) % T.K); return k9 + T.K + d * clamp((y0 - lim) / (y0 - y1 || 1), 0, 1); }; F.strapped(T, thick, o9, { from: past(a, -1, z((a - 1 + T.K) % T.K) > 0 ? yF : yB), to: past(b, 1, z((b + 1) % T.K) > 0 ? yF : yB) });
         let way9 = null; const before = (y9, h) => { way9 ??= Array.from({ length: Math.ceil(T.all / 0.01) }, (_, j) => [j * 0.01, T.place(j * 0.01, 0, 0)[0]]).filter(([, p]) => p[2] > 0); let best = 0, bd = 9; for (const [s, p] of way9) { const d = Math.abs(p[1] - y9); if (d < bd) { bd = d; best = s; } } return T.place(best, 0, h); }; if (bib) { const q = before(bibTop - 0.004, thick); F.frame(q, q[3][1] < 0 ? v3.mul(q[3], -1) : q[3], 0.022, hw + 0.0012, steel, false, Math.min(hw, Math.max(0.0115, hw * 0.3))); if (!F.far) F.button(before(bibTop - 0.027, 0.001), 0.0115, 0.0125, steel); continue; } const q = before(k === "harness" ? 1.135 : belt ? belt[0] + belt[1] + 0.014 + hw * 0.7 : yF + 0.035, thick + (k === "harness" ? over : 0)); F.frame(q, q[3], hw * 0.7, hw + 0.0012, steel, false); }
       if (k === "harness") for (const y of [1.21, 1.06]) { const T = F.taut([0, y, 0], [0, 1, 0], [-hw, 0, hw], body, SNUG); if (!T) continue; F.strapped(T, thick, up(B)); if (y > 1.1) { const q = T.place(0, 0, thick + over); F.frame(q, q[3], hw * 0.8, hw + 0.0015, steel); } }
      return;
    }
    
    if (k === "loops") { const skirt = w.kind === "skirt", [c] = g.hung ?? [], girt = C.girt(), thigh = !!w.pockets?.includes("cargo"); if (F.far || (skirt ? !c : w.kind !== "legs")) return; const y0 = !skirt && thigh ? 0.615 : Math.min(skirt ? c.y0 - 0.055 : fy(w.top) - 0.02, girt ? girt[0] - girt[1] - 0.03 : 9), [z0, z1] = thigh ? [0.05, -0.03] : [0.095, -0.04], deep = skirt ? y0 - c.y1 + 0.075 : 0.2, N = lo ? 9 : 24;
      for (const s of [1, -1]) { const Q = []; for (let k9 = 0; k9 <= N; k9++) { const t = (1 - Math.cos((Math.PI * k9) / N)) / 2, sag = Math.sin((Math.PI * k9) / N) ** 0.8, y = y0 - 0.035 * t - deep * sag, y9 = skirt ? Math.max(y, c.y1 + 0.008) : y, q = skirt ? F.hungSide(g.hung, s * mix(0.5, 1.2, t)).look(-0.03, 0.03, y9 - 0.03, y9 + 0.03)(0, y9) : S.seen(mix(z0, z1, t), y9, s > 0 ? "left" : "right", thigh); if (!q) continue; const n9 = v3.norm([q[1][0], 0, q[1][2]]), p = v3.add(q[0], v3.mul(n9, 0.003 + (skirt ? 0.008 : 0.014) * Math.sin(Math.PI * t))); Q.push([[p[0], y, p[2]], n9, skirt ? C.hangsBy(p[0], y, p[2], F.ride(q)) : F.ride(q)]); } if (Q.length < 5) continue; for (let r = 0; r < 2; r++) { const was = Q.map((q) => q[0]); for (let j = 1; j + 1 < Q.length; j++) Q[j][0] = v3.mix(was[j], v3.mix(was[j - 1], was[j + 1], 0.5), 0.5); } F.hung(Q, hw, 0.003, up({ ...plain, tone: w.strapTone ?? t2, print: 0 })); for (const q of [Q[0], Q.at(-1)]) F.frame([v3.add(q[0], v3.mul(q[1], 0.003)), q[1], q[2]], [0, 1, 0], 0.009, hw + 0.001, steel, false); }
      return;
    }
    if (k === "thigh") for (const e of [1, -1]) thighed(F, C, e, 0.66, hw, up(B), steel, thick);
  }
}

export function thighed(F, C, e, y, hw, o, steel, thick = 0.004) { const T = F.taut([e * 0.108, y, 0], [0, 1, 0], [-hw, 0, hw], (i) => C.legW[i] > 0.4 && C.std[i * 3] * e > 0 && C.armW[i] < 0.3, { K: F.far ? 10 : C.lo ? 14 : 26, stiff: 0.9 }); if (!T) return; F.strapped(T, thick, o); if (steel) { const q = T.place(0.02 * e, 0, thick); F.frame(q, q[3], hw * 0.7, hw + 0.0015, steel, false); } }

export const slungBy = (w) => (w.line === "slant" ? -0.24 : w.line === "slant left" ? 0.24 : 0);

export function belted(F, S, C, w, so, y, hw) {
  const { lo } = C, lean = C.held === false ? slungBy(w) : 0, cloth = !!w.tie && !["buckle", "none"].includes(w.tie),  over = cloth ? C.girt() : null, low = C.behind && over && Math.abs(over[0] - over[1] - y + hw) < 0.015 ? over[0] - y : -hw, leather = { tone: w.tone, matter: so.matter, cell: so.cell, flag: so.flag, tone2: w.tone }, n = F.far ? 2 : lo ? (cloth && hw > 0.02 ? 5 : 3) : Math.max(cloth ? 7 : 3, Math.ceil(hw / (cloth ? 0.0075 : 0.013)) + 1) | (cloth ? 1 : 0),  plate = C.held === false && so.matter === M.metal && !lo && !F.far ? 0.003 : 0, rows = Array.from({ length: n }, (_, r) => mix(low + plate, hw - plate, r / (n - 1))), T = F.taut([0, y, 0], [Math.sin(lean), Math.cos(lean), 0], plate ? [low, ...rows, hw] : rows, (i) => C.armW[i] < 0.4, { stiff: cloth ? 0.3 : C.soft && so.matter === M.cloth ?  0.1 : hw > 0.034 || C.held === false ? 0.5 : 0.95,  skirt: C.hers && !lean ? 0.004 : 0.16, sinks: cloth ? 0.003 : 0.004, swings: C.held === false, slung: lean !== 0 && !!C.goesIn, drop: w.edge === "coins" ? 0.024 : 0 }); if (!T) return null;
  if (w.edge === "coins" && C.held === false && !F.far) S.finish("coins", Array.from({ length: T.K + 1 }, (_, k) => { const [p, n, i] = T.place((k / T.K) * T.all, low, 0.003); return { p, n, i, in: [0, 1, 0] }; }), true, { ...leather, tone: w.edgeTone ?? w.tone });
   if (w.edge === "cord" && C.held === false && !F.far) { const turns = Math.round(T.all / 0.12), N = turns * (lo ? 4 : 10); for (const s of [1, -1]) S.band(Array.from({ length: N + 1 }, (_, k) => { const a = (2 * Math.PI * turns * k) / N, q = T.place((k / N) * T.all, s * 0.8 * hw * Math.sin(a), PULLED + 0.0015 + 0.001 * s * Math.cos(a)); q[6] = (p) => [p, q[1], q[2]]; return q; }), 0.0028, 0.0034, { ...leather, matter: M.metal, tone: w.edgeTone ?? w.tone }); }
  if (!cloth) { F.strapped(T, PULLED, leather); return T; }
  wound(F, T, hw, leather, w.tie === "obi" ? 0.5 : T.at((p) => -p[2] * 9 + Math.abs(p[0] - (C.girt() ? -0.1 : w.tie === "bow" ? 0 : 0.03))) / T.all); return T;
}

export function cinched(F, C, w, so, y, hw) {
  const { lo } = C, pleats = so.matter === M.cloth && w.close !== "buckles", o = { tone: w.tone, matter: so.matter, cell: so.cell, flag: so.flag, tone2: w.tone }, n = F.far ? 3 : lo ? 5 : Math.max(7, 2 * Math.ceil(hw / (pleats ? 0.014 : 0.03)) + 1), mid = Array.from({ length: n }, (_, r) => (hw - 0.009) * ((2 * r) / (n - 1) - 1)), T = F.taut([0, y, 0], [0, 1, 0], F.far ? mid : [-hw, ...mid, hw], (i) => C.armW[i] < 0.4, { stiff: 0.2, sinks: 0.003 }); if (!T) return null;
  if (pleats) { wound(F, T, hw, o, null); return T; }
  const every = lo ? 4 : 3, off = (k) => { const d = k % every; return Math.min(d, every - d) * T.step; }; F.strapped(T, PULLED, o, { seams: (k, wide) => Math.min(wide - 0.009, off(k) - 0.0032), fold: (k, r) => { const end = r === 0 || r === T.rows.length - 1, bone = off(k) === 0; return [end ? 0.0016 : bone ? 0.0022 : 0, end ? 1 : bone ? 1 : 0.86]; } }); return T;
}


export function fringed(F, S, o, ys, wide, falls) {
  for (const y of ys) { const T = F.taut([0, y, 0], [0, 1, 0], [-0.006, 0, 0.006], F.trunk, { stiff: 0.6 }); const row = T && Array.from({ length: T.K }, (_, k) => { let [p, n, i] = T.place((k / T.K) * T.all, 0, 0.004); if (falls) for (let left = falls(Math.atan2(p[0], p[2]), y); left > 1e-4; left -= 0.015) { [p, n, i] = S.onto(v3.add(p, [0, -Math.min(left, 0.015), 0]), i); p = v3.add(p, v3.mul(n, 0.004)); } return { p, n, i, in: [0, 1, 0] }; });  if (row?.every((q) => F.clad(q.i))) S.finish("fringe", row, true, { ...o, wide, over: true }); }
}


export function linked(F, S, C, w, y) {
  const broad = w.chain === "broad", o = { tone: w.closeTone ?? w.tone, matter: M.metal, flag: 0 }, T = F.taut([0, y, 0], [0, 1, 0], [-0.006, 0, 0.006], (i) => C.armW[i] < 0.4, { stiff: 0.95 }); if (!T) return; const  upon = (h) => { let on9 = null; return C.stands ? (...q) => (on9 ??= C.stands(h))(...q) : null; }, over = upon(y);
  const hung = []; for (let k = 0; k <= 24; k++) { const t = k / 24, q = S.seen(mix(broad ? -0.09 : -0.125, 0.135, t), y - 0.012 - 0.052 * 4 * t * (1 - t) * (1.25 - 0.5 * t), "front"); if (q) hung.push(F.on(q)); }
  
  
  function drape(run, lies, disc) {
    if (run.length < 2) return;
    const length = [0];
    for (let i = 1; i < run.length; i++)
      length.push(length[i - 1] + v3.len(v3.sub(run[i][0], run[i - 1][0])));
    const all = length.at(-1);
    let i = 0;
    F.links(u => {
      const a = u * all;
      while (i + 2 < length.length && length[i + 1] < a) i++;
      const p = run[i], q = run[i + 1], e = (a - length[i]) / (length[i + 1] - length[i] || 1);
      return [v3.mix(p[0], q[0], e), v3.norm(v3.mix(p[1], q[1], e)), (e < 0.5 ? p : q)[2], v3.norm(v3.sub(q[0], p[0]))];
    }, all, o, lies, broad, disc);
  }
  F.links((s) => T.place(s * T.all, 0, 0.0015), T.all, o, over, broad);
  if (hung.length > 8) drape(hung, over);
  if (broad) { const end = []; for (let k = 0; k <= 12; k++) { const q = S.seen(-0.09, y - 0.006 - 0.0125 * k, "front"); if (q) end.push(F.on(q)); } if (end.length > 8) drape(end, upon(y - 0.085), 0.015); }
}

function wound(F, T, hw, o, s0) {
  const many = Math.max(1.4, hw / 0.0125), from = (k) => { if (s0 === null) return 9; const d = Math.abs(k / T.K - s0); return Math.min(d, 1 - d) * T.all; };
  F.strapped(T, 0.0036, o, { seams: false, gather: (k) => mix(Math.min(1, 0.027 / hw), 1, smooth(0.008, 0.05, from(k))), fold: (k, r) => { const v = T.rows[r] / hw, c = Math.cos(v * many * 3.1416 + (0.9 * Math.sin((k / T.K) * 6.28319 * 2 + 1) + 0.5 * Math.sin((k / T.K) * 6.28319 * 5))), near = smooth(0.14, 0.02, from(k)); return [(0.0026 + 0.0008 * near) * (1 + c) * (Math.abs(v) === 1 ? 0.5 : 1), 1 - (0.24 + 0.15 * near) * (1 - c)]; } });
}

function laceRun(S, qs, r, pts, by, ao, idx) {
  const n0 = pts.length;
  qs.forEach((q, k) => {
    const d = v3.sub(qs[Math.min(qs.length - 1, k + 1)][0], qs[Math.max(0, k - 1)][0]), x = v3.norm(v3.cross(d, q[1]));
    for (const [e, h] of [[-1, -0.0012], [0, r * 0.8], [1, -0.0012]]) {
      pts.push(v3.add(q[0], v3.add(v3.mul(x, e * r), v3.mul(q[1], h))));
      by.push(q[2]); ao.push(e ? 0.6 : 1);
    }
  });
  for (const i of S.grid(qs.length, 3)) idx.push(n0 + i);
}

export function tied(F, S, o, { at, side, big = 0, tall = 0.034, long = 0, wide, out, droop = 0, size = 1, hangs, off = 0, round = null, cord = 0, tip = null }) {
  if (round) { const T = F.taut([0, at[1], 0], [0, 1, 0], F.far ? [-round, round] : [-round, 0, round], (i) => round > 0 && F.trunk(i), { stiff: 0.6 }); if (T) wound(F, T, round, o, T.at((p) => (side === "back" ? p[2] : -p[2]) * 9 + Math.abs(p[0] - at[0])) / T.all); }
  const q = S.seen(at[0], at[1], side); if (!q) return; const p = F.on(q); if (long > 0) { for (const s of [-1, 1]) F.end([at[0], at[1] - 0.008], side, s, long * (s < 0 ? cord ? 0.9 : 0.79 : 1), cord || wide, out, o, hangs, off, cord && tip ? { tone: tip, matter: M.metal, flag: 0 } : null); } if (big) for (const s of [1, -1]) F.loop(p, at, side, s, big, tall, o, droop, cord); F.knot(p, size, o);
}



const BUCKLES = [["plate", /\b(?:utility|tactical|duty|police|work|web|webbing|driver|cargo|suit)\b/i], ["oval", /\b(?:gun|holster|western|cowboy|cowgirl|rodeo|ranch|title|champion\w*|prize)\b/i], ["square", /\b(?:sword|pirate|captain|corsair|knight)\b/i]], BRASS = [196, 170, 90], STEEL = [172, 176, 184];

function looped(F, T, hw, thick, on, at) { for (const s of at) {  const e = T.place(s, 0, 0), [p, q] = [-hw, hw].map((v) => T.place(s, v, thick + 0.0004 + T.sunk)[0]), n = v3.norm(v3.cross(e[3], v3.sub(q, p))); F.plate([v3.mul(v3.add(p, q), 0.5), v3.dot(n, e[1]) < 0 ? v3.mul(n, -1) : n, e[2]], e[3], 0.0056, hw + 0.005, 0.0026, on, -0.004, true, 0.3); } }
export function buckled(F, C, w, T, hw, thick = PULLED, on = null, worn = []) {
  const { lo } = C, big = w.buckle ?? 1, kind = w.matter === "metal" ? "clasp" : BUCKLES.find(([, said]) => said.test(w.name ?? ""))?.[0] ?? (w.matter === "cloth" ? "plate" : "frame"), black = Math.max(...w.tone) < 64 && Math.max(...w.tone) - Math.min(...w.tone) < 24, other = worn.filter((v) => v !== w && v.kind !== "belt" && v.close && v.close !== "none").map((v) => v.closeTone ?? v.trim ?? BRASS).find(metalTone), leather = { tone: w.strapTone ?? w.tone, matter: M[w.matter] ?? M.leather, cell: 106, flag: 0 }, gold = { tone: w.closeTone ?? w.trim ?? (kind === "clasp" ? w.tone : other ?? (black ? STEEL : BRASS)), matter: M.metal, flag: 0 };
  
  if (on && !lo && kind !== "clasp") { const ahead = (s) => s + Math.sign(T.place(s + 0.01, 0, 0)[0][2] - T.place(s, 0, 0)[0][2]) * 0.05; looped(F, T, hw, thick, on, on.legs ? [-0.09, 0.09, T.all / 2 - 0.1, T.all / 2, T.all / 2 + 0.1] : [ahead(T.at((p) => p[0])), ahead(T.at((p) => -p[0]))]); }
  if (!(big > 0)) return;
  if ((kind === "oval" || kind === "clasp") && hw <= 0.045) { const q = T.place(0, 0, thick + 0.001 + T.sunk), [a, b] = kind === "oval" ? [0.0235 * big, Math.max(hw * 0.98, 0.017 * big)] : [Math.max(0.013, hw * 0.98), Math.max(0.013, hw * 0.98)]; F.plate(q, q[3], a, b, 0.0042, gold, 0, false, 2); if (!lo) F.plate([v3.add(q[0], v3.mul(q[1], 0.0042)), q[1], q[2]], q[3], a * 0.7, b * 0.66, 0.0016, { ...gold, tone: gold.tone.map((v) => v * 0.8) }, 0, false, 2); return; }
  
  if (hw > 0.045) { for (const e of w.close === "buckles" ? (F.far ? [0] : [-0.62, 0, 0.62]) : [0]) { const R = { ...T, place: (s, v, h) => T.place(s, e * hw + v, h) }, q = R.place(0, 0, thick + 0.003), a = 0.0135 * big, b = 0.0118 * big; if (!F.far) F.tongue(R, -0.07, 0.078, 0.0096 * big, thick + 0.0008, { ...leather, tone2: leather.tone }, 2, 0.085); F.frame(q, q[3], a, b, gold); } return; }
  if (kind === "plate") { const a = 0.0215 * big, q = T.place(0, 0, thick + 0.001 + T.sunk); if (!F.far) F.tongue(T, 0, a + 0.05, hw * 0.94, thick, { ...leather, tone2: leather.tone }); F.plate(q, q[3], a, Math.max(hw + 0.0012, 0.0165 * big), 0.0038, gold, 0, false, 0.24); if (!lo) { const e = T.place(a * 0.62, 0, thick + 0.0048 + T.sunk); F.plate(e, e[3], 0.0026, hw * 0.78, 0.0013, { ...gold, tone: gold.tone.map((v) => v * 0.55) }); } return; }
  const a = (kind === "square" ? 0.021 : 0.0165) * big, b = Math.max(hw + 0.003, (kind === "square" ? 0.02 : 0.0165) * big), q = T.place(0, 0, thick + 0.001 +  T.sunk); if (!F.far) F.tongue(T, -a, a + 0.085, hw * 0.94, thick, { ...leather, tone2: leather.tone }, 3, 2 * a); if (!lo) { const e = T.place(a + 0.042, 0, thick + 0.002); F.plate(e, e[3], 0.0052, hw + 0.0022, 0.0035, leather); } F.frame(q, q[3], a, b, gold);
}

export function studded(F, w, T, hw, thick = 0.0048) {
  if (F.far) return; const r = Math.min(0.0062, hw * 0.3), rows = hw > 0.013 ? [-0.5, 0.5] : [0], bare = !w.tie || w.tie === "buckle" ? 0.021 * (w.buckle ?? 1) + 0.012 : 0, n = Math.max(3, Math.round((T.all - 2 * bare) / 0.023)), K = 6, pts = [], by = [], idx = [], ao = [];
  for (let j = 0; j < n; j++) for (const v of rows) { const q = T.place(bare + ((T.all - 2 * bare) * (j + 0.5)) / n, v * hw, thick), x = q[3], y = v3.cross(q[1], x), b = pts.length, put = (a, k, h, sh) => { pts.push(v3.add(q[0], v3.add(v3.add(v3.mul(x, Math.cos(a) * r * k), v3.mul(y, Math.sin(a) * r * k)), v3.mul(q[1], h)))); by.push(q[2]); ao.push(sh); }; for (const [k, h, sh] of [[1, -0.0006, 0.5], [0.72, r * 0.62, 1]]) for (let e = 0; e < K; e++) put((e / K) * 6.28319, k, h, sh); put(0, 0, r * 0.8, 1); for (let e = 0; e < K; e++) { const f = (e + 1) % K; idx.push(b + e, b + f, b + K + f, b + e, b + K + f, b + K + e, b + K + e, b + K + f, b + 2 * K); } }
  F.net(pts, by, idx, { tone: w.edgeTone ?? w.closeTone ?? [196, 198, 206], matter: M.metal, flag: 0, ao, edge: pts.map(() => 0) });
}

export function warmed(F, C, w, so) {
  const { lo, std, legW, NP } = C, hw = w.wideBand / 2, y0 = 0.107, n = F.far ? 3 : lo ? 8 : 20, rows = Array.from({ length: n + 1 }, (_, r) => hw * ((2 * r) / n - 1)), many = w.wideBand / 0.052,  ribs = !lo && so.matter === M.knit;
  for (const e of [1, -1]) {
    const c = [0, 0, 0]; let m = 0; for (let i = 0; i < NP; i++) if (legW[i] > 0.4 && std[i * 3] * e > 0 && Math.abs(std[i * 3 + 1] - y0 - hw) < 0.06) { m++; c[0] += std[i * 3]; c[2] += std[i * 3 + 2]; } if (!m) continue;
    const T = F.taut([c[0] / m, y0 + hw, c[2] / m], [0, 1, 0], rows, (i) => legW[i] > 0.4 && std[i * 3] * e > 0, { K: F.far ? 10 : lo ? 16 : 48, stiff: 0 }); if (!T) continue;
    F.strapped(T, 0.005, { tone: w.tone, tone2: w.tone, matter: so.matter, cell: ribs ? 0 : so.cell, flag: so.flag }, { seams: false, fold: (k, r) => { const v = rows[r] / hw, a = (k / T.K) * 6.28319, loose = smooth(0.9, 0.66, Math.abs(v)), f = Math.cos(3.14159 * ((v + 1) * many + 0.55 * Math.sin(a + e) + 0.35 * Math.sin(2 * a + 2 * e))); const rib = ribs && k % 2; return [w.fit * loose * (0.004 + 0.0065 * (1 + f) * (1.15 - 0.35 * v)) + (rib ? 0 : 0.0012), (1 - 0.22 * loose * (1 - f)) * (rib ? 0.72 : 1)]; } });
  }
}

export function booted(F, C, w, y1) {
  if (F.far) return; const { lo, std, legW } = C, hw = 0.009, leather = { tone: w.strapTone ?? w.tone, tone2: w.strapTone ?? w.tone, matter: M.leather, cell: 106, flag: 0 }, steel = { tone: w.closeTone ?? w.trim ?? [172, 176, 184], matter: M.metal, flag: 0 }, y0 = 0.168, n = Math.max(1, Math.min(6, Math.round((y1 - 0.03 - y0) / 0.052) + 1));
  for (const e of [1, -1]) for (let j = 0; j < n; j++) { const y = n > 1 ? mix(y0, y1 - 0.03, j / (n - 1)) : y0, c = [0, 0, 0]; let m = 0; for (let i = 0; i < C.NP; i++) if (legW[i] > 0.4 && std[i * 3] * e > 0 && Math.abs(std[i * 3 + 1] - y) < 0.03) { m++; c[0] += std[i * 3]; c[2] += std[i * 3 + 2]; } if (!m) continue; const T = F.taut([c[0] / m, y, c[2] / m], [0, 1, 0], [-hw, 0, hw], (i) => legW[i] > 0.4 && std[i * 3] * e > 0, { K: lo ? 14 : 24, stiff: 0.9 }); if (!T) continue;  const at9 = T.place; T.place = (...q) => { const [p, n, ...on] = at9(...q); return [p, v3.norm([n[0], 0, n[2]]), ...on]; }; let on9 = null; const  over = C.stands ? (...q) => (on9 ??= C.stands(y, true))(...q) : null, s = T.at((p) => -e * p[0] - 0.5 * p[2]), q = T.place(s, 0, 0.0034); F.strapped(T, 0.0034, leather, { over }); F.frame(q, q[3], 0.0115, 0.0125, { ...steel, lies: over && F.laidOn(over, [[T.place(s, 0, 0), 0, 0.0115, 0.0125]]) }, !lo); }
}

export function pouched(F, C, w, T, hw, taken, thick = PULLED) {
  const leather = { tone: w.pocketTone ?? w.tone, matter: M[w.matter] ?? M.leather, cell: 106, flag: 0 }, snap = { tone: w.closeTone ?? w.trim ?? [172, 150, 90], matter: M.metal, flag: 0 }, spots = [-0.11, 0.135, -0.185, 0.21, -0.28, 0.29, -0.36, 0.37]; let many = (w.pockets ?? []).length;
  for (const s of spots) { if (!many) return; const q = T.place(s, -0.012, thick); if (taken.some((p) => Math.hypot(p[0] - q[0][0], p[2] - q[0][2]) < 0.075)) continue; many--; const n = v3.norm([q[1][0], 0, q[1][2]]), on = [q[0], n, q[2]], way = [0, 1, 0], d = 0.026; F.plate(on, way, 0.034, 0.027, d, leather, 0, true); F.plate([v3.add(q[0], [0, 0.018, 0]), n, q[2]], way, 0.018, 0.0285, d + 0.0032, leather, 0, true); const p = [v3.add(v3.add(q[0], [0, 0.006, 0]), v3.mul(n, d + 0.0032)), n, q[2]]; F.button(p, 0.0058, 0.003, snap); }
}

;$run.rule=2;$module("avatar/fastened.js",$m,{});
