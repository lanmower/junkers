import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lays.js";$run.rule=3;


import { clamp, mix, smooth } from "./person.js";
import { taut } from "./fall.js";

export const EASES = { tight: [0.002, 0.002, 0, 0.002], slim: [0.006, 0.006, 0, 0.001], loose: [0.015, 0.012, 0, 0.002], baggy: [0.03, 0.033, 0.015, 0.026], stiff: [0.014, 0.013, 0, 0.013], quilted: [0.026, 0.024, 0, 0.024], plate: [0, 0, 0, 0] };

const ROWS = 24, STEP = 0.02, ROOT = 5, ELBOW = 12, HANGS = 0.45, CONE = 0.16, FALL = 0.12, POOLS = 0.007, FULL = 2 * Math.PI;

const capped = (up) => smooth(0, 0.5, up);
export const ALONGS = Array.from({ length: ROWS }, (_, j) => -j * STEP);

function strung(R) { const n = R.length, B = R[0].length; for (let k = 0; k < B; k++) { const bent = HANGS * STEP * Math.min(0, Math.cos(((k + 0.5) / B) * FULL)), at = (j) => R[j][k] + bent * Math.max(0, j - ELBOW); for (let j = 0, to; j < n - 1; j = to) { let s = -9; const a = at(j); for (let i = j + 1; i < n; i++) { const g = (at(i) - a) / (i - j); if (g >= s) { s = g; to = i; } } for (let i = j + 1; i < to; i++) R[i][k] = a + s * (i - j) - bent * Math.max(0, i - ELBOW); } } }

export function tubed(rings, sculpted = false) {
  const B = rings[0].length, R = rings.map((r) => taut(Array.from(r)));
  
  for (let j = 0; j < ROOT; j++) for (let k = 0; k < B; k++) R[j][k] = mix(R[ROOT][k], R[j][k], sculpted ? capped(Math.sin(((k + 0.5) / B) * FULL)) : 0);
  if (sculpted) strung(R); else for (let k = 0; k < B; k++) { for (let j = 1; j < ROWS; j++) R[j][k] = Math.max(R[j][k], R[j - 1][k] - CONE * STEP); for (let j = ROWS - 2; j >= 0; j--) R[j][k] = Math.max(R[j][k], R[j + 1][k] - CONE * STEP); }
  
  for (let it = 0; it < 6; it++) for (let k = 0; k < B; k++) { let was = R[0][k]; for (let j = 1; j < ROWS - 1; j++) { const v = (was + R[j + 1][k]) / 2; was = R[j][k]; R[j][k] = Math.max(v, mix(was, v, 0.5)); } }
  return (a, u, v) => { const q = clamp(a / STEP, 0, ROWS - 1.001), j = q | 0, f = q - j, w = ((Math.atan2(u, v) / FULL + 1) % 1) * B - 0.5, k = Math.floor(w), g = w - k, k0 = (k + B) % B, k1 = (k + 1) % B; return mix(mix(R[j][k0], R[j][k1], g), mix(R[j + 1][k0], R[j + 1][k1], g), f); };
}


export function laidFrom({ n, at, ways, arm, trunk, sure = null, beside, rounds, hangs = 0 }) {
  const P = Float32Array.from(at), W = Float32Array.from(ways), Y1 = 0.015, A1 = 0.06, S1 = Math.sin(A1), C1 = Math.cos(A1), on = [], gap = new Float32Array(n), far = new Float32Array(n), of = (i) => smooth(0.6, 0.2, arm[i]) * smooth(0.86, 0.9, at[i * 3 + 1]) * smooth(1.36, 1.3, at[i * 3 + 1]);
  (() => { for (let i = 0; i < n; i++) { const o = i * 3, k = of(i), r = Math.sqrt(at[o] * at[o] + at[o + 2] * at[o + 2]); if (k <= 0 || r < 1e-6) continue; const R = Math.max(r, trunk(at[o + 1], at[o], at[o + 2])); gap[i] = R - r; far[i] = 0.5 * k * smooth(0.001, 0.008, gap[i]) * smooth(0.75, 0.4, (ways[o] * at[o] + ways[o + 2] * at[o + 2]) / r); P[o] *= R / r; P[o + 2] *= R / r; on.push(i); } })();
  const loose = on.filter((i) => far[i] > 0 && beside.n[i] ), N = new Float32Array(loose.length), L = loose.length, from = new Uint32Array(L + 1), all = new Float64Array(L), to9 = new Uint32Array(loose.reduce((m, i) => m + beside.n[i], 0)), by = new Float64Array(to9.length);
  (() => { for (let q = 0, m = 0; q < L; q++) { const i = loose[q], o = i * 3; let c = 0; for (let k = beside.from[i], e = k + beside.n[i]; k < e; k++) { const b = beside.to[k] * 3, x = at[b] - at[o], y = at[b + 1] - at[o + 1], z = at[b + 2] - at[o + 2]; to9[m] = b + 1; c += by[m++] = 1 / (0.002 + Math.sqrt(x * x + y * y + z * z)); } all[q] = c; from[q + 1] = m; } })();
  (() => { for (let it = 0; it < rounds; it++) { for (let q = 0, k = 0; q < L; q++) { const e = from[q + 1], i = loose[q]; let s = 0; for (; k < e; k++) s += by[k] * P[to9[k]]; N[q] = mix(P[i * 3 + 1], s / all[q], far[i]); } for (let q = 0; q < L; q++) P[loose[q] * 3 + 1] = N[q]; } })();
  on.forEach((i) => { const o = i * 3, k = of(i), x = P[o], y = P[o + 1], z = P[o + 2], r = Math.sqrt(x * x + z * z) || 1e-6, X = x / r, Z = z / r, R = trunk(y, x, z), dy = (trunk(y + Y1, x, z) - trunk(y - Y1, x, z)) / (2 * Y1), da = (trunk(y, X * C1 + Z * S1, Z * C1 - X * S1) - trunk(y, X * C1 - Z * S1, Z * C1 + X * S1)) / (2 * S1 * R), g = smooth(0.025, 0.003, gap[i]), l0 = Math.sqrt(1 + (dy * dy + da * da) * g * g), k1 = sure === null ? k : k * (1 - sure(i)), a = mix(W[o], (X - da * g * Z) / l0, k1), b = mix(W[o + 1], (-dy * g) / l0, k1), c = mix(W[o + 2], (Z + da * g * X) / l0, k1), l = Math.sqrt(a * a + b * b + c * c) || 1; W[o] = a / l; W[o + 1] = b / l; W[o + 2] = c / l; const to = far[i] > 0 ? R - gap[i] : r - gap[i]; P[o] = X * to; P[o + 2] = Z * to; });
  
  if (hangs > 0) for (let i = 0; i < n; i++) { const o = i * 3, k = W[o + 1] < 0 ? 0.8 * hangs * smooth(0.05, 0.09, at[o + 2]) * smooth(0.78, 0.84, at[o + 1]) * smooth(1.04, 0.96, at[o + 1]) * smooth(0.6, 0.2, arm[i]) : 0; if (k > 0) { W[o + 1] *= 1 - k; const l = Math.sqrt(W[o] * W[o] + W[o + 1] * W[o + 1] + W[o + 2] * W[o + 2]); W[o] /= l; W[o + 1] /= l; W[o + 2] /= l; } }
  return [P, W];
}

export function sloped(v, on, slope, up, { at, beside, d, rounds }) {
  
  const stirs = new Uint8Array(d.length).fill(1), { from, n, to } = beside, N = on.length, s = up ? 1 : -1, g = slope * slope;
  for (let it = 0, more = true; more && it < rounds; it++) { more = false; for (let q = 0; q < N; q++) { const i = on[it & 1 ? N - 1 - q : q]; if (stirs[i] === 0) continue; stirs[i] = 0; const was = v[i], a = from[i], e = a + n[i]; let V = was; for (let k = a; k < e; k++) { const j = to[k], rise = s * (v[j] - V) - 1e-5; if (!(rise > 0) || d[j] <= -1) continue; const o = i * 3, b = j * 3, x = at[b] - at[o], y = at[b + 1] - at[o + 1], z = at[b + 2] - at[o + 2], by = g * (x * x + y * y + z * z); if (rise * rise > by) { v[i] = v[j] - s * Math.sqrt(by); V = v[i]; more = true; } } if (V !== was) for (let k = a; k < e; k++) stirs[to[k]] = 1; } }
  return v;
}


export function evenOver(h, on, floor, keep, { d, at, out, beside, rounds, pull = 0 }) {
  const N = on.length, from = new Uint32Array(N + 1), own = new Float64Array(N), { from: first, n: count, to: next } = beside, most = on.reduce((m, i) => m + count[i], 0), to = new Uint32Array(most), by = new Float64Array(most), w = new Float64Array(N); let got = 0;
  for (let q = 0; q < N; q++) { const i = on[q], a = i * 3, x = at[a], y = at[a + 1], z = at[a + 2], X = out[a], Y = out[a + 1], Z = out[a + 2], H = h[i], px = x + X * H, py = y + Y * H, pz = z + Z * H, s0 = got; let c = 0, s = 0; for (let k = first[i], e = k + count[i]; k < e; k++) { const j = next[k], b = j * 3; if (d[j] <= -1) continue; const J = h[j], dx = at[b] + out[b] * J - px, dy = at[b + 1] + out[b + 1] * J - py, dz = at[b + 2] + out[b + 2] * J - pz, l2 = dx * dx + dy * dy + dz * dz, g = (1 + pull * (dx * dx + dz * dz) / (l2 + 1e-9)) / (0.002 + Math.sqrt(l2)); to[got] = j; by[got++] = g; c += g; } for (let k = s0; k < got; k++) { const b = to[k] * 3, g = by[k] / c; s += g * ((at[b] - x) * X + (at[b + 1] - y) * Y + (at[b + 2] - z) * Z); by[k] = g * (out[b] * X + out[b + 1] * Y + out[b + 2] * Z); } own[q] = s; from[q + 1] = got; }
  for (let it = 0; it < rounds; it++) { const g = it & 1 ? -0.53 + 0.21 * pull : 0.5; for (let q = 0, k = 0; q < N; q++) { const e = from[q + 1]; let s = own[q]; if (k === e) { w[q] = 0; continue; } for (; k < e; k++) s += by[k] * h[to[k]]; w[q] = s - h[on[q]]; } for (let q = 0; q < N; q++) { const i = on[q], v = h[i] + g * w[q] * keep[i]; h[i] = v > floor[i] ? v : floor[i]; } }
}

export function toped({ n, d, h, off, least, hangs, spans, at, out, trunk, tube, arm, alongArm, ease, girt, lainAt, lies, pull, rib, falls, over = false, past, cuff, mouth = 1, hung = false, rests = 0, puff, sure = null, beside, rounds, round = false }) {
  const on = []; (() => { for (let i = 0; i < n; i++) if (d[i] > -1) on.push(i); })();
  const floor = new Float32Array(n), keep = new Float32Array(n), low = new Float32Array(n);
  
  
  const faces = new Float64Array(n), gaps = new Float64Array(n), ofArm = (i) => smooth(0.3, 0.8, arm[i]);
  on.forEach((i) => { if (ofArm(i) === 0) return; const o = i * 3, s = at[o] < 0 ? -1 : 1, a = alongArm(at[o], at[o + 1]), u = (s * at[o] - 0.148 + at[o + 1] - 1.335) * Math.SQRT1_2, v = at[o + 2] + 0.004, r = Math.sqrt(u * u + v * v) || 1e-6, dot = ((s * out[o] + out[o + 1]) * Math.SQRT1_2 * u + out[o + 2] * v) / r, w = smooth(0.25, 0.55, dot) * Math.max(smooth(0.02, 0.12, a), round ? capped(u / r) * smooth(-0.02, 0.02, a) : 0); faces[i] = u / r; gaps[i] = w > 0 ? (w * Math.max(0, tube(a, u, v) - r)) / Math.max(0.4, dot) : 0; });
  on.forEach((i) => (low[i] = least(i) - spans[i] - (round ? ofArm(i) * gaps[i] : 0)));
  
  const bare = over || rests > 0 ? low.slice() : low; if (over || rests > 0) for (const i of on) bare[i] = least(i) - hangs[i];
  sloped(low, on, FALL, true, { at, beside, d, rounds: 40 });  on.forEach((i) => (low[i] = Math.max(low[i] +  (round ? ofArm(i) * gaps[i] : 0), least(i))));
  
  const over9 = ease[1] > 0 ? (ease[3] ?? ease[1]) / ease[1] : 1;
  on.forEach((i) => {
    const o = i * 3, x = at[o], y = at[o + 1], z = at[o + 2], a = alongArm(x, y), k = ofArm(i), e = Math.abs(d[i]); let lo = low[i], t = 0;
    if (k < 1) { const r = Math.sqrt(x * x + z * z) || 1e-6, dot = (out[o] * x + out[o + 2] * z) / r, w = smooth(0.25, 0.55, dot) * smooth(1.4, 1.34, y); const to = w > 0 ? trunk(y, x, z) - r : 0, far = w > 0 ? (w * Math.max(-rests, to)) / Math.max(0.4, dot) : 0, room = (ease[0] + (ease[2] ?? 0) * (x / r) ** 2 * smooth(1.28, 1.17, y)) * mix(0.35, 1, smooth(1.42, 1.3, y)); t += (1 - k) * (over ? Math.max(far + 0.2 * room, room) : far + room); if (over) lo = mix(lo, bare[i], (1 - k) * w);  else if (rests > 0) lo = mix(lo, Math.max(bare[i], Math.min(lo, to)), (1 - k) * w); }
    if (k > 0) { const soft = mix(1, over9, smooth(0, 0.8, faces[i]) * smooth(0.32, 0.14, a)), room = ease[1] * mix(0.35, 1, smooth(0, round ? 0.1 : 0.16, a)) * (round ? mix(1, 0.35, smooth(0.06, 0.32, a)) : 1); t += k * (hung || round ? gaps[i] + room * soft : (gaps[i] + room) * soft); t *= mix(1, mix(mouth, 1, Math.max(smooth(0, 0.08, e), smooth(0.2, 0.25, a))), k); }
    if (girt) t *= mix(girt(y), 1, k);
    
    if (puff) t += puff(i, y);
    if (lainAt) t *= mix(lainAt[0](y), lainAt[1](a), k);
    if (rib) { const end = smooth(0.03, 0.075, e); t = mix(Math.min(t, 0.005), t, mix(rib === "wrists" ? 1 : falls ? smooth(0.004, 0.05, e) : end, past ? 1 : end, k)); }
    
    const held = cuff && k === 1 ? smooth(cuff + 0.01, cuff - 0.002, e) : 0; if (cuff && k === 1) t = mix(t + POOLS * smooth(cuff + 0.1, cuff + 0.01, e), 0.002, held);
    if (lies[i] > 0) t *= mix(1, mix(0.1, 1, smooth(0.004, 0.06, e)), lies[i]);
    
    const grip = puff ? pull * (1 - k) : pull, hold = grip * smooth(0.055, 0.003, e);
    if (grip && t > 0) t *= (1 - hold) * mix(1, 0.006 / (0.006 + t), grip);
    h[i] = Math.max(lo + 0.2 * t, Math.min(lo, off) + t); floor[i] = lo + 0.2 * Math.min(t, ease[0]); keep[i] = mix(1, smooth(0, 0.03, e), lies[i]) * (1 - held) * (1 - hold) * (sure === null ? 1 : 1 - (1 - pull) * sure(i));
  });
  evenOver(h, on, floor, keep, { d, at, out, beside, rounds, pull }); if (round) rounded(h, on, floor, { d, at, out, alongArm, beside });
}

const TURN = Math.PI / 10;
function rounded(h, on, floor, { d, at, out, alongArm, beside }) {
  const P = [0, 0, 0], A = [0, 0, 0], B = [0, 0, 0], to = (v, i) => { for (let k = 0; k < 3; k++) v[k] = at[i * 3 + k] + out[i * 3 + k] * h[i]; return v; }, cap = [];
  for (const i of on) { const o = i * 3, a = alongArm(at[o], at[o + 1]); if (at[o + 1] < 1.29 || a < -0.03 || a > 0.08 || (Math.abs(out[o]) + out[o + 1]) * Math.SQRT1_2 < 0.1) continue; let up = -1, low = -1, m = 0.75, l = 0.75; for (let k = beside.from[i], e = k + beside.n[i]; k < e; k++) { const j = beside.to[k], b = j * 3; if (d[j] <= -1) continue; const g = (alongArm(at[b], at[b + 1]) - a) / Math.sqrt((at[b] - at[o]) ** 2 + (at[b + 1] - at[o + 1]) ** 2 + (at[b + 2] - at[o + 2]) ** 2); if (g > l) { l = g; low = j; } else if (-g > m) { m = -g; up = j; } } if (up >= 0 && low >= 0) cap.push([i, up, low]); }
  for (let it = 0; it < 10; it++) for (const [i, up, low] of cap) { to(P, i); to(A, up); to(B, low); let a = 0, b = 0, c = 0, n = 0; for (let k = 0; k < 3; k++) { const u = P[k] - A[k], v = B[k] - P[k]; a += u * u; b += v * v; c += u * v; } a = Math.sqrt(a); b = Math.sqrt(b); for (let k = 0; k < 3; k++) n += out[i * 3 + k] * ((P[k] - A[k]) / a - (B[k] - P[k]) / b); const turn = Math.acos(Math.min(1, c / (a * b))) - TURN; if (turn > 0 && n > 0) h[i] = Math.max(Math.min(h[i], floor[i]), h[i] - (turn * a * b) / (a + b)); }
}

;$run.rule=2;$module("avatar/lays.js",$m,{});
