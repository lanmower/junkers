import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./chest.js";$run.rule=3;



import { clamp, mix, smooth } from "./person.js";
import { taut } from "./fall.js";
import { spreadOf } from "./chests.js";
import { LOW, TOP, groundOf, ownAt, sideAt } from "./chestground.js";
import { joins, told } from "./torso.js";

export function chested(C, std, n, armW, ground = groundOf(C, std, n, armW), eases = null) {
  if (!ground) return null;
  const { F, of, ring, wallAt, armAt, paintedAt, outAt, ownsAt, aside, zAt, P0, P1 } = ground, cut = new Map(), spread = spreadOf(n), flat = new Map(), own = new Map(), cups = new Map();
  
  const round = (x, y, z, arm, o) => { const way = Math.atan2(x, z), r = Math.hypot(x, z), k = told(y, Math.abs(way)) * smooth(0.7, 0.2, arm), to = k > 0 ? mix(1, ring(y, way) / (r || 1), k) : 1; o[0] = x * to; o[1] = y; o[2] = z * to; return o; }, laid = ring ? (x, y, z, e0, arm) => round(x, y, z, arm, [0, 0, 0, 0]) : (x, y, z, e0) => { const zw = wallAt(x, y), e = ownAt(x, y, zw, armAt(x, y)), d = outAt(x, y) * ownsAt(x, y) * F.deep, t = clamp((F.top - y) / (F.top - F.fold)); return [x + (x < 0 ? -1 : 1) * aside(x, d), y, mix(e0 > 0.5 ? zw : z, zw, smooth(0.02, 0.5, e)) + d, F.sag * (d / (F.deep || 1)) * smooth(0.2, 0.9, t)]; };
  
  const carried = (x, y) => { const v = y - P0[1], w = smooth(1, 0, Math.hypot((Math.abs(x) - P0[0]) / 0.08, v > 0 ? v / 0.024 : v / 0.12)); return [x + (x < 0 ? -1 : 1) * (P1[0] - P0[0]) * w, y + (P1[1] - P0[1]) * w]; };
  
  const fore = ring && new Set(of); if (ring) for (let i = 0, o = [0, 0, 0], a = 0; i < n; i++, a += 3) if (std[a + 1] > 1.045 && std[a + 1] < 1.41 && armW[i] < 0.7 && !fore.has(i)) { round(std[a], std[a + 1], std[a + 2], armW[i], o); std[a] = o[0]; std[a + 2] = o[2]; }
  const  onFold = (y) => (ring ? y + (F.fold - y) * smooth(0.009, 0.005, Math.abs(y - F.fold)) : y);
  of.forEach((i) => { const o = i * 3, x = std[o], y = std[o + 1], z = std[o + 2], e0 = ring ? told(y, 0) * smooth(0.7, 0.2, armW[i]) : ownAt(x, y, z, armW[i]); if (!(e0 > 0)) return; const g = smooth(0.5, 0.8, e0), p = laid(x + (spread ? spread[i * 2] * g : 0), onFold(y + (spread ? spread[i * 2 + 1] * g : 0)), z, e0, armW[i]); flat.set(i, p.slice(0, 3)); cut.set(i, [smooth(0, 0.4, ring ? e0 * smooth(0.185, 0.13, Math.abs(x)) : e0), z]); if (spread) for (const [m, q] of [[own, laid(x, y, z, e0, armW[i])], [cups, laid(...carried(x, y), z, e0, armW[i])]]) m.set(i, [q[0], q[1] - q[3], q[2]]); std[o] = p[0]; std[o + 1] = p[1] - p[3]; std[o + 2] = p[2]; });
  
  if (ring && eases !== null) { const was = std.slice(); eases((x, y) => 0.95 * joins(x, y)); for (const m of [flat, own, cups]) for (const [i, p] of m) for (let e = 0; e < 3; e++) p[e] += std[i * 3 + e] - was[i * 3 + e]; }
  
  const frontAt = ring ?? ((y, th) => { const sn = Math.sin(th), cs = Math.cos(th); let lo = 0.06, hi = 0.34; for (let it = 0; it < 14; it++) { const r = (lo + hi) / 2; if (r * cs < zAt(r * sn, y)) lo = r; else hi = r; } return (lo + hi) / 2; });
  const rings = (half) => everyRow(half).map((r, j) => { const y = HEIGHTS[j], g = ring ? told(y, 0) : smooth(LOW - 0.02, LOW + 0.04, y) * smooth(TOP, TOP - 0.04, y); if (g <= 0) return r; const o = Float32Array.from(r); for (let k = 0; k < BINS / 2; k++) { const th = ((k + 0.5) / BINS) * FULL, w = ring ? smooth(0.8, 1, told(y, th)) : g * smooth(sideAt(y) - 0.12, sideAt(y) - 0.4, th); if (!(w > 0)) break; const f = frontAt(y, th), m = BINS - 1 - k; o[k] = mix(r[k], f, w); o[m] = mix(r[m], f, w); } return o; });
  return { flat, cut, painted: paintedAt, own, cups, rings };
}

export const everyRow = (half) => HEIGHTS.map((_, j) => { const a = half[j >> 1], b = half[(j + 1) >> 1] ?? a; return j & 1 ? a.map((v, k) => (v + b[k]) / 2) : a; });


const EVEN = 0.06;
export const CLOTHS = { tight: [0.35, 1.1, 0.1, EVEN], slim: [0.32, 0.4, 0.3, EVEN], loose: [0.6, 0.12, 0, EVEN], baggy: [1, 0.12, 0, EVEN], stiff: [1, 0.12, 0.3, EVEN], quilted: [1, 0.06, 0, EVEN], plate: [1, 0.22, 0.9, EVEN],  formed: [0.6, 2.2, 0, 0.07],  own: [0.18, 1.85, 0.025, 0.036] };

export const clothsOf = (hang, hers) => { const r = CLOTHS[hang] ?? CLOTHS.slim; return hers ? r : [1, r[1], r[2], hang === "plate" ? 0.1 : EVEN]; };
const laps = (n, f) => { for (let i = 0; i < n; i++) f(i); }, BINS = 72, ROWS = 56, STEP = 0.01, HIGH = 1.36,  SEAT = 50,  RIBS = 1.17, HIP = 0.92, TAKEN = 0.65, FULL = 2 * Math.PI, around = (k) => Math.abs((((k + 0.5) / BINS + 0.5) % 1) * FULL - Math.PI), OUTER = Float64Array.from({ length: BINS }, (_, k) => smooth(0.42, 0.7, around(k))),  SIDES = Float64Array.from({ length: BINS }, (_, k) => Math.sin(around(k)) ** 4), FLAT = Float64Array.from({ length: BINS }, (_, k) => smooth(0.35, 0.8, Math.abs(Math.cos(around(k)))));

export function hanging(rings, across, goes, down, round, held, falls = false) {
  
  const N = ROWS * BINS, at0 = new Float64Array(N), R = new Float64Array(N); rings.forEach((r, j) => at0.set(r, j * BINS)); R.set(at0);
  
  
  let full = 0, far = 0; laps(26, (j) => { for (let k = 0; k < BINS; k++) if (around(k) < 1.37 && at0[j * BINS + k] > far) { far = at0[j * BINS + k]; full = HIGH - j * STEP; } });
  const tauts = []; for (let j = 0; j < 48; j += 2) tauts.push(taut(Array.from(rings[j]))); laps(46, (j) => { const y = HIGH - j * STEP, Ta = tauts[j >> 1], Tb = tauts[(j + 1) >> 1], T = j & 1 ? Ta.map((v, k) => (v + Tb[k]) / 2) : Ta, up = smooth(1.36, 1.315, y) * smooth(0.9, 0.97, y), g = mix(across, Math.max(across, 0.8), smooth(full, full - 0.07, y)) * up, o = j * BINS; for (let k = 0; k < BINS; k++) { const r = at0[o + k], s = T[k] - r; if (s > 0) R[o + k] = r + mix(g, Math.min(up, Math.max(g, 0.8 * up)), OUTER[k]) * s; } });
  const waist = Math.min(1, goes / CLOTHS.loose[1]), slim = mix(goes, CLOTHS.slim[1], waist); if (falls & 1) (() => { const a = Math.round((HIGH - RIBS) / STEP), b = Math.round((HIGH - HIP) / STEP); for (let k = 0; k < BINS; k++) { const r0 = R[a * BINS + k], r1 = Math.max(r0, at0[b * BINS + k]), on = (j) => mix(r0, r1, clamp((j - a) / (b - a))); let room = 0; for (let j = a + 1; j < b; j++) room = Math.max(room, on(j) - at0[j * BINS + k]); for (let j = a + 1; j < ROWS; j++) { const o = j * BINS + k, t = clamp((j - a) / (b - a)); R[o] = Math.max(at0[o], on(j) - (falls & 8 ? 0 : waist * TAKEN * SIDES[k]) * room * 6.75 * t * (1 - t) ** 2); } } })();
  
  if (down > 0) laps(BINS, (k) => { const side = falls & 8 ? 1 - FLAT[k] : 0, much = down * ((falls & 7) === 1 && around(k) < 1.57 ? side : FLAT[k] + side); if (!(much > 0)) return; let a = 0; for (let j = 0; j < 26; j++) if (R[j * BINS + k] > R[a * BINS + k]) a = j; const to = held ? Math.round((HIGH - held) / STEP) : falls & 4 ? SEAT : Math.round(mix(42, ROWS - 1, side)); do { const r0 = R[a * BINS + k]; let b = a + 1, most = -9; for (let j = a + 1; j <= to && j < ROWS; j++) { const s = (R[j * BINS + k] - r0) / (j - a); if (s >= most) { most = s; b = j; } } for (let j = a + 1; j < b; j++) { const o = j * BINS + k; R[o] = mix(R[o], Math.max(R[o], r0 + most * (j - a)), much); } a = b; } while ((falls & 4 || side > 0) && a < to); });
  (() => { for (let j = 1; j < ROWS - 1; j++) for (let k = 0; k < BINS; k++) { const o = j * BINS + k; R[o] = Math.max(R[o], R[o - BINS] - (falls & 1 ? (down > 0 || HIGH - j * STEP <= RIBS ? mix(goes, slim, falls & 8 ? 0 : SIDES[k]) : slim) : falls & 2 && around(k) < 1.57 ? mix(goes, Math.min(goes, CLOTHS.stiff[1]), FLAT[k]) : goes) * STEP); } })();
  if (held) (() => { const jh = Math.max(0, Math.round((HIGH - held) / STEP));  for (let k = 0; k < BINS; k++) { let a = 0; for (let j = 0; j < jh; j++) if (R[j * BINS + k] >= R[a * BINS + k]) a = j; const r0 = R[a * BINS + k], r1 = at0[jh * BINS + k] + 0.004; for (let j = a + 1; j < ROWS; j++) { const o = j * BINS + k; R[o] = Math.max(at0[o], Math.min(R[o], j >= jh ? r1 + 0.1 * (j - jh) * STEP : mix(r0, r1, (j - a) / (jh - a)))); } } })();
  
  (() => { for (let it = 0, w = R, to = R.slice(), was; it < 8 ; it++, was = w, w = to, to = was) for (let j = 1; j < ROWS - 1; j++) for (let i = j * BINS, o = i, e = i + BINS - 1; i <= e; i++) { const v = 0.4 * w[i] + 0.13 * (w[i > o ? i - 1 : e] + w[i < e ? i + 1 : o]) + 0.17 * (w[i - BINS] + w[i + BINS]); to[i] = v > at0[i] ? v : at0[i]; } })();
  
  (() => { const rows = 40, A = Math.min(9, Math.round(round / ((0.15 * FULL) / BINS))), D = Math.max(2, Math.round((0.28 * round) / STEP)), S = evened(R, rows, A, D, false), L = new Float64Array(rows * BINS);  for (let it = 0; it < 2; it++) { for (let i = 0; i < L.length; i++) L[i] = R[i] - S[i]; evened(L, rows, A, D, false).forEach((v, i) => (S[i] += v)); } for (let i = 0; i < L.length; i++) L[i] = Math.max(0, R[i] - S[i]); const U = evened(evened(L, rows, A, D, true), rows, A, D, false);
    laps(rows, (j) => { const y = HIGH - j * STEP, g = smooth(1.36, 1.315, y) * smooth(1.04, 1.12, y); if (g > 0) for (let k = 0; k < BINS; k++) { const o = j * BINS + k; R[o] += g * FORE[k] * (S[o] + U[o] - R[o]); } }); })();
  return (y, x, z) => { const u = clamp((HIGH - y) / STEP, 0, ROWS - 1.001), j = u | 0, f = u - j, w = (((Math.atan2(x, z) / FULL) % 1) + 1) % 1 * BINS - 0.5, k = Math.floor(w), g = w - k, p = j * BINS, q = p + BINS, k0 = (k + BINS) % BINS, k1 = (k + 1) % BINS, a = R[p + k0], b = R[q + k0]; return (a + (R[p + k1] - a) * g) * (1 - f) + (b + (R[q + k1] - b) * g) * f; };
}

const FORE = Float64Array.from({ length: BINS }, (_, k) => smooth(1.6, 1.15, around(k)));

const shares = (n) => { const w = Float64Array.from({ length: n + 1 }, (_, b) => Math.cos((Math.PI / 2) * (b / (n + 1))) ** 2), all = w.reduce((t, v) => t + 2 * v, -1); return w.map((v) => v / all); };
function evened(V, rows, A, D, most) { const W = BINS + 2 * A, T = new Float64Array((rows + 2 * D) * BINS), O = new Float64Array(rows * BINS), r = new Float64Array(W), wa = shares(A), wd = shares(D);
  for (let j = 0; j < rows; j++) { const o = j * BINS, t = (j + D) * BINS; for (let k = 0; k < W; k++) r[k] = V[o + ((k + BINS - A) % BINS)]; for (let k = 0; k < BINS; k++) { let s = most ? r[k + A] : wa[0] * r[k + A]; if (most) for (let b = 0; b <= 2 * A; b++) { if (r[k + b] > s) s = r[k + b]; } else for (let b = 1; b <= A; b++) s += wa[b] * (r[k + A - b] + r[k + A + b]); T[t + k] = s; } }
  for (let b = 0; b < D; b++) { T.copyWithin(b * BINS, D * BINS, (D + 1) * BINS); T.copyWithin((rows + D + b) * BINS, (rows + D - 1) * BINS, (rows + D) * BINS); }
  for (let j = 0; j < rows; j++) for (let k = 0; k < BINS; k++) { const c = (j + D) * BINS + k; let s = most ? T[c] : wd[0] * T[c]; for (let i = 1; i <= D; i++) { const p = T[c - i * BINS], q = T[c + i * BINS]; if (!most) s += wd[i] * (p + q); else { if (p > s) s = p; if (q > s) s = q; } } O[j * BINS + k] = s; }
  return O;
}
const HEIGHTS = Array.from({ length: ROWS }, (_, j) => HIGH - j * STEP);
export const EVERY2 = HEIGHTS.filter((_, j) => !(j & 1)), BINS9 = BINS;

;$run.rule=2;$module("avatar/chest.js",$m,{});
