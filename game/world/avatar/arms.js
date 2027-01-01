import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./arms.js";$run.rule=3;



import { A45, BI, J0, clamp, heavyOf, held, mix, smooth } from "./person.js";
import { laps, sided } from "./laps.js";
import { figureOf } from "./hers.js";
import { builtOf } from "./built.js";

const TS = [0.06, 0.1, 0.14, 0.18, 0.215, 0.245, 0.28, 0.32, 0.36, 0.4, 0.44, 0.47];

const WIDE = [1.1, 1.12, 1.11, 1.04, 0.955, 0.92, 0.975, 0.965, 0.86, 0.75, 0.665, 0.62], DEEP = [1.24, 1.2, 1.16, 1.07, 0.96, 0.89, 0.92, 0.91, 0.82, 0.73, 0.66, 0.62];
const WIDE2 = [1.14, 1.13, 1.1, 1.04, 0.97, 0.94, 0.95, 0.9, 0.77, 0.61, 0.475, 0.45], DEEP2 = [1.18, 1.16, 1.13, 1.06, 0.97, 0.93, 0.92, 0.87, 0.75, 0.61, 0.475, 0.45];

function at(row, t) { let i = 1; while (i < TS.length - 1 && t > TS[i]) i++; const l = TS[i] - TS[i - 1], f = clamp((t - TS[i - 1]) / l), a = row[i - 1], b = row[i], d = (j) => (j < 1 ? (row[1] - row[0]) / (TS[1] - TS[0]) : j > TS.length - 2 ? (row[j] - row[j - 1]) / (TS[j] - TS[j - 1]) : (row[j + 1] - row[j - 1]) / (TS[j + 1] - TS[j - 1])), u = f * f, v = u * f; return (2 * v - 3 * u + 1) * a + (v - 2 * u + f) * l * d(i - 1) + (3 * u - 2 * v) * b + (v - u) * l * d(i); }
const [ROOT, HEIGHT] = J0[BI.leftUpperArm];
const ARM = (b) => b === BI.leftUpperArm || b === BI.leftLowerArm || b === BI.rightUpperArm || b === BI.rightLowerArm, HAND = (b) => b === BI.leftHand || b === BI.rightHand;

const STEP = 0.01, FROM = 0.02, CUTS = 49, cut = (r, t) => { const q = clamp((t - FROM) / STEP, 0, CUTS - 1.001), j = q | 0; return r[j] + (r[j + 1] - r[j]) * (q - j); };


export function armed(P, std, n, q, nq, bones, w, thick = 1) {
  const own = new Float32Array(n), T = new Float32Array(n), U = new Float32Array(n);
  laps(n, (i, e) => { for (; i < e; i++) { let a = 0; for (let k = i * 4; k < i * 4 + 4; k++) if (ARM(bones[k]) || HAND(bones[k])) a += w[k] / 255; own[i] = a; const x = Math.abs(std[i * 3]) - ROOT, y = std[i * 3 + 1] - HEIGHT; T[i] = (x - y) * A45; U[i] = (x + y) * A45; } });
  
  const R = [9, -9, 9, -9].map((v) => new Float32Array(CUTS).fill(v));
  laps(nq * 4, (e, z9) => { for (; e < z9; e++) { const a = q[e], b = q[(e & ~3) + ((e + 1) & 3)]; if (own[a] < 0.5 || own[b] < 0.5 || std[a * 3] <= 0 || std[b * 3] <= 0) continue; const ta = T[a], tb = T[b], lo = Math.max(0, Math.ceil((Math.min(ta, tb) - FROM) / STEP)), hi = Math.min(CUTS - 1, Math.floor((Math.max(ta, tb) - FROM) / STEP)); for (let j = lo; j <= hi; j++) { const f = tb === ta ? 0 : (FROM + j * STEP - ta) / (tb - ta), u = U[a] + (U[b] - U[a]) * f, v = std[a * 3 + 2] + (std[b * 3 + 2] - std[a * 3 + 2]) * f; if (u < R[0][j]) R[0][j] = u; if (u > R[1][j]) R[1][j] = u; if (v < R[2][j]) R[2][j] = v; if (v > R[3][j]) R[3][j] = v; } } });
  if (R[0].some((v, j) => v >= R[1][j] || R[2][j] >= R[3][j])) return 0;
  const half = [0, 2].map((k) => R[k].map((v, j) => (R[k + 1][j] - v) / 2)), mid = [0, 2].map((k) => R[k].map((v, j) => (R[k + 1][j] + v) / 2)), mean = (r, a, b) => { let m = 0; for (let j = 0; j < 8; j++) m += cut(r, a + ((b - a) * j) / 7) / 8; return m; };
  const whole = half.map((r) => mean(r, 0.1, 0.34) * thick), fat = heavyOf(P), said = (her) => [[WIDE, WIDE2, figureOf(P).wide], [DEEP, DEEP2, figureOf(P).thick]].map(([a, b, c], k) => a.map((v, j) => whole[k] * mix(mix(v, c[j], her), b[j], fat))), says = said(P.hers?.much ?? 0), plain = said(0)[0], root = mid.map((r) => mean(r, 0.08, 0.16)), end = mid.map((r) => mean(r, 0.44, 0.48)), line = (k, t) => mix(root[k], end[k], clamp((t - 0.12) / 0.34));
  
  
  const go = held(P) ? 0 : 0.65, out = half[0].map((_, j) => { const t = FROM + j * STEP; return go * (mean(R[1], t - 0.04, t + 0.04) - line(0, t) - at(plain, t)) * (1 - smooth(0.34, 0.46, t)); });
  
  
  const her = P.hers?.much ?? 0, start = mix(FROM, 0, her), endOfCap = mix(0.12, TS[0], her);
  const radius = says[1][0];
  laps(n, (i, e) => { for (; i < e; i++) {
    const t = T[i], o = i * 3;
    if (own[i] > 0 && t >= start && t <= 0.5) {
      const g = own[i] * smooth(start, endOfCap, t) * (1 - smooth(0.46, 0.5, t)), s = std[o] < 0 ? -1 : 1;
      const lay = (k, v) => mix(v, line(k, t) + (k ? 0 : cut(out, t)) + ((v - cut(mid[k], t)) * at(says[k], t)) / cut(half[k], t), g);
      const u = lay(0, U[i]);
      std[o] = s * (ROOT + (t + u) * A45); std[o + 1] = HEIGHT + (u - t) * A45; std[o + 2] = lay(1, std[o + 2]);
    }
  } });
  return radius;
}

const SOFT = 4;

export const NETS = new WeakMap();
export function shared(P, std, n, q, nq, bones, bw, radius) {
  const much = new Float32Array(n), own = new Float32Array(n), is = [], to = new Int32Array(n * 8), c = new Uint8Array(n);
  const her = P.hers?.much ?? 0;
  laps(n, (i, e) => { for (; i < e; i++) {
    const x = Math.abs(std[i * 3]), y = std[i * 3 + 1], t = (x - ROOT - y + HEIGHT) * A45;
    let a = 0; for (let k = i * 4; k < i * 4 + 4; k++) if (ARM(bones[k]) || HAND(bones[k])) a += bw[k];
    own[i] = a;
    const g = smooth(0.05, 0.08, x) * smooth(1.1, 1.18, y) * (1 - smooth(0.11, 0.15, t)) * (y < 1.47 ? 1 : 0);
    if (g > 0.01) { much[i] = g; is.push(i); }
  } });
  laps(nq * 4, (e, z) => sided(e, z, q, much, c, to));
  const next = new Float32Array(is.length); for (let it = 0; it < SOFT; it++) { laps(is.length, (k, e) => { for (; k < e; k++) { const i = is[k], m = c[i]; let s = 0; for (let j = 0; j < m; j++) s += own[to[i * 8 + j]]; next[k] = m ? own[i] + 0.5 * much[i] * (s / m - own[i]) : own[i]; } }); for (let k = 0; k < is.length; k++) own[is[k]] = next[k]; }
  
  
  const r = radius * A45;
  if (her && r > 0) for (const i of is) {
    const x = Math.abs(std[i * 3]) - ROOT, y = std[i * 3 + 1] - HEIGHT;
    const t = (x - y) * A45, u = (x + y) * A45;
    const cap = smooth(-radius, 0, u) * smooth(-2 * r, -r / 2, x);
    
    
    const z = std[i * 3 + 2], collar = smooth(-2 * r, -r, x);
    
    
    
    
    
    
    const rise = y * smooth(-r, r, y);
    const roll = smooth(-radius, radius, (x - rise) * A45 + z / 3), arm = smooth(-r, r, x - Math.abs(z) / 2);
    const fold = smooth(0, -radius, u) * smooth(2 * radius, radius / 2, t) * smooth(-radius / 2, radius / 2, z);
    const above = mix(own[i], (collar + roll) / 2, cap);
    const a = mix(above, arm, fold / 2);
    own[i] = mix(own[i], mix(a, 1, smooth(0.5, 1, a) * smooth(0, 2 * r, t)), her);
  }
  
  if (builtOf(P)) for (const i of is) own[i] *= mix(1, smooth(0.06, 0.13, Math.abs(std[i * 3])), smooth(1.33, 1.39, std[i * 3 + 1]));
  laps(is.length, (k, e) => { for (; k < e; k++) rides(bones, bw, is[k] * 4, std[is[k] * 3] < 0 ? BI.rightUpperArm : BI.leftUpperArm, own[is[k]]); });
  NETS.set(bw, { c, to, radius });
}

function rides(bones, bw, o, arm, a) {
  let was = 0, up = -1, rest = -1, low = -1; for (let k = o; k < o + 4; k++) { if (ARM(bones[k]) || HAND(bones[k])) { was += bw[k]; if (bones[k] === arm) up = k; } else if (bw[k] > 0 && (rest < 0 || bw[k] > bw[rest])) rest = k; if (low < 0 || bw[k] < bw[low]) low = k; }
  if (Math.abs(a - was) < 1e-4) return; const free = (b) => { let l = -1; for (let k = o; k < o + 4; k++) if (k !== up && k !== rest && (l < 0 || bw[k] < bw[l])) l = k; bones[l] = b; bw[l] = 0; return l; };
  if (up < 0) up = free(arm); if (rest < 0) rest = free(BI.chest);
  const f = was > 1e-6 ? a / was : 0, g = 1 - was > 1e-6 ? (1 - a) / (1 - was) : 0; let sum = 0; for (let k = o; k < o + 4; k++) { const own = ARM(bones[k]) || HAND(bones[k]); bw[k] *= own ? f : g; sum += bw[k]; }
  if (!(f > 0)) { bw[up] += a; sum += a; } if (!(g > 0)) { bw[rest] += 1 - a; sum += 1 - a; } for (let k = o; k < o + 4; k++) bw[k] /= sum;
}

;$run.rule=2;$module("avatar/arms.js",$m,{});
