import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./nails.js";$run.rule=3;

import { KNUCKLE } from "./knuckle.js";
import { BEDS } from "./fingers.js";
import { turned } from "./forms.js";
const A45 = Math.SQRT1_2;

const ROOT = 0.0062;

export function nailOf(f, side, kind, k) {
  const { nail: at, way: w, face: n, half: full } = BEDS[f], half = 0.86 * full, K = KNUCKLE[f + "3"], local = (v) => [side * v[2], -v[0], v[1]], go = (l, up) => local(at.map((v, i) => v - K[i] + w[i] * l + n[i] * up)), w1 = local(w), n1 = local(n), c1 = [n1[1] * w1[2] - n1[2] * w1[1], n1[2] * w1[0] - n1[0] * w1[2], n1[0] * w1[1] - n1[1] * w1[0]];
  
  if (kind === "nails") { const long = 0.0068 + 0.0095 * k, h = (long + ROOT) / 2; return { shape: "lathe", at: go((long - ROOT) / 2, 0.0008), turn: turned([0, 1, 2].map((i) => [-c1[i], w1[i], n1[i]]), [0, 0, 0]), profile: [[0, -h], [0.72 * half, -0.86 * h], [half, -0.4 * h], [0.97 * half, 0.1 * h], [0.66 * half, 0.74 * h], [0, h]], flat: 0.45 }; }
  const long = 0.034 * k, r = half * 1.05; return { shape: "curve", points: [go(-0.005, -0.8 * r), go(0.0068, -0.6 * r), go(0.0068 + 0.5 * long, -0.75 * r - 0.06 * long), go(0.0068 + long, -0.8 * r - 0.42 * long)], r: [r, r * 1.02, r * 0.66, 0.0012] };
}

export function bedOff(B, std, f, side, J) {
  const P = B.shape[0], U = 1 / 16000, [a, z, up] = BEDS[f].nail, at = [J[0] + side * A45 * (a + up), J[1] + A45 * (up - a), J[2] + z]; let best = -1, least = 9;
  for (let i = 0; i < B.n; i++) { const d = Math.hypot(P[3 * i] * U - at[0], P[3 * i + 1] * U - at[1], P[3 * i + 2] * U - at[2]); if (d < least) { least = d; best = i; } }
  return [0, 1, 2].map((e) => std[3 * best + e] - P[3 * best + e] * U);
}

;$run.rule=2;$module("avatar/nails.js",$m,{});
