import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./rear.js";$run.rule=3;



import { BONES, PLAIN, clamp, heavyOf, mix, ownLegs, place, smooth } from "./person.js";
import { figureOf } from "./hers.js";
import { builtOf } from "./built.js";


const OF = 0.613, LEAN = 0.12, HIPS = 0.02, MOST = 0.088, BUTT = 0.0178, FLAT = 0.03;

export function rearSaid(P, has, deep = 1) { const flat = FLAT * Math.max(0, -P.body.butt); if (builtOf(P)) return has - flat; const said = BUTT * Math.max(0, P.body.butt), of = OF + (P.hers ? (figureOf(P).seat - OF) * P.hers.much : 0), plain = Math.min(has, MOST / deep + Math.max(0, said - 1.5 * BUTT), Math.max(0.028, of * (has - said) + said - LEAN * Math.max(0, 1 - P.body.bulk) + HIPS * Math.max(0, P.body.hips - PLAIN.body.hips))); return Math.max(Math.min(plain, 0.028), plain - flat); }

export function rearLess(P) { if (ownLegs(P)) return 0; const has = 0.094 + 0.019 * heavyOf(P) + 0.8 * BUTT * Math.max(0, P.body.butt); return Math.max(0, has - rearSaid(P, has)); }

const FROM = 0.55, STEP = 0.02, ROWS = 36, row = (y) => Math.round((y - FROM) / STEP) + 0, ARM = Uint8Array.from(BONES, (b) => (/Arm|Hand|Thumb|Index|Middle|Ring|Little|head|neck/i.test(b) ? 1 : 0));

export function reared(P, sk, std, n, bones, w) {
  if (ownLegs(P)) return;
  
  const back = new Float32Array(ROWS).fill(9), by = new Int32Array(ROWS).fill(-1), at = new Uint16Array(n); let m = 0;
  at.forEach((_, i) => {
    const o = i * 3, k = row(std[o + 1]); if (k < 0 || k >= ROWS) return;
    const q = i * 4; let arm = 0; for (let e = 0; e < 4; e++) if (w[q + e] > 51 && bones[q + e] < ARM.length && ARM[bones[q + e]] === 1) arm = 1; if (arm === 1) return;
    at[m++] = i; const z = std[o + 2]; if (z < 0 && Math.abs(std[o]) < 0.24 && z < back[k]) { back[k] = z; by[k] = i; }
  });
  
  for (let k = 0; k < ROWS; k++) if (back[k] > 8) { let a = k, b = k; while (a >= 0 && back[a] > 8) a--; while (b < ROWS && back[b] > 8) b++; back[k] = a < 0 ? back[b] : b >= ROWS ? back[a] : back[a] + ((back[b] - back[a]) * (k - a)) / (b - a); }
  const line = back.map((v, k) => (k > 0 && k < ROWS - 1 ? (back[k - 1] + 2 * v + back[k + 1]) / 4 : v)), of = (lo, hi, pick) => { let best = row(lo); for (let k = row(lo); k <= row(hi); k++) if (pick(line[k], line[best])) best = k; return best; }, high = (k) => FROM + STEP * k;
  
  const small = of(1.0, 1.18, (a, b) => a > b), seat = of(0.76, 0.98, (a, b) => a < b), thigh = of(0.58, 0.72, (a, b) => a > b), top = high(small), low = high(thigh), has = line[small] - line[seat], slope = (line[thigh] - line[small]) / (top - low), to = (h) => line[small] + slope * (top - h), out = to(high(seat)) - line[seat];
  if (!(out > 0.005)) return;
  
  const deepOf = (i) => { let z = 0; for (let k = 0; k < 4; k++) if (w[i * 4 + k] > 0) z += (w[i * 4 + k] / 255) * place(sk, bones[i * 4 + k], [std[i * 3], std[i * 3 + 1], std[i * 3 + 2]])[2]; return z / sk.r.tall; };
  let far = 0; if (by[small] >= 0) { const near = deepOf(by[small]); for (let j = 0; j < m; j++) { const o = at[j] * 3, h = std[o + 1]; if (h < top && h > low && to(h) - std[o + 2] > 0.6 * out) far = Math.max(far, near - deepOf(at[j])); } }
  
  const lost = 1 - clamp((to(high(seat)) - (line[small] - rearSaid(P, has, Math.max(1, far / has)))) / out, 0.12, 1);  const round = builtOf(P) ? clamp(P.body.butt) : 0, bow = round > 0 ? line.slice() : line; if (round > 0) for (let t = 0; t < 6; t++) for (let k = 1, was = bow[0]; k < ROWS - 1; k++) { const v = bow[k]; bow[k] = (was + 2 * v + bow[k + 1]) / 4; was = v; }
  if (!(lost > 0.001 || round > 0)) return;
  for (let j = 0; j < m; j++) { const o = at[j] * 3, h = std[o + 1], e = h < top && h > low ? to(h) - std[o + 2] : 0; if (e > 0) { const u = (h - FROM) / STEP, k = Math.floor(u), f = u - k, out9 = to(h) - mix(line[k], line[k + 1], f); std[o + 2] += lost * e * smooth(0, 0.006, e) + (round > 0 && out9 > 0 ? round * (mix(bow[k], bow[k + 1], f) - mix(line[k], line[k + 1], f)) * Math.min(1, e / out9) : 0); } }
}

;$run.rule=2;$module("avatar/rear.js",$m,{});
