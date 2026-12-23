import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./built.js";$run.rule=3;

import { BI, J0, clamp, held, mix, mixedOf, smooth } from "./person.js";
import { womanOf } from "./necks.js";
import { laps } from "./laps.js";

const SLIM = 10, MAN = 11, STRONG = 12, HEAVY = 13;


const thinOf = (P) => { const B = P.body, age = Number(P.raw?.face?.age) || 30; return Math.max(clamp((0.88 - Math.min(B.bulk, B.wide)) / 0.16), smooth(22, 17, age), 0.6 * smooth(55, 75, age)); };
export function builtOf(P) {
  const { w, picks } = mixedOf(P); if (held(P) || womanOf(P) || picks.length > 0 || w[0] + w[3] > 0) return null;
  const strong = w[1] * smooth(0, 1, P.body.muscle ?? 0), thin = P.face?.kind === "man" ? thinOf(P) : 1;
  return [[SLIM, (w[1] - strong) * thin], [MAN, (w[1] - strong) * (1 - thin)], [STRONG, strong], [HEAVY, w[2]]].filter(([, k]) => k > 0.004);
}

export const paunchOf = (P) => smooth(0.02, 0.3, builtOf(P)?.find(([n]) => n === HEAVY)?.[1] ?? 0);

export const bodiesOf = (P) => { const b = builtOf(P); return b ? [...new Map([...(Math.max(...brawnier(P, b)) > 0.004 ? [[MAN, 0], [STRONG, 0]] : []), ...b])].sort(([a], [c]) => a - c) : mixedOf(P).picks; };

const PART = 0.2; 
const shown = (P) => { const b = builtOf(P) ?? [], own = b.reduce((t, [n, s]) => t + (n < HEAVY ? s : 0), 0), strong = b.find(([n]) => n === STRONG)?.[1] ?? 0, more = own * (1 - (1 - clamp(P.body.muscle ?? 0)) ** 2); return strong > 0 && more > strong ? b.map(([n, s]) => [n, n === STRONG ? more : n < STRONG ? (s * (own - more)) / (own - strong) : s]) : b; };
export const formsOf = (P) => { const b = shown(P).filter(([, s]) => s >= PART), all = b.reduce((t, [, s]) => t + s, 0); return b.map(([n, s]) => [n, s / all]); };



const DEEPER = 0.15, PLAIN = [0.5, 0.8], brawnier = (P, b) => { const of = (n) => b?.find(([k]) => k === n)?.[1] ?? 0, plain = of(MAN), own = P.face?.kind === "man" ? plain : of(SLIM) * (1 - thinOf(P)), m = P.body.muscle ?? 0, whole = smooth(0.93, 1, P.body.bulk ?? 1), big = smooth(1, 1.1, P.body.bulk ?? 1); return [0, DEEPER].map((from, k) => (k ? own : plain) * Math.max(smooth(from, 0.3, m), mix(PLAIN[k], 1, big) * whole)); };

export const armedBy = (P) => (brawnOf(P) ?? []).find(([n]) => n === STRONG)?.[1] ?? 0;
export function brawnOf(P) { const b = builtOf(P), more = b ? brawnier(P, b)[0] : 0; return more > 0.004 ? [...b.filter(([n]) => n !== STRONG).map(([n, s]) => [n, n === MAN ? s - more : s]), [STRONG, more + (b.find(([n]) => n === STRONG)?.[1] ?? 0)]].sort(([a], [c]) => a - c) : b; }

export function brawned(P, std, n, u, of, table) {
  const [more, deep] = brawnier(P, builtOf(P)), a = Math.max(more, deep) > 0.004 && table(MAN), b = a && table(STRONG); if (!b) return;
  laps(n, (i, e) => { for (; i < e; i++) { const j = (of ? of[i] : i) * 3, x = Math.abs(a[j]) * u, y = a[j + 1] * u, s = u * mix(deep * smooth(1.1, 1.23, y), more * Math.max(smooth(1.06, 1.18, y), smooth(0.2, 0.24, x)), smooth(0.07, 0.15, x)); if (s > 0) for (let k = 0; k < 3; k++) std[i * 3 + k] += s * (b[j + k] - a[j + k]); } });
}

export const rowOf = (P, rows, b = builtOf(P)) => b && rows[0].map((_, k) => b.reduce((t, [n, s]) => t + s * rows[n - SLIM][k], 0));

export const backOf = (P) => (P.hers?.figure ? 1 : builtOf(P)?.find(([n]) => n === HEAVY)?.[1] ?? 0);

export const rootOf = (P) => (brawnOf(P) ?? []).reduce((t, [n, s]) => t + (n === STRONG ? 1.6 * s : n <= HEAVY ? s : 0), 0);

const LOW = 0.025, NARROW = [0.86, 0.88, 0.94, 0.96], own9 = (P) => (brawnOf(P) ?? []).filter(([n]) => n >= SLIM && n <= HEAVY);

export const nearerOf = (P) => own9(P).reduce((t, [n, s]) => t - s * (1 - NARROW[n - SLIM]), 1);
export const stands = (P, M) => { const own = own9(P).reduce((t, [, s]) => t + s, 0); return own > 0 ? { ...M, sh: M.sh * nearerOf(P), low: LOW * own } : M; };

const LINE = 0.004;
export function seatCloses(std, n, armW, q, nq) {
  const R = new Float32Array(26), row = (y) => Math.max(0, Math.min(24.999, (y - 0.82) / 0.01)); for (let i = 0; i < n; i++) { const o = i * 3, y = std[o + 1]; if (armW[i] > 0.3 || y < 0.81 || y > 1.08 || Math.abs(std[o]) > 0.1) continue; const j = Math.round(row(y)); R[j] = Math.max(R[j], -std[o + 2]); }
  
  const low = new Map(); for (let f = 0; f < nq * 4; f++) { const a = q[f], b = q[f - (f & 3) + ((f + 1) & 3)]; for (const [m, e] of [[a, b], [b, a]]) if (Math.abs(std[m * 3]) < 0.003 && std[m * 3 + 1] < 0.87 && std[m * 3 + 2] > -0.07 && Math.abs(std[e * 3]) > 0.003) low.set(m, Math.min(low.get(m) ?? 9, std[e * 3 + 1])); } for (const [m, y] of low) std[m * 3 + 1] = Math.min(std[m * 3 + 1], y);
  for (let j = 1; j < 26; j++) if (!R[j]) R[j] = R[j - 1]; for (let t = 0; t < 4; t++) { const was = R.slice(); for (let j = 1; j < 25; j++) R[j] = (was[j - 1] + 2 * was[j] + was[j + 1]) / 4; }
  for (let i = 0; i < n; i++) { const o = i * 3, x = Math.abs(std[o]), y = std[o + 1], z = -std[o + 2]; if (armW[i] > 0.3 || z < 0.01 || x > 0.08 || y < 0.83 || y > 1.07) continue; const q = row(y), j = q | 0, to = mix(R[j], R[j + 1], q - j) - LINE * smooth(0.03, 0, x); if (to > z) std[o + 2] = -mix(z, to, smooth(0.08, 0.05, x) * smooth(0.83, 0.89, y) * smooth(1.07, 1.0, y)); }
}


const NEAR = 0.005, GIVE = 0.018;
export function legsMeet(std, n, bones, bw, sk) {
  const b = BI.leftUpperLeg, low = J0[b][0] - (sk.J[b][0] - NEAR) / sk.S[b][0], side = new Int8Array(256); side[b] = side[BI.leftLowerLeg] = 1; side[BI.rightUpperLeg] = side[BI.rightLowerLeg] = -1;
  laps(n, (i, e) => { for (; i < e; i++) { const x = std[i * 3]; if (std[i * 3 + 1] > 0.86 || x > low + GIVE || x < -low - GIVE) continue; let left = 0; for (let k = i * 4; k < i * 4 + 4; k++) left += side[bones[k]] * bw[k]; const s = left < 0 ? -1 : 1, off = s * x - low - GIVE; std[i * 3] = x + s * smooth(0.2, 0.6, s * left) * (GIVE * Math.exp(off / GIVE) - off - GIVE); } });
}

const ROUNDS = 16, FROM = 0.12, TO = 0.2;
export function shoulderCaps(std, n, bones, bw, sk) {
  for (const [arm, side] of [[BI.leftUpperArm, 1], [BI.rightUpperArm, -1]]) { const more = sk.S[arm][0] - 1, J = J0[arm]; if (!(more > 0)) continue; const sum = new Float64Array(ROUNDS), many = new Float64Array(ROUNDS), at = new Map();
    for (let i = 0; i < n; i++) { let w = 0; for (let k = i * 4; k < i * 4 + 4; k++) if (bones[k] === arm) w += bw[k]; if (!(w > 0.02)) continue; const x = std[i * 3] * side - J[0] * side, y = std[i * 3 + 1] - J[1], z = std[i * 3 + 2] - J[2], t = (x - y) * Math.SQRT1_2, u = (x + y) * Math.SQRT1_2, r = Math.hypot(u, z), a = ((Math.atan2(z, u) / (2 * Math.PI) + 1) % 1) * ROUNDS; if (t > FROM && t < TO) { const b = a | 0, q = a - b; sum[b] += r * (1 - q); many[b] += 1 - q; sum[(b + 1) % ROUNDS] += r * q; many[(b + 1) % ROUNDS] += q; } if (t < FROM + 0.01) at.set(i, [w, u, z, r, a, t]); }
    if (many.some((v) => v < 0.2)) continue; let own = sum.map((v, b) => v / many[b]); for (let q = 0; q < 2; q++) own = own.map((v, b) => (own[(b + ROUNDS - 1) % ROUNDS] + 2 * v + own[(b + 1) % ROUNDS]) / 4);
    for (const [i, [w, u, z, r, a, t]] of at) { const b = a | 0, o = Math.max(0, r - mix(own[b], own[(b + 1) % ROUNDS], a - b)), over = (o * o) / (o + 0.006), g = (w * more) / (1 + w * more) * smooth(-0.3, 0.2, u / r) * smooth(FROM + 0.01, FROM - 0.06, t); if (!(over > 0) || !(g > 0)) continue; const k = (over * g) / r; std[i * 3] -= side * k * u * Math.SQRT1_2; std[i * 3 + 1] -= k * u * Math.SQRT1_2; std[i * 3 + 2] -= k * z; } }
}

const OWN = 0.25, SPREADS = 90;
export function armRoots(std, n, q, nq, bones, bw, sk) {
  for (const [arm, side] of [[BI.leftUpperArm, 1], [BI.rightUpperArm, -1]]) { const more = sk.S[arm][0] - 1, past = more - OWN, J = J0[arm]; if (!(past > 0)) continue; const slot = new Int32Array(n).fill(-1), is = [];
    for (let i = 0; i < n; i++) if (Math.hypot(std[i * 3] - J[0], std[i * 3 + 1] - J[1], std[i * 3 + 2] - J[2]) < 0.26 && std[i * 3] * side > 0.03) { slot[i] = is.length; is.push(i); }
    const m = is.length, to = new Int32Array(m * 8).fill(-1), beside = (a, b) => { if (a < 0 || b < 0) return; for (let k = a * 8; k < a * 8 + 8; k++) { if (to[k] === b) return; if (to[k] < 0) { to[k] = b; return; } } };
    for (let e = 0; e < nq * 4; e++) { const a = slot[q[e]], b = slot[q[(e & ~3) + ((e + 1) & 3)]]; if (a !== b) { beside(a, b); beside(b, a); } }

    let D = new Float64Array(m * 3), w = new Float64Array(m), g = new Float64Array(m);
    is.forEach((i, k) => { for (let j = i * 4; j < i * 4 + 4; j++) if (bones[j] === arm) w[k] += bw[j]; const x = (std[i * 3] - J[0]) * side, y = std[i * 3 + 1] - J[1], z = std[i * 3 + 2] - J[2], u = (x + y) * Math.SQRT1_2, t = (x - y) * Math.SQRT1_2; D[k * 3] = w[k] * past * u * Math.SQRT1_2 * side; D[k * 3 + 1] = w[k] * past * u * Math.SQRT1_2; D[k * 3 + 2] = w[k] * past * z; g[k] = smooth(0.2, 0.13, t) * smooth(0.25, 0.2, Math.hypot(x, y, z)) * smooth(0.35, -0.1, u / (Math.hypot(u, z) || 1)) * smooth(0.06, 0, y) * smooth(0.04, 0.09, std[i * 3] * side); });
    const was = D; for (let r = 0; r < SPREADS; r++) { const E = new Float64Array(m * 3); for (let k = 0; k < m; k++) for (let d = 0; d < 3; d++) { let s = 0, c = 0; for (let j = k * 8; j < k * 8 + 8 && to[j] >= 0; j++, c++) s += D[to[j] * 3 + d]; E[k * 3 + d] = c ? mix(D[k * 3 + d], s / c, 0.6 * g[k]) : D[k * 3 + d]; } D = E; }
    is.forEach((i, k) => { for (let d = 0; d < 3; d++) std[i * 3 + d] += (D[k * 3 + d] - was[k * 3 + d]) / (1 + w[k] * more); }); }
}

const KEEPS = 0.3;
export function wristsEven(std, n, bones, bw, sk) {
  for (const [arm, hand, side] of [[BI.leftLowerArm, BI.leftHand, 1], [BI.rightLowerArm, BI.rightHand, -1]]) { const by = (1 - KEEPS) * (1 - sk.S[hand][0] / sk.S[arm][0]), J = J0[arm], long = Math.hypot(J0[hand][0] - J[0], J0[hand][1] - J[1]); if (!(by > 0)) continue;
    for (let i = 0; i < n; i++) { let w = 0; for (let k = i * 4; k < i * 4 + 4; k++) if (bones[k] === arm) w += bw[k]; if (!(w > 0)) continue; const x = (std[i * 3] - J[0]) * side, y = std[i * 3 + 1] - J[1], u = (x + y) * Math.SQRT1_2, g = w * by * smooth(0.25, 0.9, ((x - y) * Math.SQRT1_2) / long); std[i * 3] -= side * g * u * Math.SQRT1_2; std[i * 3 + 1] -= g * u * Math.SQRT1_2; std[i * 3 + 2] -= g * (std[i * 3 + 2] - J[2]); } }
}

const EVEN = 1.17, WIDTHS = 12, WIDTH = 0.016;
export function backFills(std, n, bones, bw, sk) {
  const [, tall, deep] = sk.S[BI.hips], by = Math.min(1, 3 * (1 - (EVEN * tall) / deep)); if (!(by > 0)) return; const seat = new Float64Array(WIDTHS + 1);
  for (let i = 0; i < n; i++) { const x = Math.abs(std[i * 3]) / WIDTH, y = std[i * 3 + 1]; if (y > 0.82 && y < 0.98 && x < WIDTHS) for (const k of [Math.floor(x), Math.ceil(x)]) seat[k] = Math.min(seat[k], std[i * 3 + 2]); }
  let edge = seat; for (let r = 0; r < 3; r++) edge = edge.map((v, k) => (edge[Math.max(0, k - 1)] + 2 * v + edge[Math.min(WIDTHS, k + 1)]) / 4);
  for (let i = 0; i < n; i++) { const x = Math.abs(std[i * 3]) / WIDTH, y = std[i * 3 + 1], z = std[i * 3 + 2], k = Math.floor(x); if (y < 0.88 || y > 1.3 || z > 0 || x >= WIDTHS) continue; const hollow = z - mix(edge[k], edge[k + 1], x - k); if (!(hollow > 0)) continue; let own = 0; for (let j = i * 4; j < i * 4 + 4; j++) if (bones[j] === BI.hips || bones[j] === BI.spine || bones[j] === BI.chest) own += bw[j]; std[i * 3 + 2] -= by * own * hollow * smooth(0, -0.05, z) * smooth(1.3, 1.1, y); }
}

;$run.rule=2;$module("avatar/built.js",$m,{});
