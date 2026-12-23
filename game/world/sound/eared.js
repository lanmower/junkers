import{mainCamera}from"../../../spawn/draw/gpu.mjs";import{module as $module,worldPosition}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./eared.js";$run.rule=3;

import { FROM } from "./sound.js";
import { LEVEL, louds } from "./loud.js";
import { eye, focusPlace } from "../lib/eye.mjs";
export const EAR = [0, 0, 0, 0];
export function listens() {
  const c = mainCamera, v = eye; if (c === null || v.space === 0) return false;
  const p = focusPlace, on = c.camera === 0 && c.size !== undefined && v.ahead === 0 ? c.size.z / 2 : 0;
  EAR[0] = v.space; EAR[1] = p[1] + v.fx * on; EAR[2] = p[2] + Math.sin(v.tilt) * on; EAR[3] = p[3] + v.fz * on;
  return true;
}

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
