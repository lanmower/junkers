import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./cloth.js";$run.rule=3;



import { armhole } from "./armhole.js";
const laps = (n, f, k = 1) => { for (let i = 0; i < n; i += k) f(i); }; function turned(T, tri, uv, rx, ry, cw, bx, by) { for (let f = 0; f < T; f += 3) { const i0 = tri[f], i1 = tri[f + 1], i2 = tri[f + 2], ax = uv[i0 * 2], ay = uv[i0 * 2 + 1], px = uv[i1 * 2], py = uv[i1 * 2 + 1], qx = uv[i2 * 2], qy = uv[i2 * 2 + 1], w0 = cw[f], w1 = cw[f + 1], w2 = cw[f + 2], r0 = rx[f], r1 = rx[f + 1], s1 = ry[f + 1], r2 = rx[f + 2], s2 = ry[f + 2], u0 = px - ax, v0 = py - ay, u1 = qx - px, v1 = qy - py, u2 = ax - qx, v2 = ay - qy; let c = w0 * (r0 * u0) + w1 * (r1 * u1 + s1 * v1) + w2 * (r2 * u2 + s2 * v2), s = w0 * (r0 * v0) + w1 * (r1 * v1 - s1 * u1) + w2 * (r2 * v2 - s2 * u2); const l = Math.sqrt(c * c + s * s) || 1; c /= l; s /= l; const x0 = w0 * c * r0, y0 = w0 * s * r0, x1 = w1 * (c * r1 - s * s1), y1 = w1 * (s * r1 + c * s1), x2 = w2 * (c * r2 - s * s2), y2 = w2 * (s * r2 + c * s2); bx[i0] += x2 - x0; by[i0] += y2 - y0; bx[i1] += x0 - x1; by[i1] += y0 - y1; bx[i2] += x1 - x2; by[i2] += y1 - y2; } }
function solved(p, { c, a, b, at0 }, from, order, patch, bx, by, W, uv, deg, len, to, we) { b.fill(0); for (let q = from[p]; q < from[p + 1]; q++) { const i = order[q], r = patch[i] - at0; let x = bx[i] - W[i] * uv[i * 2], y = by[i] - W[i] * uv[i * 2 + 1]; for (let k = deg[i], e = k + len[i]; k < e; k++) { const j = to[k] * 2; x += we[k] * uv[j]; y += we[k] * uv[j + 1]; } b[r * 2] += x; b[r * 2 + 1] += y; }
  for (let e = 0; e < 2; e++) { for (let r = 0; r < c; r++) { let v = b[r * 2 + e]; for (let k = 0; k < r; k++) v -= a[r * c + k] * b[k * 2 + e]; b[r * 2 + e] = v / a[r * c + r]; } for (let r = c - 1; r >= 0; r--) { let v = b[r * 2 + e]; for (let k = r + 1; k < c; k++) v -= a[k * c + r] * b[k * 2 + e]; b[r * 2 + e] = v / a[r * c + r]; } } for (let q = from[p]; q < from[p + 1]; q++) { const i = order[q], r = patch[i] - at0; uv[i * 2] += 1.5 * b[r * 2]; uv[i * 2 + 1] += 1.5 * b[r * 2 + 1]; } }
function eased(m, order, bx, by, W, uv, deg, len, to, we, om) { for (let q = 0; q < m; q++) { const i = order[q]; let x = bx[i], y = by[i]; for (let k = deg[i], e = k + len[i]; k < e; k++) { const j = to[k] * 2, w = we[k]; x += w * uv[j]; y += w * uv[j + 1]; } uv[i * 2] += om * (x / W[i] - uv[i * 2]); uv[i * 2 + 1] += om * (y / W[i] - uv[i * 2 + 1]); } }
function patched(from, order, deg, len, to, we, patch, row = [], sys = []) { for (let p = 0; p + 1 < from.length; p++) { let c = 0; const at0 = row.length; for (let q = from[p]; q < from[p + 1]; q++) { const s = order[q]; if (patch[s] >= 0) continue; const l = [s]; patch[s] = row.length; for (let h = 0; h < l.length && l.length < 36; h++) for (let k = deg[l[h]], e = k + len[l[h]]; k < e && l.length < 36; k++) if (patch[to[k]] < 0) { patch[to[k]] = row.length; l.push(to[k]); } row.push(c++); } const a = new Float64Array(c * c); if (c > 1) { for (let q = from[p]; q < from[p + 1]; q++) { const i = order[q], r = row[patch[i]]; for (let k = deg[i], e = k + len[i]; k < e; k++) { const r2 = row[patch[to[k]]]; if (r2 !== r) { a[r * c + r] += we[k]; a[r * c + r2] -= we[k]; } } } for (let r = 0; r < c; r++) a[r * c + r] += 1e-3; for (let k = 0; k < c; k++) { let d = a[k * c + k]; for (let e = 0; e < k; e++) d -= a[k * c + e] * a[k * c + e]; d = Math.sqrt(Math.max(1e-9, d)); a[k * c + k] = d; for (let r = k + 1; r < c; r++) { let v = a[r * c + k]; for (let e = 0; e < k; e++) v -= a[r * c + e] * a[k * c + e]; a[r * c + k] = v / d; } } } sys.push({ c, a, b: new Float64Array(c * 2), at0 }); } return sys; }

function grained(from, order, uv, guide, sets) { for (let p = 0; p + 1 < from.length; p++) { let mx = 0, my = 0, gx = 0, gy = 0, a = 0, b = 0; const c = from[p + 1] - from[p]; for (let q = from[p]; q < from[p + 1]; q++) { const i = order[q] * 2; mx += uv[i] / c; my += uv[i + 1] / c; gx += guide[i] / c; gy += guide[i + 1] / c; } for (let q = from[p]; q < from[p + 1]; q++) { const i = order[q] * 2, x = uv[i] - mx, y = uv[i + 1] - my, u = guide[i] - gx, v = guide[i + 1] - gy; a += x * u + y * v; b += x * v - y * u; } const l = Math.sqrt(a * a + b * b) || 1; a /= l; b /= l; if (!sets) { gx = mx; gy = my; } for (let q = from[p]; q < from[p + 1]; q++) { const i = order[q] * 2, x = uv[i] - mx, y = uv[i + 1] - my; uv[i] = gx + a * x - b * y; uv[i + 1] = gy + b * x + a * y; } } }

function level(ties, part, panels, uv, n) { const up = new Float32Array(panels), off = new Float32Array(panels), many = new Uint16Array(panels); for (let it = 0; it < 16; it++) { off.fill(0); many.fill(0); laps(ties.length, (k) => { const i = ties[k], j = ties[k + 1], p = part[i], q = part[j], d = uv[j * 2 + 1] + up[q] - uv[i * 2 + 1] - up[p]; if (p === q) return; off[p] += d; off[q] -= d; many[p]++; many[q]++; }, 2); for (let p = 0; p < panels; p++) if (many[p]) up[p] += (0.6 * off[p]) / many[p]; } laps(n, (i) => { if (part[i] >= 0) uv[i * 2 + 1] += up[part[i]]; }); }
const pushed = (uv, was, m) => { for (let k = 0; k < m; k++) { const d = uv[k] - was[k]; was[k] = uv[k]; uv[k] += 0.86 * d; } };



export function flat(n, tri, side, guide, rounds, hold, ties = []) {
  const T = tri.length, uv = Float32Array.from(guide), rx = new Float32Array(T), ry = new Float32Array(T), cw = new Float32Array(T), deg = new Uint32Array(n + 1);
  
  laps(T, (f) => { const a = Math.max(1e-5, side[f]), b = Math.max(1e-5, side[f + 1]), c = Math.max(1e-5, side[f + 2]), x = (a * a + c * c - b * b) / (2 * a), y = Math.sqrt(Math.max(1e-10, c * c - x * x)), A2 = 2 * a * y; rx[f] = a; rx[f + 1] = x - a; ry[f + 1] = y; rx[f + 2] = -x; ry[f + 2] = -y; cw[f] = Math.min(6, Math.max(0.05, (b * b + c * c - a * a) / A2)); cw[f + 1] = Math.min(6, Math.max(0.05, (c * c + a * a - b * b) / A2)); cw[f + 2] = Math.min(6, Math.max(0.05, (a * a + b * b - c * c) / A2)); }, 3);
  
  for (let i = 0; i < T; i++) deg[tri[i] + 1] += 2; for (let i = 0; i < n; i++) deg[i + 1] += deg[i]; const to = new Uint32Array(T * 2), we = new Float32Array(T * 2), len = new Uint16Array(n), W = new Float32Array(n), nb = (i, j, w) => { const o = deg[i], e = o + len[i]; W[i] += w; for (let k = o; k < e; k++) if (to[k] === j) { we[k] += w; return; } to[e] = j; we[e] = w; len[i]++; };
  laps(T, (f) => { for (let k = 0; k < 3; k++) { const i = tri[f + k], j = tri[k === 2 ? f : f + k + 1], w = cw[f + k]; nb(i, j, w); nb(j, i, w); } }, 3);
  const part = new Int32Array(n).fill(-1), order = new Uint32Array(n), from = [0]; let m = 0; laps(n, (s) => { if (part[s] >= 0 || !len[s]) return; const id = from.length - 1; let h = m; part[s] = id; order[m++] = s; for (; h < m; h++) for (let k = deg[order[h]], e = k + len[order[h]]; k < e; k++) if (part[to[k]] < 0) { part[to[k]] = id; order[m++] = to[k]; } from.push(m); });
  
  const patch = new Int32Array(n).fill(-1), sys = patched(from, order, deg, len, to, we, patch);
  const bx = new Float32Array(n), by = new Float32Array(n), was = new Float32Array(n * 2);
  for (let it = 0; it < rounds; it++) { if (it >= hold && it % 2 === 0) { if (it > hold + 1 && it < rounds - 4) pushed(uv, was, n * 2); else was.set(uv); }
    
    if (ties.length && it % 4 === 0 && it < rounds - 4) { grained(from, order, uv, guide, false); level(ties, part, from.length - 1, uv, n); }
    
    if (it === 0 || (it >= hold && (it - hold) % 2 === 0)) { bx.fill(0); by.fill(0); turned(T, tri, uv, rx, ry, cw, bx, by); }
    if (it % 3 === 0 && rounds > 8) for (let p = 0; p < sys.length; p++) if (sys[p].c > 1) solved(p, sys[p], from, order, patch, bx, by, W, uv, deg, len, to, we);
    eased(m, order, bx, by, W, uv, deg, len, to, we, it % 3 === 2 ? 1 : 1.35); laps(ties.length, (k) => { const i = ties[k] * 2 + 1, j = ties[k + 1] * 2 + 1; const ease = 0.15 * (uv[j] - uv[i]); uv[i] += ease; uv[j] -= ease; }, 2);
  }
  if (!ties.length) grained(from, order, uv, guide, true);
  return uv;
}
export function sides(tri, X) { const out = new Float32Array(tri.length); for (let c = 0; c < tri.length; c++) { const a = tri[c] * 3, b = tri[c % 3 === 2 ? c - 2 : c + 1] * 3, x = X[a] - X[b], y = X[a + 1] - X[b + 1], z = X[a + 2] - X[b + 2]; out[c] = Math.sqrt(x * x + y * y + z * z); } return out; }

export function flatNet(X, idx, guide, panels = 1, panel = null, rounds = 80) {
  const nv = X.length / 3, ids = new Int32Array(nv * panels).fill(-1), tri = new Uint32Array(idx.length), V = []; laps(idx.length, (c) => { const key = idx[c] + (panel ? panel((c / 3) | 0) : 0) * nv; let i = ids[key]; if (i < 0) { i = ids[key] = V.length; V.push(idx[c]); } tri[c] = i; });
  const G = new Float32Array(V.length * 2), side = new Float32Array(idx.length); V.forEach((v, i) => { const g = guide(v); G[i * 2] = g[0]; G[i * 2 + 1] = g[1]; }); for (let c = 0; c < idx.length; c++) { const a = idx[c] * 3, b = idx[c % 3 === 2 ? c - 2 : c + 1] * 3; side[c] = Math.hypot(X[a] - X[b], X[a + 1] - X[b + 1], X[a + 2] - X[b + 2]); }
  const uv = flat(V.length, tri, side, G, rounds, 10), out = new Float32Array(idx.length * 2); for (let c = 0; c < idx.length; c++) { out[c * 2] = uv[tri[c] * 2]; out[c * 2 + 1] = uv[tri[c] * 2 + 1]; } return out;
}


export function seamed(Q, nq, side, sides, cut) {
  const ties = [], up = new Int32Array(nq * 4), find = (i) => { while (up[i] !== i) { up[i] = up[up[i]]; i = up[i]; } return i; }, first = new Int32Array(sides).fill(-1); for (let i = 0; i < nq * 4; i++) up[i] = i;
  laps(nq, (f) => { for (let k = 0; k < 4; k++) { const c = f * 4 + k, d = f * 4 + ((k + 1) & 3);  if (Q[c] === Q[d]) { up[find(c)] = find(d); continue; } const e = side(f, k), o = first[e]; if (o < 0) { first[e] = c; continue; } const g = o >> 2, od = (g << 2) + ((o + 1) & 3); const same = Q[o] === Q[c]; if (cut(f, g, Q[c], Q[d])) { ties.push(c, same ? o : od, d, same ? od : o); continue; } up[find(c)] = find(same ? o : od); up[find(d)] = find(same ? od : o); } });
  const id = new Int32Array(nq * 4), no = new Int32Array(nq * 4).fill(-1); let n = 0; for (let i = 0; i < nq * 4; i++) { const r = find(i); if (no[r] < 0) no[r] = n++; id[i] = no[r]; } return { id, n, ties };
}

export function armsDown(sk, BI, apart = 0) {
  const M = []; ["left", "right"].forEach((side, k) => { const s = k ? -1 : 1; if (apart) { const c = Math.cos(apart), q = Math.sin(apart) * s, J = sk.J[BI[side + "UpperLeg"]]; M[BI[side + "UpperLeg"]] = M[BI[side + "LowerLeg"]] = [J, J, (x, y, z) => [x * c - y * q, x * q + y * c, z]]; } const J = sk.J[BI[side + "UpperArm"]], E = sk.J[BI[side + "LowerArm"]], turn = (fore) => { const c = Math.cos(0.576), q = Math.sin(0.576) * s, d = Math.cos(fore), e = Math.sin(fore); return (x, y, z) => { const a = x * c + y * q, b = -x * q + y * c; return [a, b * d + z * e, -b * e + z * d]; }; }, up = turn(-0.108), low = turn(0.385), e1 = up(E[0] - J[0], E[1] - J[1], E[2] - J[2]), E1 = [J[0] + e1[0], J[1] + e1[1], J[2] + e1[2]];
    M[BI[side + "UpperArm"]] = [J, J, up]; for (const b in BI) if (b.startsWith(side) && !/UpperArm|Leg|Foot/.test(b)) M[BI[b]] = [E, E1, low]; });
  return (x, y, z, bn, ws, at, o) => { let X = 0, Y = 0, Z = 0; for (let k = 0; k < 4; k++) { const w = ws[at + k]; if (!w) continue; const m = M[bn[at + k]]; if (!m) { X += w * x; Y += w * y; Z += w * z; } else { const p = m[2](x - m[0][0], y - m[0][1], z - m[0][2]); X += w * (m[1][0] + p[0]); Y += w * (m[1][1] + p[1]); Z += w * (m[1][2] + p[2]); } } o[0] = X; o[1] = Y; o[2] = Z; return o; };
}



export function panelOf(kind, x, y, z, arm, leg) {
  const s = x < 0 ? 1 : 0, mid = y > 1.3 ? -0.005 : -0.012, back = z < mid;
  if (arm > 0.5 && armhole(x, y) > 0) return 10 + s;
  if (kind === "legs" || (leg > 0.5 && y < 0.78)) return 20 + s + (back ? 2 : 0);
  if (y > 1.45 && Math.hypot(x, z + 0.006) < 0.07) return back ? 3 : 2;
  return back ? 1 : 0;
}

;$run.rule=2;$module("avatar/cloth.js",$m,{});
