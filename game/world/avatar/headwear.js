import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./headwear.js";$run.rule=3;

import { clamp, mix, smooth, v3 } from "./person.js";
import { by as turnedBy, formOf, roomOf, turnRows } from "./forms.js";
import { GRID, limit, readAt, roundAt, scalp, skull, wayOf } from "./hats.js";
import { frameAt, MID } from "./tresses.js";

const root = (x, y, z) => Math.sqrt(x * x + y * y + z * z);
const WAYS = 72, HALF = WAYS / 2, FROM = 1.46, STEP = 0.005, ROWS = 70, AXIS = 0.01, TAU = 2 * Math.PI, NONE = 9, NEAR = 0.05, TOP = 1.697, SKIN = 0.0025;
const rowOf = (y) => Math.floor((y - FROM) / STEP), heightOf = (i) => FROM + (i + 0.5) * STEP, wayAt = (x, z) => Math.floor((Math.atan2(x, z - AXIS) / TAU + 1) * WAYS) % WAYS;

let sides = null;
function headAt() {
  if (sides) return sides; sides = new Float32Array(WAYS * ROWS);
  for (let i = 0; i < ROWS; i++) { const y = heightOf(i) - 1.6;
    for (let a = 0; a < WAYS; a++) { const v = ((a + 0.5) / WAYS) * TAU, s = Math.sin(v), c = Math.cos(v); let lo = 0, hi = 0.15; for (let it = 0; it < 14; it++) { const r = (lo + hi) / 2, x = r * s, z = AXIS + r * c + 0.005, d = root(x, y, z); if (d < skull(x, y, z, d) - SKIN) lo = r; else hi = r; } sides[a * ROWS + i] = lo; } }
  return sides;
}

const round = (L, x, z) => { const u = (Math.atan2(x, z - AXIS) / TAU + 1) * WAYS - 0.5, k = Math.floor(u); return mix(L[(k + WAYS) % WAYS], L[(k + 1) % WAYS], u - k); };
const sideAt = (x, y, z, H = headAt()) => { const i = clamp((y - FROM) / STEP - 0.5, 0, ROWS - 1.001), k = Math.floor(i), u = (Math.atan2(x, z - AXIS) / TAU + 1) * WAYS - 0.5, w = Math.floor(u), at = (a) => { const o = ((a + WAYS) % WAYS) * ROWS + k; return mix(H[o], H[o + 1], i - k); }; return mix(at(w), at(w + 1), u - w); };

export function headSides(p, faces, [cx, cy, cz]) {
  const S = new Float32Array(WAYS * ROWS), far = (a, b) => root(p[a] - p[b], p[a + 1] - p[b + 1], p[a + 2] - p[b + 2]);
  for (let f = 0; f < faces.length; f += 3) { const a = faces[f] * 3, b = faces[f + 1] * 3, c = faces[f + 2] * 3; if (Math.max(p[a + 1], p[b + 1], p[c + 1]) + cy < 1.57) continue; const n = Math.ceil(Math.max(far(a, b), far(b, c), far(c, a)) / 0.004) || 1;
    for (let i = 0; i <= n; i++) for (let j = 0; i + j <= n; j++) { const u = i / n, v = j / n, w = 1 - u - v, x = u * p[a] + v * p[b] + w * p[c] + cx, k = rowOf(u * p[a + 1] + v * p[b + 1] + w * p[c + 1] + cy), z = u * p[a + 2] + v * p[b + 2] + w * p[c + 2] + cz; if (k < 0 || k >= ROWS) continue; const o = wayAt(x, z) * ROWS + k, r = root(x, z - AXIS, 0); if (r > S[o]) S[o] = r; } }
  return S;
}

function even(L, wide = 3, soft = 2) {
  let D = Float32Array.from(L); if (!D.some((v) => v !== NONE)) return null;
  for (let gaps = true; gaps; ) { gaps = false; const was = D.slice(); for (let a = 0; a < WAYS; a++) if (was[a] === NONE) { const l = [was[(a + WAYS - 1) % WAYS], was[(a + 1) % WAYS]].filter((v) => v !== NONE); if (l.length) D[a] = l.reduce((s, v) => s + v, 0) / l.length; else gaps = true; } }
  D = D.map((_, a) => { const l = []; for (let i = -wide; i <= wide; i++) l.push(D[(a + i + WAYS) % WAYS]); return l.sort((x, y) => x - y)[wide]; });
  for (let it = 0; it < soft; it++) D = D.map((v, a) => (D[(a + WAYS - 1) % WAYS] + 2 * v + D[(a + 1) % WAYS]) / 4); return D;
}

const NIGH = 0.007;
function line(L) {
  const T = Array.from({ length: WAYS }, (_, a) => { const v = ((a + 0.5) / WAYS) * TAU, t = [1]; for (let k = 1; k < 6; k++) t.push(Math.cos(k * v), Math.sin(k * v)); return t; }), on = new Uint8Array(WAYS); let w = null; for (let a = 0; a < WAYS; a++) on[a] = +(L[a] !== NONE);
  const at = (a) => T[a].reduce((s, t, k) => s + t * w[k], 0); for (let pass = 0, off = 0.02; pass < 4; pass++, off = Math.max(0.008, off * 0.7)) {
    if (w) for (let a = 0; a < WAYS; a++) on[a] = +(L[a] !== NONE && Math.abs(L[a] - at(a)) < off); const M = T[0].map((_, i) => [...T[0].map((_, j) => { let s = i === j ? 0.02 * (i ? Math.ceil(i / 2) ** 2 : 0) : 0; for (let a = 0; a < WAYS; a++) if (on[a]) s += T[a][i] * T[a][j]; return s; }), (() => { let s = 0; for (let a = 0; a < WAYS; a++) if (on[a]) s += T[a][i] * L[a]; return s; })()]), n = M.length;
    if (!(M[0][0] > WAYS / 4)) break; for (let i = 0; i < n; i++) { const p = M[i][i] || 1e-9; for (let j = i; j <= n; j++) M[i][j] /= p; for (let k = 0; k < n; k++) if (k !== i) { const f = M[k][i]; if (f) for (let j = i; j <= n; j++) M[k][j] -= f * M[i][j]; } } w = M.map((m) => m[n]); }
  const own = even(L, 2, 2); return w ? own.map((v, a) => clamp(v, at(a) - NIGH, at(a) + NIGH)) : own;
}

export function wallsOf(places, reach = NEAR) {
  const H = headAt(), F = new Float32Array(WAYS * ROWS).fill(NONE), over = new Float32Array(GRID).fill(NONE), from = rowOf(1.5), to = rowOf(1.66), up = rowOf(1.72);
  for (let i = 0; i + 2 < places.length; i += 3) { const x = places[i], y = places[i + 1], z = places[i + 2], k = rowOf(y); if (y > 1.6) { const d = root(x, y - 1.6, z + 0.005); if (y - 1.6 > 0.82 * d && d < 0.5) { const o = wayOf(x, y - 1.6, z + 0.005, d), v = d - scalp(x, y - 1.6, z + 0.005, d); if (v < over[o]) over[o] = v; } } if (k < 0 || k >= ROWS) continue; const o = wayAt(x, z) * ROWS + k, r = root(x, z - AXIS, 0); if (r > H[o] - 0.012 && r < F[o]) F[o] = r; }
  const low = new Float32Array(WAYS).fill(NONE), wall = low.slice(); let has = 0;
  for (let a = 0; a < WAYS; a++) { const most = H[a * ROWS + rowOf(1.64)] + reach, near = (k) => F[a * ROWS + k] < Math.max(most, H[a * ROWS + k] + reach); let at = -1; for (let k = to + 4; k >= from; k--) if (near(k)) at = k;  else if (at >= 0 ? at - k > 12 : k < to - 5) break; if (at < 0) continue; has++; low[a] = heightOf(at);
    const l = []; for (let k = at + 2; k < Math.min(at + 11, up); k++) if (near(k)) l.push(F[a * ROWS + k]); if (l.length) wall[a] = l.sort((p, q) => p - q)[l.length >> 1]; }
  if (has < WAYS / 3) return null; let crown = 0, all = 0; const tops = []; for (let o = 0; o < GRID; o++) { const u = Math.sin(((Math.floor(o / 72) + 0.5) / (GRID / 72)) * Math.PI - Math.PI / 2); if (u > 0.82) { const w = Math.sqrt(1 - u * u); all += w; if (over[o] < NONE) { crown += w; tops.push(over[o]); } } }
  return { low: line(low), wall: even(wall) ?? low.map(() => 0.1), about: has > 0.8 * WAYS, whole: has > 0.8 * WAYS && crown > 0.6 * all, room: tops.length ? tops.sort((p, q) => p - q)[tops.length >> 4] : 0 };
}

function solidOf(shapes) {
  const own = shapes.filter((s) => !s.fx).map((s) => { const f = formOf(s), { lo, hi } = roomOf(s, f); return { f, lo, hi, cut: s.carve, twice: s.mirror }; }), q = [0, 0, 0];
  const one = (o, x, y, z, most) => { const e = root(Math.max(o.lo[0] - x, 0, x - o.hi[0]), Math.max(o.lo[1] - y, 0, y - o.hi[1]), Math.max(o.lo[2] - z, 0, z - o.hi[2])); if (e >= most) return e; q[0] = x; q[1] = y; q[2] = z; return e > 0 ? Math.max(o.f.d(q), e) : o.f.d(q); };
  const dist = (x, y, z) => { let d = NONE; for (const o of own) if (!o.cut) { d = Math.min(d, one(o, x, y, z, d)); if (o.twice) d = Math.min(d, one(o, -x, y, z, d)); } for (const o of own) if (o.cut) d = Math.max(d, -one(o, x, y, z, NONE)); return d; };
  
  const outOf = (x, y, z, dx, dy, dz, near) => { let t = 0, within = false; for (let it = 0; it < 60 && t < 0.6; it++) { const d = dist(x + t * dx, y + t * dy, z + t * dz); if (d < 0.0005) within = true; else if (within) return t; else if (t > near) return 0; t += Math.max(0.0015, 0.95 * Math.abs(d)); } return within ? t : 0; };
  return { dist, outOf };
}

export function outOfHood(shapes) { const all = solidOf(shapes), whole = solidOf(shapes.filter((s) => !s.carve)); return (x, y, z) => { if (y < 1.5 || all.dist(x, y, z) < 0) return -1; const d = Math.hypot(x, y - 1.6, z - AXIS) || 1e-4, u = x / d, v = (y - 1.6) / d, w = (z - AXIS) / d, far = whole.outOf(0, 1.6, AXIS, u, v, w, NEAR), in9 = far - 0.004; return in9 > 0 && d > in9 && all.dist(u * in9, 1.6 + v * in9, AXIS + w * in9) < 0 ? d - in9 : -1; }; }

export function wallsIn(shapes) {
  const { dist, outOf } = solidOf(shapes), H = headAt();
  const ROW = 0.01, N = 23, Y0 = 1.505, R = new Float32Array(HALF * N), low = new Float32Array(WAYS).fill(NONE), wall = low.slice(), foot = low.slice(), high = low.slice(); let has = 0;
  for (let a = 0; a < HALF; a++) { const v = ((2 * a + 1) / WAYS) * TAU, s = Math.sin(v), c = Math.cos(v); let at = -1; for (let k = N - 1; k >= 0; k--) { const y = Y0 + k * ROW, r = Math.max(0, H[2 * a * ROWS + clamp(rowOf(y), 0, ROWS - 1)] - 0.004), t = outOf(r * s, y, AXIS + r * c, s, 0, c, NEAR); R[a * N + k] = t ? r + t : NONE; if (t) at = k; else if (at >= 0 ? at - k > 1 : k < 12) break; }
    if (at < 0) continue; has++; const l = []; for (let k = at + 1; k < Math.min(N, at + 6); k++) if (R[a * N + k] < NONE) l.push(R[a * N + k]); const w = l.length ? l.sort((p, w) => p - w)[l.length >> 1] : NONE;  while (w < 0.17 && at < N - 4 && R[a * N + at] < 0.88 * w) at++;  let top = at; for (let k = at + 1; k < N && k < top + 2; k++) { const y = Y0 + k * ROW, r = H[2 * a * ROWS + clamp(rowOf(y), 0, ROWS - 1)] + 0.007; if (dist(r * s, y, AXIS + r * c) < 0) top = k; } for (const e of [0, 1]) { low[2 * a + e] = Y0 + at * ROW - ROW / 2; high[2 * a + e] = Y0 + top * ROW; wall[2 * a + e] = w; foot[2 * a + e] = Math.min(w, R[a * N + at], R[a * N + Math.min(N - 1, at + 1)]); } }
  if (has < HALF / 3) return null; let crown = 0, pole = 0, side9 = 9; const tops = []; for (let i = 0; i < 24; i++) { const u = mix(0.82, 1, (i + 0.5) / 24), g = Math.sqrt(1 - u * u), v = i * 2.39996, x = g * Math.sin(v), z = g * Math.cos(v), d = scalp(x, u, z, 1), t = outOf(x * d, 1.6 + u * d, z * d - 0.005, x, u, z, 0.05); if (t) { crown++; tops.push(t); if (i > 19) pole = Math.max(pole, t); else if (i < 5) side9 = Math.min(side9, t); } }
  const  lid = crown > 14 && pole < 0.008 && side9 > 2 * pole + 0.01, lows = even(low), walls = even(wall) ?? lows.map(() => 0.1); return { low: lows, wall: walls, foot: even(foot) ?? walls, high: even(high).map((v, a, l) => Math.min(v, l[(a + 1) % WAYS], l[(a + WAYS - 1) % WAYS])), cut: shapes.some((s) => s.carve), whole: has > 0.8 * HALF && crown > 14 && !lid, lid, room: tops.length ? tops.sort((p, w) => p - w)[tops.length >> 4] : 0 };
}

const ahead = (L, wide) => { let s = 0, n = 0; for (let a = 0; a < WAYS; a++) { const v = Math.abs(((((a + 0.5) / WAYS) * TAU + Math.PI) % TAU) - Math.PI); if (v < wide) { s += L[a]; n++; } } return s / n; };

const HAIR = 0.007, BARE = 0.006;

export function hairRead(places) {
  const H = headAt(), F = Array.from({ length: WAYS }, () => []); for (let i = 0; i + 2 < places.length; i += 3) { const y = places[i + 1]; if (y < 1.585 || y > 1.625) continue; const a = wayAt(places[i], places[i + 2]), r = root(places[i], places[i + 2] - AXIS, 0) - H[a * ROWS + rowOf(y)]; if (r > 0) F[a].push(r); }
  return F.map((l) => (l.length ? l.sort((p, q) => p - q)[Math.floor(0.8 * l.length)] : 0)).sort((p, q) => p - q)[WAYS >> 1];
}

export function wordRead(places) { const far = new Float32Array(WAYS); for (let i = 0; i < places.length; i += 3) { const a = wayAt(places[i], places[i + 2]), r = root(places[i], places[i + 2] - AXIS, 0); if (r > far[a]) far[a] = r; } return { W: wallsOf(places, 0.07), rim: even(far, 2, 2) }; }
export function seatWord(places, line, hair, { W, rim } = wordRead(places), own = null) {
  if (!W?.whole) return null; const H = headAt(), gap = (b) => { const l = []; for (let a = 0; a < WAYS; a++) { const k = clamp(rowOf(W.low[a]) + 3, 0, ROWS - 1); l.push(W.wall[a] * b - H[a * ROWS + k]); } return l.sort((p, q) => p - q)[WAYS >> 2]; };
  let a = 0.75, b = 1.12; for (let it = 0; it < 12; it++) { const c = (a + b) / 2; if (gap(c) > BARE + Math.min(HAIR, hair)) b = c; else a = c; }
  const room = Math.max(0, W.room - 0.006), dy = clamp(line - ahead(W.low, 0.6), -Math.min(0.03, room), 0.045);
  
  const tip = clamp(3 * dy, 0, 0.13), lift = dy - 0.08 * tip;
  return [[b, 1, b, (x, y, z) => { const r = root(x, z - AXIS, 0), over = y - round(W.low, x, z); let by = b; if (b < 1) { const w = round(W.wall, x, z), out = clamp((r - w) / Math.max(0.01, round(rim, x, z) - w)); by = mix(b, 1, 1 - (1 - smooth(0.01, 0.13, over)) * (1 - out)); }
     const at = y + lift + tip * (z - AXIS), on = over > 0.01 && at < TOP - 0.02 ? sideAt(x, at, z) + 0.003 : 0; if (r * by < on && r * by > on - 0.015) by = on / r; if (!own) return by;  const h = Math.min(at, TOP), m = Math.max(0.02, sideAt(x, h, z)), e = Math.max(0, sideAt(x, h, z, own) - m) * smooth(1.575, 1.6, h), l = r * by; return by + (l < m ? (e * by) / m : (e * (1 - smooth(0, 0.06, l - m))) / r); }], [0, 0, AXIS], [0, lift, AXIS, tip]];
}

export function linedIn(W) { if (!W?.whole || !W.high || neck(W)) return null; const H = headAt(); return [0.003, 0.022, 0.044, 0.066].map((up) => Array.from({ length: 36 }, (_, i) => { const v = (i / 36) * TAU, x = Math.sin(v), z = AXIS + Math.cos(v), y = Math.min(round(W.low, x, z) + up, round(W.high, x, z) - 0.006), r = H[wayAt(x, z) * ROWS + clamp(rowOf(y), 0, ROWS - 1)] + 0.007, q = Math.max(r - 0.002, Math.min(r, round(W.foot, x, z) - 0.004)); return [q * x, y, AXIS + q * (z - AXIS)]; })); }

export function seatShut(places) {
  const H = headAt(), F = new Float32Array(WAYS * ROWS).fill(NONE); for (let i = 0; i < places.length; i += 3) { const k = rowOf(places[i + 1]); if (k < rowOf(1.58) || k > rowOf(1.67)) continue; const a = wayAt(places[i], places[i + 2]), o = a * ROWS + k, r = root(places[i], places[i + 2] - AXIS, 0); if (Math.cos(((a + 0.5) / WAYS) * TAU) > 0.6 && r > H[o] - 0.02 && r < F[o]) F[o] = r; }
  let on = 0; for (let o = 0; o < F.length; o++) if (F[o] < NONE) on = Math.max(on, H[o] + 0.011 - F[o]); return [[1, 1, 1], [0, 0, 0], [0, 0, Math.min(0.022, on)]];
}

export function darkIn() { return [1.572, 1.592, 1.612, 1.632, 1.652].map((y) => Array.from({ length: 13 }, (_, i) => { const v = (i / 12 - 0.5) * 2.7, x = Math.sin(v), z = Math.cos(v), r = sideAt(x, y, AXIS + z) + 0.006; return [r * x, y, AXIS + r * z]; })); }



export function seatShapes(W, line, hair, soft = false) {
  if (!W?.whole) return null; const H = headAt(), low = ahead(W.low, 0.6), open = soft && !W.cut && low > 1.53; if (neck(W) && !open) return null; const up = open ? Math.max(0, line - low - 0.02) : 0, room = 0.013 + Math.min(HAIR + 0.001, hair), by = even(Float32Array.from({ length: WAYS }, (_, a) => clamp((H[a * ROWS + rowOf(1.635)] + room) / (W.foot[a] > 0.17 ? 0.12 : W.foot[a]), 0.78, 1.08)), 4, 4);
  const need = clamp(low - line, -0.02, 0.06), t = Math.min(need, Math.max(0, W.room - 0.005)), deep = need - t;
  return (p) => { const r = root(p[0], p[2], 0), w = Math.min(1, smooth(low + 0.03, low + 0.1, p[1]) + smooth(0.125, 0.24, r)), s = deep * clamp((TOP + 0.02 - p[1]) / (TOP + 0.02 - low)); const k = mix(r > 0.01 ? round(by, p[0], p[2]) : 1, 1, w); const o = !up ? 0 : neck(W) ? up * (1 - smooth(0.75, 1.25, Math.abs(Math.atan2(p[0], p[2])))) * clamp((TOP + 0.02 - p[1]) / (TOP + 0.02 - low)) : (up * (p[2] + 0.1)) / 0.22; return [p[0] * k, p[1] - t - s + o, AXIS + (p[2] - AXIS) * k]; };
}

const outmost = (hair, far = 0.2) => { const D = 0.08, cells = new Map(); if (hair) for (let i = 0; i + 2 < hair.length; i += 3) { const d = [hair[i] - MID[0], hair[i + 1] - MID[1], hair[i + 2] - MID[2]], r = Math.hypot(...d), k = d.map((v) => Math.round(v / r / D)).join(); if (r < (far > 0 ? far : frameAt(...d) - far) && !(cells.get(k)?.[1] > r)) cells.set(k, [d.map((v) => v / r), r]); } return (u, near, top = 2) => [...cells.values()].filter(([v]) => v[1] < top && v3.dot(u, v) > near).map(([, r]) => r).sort((a, b) => a - b); };

export function seatPins(things, hair) {
  const cells = outmost(hair, -0.032), all = outmost(hair), by = things.map(([c, thick, wide]) => { const d = v3.sub(c, MID), l = v3.len(d) || 1, u = v3.mul(d, 1 / l), side = Math.abs(c[0]); if (wide > 0.09 || (side > 0.05 && c[1] < 1.615 && Math.abs(c[2]) < 0.05) || (side < 0.055 && c[2] > 0.08 && c[1] < 1.69) || c[1] < 1.56) return null; const w9 = Math.cos(clamp(wide / l, 0.12, 0.24)), close = cells(u, w9), high = close.length ? close : all(u, w9),  near = close.length || high[high.length >> 1] > l + thick ? high : close,  full = smooth(0.012, 0.028, thick), go = near.length > 3 ? near[Math.floor(near.length * mix(0.92, 0.55, full))] + mix(0.5, 0.25, full) * thick - l : 0; return go > 0.001 ? v3.mul(u, go) : null; });
  return by.some(Boolean) ? by : null;
}

export function seatGrown(things, places) {
  const by = things.map((P) => {
    const far = ([p]) => v3.len(v3.sub(p, MID)), [p] = P.reduce((a, b) => (far(b) < far(a) ? b : a)), l = far([p]), u = v3.mul(v3.sub(p, MID), 1 / l), r = root(p[0], p[2] - AXIS, 0) || 1, h = [p[0] / r, 0, (p[2] - AXIS) / r], out = [], walls = P.map(() => []);
    for (let i = 0; i + 2 < places.length; i += 3) {
      const x = places[i], y = places[i + 1], z = places[i + 2] - AXIS, w = x * h[0] + z * h[2], side = x * h[2] - z * h[0]; if (w < 0 || side > 0.03 || side < -0.03) continue;
      const a = x - MID[0], b = y - MID[1], c = places[i + 2] - MID[2], n = root(a, b, c); if (a * u[0] + b * u[1] + c * u[2] > 0.985 * n) out.push(n);
      for (let k = 0; k < P.length; k++) if (Math.abs(y - P[k][0][1]) < 0.012) walls[k].push(w);
    }
    
    const side = (L) => { const a = Math.min(...L); return Math.max(...L.filter((v) => v < a + 0.025)); }, up = side(out) - 0.01 - l; if (!out.length || up < 0.002) return null;
    const aside = Math.max(0, ...P.map(([q, half], k) => (walls[k].length ? side(walls[k]) - (q[0] * h[0] + (q[2] - AXIS) * h[2] - 0.8 * half(h)) : 0))); return walls.some((L) => L.length) && aside < up ? v3.mul(h, aside) : v3.mul(u, up);
  });
  return by.some(Boolean) ? by : null;
}

export function ringOf(shapes) {
  for (const s of shapes) {
    const L = s.carve ? null : s.shape === "ring" ? ((R) => Array.from({ length: 24 }, (_, i) => v3.add(s.at, turnedBy(R, [s.r * Math.sin((i / 24) * TAU), 0, s.r * Math.cos((i / 24) * TAU)]))))(turnRows(s.turn)) : s.shape === "curve" && s.points.length > 6 && v3.len(v3.sub(s.points[0], s.points[s.points.length - 1])) < 0.03 ? s.points.slice(1) : null;
    if (!L || !L.every((p) => { const d = v3.sub(p, MID), l = v3.len(d), off = l - frameAt(...v3.mul(d, 1 / l)); return p[1] > 1.56 && p[1] < 1.71 && off > -0.02 && off < 0.06; })) continue;
    const at = (p) => Math.atan2(p[0], p[2] - MID[2]); L.sort((a, b) => at(a) - at(b)); if (L.some((p, i) => (at(L[(i + 1) % L.length]) - at(p) + TAU) % TAU > 1)) continue;
    L.thick = s.shape === "ring" ? s.thick : Math.max(...[s.r].flat(2)); return L;
  }
  return null;
}

const FLAT = 0.005;
export function seatBand(band, hair) {
  const way = (p) => v3.sub(p, MID), cells = outmost(hair), N = band.length, round = band.thick, flat = round > FLAT ? Math.max(FLAT / round, 0.45) : 1, skin = round ? Math.max(0.0035, 0.6 * flat * round) : 0.0035;
  
  const off = band.map((p, i) => { const end = round ? 1 : Math.min(i, N - 1 - i) / (N - 1), d = way(p), l = v3.len(d), u = v3.mul(d, 1 / l), near =  round && !cells(u, 0.987, u[1] + 0.03).length ? [] : cells(u, 0.987), bare = frameAt(...u) + skin, o = Math.min(bare + 0.045, Math.max(bare, near.length > 2 ? near[Math.floor(near.length * (round > FLAT ? 0.3 : round ? 0.75 : mix(0.25, 0.6, smooth(0, 0.25, end))))] + 0.001 : 0)) - l; return round ? Math.min(o, Math.max(0, bare - l)) : o; }), beside = (i) => (round ? (i + N) % N : clamp(i, 0, N - 1));
  for (let it = 0; it < 2; it++) off.splice(0, N, ...off.map((v, i) => Math.max(v - 0.003, (off[beside(i - 1)] + 2 * v + off[beside(i + 1)]) / 4))); const at = band.map((p) => Math.atan2(p[0], p[2] - MID[2])), told = band.map((p) => [v3.len(way(p)), p[1]]); if (round) { at.push(at[0] + TAU, at[1] + TAU); off.push(off[0], off[1]); told.push(told[0], told[1]); }
  const go = (p, thin) => { let a = Math.atan2(p[0], p[2] - MID[2]), k = 0; if (round && a < at[0]) a += TAU; while (k < at.length - 2 && at[k + 1] < a) k++; const t = clamp((a - at[k]) / (at[k + 1] - at[k] || 1)), d = way(p), l = v3.len(d) || 1; let by = mix(off[k], off[k + 1], t); if (thin < 1) { const up = p[1] - mix(told[k][1], told[k + 1][1], t), e = l - mix(told[k][0], told[k + 1][0], t); by -= (1 - thin) * clamp(e, -round, round) * smooth(2 * round, round, Math.abs(up)); }
     if (round) { const off = l + by - frameAt(...v3.mul(d, 1 / l)), away = smooth(round, round + 0.003, Math.abs(mix(told[k][1], told[k + 1][1], t) - p[1])); if (off < 0.008) by += away * (mix(0.0025, 0.008, clamp((off + 0.008) / 0.016)) - off); } return v3.add(p, v3.mul(d, by / l)); };
  
  
  return Object.assign((p) => go(p, flat), { under: (c) => Math.abs(c[0]) > 0.06 && c[2] < 0.05 && c[1] < band.reduce((m, q) => (v3.len(v3.sub(q, c)) < v3.len(v3.sub(m, c)) ? q : m))[1] - round - 0.015, on: round ? (c) => { if (!band.some((q) => v3.len(v3.sub(q, c)) < 0.045)) return null; const d = way(c), l = v3.len(d), u = v3.mul(d, 1 / l), near = cells(u, 0.965); return v3.add(MID, v3.mul(u, Math.max(v3.len(way(go(c, 1))), Math.min(l, near.length > 2 ? near[Math.floor(near.length * 0.9)] + 0.01 : 0)))); } : null });
}

const ROUND9 = 0.122;
export function seatWrap(shapes, made = true) {
  const { dist, outOf } = solidOf(shapes), FROM9 = 1.46, ROW = 0.02, N = 10, R = new Float32Array(WAYS * N);  if (made ? dist(0, TOP + 0.02, 0) < 0 : Math.min(dist(0, 1.64, 0), dist(0, 1.64, -0.06)) < 0) return null;
  for (let a = 0; a < WAYS; a++) { const v = ((a + 0.5) / WAYS) * TAU, s = Math.sin(v), c = Math.cos(v); for (let k = 0; k < N; k++) { const t = outOf(0.05 * s, FROM9 + k * ROW, MID[2] + 0.05 * c, s, 0, c, 0.12); R[a * N + k] = t ? 0.05 + t : 0; } if (c > 0.3 && (!R[a * N + 4] || !R[a * N + 5])) return null; }
  
  const face = (v, y) => (made ? grid(FACE9, v, clamp((1.6 - y) * 50, 0, 7), WAYS) + 0.002 : ROUND9), far = (x, y, z) => { const u = (Math.atan2(x, z - MID[2]) / TAU + 1) * WAYS - 0.5, a = Math.floor(u), i = clamp((y - FROM9) / ROW, 0, N - 1.001), k = Math.floor(i), at = (w) => { const o = ((w + WAYS) % WAYS) * N + k; return mix(R[o] || R[o + 1], R[o + 1] || R[o], i - k); }; return mix(at(a), at(a + 1), u - a); };
  const map = (p) => { const x = p[0], y = p[1], z = p[2] - MID[2], r = root(x, z, 0) || 1e-4, w = far(x, y, p[2]), t = face(Math.atan2(x, z), y); if (w <= t) return p; const k = r > w ? (r - w + t) / r : t / w; return [x * k, y, MID[2] + z * k]; }; map.bears = (p) => { const off = root(p[0], p[2] - MID[2], 0) - far(...p); return p[1] < 1.65 && off > -0.012 && off < 0.1; }; map.out = (p) => { const z = p[2] - MID[2], k = far(...p) / (root(p[0], z, 0) || 1e-4); return [p[0] * k, p[1], MID[2] + z * k]; }; return map;
}

export function overFace(face) {
  const S = new Float32Array(WAYS * ROWS), top = rowOf(1.55), wide = (p) => root(p[0], p[2] - AXIS, 0); for (let i = 0; i < face.length; i += 3) { const x = face[i], z = face[i + 2] + 0.006, k = rowOf(face[i + 1] + 1.585); if (k < 0 || k > top || z < 0.2 * Math.abs(x)) continue; const a = wayAt(x, z), r = root(x, z - AXIS, 0);  for (let e = -1; e < 2; e++) for (let j = Math.max(0, k - 1); j < k + 2; j++) { const o = ((a + e + WAYS) % WAYS) * ROWS + j; if (r > S[o]) S[o] = r; } }
  
  return (to, out) => { const N = 10, L = new Float32Array(WAYS * N), M = L.slice(), lie = (G, x, y, z) => { const u = (Math.atan2(x, z - AXIS) / TAU + 1) * WAYS - 0.5, a = Math.floor(u), i = clamp((y - FROM) * 100, 0, N - 1.001), k = Math.floor(i), at = (w) => { const o = (w % WAYS) * N + k; return mix(G[o], G[o + 1], i - k); }; return mix(at(a), at(a + 1), u - a); };
    for (let a = 0; a < WAYS; a++) { const v = ((a + 0.5) / WAYS) * TAU, s = 0.1 * Math.sin(v), c = AXIS + 0.1 * Math.cos(v); if (c > -0.02) for (let k = 0; k < N; k++) { const o = to(out([s, FROM + k * 0.01, c])), l = wide(o); L[a * N + k] = l; M[a * N + k] = Math.max(0, sideAt(...o, S) + 0.003 - l); } }
    return (p) => { const q = to(p), [x, y, z] = q, r = wide(q); if (y < FROM || y > 1.545 || z < 0 || r < 0.02) return q; const by = lie(M, x, y, z); if (!by) return q; const k = 1 + (by * smooth(0.024, 0.01, lie(L, x, y, z) - r) * smooth(1.545, 1.53, y) * smooth(0, 0.02, z)) / r; return [x * k, y, AXIS + (z - AXIS) * k]; }; };
}


const COLS9 = [0, 15, 30, 60, 90, 120, 150, 180], FACE9 = [[124, 123, 119, 95, 95, 89, 95, 96], [124, 116, 112, 97, 97, 88, 92, 93], [158, 120, 112, 94, 97, 85, 86, 86], [160, 126, 112, 91, 91, 82, 81, 80], [136, 125, 111, 85, 79, 78, 74, 72], [132, 121, 102, 76, 72, 74, 72, 68], [132, 119, 88, 66, 72, 76, 74, 68], [84, 80, 72, 66, 76, 86, 80, 72]].map((l) => even(Float32Array.from({ length: WAYS }, (_, a) => { const v = Math.abs((((a + 0.5) * 360) / WAYS + 180) % 360 - 180), k = Math.max(1, COLS9.findIndex((c) => c >= v)); return mix(l[k - 1], l[k], (v - COLS9[k - 1]) / (COLS9[k] - COLS9[k - 1])) / 1000; }), 0, 5));

const grid = (G, a, t, n) => { const k = Math.min(G.length - 2, Math.floor(t)), w = Math.min(1, t - k), u = (a / TAU + 1) * n - 0.5, i = Math.floor(u), A = G[k], B = G[k + 1], o = (i + n) % n, e = (i + 1) % n; return mix(mix(A[o], B[o], w), mix(A[e], B[e], w), u - i); };
const NECK9 = [[0.045, 0], [-0.045, 0], [0, 0.04], [0, -0.04]];

function aboutNeck(s, wide) { const { lo, hi } = roomOf(s), y = Math.min((lo[1] + hi[1]) / 2, 1.5); if (s.carve || y <= lo[1] || hi[0] >= wide) return false; const f = formOf(s); return NECK9.every((q) => f.d([q[0], y, q[1]]) < 0); }

export function mailed(W, shapes) { const hem = Math.min(...shapes.filter((s) => aboutNeck(s, 0.3)).map((s) => roomOf(s).lo[1])); return hem < 9 ? { ...W, low: W.low.map((v) => Math.min(v, hem)) } : W; }
export function seatMask(shapes, hair) {
   const big = shapes.filter((s) => !s.carve).map((s) => { const { lo, hi } = roomOf(s); return [s, Math.cbrt((hi[0] - lo[0]) * (hi[1] - lo[1]) * (hi[2] - lo[2])), aboutNeck(s, 0.12)]; }), most = Math.max(...big.map((b) => b[1])), { outOf } = solidOf(big.filter((b) => b[2] || b[1] > 0.6 * most).map((b) => b[0])), N = 8, UP = Array.from({ length: N + 1 }, () => new Float32Array(HALF)), DOWN = UP.map(() => new Float32Array(HALF));
  for (let a = 0; a < HALF; a++) { const v = ((a + 0.5) / HALF) * TAU, s = Math.sin(v), c = Math.cos(v); for (let k = 0; k <= N; k++) { const e = ((k / N) * Math.PI) / 2, h = Math.cos(e); UP[k][a] = outOf(MID[0], MID[1], MID[2], s * h, Math.sin(e), c * h, 0.01) || (k ? UP[k - 1][a] : 0); const d = outOf(MID[0], MID[1] - k * 0.02, MID[2], s, 0, c, 0.01); DOWN[k][a] = k && d < 0.02 ? 0 : d; } if (!UP[0][a]) return null; }
  
  const low = new Float32Array(WAYS), wall = low.slice(), foot = low.slice(); for (let a = 0; a < WAYS; a++) { const o = a >> 1; let k = 0; while (k < 4 && DOWN[k + 1][o] > 0.06) k++; const r = DOWN[k][o], n = DOWN[k + 1][o], f = k === 4 ? 1 : n ? clamp((r - 0.06) / (r - n)) : 0.5, up = Math.max(0, k + f - 1), i = Math.floor(up); low[a] = MID[1] - (k + f) * 0.02; wall[a] = mix(DOWN[i][o], DOWN[i + 1][o] || DOWN[i][o], up - i); foot[a] = mix(r, n || r, f); }
  
  for (let k = 1; k <= N; k++) if (DOWN[k].some((v) => !v)) DOWN[k] = DOWN[k - 1];
  const top = hair ? 0.013 : 0.009;
  
  let r = 0, told = 0, to = 0; const far = (x, y, z) => { const a = Math.atan2(x, z), h = root(x, 0, z) || 1e-4; if (y < 0) { r = h; told = grid(DOWN, a, Math.min(N, -y * 50), HALF); to = grid(FACE9, a, Math.min(7, -y * 50), WAYS); return; } r = root(x, y, z) || 1e-4; const e = Math.asin(clamp(y / r)); told = grid(UP, a, (e / (Math.PI / 2)) * N, HALF); to = frameAt(x / r, y / r, z / r) + (e > 0.7 ? top : mix(grid(FACE9, a, 0, WAYS) - frameAt(x / h, 0, z / h), top, smooth(0, 0.7, e))); };
  const map = (p) => { const x = p[0] - MID[0], y = p[1] - MID[1], z = p[2] - MID[2]; far(x, y, z); const f = to - 0.006, q = (r > told ? r - told + to + 0.003 * smooth(0.001, 0.003, r - told) : told < to ? (r / told) * to : r < f ? r : mix(f, to, (r - f) / (told - f))) / r; return [MID[0] + x * q, y < 0 ? p[1] : MID[1] + y * q, MID[2] + z * q]; };  map.walls = { low, wall, foot, whole: true, room: 0 }; map.bears = (p) => { far(p[0] - MID[0], p[1] - MID[1], p[2] - MID[2]); return r - told > -0.012 && r - told < 0.1; }; map.out = (p) => { const x = p[0] - MID[0], y = p[1] - MID[1], z = p[2] - MID[2]; far(x, y, z); const k = told / r; return [MID[0] + x * k, y < 0 ? p[1] : MID[1] + y * k, MID[2] + z * k]; }; return map;
}

const neck = (W) => { let s = 0, n = 0; for (let a = WAYS / 4; a < (3 * WAYS) / 4; a++) { s += W.low[a]; n++; } return s / n < 1.555; };

export function asWorn(W, to) {
  if (!W || !to) return W; const low = new Float32Array(WAYS).fill(NONE), wall = low.slice(), foot = low.slice(), high = low.slice(); for (let a = 0; a < WAYS; a++) { const v = ((a + 0.5) / WAYS) * TAU, s = Math.sin(v), c = Math.cos(v), q = to([W.wall[a] * s, W.low[a] + 0.02, AXIS + W.wall[a] * c]), e = to([W.wall[a] * s, W.low[a], AXIS + W.wall[a] * c]), i = wayAt(q[0], q[2]); low[i] = e[1]; wall[i] = root(q[0], q[2] - AXIS, 0); if (W.high) high[i] = to([W.wall[a] * s, W.high[a], AXIS + W.wall[a] * c])[1]; if (W.foot) { const f = to([W.foot[a] * s, W.low[a] + 0.005, AXIS + W.foot[a] * c]); foot[i] = root(f[0], f[2] - AXIS, 0); } }
  return { ...W, low: even(low, 1, 1), wall: even(wall, 1, 1), ...(W.foot && { foot: even(foot, 1, 1) }), ...(W.high && { high: even(high, 1, 1) }) };
}


export function closedBy(places, at, C, ways, stiff) {
  const W = wallsOf(places); if (!W?.about || (!W.whole && !stiff)) return null; const H = headAt(), edge = (a) => H[a * ROWS + clamp(rowOf(W.low[a]), 0, ROWS - 1)], IN = 0, OUT = 1, lows = [0, 1].map(() => new Float32Array(WAYS).fill(NONE)), far = new Float32Array(WAYS).fill(0), CUT = 0.015, REACH = 0.04, TALL9 = 10, outer = new Float32Array(WAYS * TALL9);
  for (let i = 0; i + 2 < places.length; i += 3) { const x = places[i], y = places[i + 1], z = places[i + 2], a = wayAt(x, z), r = root(x, z - AXIS, 0) - edge(a), up = y - W.low[a]; if (r < -0.01 || r > REACH || up < -0.02 || up > 0.03) continue; const h = Math.floor((up + 0.02) / 0.005), o9 = a * TALL9 + h; if (r > outer[o9]) outer[o9] = r; if (up > 0.014) continue; const k = r < CUT ? IN : OUT; if (y < lows[k][a]) lows[k][a] = y; if (r > far[a]) far[a] = r; }
  const some = (L) => L.filter((v) => v !== NONE).length > WAYS / 4, out = some(lows[OUT]) ? line(lows[OUT]) : null, inn = some(lows[IN]) ? line(lows[IN]) : out, rim = even(far.map((v) => (v > 0 ? v : NONE)), 2, 2); if (!inn) return null; const o = out ?? inn, ring = (R, Y) => Array.from({ length: ways }, (_, i) => { const v = (i / ways) * TAU, x = Math.sin(v), z = AXIS + Math.cos(v), r = round(R, x, z); return [r * x, round(Y, x, z), AXIS + r * (z - AXIS)]; });
  const E = Float32Array.from({ length: WAYS }, (_, a) => edge(a)), to = (f) => E.map(f), y1 = inn.map((v, a) => Math.min(v, o[a] + 0.004) - 0.001);
  let turn = 0; const faces = C.length / 3, torn = new Uint8Array(faces), N = new Float32Array(faces); for (let f = 0; f < faces; f++) { const [a, b, c] = [0, 1, 2].map((k) => at[C[f * 3 + k]]), n = v3.cross(v3.sub(b, a), v3.sub(c, a)), x = (a[0] + b[0] + c[0]) / 3, y = (a[1] + b[1] + c[1]) / 3, z = (a[2] + b[2] + c[2]) / 3 - AXIS, d = root(x, z, 0), out9 = n[0] * x + n[2] * z; if (y > 1.63) turn += out9 + n[1] * (y - 1.6); N[f] = out9 / (d * v3.len(n) || 1e-9); torn[f] = +(d < round(E, x, z + AXIS) + CUT && Math.abs(y - round(W.low, x, z + AXIS)) < 0.024); }
  for (let f = 0; f < faces; f++) if (torn[f] && (turn < 0 ? -N[f] : N[f]) > 0.35) torn[f] = 0;
  
  const sunk = at.map(([x, y, z]) => { const a = wayAt(x, z), r = root(x, z - AXIS, 0), k = rowOf(y); return k < 0 || k >= ROWS ? 0 : +(r < H[a * ROWS + k] - 0.003) + 4 * +(r < H[a * ROWS + k] - 0.008 && y < round(W.low, x, z) + 0.01) + 2 * +(r < E[a] + 0.012 && y < round(W.low, x, z) - 0.004); }); for (let f = 0; f < faces; f++) { const [a, b, c] = [0, 1, 2].map((k) => sunk[C[f * 3 + k]]), any = a | b | c, n = turn < 0 ? -N[f] : N[f]; if ((n < 0.35 && (a & b & c || any & 2)) || (n < 0.5 && any & 4)) torn[f] = 1; }
  
  const own = lows[OUT].some((v) => v !== NONE) ? even(lows[OUT], 1, 1) : o, rimY = o.map((v, a) => Math.max(v, Math.min(own[a], v + 0.015)) + 0.0005),  side = (a, y) => { const h = Math.floor((y - W.low[a] + 0.02) / 0.005), l = []; for (let i = -1; i < 2; i++) for (let k = h; k < h + 2; k++) { const v = outer[((a + i + WAYS) % WAYS) * TALL9 + clamp(k, 0, TALL9 - 1)]; if (v > 0) l.push(v); } return l.length ? Math.min(...l) : NONE; }, within = (R, Y) => even(R.map((v, a) => Math.min(v, E[a] + Math.max(0, side(a, Y[a]) - 0.003))), 1, 1), rimR = within(E.map((v, a) => v + Math.max(0.006, rim[a] - 0.003)), rimY), ahead = (a) => smooth(0.3, 0.6, Math.cos(((a + 0.5) / WAYS) * TAU)), inY = W.whole ? y1 : y1.map((v, a) => Math.max(v, rimY[a] - 0.002)), lowR = within(to((v, a) => v + Math.min(0.01, 0.6 * rim[a])), inY), midY = rimY.map((v, a) => (v + inY[a]) / 2), midR = within(rimR.map((v, a) => (v + lowR[a]) / 2), midY);
  return { rings: [...(W.whole ? [ring(rimR.map((v, a) => mix(v, Math.min(W.wall[a] - 0.004, H[a * ROWS + clamp(rowOf(o[a] + 0.02), 0, ROWS - 1)] + 0.005), ahead(a))), rimY.map((v, a) => v + 0.02 * ahead(a)))] : []), ring(rimR, rimY), ring(midR, midY), ring(lowR, inY), ring(to((v) => v - 0.016), inY)], torn };
}


const FALLS = 0.3, LOOSE = 0.9, JAW = 0.1, LEAN = 0.25, RIM = 0.05, SLACK = 0.004, PRESSED = 0.6, HIGH = 0.58;
export function underHat(hats, hair, hooded = false, free = null) {
  const over = hooded ? [] : hats.filter((h) => h.W?.whole), by = over.map((h) => underWhole(h.W, hair)), rest = hats.filter((h) => !over.includes(h)), soft = (h) => hooded && !!(h.hood || h.W?.whole);
   const bands = [true, false].map((s) => rest.filter((h) => soft(h) === s).flatMap((h) => (h.W?.lid ? h.places.filter((_, i, l) => { const o = i - (i % 3); return root(l[o], l[o + 2] - AXIS, 0) > 0.85 * round(h.W.wall, l[o], l[o + 2]); }) : h.places))).flatMap((places, i) => (places.length ? [underBand(places, hair, !i, i ? free : null)] : [])), far = (p) => root(p[0], p[1] - 1.6, p[2] + 0.005); if (bands.length) by.unshift(bands.length < 2 ? bands[0] : (x, y, z) => { const a = bands[0](x, y, z), b = bands[1](x, y, z); return far(b) < far(a) ? b : a; });
  return { gone: over.length ? (x, y, z) => over.some((h) => y > round(h.W.low, x, z) + 0.012 + tuck(h.W)) : null, at: (x, y, z) => by.reduce((q, f) => f(...q), [x, y, z]) };
}

export function stoodOn(s, places) {
  if (!s.to || !places.length) return s; const out = (p) => { const d = root(p[0], p[1] - 1.6, p[2] + 0.005) || 1e-4; let by = -2, far = 0; for (let i = 0; i < places.length; i += 3) { const x = places[i], y = places[i + 1] - 1.6, z = places[i + 2] + 0.005, l = root(x, y, z), c = (x * p[0] + y * (p[1] - 1.6) + z * (p[2] + 0.005)) / (l * d); if (c > by) { by = c; far = l; } } return d >= far; };
  for (let k = 0; k < 40; k++) { const at = s.at.map((v, e) => mix(v, s.to[e], k / 40)); if (out(at)) return { ...s, at, ...(s.r?.length === 2 && { r: [mix(s.r[0], s.r[1], k / 40), s.r[1]] }) }; } return s;
}

const tuck = (W) => (W.cut ? 0.02 : 0);
function underWhole(W, hair) {
  const R0 = 90, H0 = 0.9, S = 0.01, most = new Float32Array(WAYS * R0); for (let i = 0; i + 2 < hair.length; i += 3) { const k = Math.floor((hair[i + 1] - H0) / S); if (k < 0 || k >= R0) continue; const o = wayAt(hair[i], hair[i + 2]) * R0 + k, r = root(hair[i], hair[i + 2] - AXIS, 0); if (r > most[o]) most[o] = r; }
  let M = most; for (let it = 0; it < 3; it++) { const was = M; M = new Float32Array(WAYS * R0); for (let a = 0; a < WAYS; a++) for (let k = 0; k < R0; k++) { let m = 0, s = 0; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const v = was[((a + i + WAYS) % WAYS) * R0 + clamp(k + j, 0, R0 - 1)]; if (v > m) m = v; s += v; } M[a * R0 + k] = it === 0 ? m : Math.max(was[a * R0 + k], s / 9); } }
  const naturally = (x, y, z) => { const i = clamp((y - H0) / S - 0.5, 0, R0 - 1.001), k = Math.floor(i), u = (Math.atan2(x, z - AXIS) / TAU + 1) * WAYS - 0.5, w = Math.floor(u), at = (a) => { const o = ((a + WAYS) % WAYS) * R0 + k; return mix(M[o], M[o + 1], i - k); }; return mix(at(w), at(w + 1), u - w); };
  return (x, y, z) => {
    const low = round(W.low, x, z), wall = round(W.foot ?? W.wall, x, z) - SLACK, r = root(x, z - AXIS, 0) || 1e-4, to = (q, h) => [(x * q) / r, h, AXIS + ((z - AXIS) * q) / r]; if (y > low) return to(Math.min(r, wall - 0.002), Math.min(y, low + 0.014 + tuck(W) + 0.1 * Math.min(0.05, y - low)));
    const drop = low - y, side = Math.max(0.055, y > 1.5 ? sideAt(x, y, z) : mix(0.055, sideAt(x, 1.5, z), smooth(1.4, 1.5, y))) + 0.001, n = Math.max(r, naturally(x, y, z)),  puff = n - wall > 0.08 ? 0.065 * smooth(0.08, 0.16, n - wall) * Math.sqrt(smooth(-0.01, 0.05, drop)) : 0, may = Math.max(side + 0.004, wall + FALLS * drop + LOOSE * Math.max(0, drop - JAW), wall + puff); if (n <= may || r <= side) return [x, y, z]; return to(side + ((r - side) * (may - side)) / (n - side), y);
  };
}
function underBand(places, hair, hooded, free) {
  const far = limit(places, hooded, hooded ? RIM : LEAN), D = new Float32Array(GRID); for (let i = 0; i + 2 < hair.length; i += 3) { const x = hair[i], y = hair[i + 1] - 1.6, z = hair[i + 2] + 0.005, d = root(x, y, z) || 1e-4, o = wayOf(x, y, z, d); if (d > D[o] && !(free && free(x, hair[i + 1], hair[i + 2]) > 0.5)) D[o] = d; }
  for (let it = 0; it < 2; it++) { const was = D.slice(); for (let e = 0; e < GRID; e += 72) for (let a = 0; a < 72; a++) { const l = e + ((a + 71) % 72), o = e + a, r = e + ((a + 1) % 72); let m = 0, s = 0, n = 0; for (let j = e ? -72 : 0; j < 73 && o + j < GRID; j += 72) { const u = was[l + j], v = was[o + j], w = was[r + j]; m = Math.max(m, u, v, w); s += u + v + w; n += 3; } D[o] = it ? Math.max(was[o], s / n) : m; } }
  const edge = far.ring && far.ring.reduce((p, t) => p + t, 0) > HIGH * WAYS ? even(far.ring.map((t) => (t > 0 && t < 0.89 ? Math.asin(t) : NONE)), 3, 2) : null, out = edge && edge.map((e, a) => { const t = ((a + 0.5) / WAYS) * TAU; return far(Math.cos(e) * Math.sin(t), Math.sin(e), Math.cos(e) * Math.cos(t), 1); });
  
  let least = 2, top = 0, less = 1; if (edge) { let n = 0, all = 0, room = 0; for (let o = GRID / 2; o < GRID; o++) { const e = ((Math.floor(o / WAYS) + 0.5) / (GRID / WAYS) - 0.5) * (TAU / 2), c = Math.cos(e); n = Math.max(n, D[o] * Math.sin(e)); all += c * D[o]; room += c; }  less = Math.min(1, (0.25 * room) / all); top = mix(scalp(0, 1, 0, 1), n, PRESSED); least = Math.sin(Math.min(...edge)); }
  return (x, y9, z9) => { const y = y9 - 1.6, z = z9 + 0.005, d = root(x, y, z) || 1e-4; let may = far(x, y, z, d), sinks = null; const n = Math.max(d, readAt(D)); if (y > least * d) { const S = y / d, E = roundAt(edge); if (S > Math.sin(E)) { const o = roundAt(out), w = o * Math.cos(E), u = o * Math.sin(E), h = Math.max(0.01, top - u), p = (1 - S * S) / (w * w) + (S * S) / (h * h), q = (S * u) / (h * h); may = Math.min(may, (q + Math.sqrt(Math.max(0, q * q - p * ((u * u) / (h * h) - 1)))) / p);  const on = n * less - may, big = smooth(0.04, 0.1, on), up = Math.asin(S) - E; may += on * big * Math.sqrt(smooth(0, 0.2, up)); if (big) sinks = (p) => [p[0], p[1] - big * smooth(0.7, 0, up) * Math.tan(E) * Math.max(0, root(p[0], p[2] + 0.005, 0) - w), p[2]]; } } const s = Math.min(may, scalp(x, y, z, d)); const lies = n <= may || d <= s; if (lies && !sinks) return [x, y9, z9]; const off = free ? free(x, y9, z9) : 0; if (off === 1) return [x, y9, z9]; if (lies) return sinks([x, y9, z9]); const k = (s + ((d - s) * (may - s)) / (n - s)) / d;
     const X = x * k, Y = 1.6 + y * k, Z = z * k - 0.005 - AXIS, was = root(x, z9 - AXIS, 0), side = sideAt(X, Y, Z + AXIS) + 0.003, r = root(X, Z, 0) || 1e-4,  most = mix((r * may) / (d * k), NONE, smooth(-0.02, 0.03, Z + AXIS)), out9 = Math.max(1, Math.min(was, most, side + 0.12 * Math.max(0, was - side)) / r), p = [X * out9, Y, Z * out9 + AXIS]; const at = sinks ? sinks(p) : p; return off ? [mix(at[0], x, off), mix(at[1], y9, off), mix(at[2], z9, off)] : at; };
}

;$run.rule=2;$module("avatar/headwear.js",$m,{});
