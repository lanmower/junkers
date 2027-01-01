import{navigator,page}from"../../../spawn/device/device.mjs";import{mainCamera}from"../../../spawn/draw/gpu.mjs";import{module as $module,worldPosition}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./eared.js";$run.rule=3;

import { FROM } from "./sound.js";
import { LEVEL, louds } from "./loud.js";
import { eye, focusPlace } from "../lib/eye.mjs";
import { bent } from "../lib/viewer.mjs";
export const EAR = [0, 0, 0, 0];

export const HEAD = new Float64Array(12);
export function worn() {
  if (page.head === null) return false;
  const h = navigator.getGamepads().find((p) => p !== null && p.hand === "head"); if (h === undefined || !h.connected) return false;
  const [x, y, z, w] = h.pose.orientation, H = HEAD, by = bent.space !== 0;
  H[0] = 1 - 2 * (y * y + z * z); H[1] = 2 * (x * y + w * z); H[2] = 2 * (x * z - w * y);
  H[3] = 2 * (x * y - w * z); H[4] = 1 - 2 * (x * x + z * z); H[5] = 2 * (y * z + w * x);
  H[6] = -2 * (x * z + w * y); H[7] = -2 * (y * z - w * x); H[8] = 2 * (x * x + y * y) - 1;
  H.set(h.pose.position, 9);
  if (by && bent.turn !== 0) { const c = Math.cos(bent.turn), s = Math.sin(bent.turn); for (let k = 0; k < 12; k += 3) { const a = H[k], b = H[k + 2]; H[k] = a * c + b * s; H[k + 2] = b * c - a * s; } }
  if (by) { H[9] += bent.x; H[10] += bent.y; H[11] += bent.z; }
  return true;
}
export function listens() {const $r=$run.rule,$t=$run.thing;try{
  const c = mainCamera, v = eye; if (c === null || v.space === 0) return false;
  $run.rule=2;if (worn()) { EAR[0] = v.space; EAR[1] = HEAD[9]; EAR[2] = HEAD[10]; EAR[3] = HEAD[11]; return true; }
  const p = focusPlace, on = c.camera === 0 && c.size !== undefined && v.ahead === 0 ? c.size.z / 2 : 0;
  EAR[0] = v.space; EAR[1] = p[1] + v.fx * on; EAR[2] = p[2] + Math.sin(v.tilt) * on; EAR[3] = p[3] + v.fz * on;
  return true;
}finally{$run.rule=$r;$run.thing=$t}}

export function lies(t) {
  const f = FROM, e = EAR; if (!worldPosition(t, f)) return false;
  f.copyWithin(4, 1, 4); f[7] = 0;
  if (t.size !== undefined) {
    const x = t.size.x / 2, y = t.size.y / 2, z = t.size.z / 2;
    f[4] = Math.max(f[1] - x, Math.min(f[1] + x, e[1])); f[5] = Math.max(f[2] - y, Math.min(f[2] + y, e[2])); f[6] = Math.max(f[3] - z, Math.min(f[3] + z, e[3])); f[7] = (x + y + z - Math.min(x, y, z)) / 2;
  }
  return true;
}
export function loud(t, group) { louds(t, group); return LEVEL[0]; }

;$run.rule=2;$module("sound/eared.js",$m,{});
