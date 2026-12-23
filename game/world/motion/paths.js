import{WeakMap}from"../../../spawn/core/weak.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./paths.js";$run.rule=3;
import { bodies } from "../lib/bodies.mjs";
import { mul, turns } from "../lib/rests.mjs";
import * as M from "./motion.js";
export function pathOf(m, r, foot, s, rest = M.lies(r)) {
  const data = M.buffers.motionData, f32 = new Float32Array(data.buffer), i16 = new Int16Array(data.buffer), K = data[m.at + 1], nt = data[m.at + 4], np = data[m.at + 5], tracks = m.at + M.HEAD, turnsAt = tracks + r.count * 2, placesAt = turnsAt + data[m.at + 2] * K * nt * 2, line = [], at = [];
  const [J, W, q, w] = [3, 4, 4, 3].map((n) => new Float32Array(n));
  for (let b = foot; b >= 0; b = rest[b].parent) line.unshift(b);
  const lie = new Float32Array(line.length * 3);
  line.forEach((b, n) => { const B = rest[b], P = rest[B.parent]; for (let i = 0; i < 3; i++) w[i] = (B.at[i] - (P ? P.at[i] : 0)) / (rest.scale * (P ? P.size : 1)); if (P) { q.set(P.turn); q[3] = -q[3]; turns(q, 0, w, 0, lie, n * 3); } else lie.set(w, n * 3); }); 
  for (let k = 0; k < K; k++) {
    J.fill(0); W.fill(0); W[3] = 1;
    for (let n = 0; n < line.length; n++) {
      const b = line[n], B = rest[b], P = rest[B.parent], track = data[tracks + b], ti = track & 511, pi = (track >> 9) & 511, p = placesAt + ((s + k) * np + pi - 1) * 3;
      if (pi !== 0 && (track & 0x40000)) { J.set(f32.subarray(p, p + 3)); continue; }
      turns(W, 0, pi ? f32 : lie, pi ? p : n * 3, w, 0); for (let i = 0; i < 3; i++) J[i] += w[i] * rest.scale * (P ? P.size : 1);
      if (ti !== 0) { const i = (turnsAt + ((s + k) * nt + ti - 1) * 2) * 2; for (let c = 0; c < 4; c++) q[c] = i16[i + c] / 32767; }
      mul(W, 0, ti ? q : B.from, 0, W, 0);
    }
    at.push(J[0], J[1], J[2]);
  }
  return { at, holds: line.length / 32767 };
}


const bid = new WeakMap();
bodies.bids = (m, r) => {
  const had = bid.get(m); if (had?.r === r) return had.is;
  const data = M.buffers.motionData, tracks = m.at + M.HEAD, floor = r.high ? 0 : -0.5, held = M.heldOf?.(r), legs = held === undefined ? 0 : data[held], rest = M.lies(r); let is = false;
  for (let j = 0; j < legs && !is; j++) {
    const thigh = data[held + 1 + j * 3], foot = data[held + 3 + j * 3], high = rest[foot].at[1] - floor; is = (data[tracks + foot] & 0x40000) !== 0;
    for (let u = 0; u < data[m.at + 2] && !is; u++) { const { at, holds } = pathOf(m, r, foot, u * data[m.at + 1], rest), least = floor + high * (data[tracks + thigh] & 511 ? M.HEEL : 1) - holds; for (let k = 1; k < at.length; k += 3) is = is || at[k] < least; }
  }
  bid.set(m, { r, is }); return is;
};
bodies.bidden?.();

;$run.rule=2;$module("motion/paths.js",$m,{});
