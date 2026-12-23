import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./chestground.js";$run.rule=3;
import { clamp, mix, smooth } from "./person.js";
import { aheadOf, joins, told, torsoOf } from "./torso.js";

export const TOP = 1.376, LOW = 1.1, sideAt = (y) => mix(1.08, 1.3, smooth(1.25, 1.31, y));

const WORN = {
  none:   { give: 1,    up: 1.215, out: 0.081, deep: 0.98, full: 0.27, low: 1,   fold: 1.141, top: 1.332, mid: 0,    broad: 1.04 },
  soft:   { give: 0.95, up: 1.229, out: 0.079, deep: 1,    full: 0.44, low: 0.5, fold: 1.147, top: 1.339, mid: 0.05, broad: 1.02 },
  tshirt: { give: 0.78, up: 1.243, out: 0.077, deep: 1.04, full: 0.66, low: 0.1, fold: 1.155, top: 1.345, mid: 0.12, broad: 1 },
  lifted: { give: 0.84, up: 1.254, out: 0.073, deep: 1.04, full: 0.9,  low: 0,   fold: 1.168, top: 1.358,  mid: 0,    broad: 0.97 },
  sports: { give: 0.28, up: 1.24,  out: 0.079, deep: 0.68, full: 0.67, low: 0.1, fold: 1.154, top: 1.34,  mid: 0.67, broad: 1.08 },
};

export function formOf(C) {
  const W = WORN[C.bra], b = C.size, low = C.low * W.low, drop = low * (0.014 + 0.036 * b);
  const deep = (C.sculpt ? 0.009 + 0.085 * b : 0.014 + 0.058 * b + 0.016 * b * b) * W.deep;
  const support = W.full * (1 - W.mid) * smooth(0.06, 0.88, b);
  const shift = (C.cleavage - 0.4) * support * 0.024;
  return { give: W.give, deep, up: W.up - drop, top: W.top - 0.03 * low, fold: W.fold - 0.004 * b - 0.65 * drop,
    out: W.out + 0.014 * C.wide + 0.004 * low - shift, full: W.full, press: C.cleavage * support, sag: drop * 0.2, mid: W.mid, rim: TOP,
    wi: (0.067 + 0.014 * b) * W.broad - shift * 0.65, wo: (0.073 + (C.sculpt ? 0.089 : 0.04) * b) * W.broad + shift * 0.65,
    thumb: 0.96 + 0.34 * b };
}

function depthOf(F, X, y) {
  
  
  const above = y >= F.up, v = above ? (y - F.up) / (F.top - F.up) : (F.up - y) / (F.up - F.fold);
  if (v >= 1) return 0;
  const up = above ? v * v : 0, x = X - F.out - 0.008 * up;
  const t = x / ((x < 0 ? F.wi : F.wo) * (1 - 0.09 * up));
  if (Math.abs(t) >= 1) return 0;
  
  
  const u = t < 0 ? t * (1 - F.press * 0.9 * (1 - t * t)) : t;
  
  
  const roll = 0.55 * (1 + smooth(1 / 3, 1, u));
  if (!above) return Math.pow(Math.max(0, 1 - u * u - v * v), roll);
  
  return Math.pow(Math.max(0, 1 - u * u - F.full * up), roll) * Math.pow(1 - up, (1 - F.full) * (2 - F.full));
}





function depthAt(F, x, y) {
  const m = depthOf(F, x, y);
  if (x >= F.out) return m;
  const lift = F.mid * smooth(0.15, 1.15, (y - F.fold) / (F.up - F.fold));
  const join = smooth(-0.22, 0.67, (y - F.up) / (F.top - F.up));
  const fill = mix(lift, 0.96, join) * smooth(F.out, 0.012, x);
  return fill > 0 ? m + fill * Math.max(0, depthOf(F, F.out, y) - m) : m;
}
const THUMB = [[0, 0, 1], ...Array.from({ length: 8 }, (_, k) => [0.013 * Math.cos((k * Math.PI) / 4), 0.013 * Math.sin((k * Math.PI) / 4), 0.62]), ...Array.from({ length: 8 }, (_, k) => [0.025 * Math.cos(((k + 0.5) * Math.PI) / 4), 0.025 * Math.sin(((k + 0.5) * Math.PI) / 4), 0.24])], HEAVY = THUMB.reduce((t, p) => t + p[2], 0);

const laps = (n, f, a, b, c) => { for (let i = 0; i < n; i++) f(i, a, b, c); }, STEPG = 0.006, GX = 35, GY = 63, Y0 = 1.055;  function look(G, fill = null) { const width = G.length / GY, tell = (o) => { if (G[o] !== G[o]) G[o] = fill(((o / GY) | 0) * STEPG, Y0 + (o % GY) * STEPG); }; return (x, y) => { const a = Math.min(width - 1.001, Math.abs(x) / STEPG), b = y <= Y0 ? 0 : Math.min(GY - 1.001, (y - Y0) / STEPG), i = a | 0, j = b | 0, f = a - i, h = b - j, o = i * GY + j; if (fill !== null) { tell(o); tell(o + 1); tell(o + GY); tell(o + GY + 1); } const p = G[o], q = G[o + GY]; return (p + (G[o + 1] - p) * h) * (1 - f) + (q + (G[o + GY + 1] - q) * h) * f; }; }

export const gridded = (f) => look(new Float64Array(GX * GY).fill(NaN), f);

const overOf = (x, z, round) => { if (!round) return x / STEPG; const w = Math.atan2(x, z); return ((w < -1.571 ? w + 6.2832 : w) * (GX - 1.5)) / 3.1416; };
function sheetOf(std, tri, s, round, tall) {
  const n = std.length / 3, longer = (A) => { const B = new A.constructor(2 * A.length); B.set(A); return B; }; let at = new Int32Array(8 * GX * GY), by = new Float64Array(8 * GX * GY), c = 0; const X = new Float64Array(n).fill(NaN), Y = new Float64Array(n), R = new Float64Array(n), put = (i) => { if (X[i] === X[i]) return; const x = s * std[i * 3], z = std[i * 3 + 2]; X[i] = overOf(x, z, round); R[i] = round ? Math.hypot(x, z) : z; };
  laps(n, (i) => { Y[i] = (std[i * 3 + 1] - Y0) / tall; });
  laps(tri.length / 3, (f) => { const i = tri[f * 3], j = tri[f * 3 + 1], k = tri[f * 3 + 2], Ay = Y[i], By = Y[j], Cy = Y[k], y0 = Math.min(Ay, By, Cy), y1 = Math.max(Ay, By, Cy); if (y1 < 0 || y0 > GY) return; put(i); put(j); put(k); const Ax = X[i], Bx = X[j], Cx = X[k], Ar = R[i], Br = R[j], Cr = R[k], x0 = Math.min(Ax, Bx, Cx), x1 = Math.max(Ax, Bx, Cx), D = (Bx - Ax) * (Cy - Ay) - (Cx - Ax) * (By - Ay); if (x1 < 0 || Math.abs(D) < 1e-9 || Math.min(Ar, Br, Cr) < 0 || Math.max(Ar, Br, Cr) > 0.2 || (round && x1 - x0 > 12)) return;
    for (let a = Math.max(0, Math.ceil(x0)); a <= Math.min(GX - 1, x1); a++) for (let b = Math.max(0, Math.ceil(y0)); b <= Math.min(GY - 1, y1); b++) { const u = ((Bx - a) * (Cy - b) - (Cx - a) * (By - b)) / D, v = ((Cx - a) * (Ay - b) - (Ax - a) * (Cy - b)) / D, w = 1 - u - v; if (Math.min(u, v, w) > -1e-9) { if (c === at.length) { at = longer(at); by = longer(by); } at[c] = a * GY + b; at[c + 1] = i; at[c + 2] = j; at[c + 3] = k; by[c] = u; by[c + 1] = v; by[c + 2] = w; by[c + 3] = u * Ar + v * Br + w * Cr; c += 4; } } });
  return { at, by, n: c / 4 };
}

export function saidBy(std, tri, of = null, lies = {}) {
  const n = GX * GY, ROUND = 0.0075, sides = (round, tall) => [1, -1].map((s) => sheetOf(std, tri, s, round, tall));
  const read = ({ at, by, n: many }, of) => { const G = new Float64Array(n).fill(-1), top = new Float64Array(n).fill(-1); laps(many, (h) => { const q = h * 4, o = at[q], z = by[q + 3]; if (!(z > top[o])) return; if (of === null) { top[o] = G[o] = z; return; } const A = of[at[q + 1]], B = of[at[q + 2]], C = of[at[q + 3]]; if (Math.min(A, B, C) <= -1) return; top[o] = z; G[o] = by[q] * A + by[q + 1] * B + by[q + 2] * C; }); if (of === null) { const own = new Float64Array(n).fill(1); for (let o = GY; o < n; o++) if (top[o] < 0) G[o] = G[o - GY]; for (let it = 0; it < 4; it++) { const w = G.slice(); laps(GX - 1, evens, G, w, own); } } return look(G); };
  if (of === null) { const [L, M] = sides(false, STEPG).map((h) => read(h, null)); return (x, y) => (x < 0 ? M : L)(Math.abs(x), y); }
  const [before, about] = (lies.sheets ??= [sides(false, ROUND), sides(true, ROUND)]).map((two) => two.map((h) => read(h, of)));
  
  
  return (x, y, z) => { const a = Math.abs(x), round = z < a; return (round ? about : before)[x < 0 ? 1 : 0](overOf(a, z, round) * STEPG, Y0 + ((y - Y0) * STEPG) / ROUND); };
}

function formGrid(F) {
  
  
  
  
  const lo = Math.max(0, Math.floor((F.fold - Y0) / STEPG)), hi = Math.min(GY - 1, Math.ceil((F.top - Y0) / STEPG));
  const far = Math.ceil((F.out + F.wo) / STEPG) + 2, pad = Math.ceil((0.025 * F.thumb) / STEPG) + 1;
  const R = new Float64Array((far + 1) * GY), G = new Float64Array((far + pad + 1) * GY);
  for (let a = 0; a < far; a++) for (let b = lo; b <= hi; b++) R[a * GY + b] = depthAt(F, a * STEPG, Y0 + b * STEPG);
  const at = look(R);
  let most = 0;
  laps(far + pad, (a) => {
    const span = F.thumb * (1 - F.press * 0.94 * smooth(F.out, 0, a * STEPG));
    for (let b = Math.max(0, lo - pad); b < Math.min(GY, hi + pad + 1); b++) {
      let s = 0;
      for (const t of THUMB) s += t[2] * at(a * STEPG + t[0] * span, Y0 + b * STEPG + t[1] * F.thumb);
      s /= HEAVY;
      G[a * GY + b] = s;
      if (s > most) most = s;
    }
  });
  if (most > 0) for (let i = 0; i < G.length; i++) G[i] /= most;
  return G;
}
export function ownAt(x, y, z, arm) { return smooth(LOW - 0.035, LOW + 0.02, y) * smooth(TOP + 0.008, TOP - 0.024, y) * smooth(sideAt(y) + 0.06, sideAt(y) - 0.08, Math.abs(Math.atan2(x, z))) * smooth(0.75, 0.4, arm); }

function swells(a, Z, inside) { for (let b = 1; b < GY - 1; b++) { const o = a * GY + b; if (inside[o]) Z[o] += 1.8 * ((Z[a ? o - GY : o + GY] + Z[o + GY] + Z[o - 1] + Z[o + 1]) / 4 - Z[o]); } } function evens(a, Z, w, own) { for (let b = 1; b < GY - 1; b++) { const o = a * GY + b; if (own[o] > 0.02) Z[o] = w[o] + (own[o] < 0.98 ? 0.6 : 0.3) * ((w[a ? o - GY : o + GY] + w[o + GY] + w[o - 1] + w[o + 1]) / 4 - w[o]); } }
function wallGrid(std, of, armW, hers) {
  const n = GX * GY, Z = new Float64Array(n), A = new Float64Array(n), K = new Float64Array(n); of.forEach((i) => { const x = Math.abs(std[i * 3]), y = std[i * 3 + 1], z = std[i * 3 + 2], ca = x / STEPG, cb = (y - Y0) / STEPG; for (let a = Math.max(0, Math.ceil(ca - 3)); a <= Math.min(GX - 1, ca + 3); a++) for (let b = Math.max(0, Math.ceil(cb - 3)); b <= Math.min(GY - 1, cb + 3); b++) { const g = Math.exp(-((a - ca) ** 2 + (b - cb) ** 2) / 2.2); Z[a * GY + b] += g * z; A[a * GY + b] += g * armW[i]; K[a * GY + b] += g; } });
  const inside = new Uint8Array(n), own = new Float64Array(n); for (let b = 0; b < GY; b++) for (let a = 0; a < GX; a++) { const o = a * GY + b; if (K[o] > 0.02) { Z[o] /= K[o]; A[o] /= K[o]; } else { Z[o] = a ? Z[o - GY] : b ? Z[o - 1] : 0; A[o] = a ? A[o - GY] : b ? A[o - 1] : 0; } own[o] = ownAt(a * STEPG, Y0 + b * STEPG, Z[o], A[o]); inside[o] = own[o] > 0.5 ? 1 : 0; }
   if (hers) { const all = own.fill(1); for (let it = 0; it < 60; it++) { const w = A.slice(); laps(GX - 1, evens, A, w, all); } return [null, look(A), look(Z)]; }
  const painted = Z.slice(); for (let it = 0; it < 60; it++) laps(GX - 1, swells, Z, inside);
  for (let a = 0; a < GX; a++) for (let b = 0; b < GY; b++) { const o = a * GY + b, t = clamp((TOP - Y0 - b * STEPG) / (TOP - LOW)); if (inside[o]) Z[o] += 0.008 * Math.sin(Math.PI * t) * (1 - smooth(0.095, 0.15, a * STEPG)); }
  for (let it = 0; it < 24; it++) { const w = Z.slice(); laps(GX - 1, evens, Z, w, own); }
  return [look(Z), look(A), look(painted)];
}

export const owns = (x, y, z) => (z > 0.02 ? ownAt(x, y, z, 0) : 0);

export function groundOf(C, std, n, armW) {
  const hers = C.sculpt, F = formOf(C), of = []; laps(n, (i) => { const x = std[i * 3], y = std[i * 3 + 1], z = std[i * 3 + 2]; if (y > LOW - 0.06 && y < (F.rim ?? TOP) + 0.02 && z > 0.005 && armW[i] < 0.8 && Math.abs(Math.atan2(x, z)) < sideAt(y) + 0.12) of.push(i); });
  if (of.length < 40) return null;
  const [wallAt, armAt, paintedAt] = wallGrid(std, of, armW, hers), outAt = look(formGrid(F)), ring = hers ? torsoOf(F, outAt) : null, ahead = hers ? aheadOf(ring) : null, ownsAt = hers ? (x, y) => told(y, 0) * (1 - joins(Math.abs(x), y)) * smooth(0.185, 0.14, Math.abs(x)) * smooth(0.8, 0.3, armAt(x, y)) : (x, y) => ownAt(x, y, wallAt(x, y), armAt(x, y)), aside = (x, d) => d * 0.05 * (1 - 0.8 * F.mid) * smooth(0.02, 0.05, Math.abs(x)), zAt = hers ? gridded((x, y) => { const o = ownsAt(x, y); return o > 0 ? mix(paintedAt(x, y), ahead(x, y),  smooth(0, 0.3, o)) : paintedAt(x, y); }) : (x0, y) => { const a = Math.abs(x0), x = Math.max(0, a - aside(a, F.deep * outAt(a, y))); return wallAt(x, y) + F.deep * outAt(x, y) * ownsAt(x, y); };
  const fullest = (zAt) => { let m = -9, s = 0, X = 0, Y = 0; for (let t = 0; t < 2; t++) for (let x = 0.036; x < 0.134; x += 0.004) for (let y = 1.13; y < 1.312; y += 0.004) { const z = zAt(x, y); if (!t) m = Math.max(m, z); else if (z > m - 0.003) { s++; X += x; Y += y; } } return [X / s, Y / s]; }, whole = hers ? zAt : (x, y) => wallAt(x, y) + F.deep * outAt(x, y), P0 = fullest(paintedAt), P1 = fullest(whole);
  const went = Math.max(0, P1[0] - P0[0]), beside = (x, y) => Math.max(0, whole(x, y) - paintedAt(x, y)) + went * smooth(TOP, mix(F.up, TOP, 0.4), y) * smooth(LOW, F.fold, y);
  return { F, of, ring, wallAt, armAt, paintedAt, outAt, ownsAt, aside, zAt, P0, P1, beside };
}

;$run.rule=2;$module("avatar/chestground.js",$m,{});
