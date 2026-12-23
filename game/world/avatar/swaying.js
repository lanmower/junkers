import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./swaying.js";$run.rule=3;

import { BI, TALL, held, smooth } from "./person.js";
import * as rigged from "./rigged.js";
import { wordsWorn } from "./words.js";

const SWAYS = rigged.SWAYS ?? rigged.RIGGED;

export const HUNGAT = [[0, 1.38, -0.11], [0.17, 0.985, 0], [-0.17, 0.985, 0], null];

const strapOn = (a) => (a.fx || !a.straps?.length ? 0 : a.on === "back" ? 1 : a.on === "hips" ? 2 : 0);

export function swaysOf(P) {
  if (held(P) || P.body?.plan) return 0; let bits = 0; for (const a of P.also) { const on = strapOn(a); bits |= on === 1 ? 1 : on === 2 ? 6 : a.on === "tail" ? 8 : 0; }
  return wordsWorn(P).some(([a, w]) => a.on === "tail" || /\btails?$/.test(w)) ? bits | 8 : bits;
}

function gives(d, o, k, b) { let least = 0; for (let e = 1; e < 4; e++) if (d[o + 23 + e] < d[o + 23 + least]) least = e; const rest = 1 - d[o + 23 + least]; for (let e = 0; e < 4; e++) d[o + 23 + e] *= e === least ? 0 : (1 - k) / (rest || 1); d[o + 19 + least] = b; d[o + 23 + least] = k; }


export function hung(kept, SAYS, a, from, mid, to, u, pieces = []) {
  const on = strapOn(a); if (!on || mid === from) return; const { d, F } = kept, all = new Map(), of = new Map(), seen = new Set(); let c0 = from;
  const puts = (c, end, key) => { if (c >= end) return; let g = all.get(key); if (!g) all.set(key, (g = { lo: [9, 9, 9], hi: [-9, -9, -9], k: 0, leg: 0 })); for (; c < end; c++) { of.set(F[c], g); for (let e = 0; e < 3; e++) { const v = d[F[c] * SAYS + e] * TALL; g.lo[e] = Math.min(g.lo[e], v); g.hi[e] = Math.max(g.hi[e], v); } } };
  for (const [a0, z0, at] of pieces) { puts(c0, a0, ""); puts(a0, z0, at.map((v) => Math.round(v * 1000)).join()); c0 = z0; } puts(c0, mid, "");
  for (const g of all.values()) { const [x, y, z] = g.lo.map((v, e) => (v + g.hi[e]) / 2); g.side = x < 0 ? 0 : 1;
    
    g.k = on === 1 ? 1 : smooth(0.03 * u, 0.13 * u, Math.abs(x));
    
    g.leg = on === 2 ? 0.75 * g.k * smooth(0, 0.05 * u, -z) * (0.4 + 0.6 * smooth(0, 0.1 * u, HUNGAT[1][1] * u - (y + TALL / 2))) : 0; }
  for (let c = from; c < to; c++) { const r = F[c]; if (seen.has(r)) continue; seen.add(r); const o = r * SAYS; let g = of.get(r), near = 1; if (c >= mid) { let best = 9; for (const q of all.values()) { const off = Math.hypot(...[0, 1, 2].map((e) => Math.max(0, q.lo[e] - d[o + e] * TALL, d[o + e] * TALL - q.hi[e]))); if (off < best) { best = off; g = q; } } near = 1 - smooth(0, 0.07 * u, best); }
    if (g.k * near > 0) gives(d, o, g.k * near, SWAYS + (on === 1 ? 0 : 1 + g.side)); if (g.leg * near > 0) gives(d, o, g.leg * near, g.side ? BI.rightUpperLeg : BI.leftUpperLeg); }
}

export function tailed(kept, SAYS, J, behind, u9) {
  const { d, u } = kept, at = [], root = [-J[0], J[1] - TALL / 2, -J[2]]; let long = 0;
  for (let r = 0; r < u; r++) { const o = r * SAYS; let w = 0, free = -1; for (let e = 0; e < 4; e++) if (!(d[o + 23 + e] > 0)) free = e; else if (d[o + 19 + e] === BI.tail || d[o + 19 + e] === BI.tail2) w += d[o + 23 + e]; if (w === 0 || free < 0) continue; const l = Math.hypot(d[o] * TALL - root[0], d[o + 1] * TALL - root[1], d[o + 2] * TALL - root[2]); at.push([o, free, w, l]); long = Math.max(long, l); }
  for (const [o, free, w, l] of at) { d[o + 6] *= 0.5 + 0.5 * smooth(0.005 * u9, 0.075 * u9, l - behind); const k = smooth(0.1, 1, l / long) *  smooth(0.1 * u9, 0.5 * u9, long) * smooth(0.01, 0.1, (d[o + 1] + 0.5) * TALL); if (!(k > 0)) continue; for (let e = 0; e < 4; e++) if (d[o + 19 + e] === BI.tail || d[o + 19 + e] === BI.tail2) d[o + 23 + e] *= 1 - k; d[o + 19 + free] = SWAYS + 3; d[o + 23 + free] = k * w; }
}

;$run.rule=2;$module("avatar/swaying.js",$m,{});
