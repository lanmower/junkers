import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./handmap.js";$run.rule=3;

import { BI, clamp } from "./person.js";
import { KNUCKLE } from "./knuckle.js";
import { BEDS, FINGERS } from "./fingers.js";

export const HANDS = 8;

export const FINGER = FINGERS.flatMap((f, i) => { const { end, way, half } = BEDS[f], n = i > 0 ? 2 : 3, back = [f + "3", f + "2", i > 0 ? f : f + "2"].map((k) => Math.hypot(...end.slice(0, n).map((v, e) => v - KNUCKLE[k][e]))), to = i > 0 ? [end[0] - KNUCKLE[f][0], end[1] - KNUCKLE[f][1]] : way, l = Math.hypot(to[0], to[1]); return [end[0], end[1], to[0] / l, to[1] / l, half, ...back]; });

const { end: END, way: WAY, across: ACROSS } = BEDS.Thumb, A45 = Math.SQRT1_2;

const MAPS = new WeakMap(), THUMB = { [BI.leftThumb]: 0.4, [BI.leftThumb2]: 1, [BI.leftThumb3]: 1, [BI.rightThumb]: 0.4, [BI.rightThumb2]: 1, [BI.rightThumb3]: 1 };
export function handMap(B, J) {
  let M = MAPS.get(B); if (M !== undefined) return M; M = new Float32Array(2 * B.n).fill(NaN); const U = 1 / 16000, P = B.shape[0];
  for (let i = 0; i < B.n; i++) {
    const x = P[3 * i] * U, s = x < 0 ? -1 : 1, j = J[s > 0 ? BI.leftHand : BI.rightHand], u = (x - j[0]) * s, v = P[3 * i + 1] * U - j[1], a = A45 * (u - v), up = A45 * (u + v), z = P[3 * i + 2] * U - j[2]; if (a < -0.14 || Math.abs(up) > 0.09) continue;
    let t = 0; for (let k = 4 * i; k < 4 * i + 4; k++) { const w = THUMB[B.bones[k]]; if (w) t += (w * B.w[k]) / 255; }
    const q0 = a - END[0], q1 = z - END[1], q2 = up - END[2], l = q0 * WAY[0] + q1 * WAY[1] + q2 * WAY[2], c = q0 * ACROSS[0] + q1 * ACROSS[1] + q2 * ACROSS[2]; t = clamp(t);
    M[2 * i] = HANDS + a + (FINGER[0] + l * FINGER[2] - c * FINGER[3] - a) * t; M[2 * i + 1] = z + (FINGER[1] + l * FINGER[3] + c * FINGER[2] - z) * t;
  }
  MAPS.set(B, M); return M;
}

const ENDS = [0.0335, 0.0495, 0.0535, 0.0525, 0.037], OUTS = new WeakMap();
export function fingersOut(B, J) {
  let O = OUTS.get(B); if (O !== undefined) return O; const M = handMap(B, J); O = new Float32Array(B.n).fill(9);
  for (let i = 0; i < B.n; i++) { const a = M[2 * i] - HANDS, z = M[2 * i + 1]; if (!(a > 0)) continue; let t = 0, near = 9; for (let k = 4 * i; k < 4 * i + 4; k++) if (THUMB[B.bones[k]]) t += B.w[k] / 255; for (let f = t > 0.5 ? 0 : 1; f < (t > 0.5 ? 1 : 5); f++) { const o = f * 8, p = FINGER[o] - a, q = FINGER[o + 1] - z, b = p * FINGER[o + 2] + q * FINGER[o + 3], d = Math.abs(p * FINGER[o + 3] - q * FINGER[o + 2]) / FINGER[o + 4] + Math.max(0, b - FINGER[o + 7]) * 60; if (d < near) { near = d; O[i] = b - ENDS[f]; } } }
  OUTS.set(B, O); return O;
}

;$run.rule=2;$module("avatar/handmap.js",$m,{});
