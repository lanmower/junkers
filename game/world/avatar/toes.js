import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./toes.js";$run.rule=3;avatarBall.wgsl=`fn avatarBall(leg: f32, ankle: f32) -> f32 {
  return max((0.129 * leg), ankle);
}`;

import { BI, TALL, smooth } from "./person.js";
import * as rigged from "./rigged.js";

export const TOES = rigged.TOES ?? 0;

export const footOf = (b) => (TOES > 0 && b === TOES ? BI.leftFoot : TOES > 0 && b === TOES + 1 ? BI.rightFoot : b);

export function avatarBall(leg, ankle) { return Math.max(0.129 * leg, ankle); }

export function toesAt(at, e) { const [hip, knee, ankle] = [0, 1, 2].map((i) => at(BI.leftUpperLeg + 3 * e + i)), far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); return [ankle[0], 0, ankle[2] + avatarBall(far(hip, knee) + far(knee, ankle), ankle[1])]; }

export function toed(d, u, says, bi, at) {
  if (TOES === 0) return;
  const balls = [0, 1].map((e) => { const z = toesAt(at, e)[2]; return [z, 0.25 * (z - at(BI.leftFoot + 3 * e)[2])]; });
  for (let r = 0, o = bi; r < u; r++, o += says) for (let e = 0; e < 2; e++) {
    let foot = -1, toes = -1, free = -1; for (let k = o; k < o + 4; k++) { if (!(d[k + 4] > 0)) free = k; else if (d[k] === BI.leftFoot + 3 * e) foot = k; else if (d[k] === TOES + e) toes = k; }
    if (foot < 0) continue; const [z, w] = balls[e], t = smooth(z - w, z + w, -d[o - bi + 2] * TALL), all = d[foot + 4] + (toes < 0 ? 0 : d[toes + 4]); if (t === 0) continue;
    if (toes < 0) toes = free; if (toes < 0 || t === 1) { if (t < 0.5) continue; d[foot] = TOES + e; d[foot + 4] = all; if (toes >= 0) d[toes + 4] = 0; continue; }
    d[toes] = TOES + e; d[toes + 4] = all * t; d[foot + 4] = all * (1 - t);
  }
}

;$run.rule=2;$module("avatar/toes.js",$m,{});
