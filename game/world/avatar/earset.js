import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./earset.js";$run.rule=3;

import { endsOf, halfOf } from "./forms.js";
import { STD } from "./person.js";

const BOWL = [4464, 0.0045, -0.0086, -0.0206], LOBE = [4500, 0.0078, -0.0179, -0.0194];
function earOf(S, [v, ...off], right) {
  const out = right ? -1 : 1, at = (i) => [S[i * 3], S[i * 3 + 1], S[i * 3 + 2]]; if (!S.roots) { const p = at(v); return [out * p[0], p[1], p[2]]; }
  const r = at(S.roots[right]), q = [r[0] + out * off[0], r[1] + off[1], r[2] + off[2]]; let near = r, d = 9; for (let i = 0; i < S.length / 3; i++) { const p = at(i), e = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); if (e < d) { d = e; near = p; } } return near;
}

export function atEars(shapes, skull) {
  const C = STD.headCentre, sides = [[], []]; for (const s of shapes) { const x = endsOf(s)[0][0]; if (s.carve || !endsOf(s).every((p) => p[0] * x > 0 && Math.abs(p[0]) > 0.07 && Math.abs(p[0]) < 0.15 && p[1] > C[1] - 0.11 && p[1] < C[1] + 0.05 && Math.abs(p[2]) < 0.07) || halfOf(s, [1, 0, 0]) > 0.025) return null; sides[+(x < 0)].push(s); }
  const S = skull(); return S && sides.flatMap((l, right) => { if (!l.length) return []; const lo = [9, 9, 9], hi = [-9, -9, -9]; for (const s of l) endsOf(s).forEach((p, i) => { for (let e = 0; e < 3; e++) { const h = halfOf(s, [+(e === 0), +(e === 1), +(e === 2)], Math.min(i, 1)); lo[e] = Math.min(lo[e], p[e] - h); hi[e] = Math.max(hi[e], p[e] + h); } });
    const mid = lo.map((v, e) => (v + hi[e]) / 2), half = hi.map((v, e) => (v - lo[e]) / 2), out = right ? -1 : 1, hangs = l.some((s) => s.shape === "ring") || mid[1] < C[1] - 0.028 || half[1] > 0.028, e = earOf(S, hangs ? LOBE : BOWL, right);
    return [[l, [e[0] + out * 0.5 * half[0] - mid[0], C[1] + e[1] + (hangs ? 0.002 : Math.min(half[1], 0.01)) - hi[1], C[2] + e[2] - mid[2]]]]; });
}

;$run.rule=2;$module("avatar/earset.js",$m,{});
