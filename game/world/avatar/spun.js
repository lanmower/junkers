import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./spun.js";$run.rule=3;

import * as person from "./person.js";
import * as forms from "./forms.js";
import { RIGGED } from "./rigged.js";
import { SPINS } from "./spins.js";

export const SPIN_AT = RIGGED;

export const LID = SPINS;

export function spunOf(things) {
  const parts = new Map();
  for (const t of things) if (t.spin) {
    
    const { p, d } = t.spin, off = (q) => { const v = q.map((x, i) => x - p[i]), along = v.reduce((a, x, i) => a + x * d[i], 0); return Math.hypot(...v.map((x, i) => x - along * d[i])); }, far = (s) => { const round = s.shape === "tube" || s.shape === "cone" || s.shape === "ring" || s.shape === "ball" || s.shape === "lathe"; if (round) { const thick = Math.max(...[s.r].flat(), ...(s.shape === "ring" ? [s.r + (s.thick ?? 0)] : []), ...(s.shape === "lathe" ? s.profile.map((q) => q[0]) : [])); const ends = s.to ? [s.at, s.to] : [s.at]; return Math.max(...ends.map(off)) + thick; } const R = forms.roomOf(s); let out = 0; for (let q = 0; q < 8; q++) out = Math.max(out, off([0, 1, 2].map((i) => (q >> i & 1 ? R.hi : R.lo)[i]))); return out; };
    const had = parts.get(t.spin.key), r = Math.max(0.01, ...t.shapes.filter((s) => !s.carve).map(far)); if (had) had.r = Math.max(had.r, r); else if (t.spin.slot < SPINS) parts.set(t.spin.key, { key: t.spin.key, b: t.b, go: t.spin.go, turns: t.spin.turns, p, d, r });
  }
  return [...parts.values()];
}

export const slotOf = (parts, t) => (t.spin ? parts.findIndex((x) => x.key === t.spin.key) : -1);

export function spinsOf(sk, parts) {
  const n = new Array(48).fill(0), rolls = [];
  parts.forEach((s, i) => {
    const at = (q) => { const p = person.standsAt(sk, s.b, person.place(sk, s.b, q)); return [-p[0] / person.TALL, p[1] / person.TALL - 0.5, -p[2] / person.TALL]; }, P = at(s.p), Q = at(s.p.map((v, e) => v + 0.1 * s.d[e])), d = P.map((v, e) => Q[e] - v), l = Math.hypot(...d) || 1;
    for (let e = 0; e < 3; e++) { n[i * 6 + e] = P[e]; n[i * 6 + 3 + e] = d[e] / l; } rolls.push([s.go ? person.TALL / s.r : 0, s.turns]);
  });
  return { n, rolls };
}

export const rolledBy = ([roll], meters, tall) => (meters * roll) / tall;

;$run.rule=2;$module("avatar/spun.js",$m,{});
