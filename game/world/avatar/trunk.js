import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./trunk.js";$run.rule=3;

import { A45, BI, HANDS, clamp, heavyOf, held, mix, mixedOf, smooth } from "./person.js";
import { laps, sided } from "./laps.js";
import { builtOf } from "./built.js";
import { HEROINE, YS, figured, lacesOf, row, step } from "./hers.js";

const N = YS.length;
const WOMAN = [[0, 122, 132, 122, 106, 108, 130, 152, 166, 170, 167, 160, 150, 148], [0, 0, 0, 0, 124, 113, 112, 113, 112, 112, 112, 107, 0, 0], [66, 72, 70, 60, 50, 48, 62, 82, 92, 78, 68, 66, 0, 0]];
const STRONG = [[0, 140, 146, 134, 116, 116, 136, 156, 170, 174, 172, 164, 154, 150], [0, 0, 0, 0, 138, 124, 120, 119, 117, 118, 118, 114, 0, 0], [84, 88, 84, 70, 58, 54, 66, 84, 96, 82, 74, 72, 0, 0]];
const FULL = [[0, 130, 148, 154, 166, 182, 198, 208, 214, 212, 208, 202, 188, 172], [0, 0, 0, 186, 214, 240, 250, 237, 200, 160, 142, 134, 0, 0], [66, 76, 78, 76, 76, 82, 96, 116, 128, 112, 100, 90, 0, 0]];

const even = (aside, p) => (1 - (0.94 * aside) ** p) ** (1 / p);

const NINES = 0.8, ARM = (b) => (b >= BI.leftUpperArm && b <= BI.rightHand) || b >= HANDS;

const said = (r) => r.map((v, j) => { for (let k = 0; k < N; k++) for (const e of [j - k, j + k]) if (r[e] > 0) return r[e] / 1000; return 0; }), rows = [WOMAN, STRONG, FULL, HEROINE.is].map((B) => B.map((r) => [said(r), r.map((v) => (v > 0 ? 1 : 0))]));

const TOP = 1.38, STEP = 0.01, CUTS = 91, cut = (r, y) => { const q = clamp((TOP - y) / STEP, 0, CUTS - 1.001), j = q | 0; return r[j] + (r[j + 1] - r[j]) * (q - j); };

const ROUNDS = 14;
export function rounded(P, std, n, q, nq, bones, w) {
  const f = held(P) || builtOf(P) ? 0 : heavyOf(P); if (!(f > 0.02)) return; const much = new Float32Array(n), is = [], to = new Int32Array(n * 8), c = new Uint8Array(n);
  laps(n, (i, e) => { for (; i < e; i++) { const x = Math.abs(std[i * 3]), y = std[i * 3 + 1]; let a = 0; for (let k = i * 4; k < i * 4 + 4; k++) if (ARM(bones[k])) a += w[k] / 255; const t = (x - 0.148 - y + 1.335) * A45, g = f * mix(smooth(0.74, 0.86, y) * smooth(1.2, 1.14, y), smooth(0.43, 0.38, t), a); if (g > 0.01) { much[i] = g; is.push(i); } } });
  laps(nq * 4, (e, z) => sided(e, z, q, much, c, to));
  const next = new Float32Array(is.length * 3); for (let it = 0; it < ROUNDS; it++) { laps(is.length, (k, e) => { for (; k < e; k++) { const i = is[k], m = c[i]; for (let d = 0; d < 3; d++) { let s = 0; for (let j = 0; j < m; j++) s += std[to[i * 8 + j] * 3 + d]; next[k * 3 + d] = m ? mix(std[i * 3 + d], s / m, 0.5 * much[i]) : std[i * 3 + d]; } } }); for (let k = 0; k < is.length; k++) for (let d = 0; d < 3; d++) std[is[k] * 3 + d] = next[k * 3 + d]; }
}

const plains = new WeakMap();

export function trunked(P, std, n, q, nq, bones, w) {
  const isHeld = held(P), { w: four, picks } = mixedOf(P), key = isHeld ? `${four} ${picks}` : null, goes = plains.get(q)?.[key]; if ((isHeld && P.grownHead) || builtOf(P)) return; if (goes) { (() => { for (let i = 0; i < n; i++) std[i * 3 + 2] += goes[i]; })(); return; }
  const own9 = figured(P.hers, heavyOf(P)), of = own9?.whole ? [[rows[3], 1]] : [[rows[0], four[0]], [rows[1], four[3]], ...picks.map(([k, s]) => (k === 6 ? [rows[2], s] : [rows[0], s * NINES]))];
  const own = new Float32Array(n); laps(n, (i, e) => { for (; i < e; i++) { let a = 0; for (let k = i * 4; k < i * 4 + 4; k++) if (ARM(bones[k])) a += w[k] / 255; own[i] = 1 - a; } });
  
  const R = [0, -9, -9].map((v) => new Float32Array(CUTS).fill(v));
  (() => { for (let e = 0; e < nq * 4; e++) { const a = q[e] * 3, b = q[(e & ~3) + ((e + 1) & 3)] * 3; if (own[a / 3] < 0.6 || own[b / 3] < 0.6) continue; const ya = std[a + 1], yb = std[b + 1], lo = Math.max(0, Math.ceil((TOP - Math.max(ya, yb)) / STEP)), hi = Math.min(CUTS - 1, Math.floor((TOP - Math.min(ya, yb)) / STEP)); for (let j = lo; j <= hi; j++) { const f = ya === yb ? 0 : (TOP - j * STEP - ya) / (yb - ya), x = Math.abs(std[a] + (std[b] - std[a]) * f), z = std[a + 2] + (std[b + 2] - std[a + 2]) * f; if (x > R[0][j]) R[0][j] = x; if (z > R[1][j]) R[1][j] = z; if (-z > R[2][j]) R[2][j] = -z; } } })();
  if (R[0].some((x) => !(x > 0.02)) || R[1].some((z, j) => z + R[2][j] < 0.05)) return;
  
  if (isHeld) { const under = cut(R[1], 1.08), told = R[1].map((z, j) => { const y = TOP - j * STEP, d = clamp(0.5 + (under - z) / 0.03); return mix(z, mix(under, z, d) - 0.015 * d * (1 - d), smooth(1.06, 1.1, y)); });  const ahead = told.map((z, j) => { const k = smooth(1.05, 1.1, TOP - j * STEP) * smooth(1.23, 1.17, TOP - j * STEP); let s = 0, a = 0; for (let e = -9; e < 10; e++) { const g = 100 - e * e, v = told[clamp(j + e, 0, CUTS - 1)]; s += g * v; a += g; } return mix(z, s / a, k); }); let thigh = 0; for (let o = 0; o < n * 3; o += 3) if (std[o + 1] > 0.82 && std[o + 1] < 0.9 && Math.abs(Math.abs(std[o]) - 0.1) < 0.02 && std[o + 2] > thigh) thigh = std[o + 2]; const far = new Float32Array(n); plains.set(q, { [key]: far });
    laps(n, (i, e) => { for (let o = i * 3; i < e; i++, o += 3) { const y = std[o + 1], z = std[o + 2], x = Math.abs(std[o]), aside = x / cut(R[0], y), low = smooth(0.95, 0.88, y),  p = mix(2.1, 3, smooth(1.12, 1.26, y)), g = own[i] * smooth(0.82, 0.87, y) * smooth(1.375, 1.31, y) * smooth(0, 0.04, z) *  mix(smooth(1, 0.78, aside), smooth(0.12, 0.085, x), low); if (g > 0) { far[i] = g * (mix(cut(ahead, y) * even(Math.min(1, aside), p), thigh, low) - z); std[o + 2] += far[i]; } } }); return; }
  const to = R.map((r, k) => r.map((v, j) => { const s = step(TOP - j * STEP), f = s[1], i = s[0]; return v + (own9 && !own9.whole ? own9(k, s) : 0) + of.reduce((t, [B, share]) => (share > 0 ? t + share * mix(B[k][1][i - 1], B[k][1][i], f) * (row(B[k][0], s) * lacesOf(P.hers, k, s) - v) : t), 0); }));
  const wide = to[0].map((v, j) => v / R[0][j]), deep = to[1].map((v, j) => (v + to[2][j]) / (R[1][j] + R[2][j])), from = R[1].map((v, j) => (v - R[2][j]) / 2), mid = to[1].map((v, j) => (v - to[2][j]) / 2);
  laps(n, (i, e) => { for (let o = i * 3; i < e; i++, o += 3) { const y = std[o + 1]; if (y < 0.48 || y > 1.42 || !(own[i] > 0)) continue; const g = own[i] * smooth(1.42, 1.34, y) * smooth(0.48, 0.56, y), z = std[o + 2]; std[o] *= 1 + g * (cut(wide, y) - 1); std[o + 2] = mix(z, cut(mid, y) + (z - cut(from, y)) * cut(deep, y), g); } });
}

;$run.rule=2;$module("avatar/trunk.js",$m,{});
