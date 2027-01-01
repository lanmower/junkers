import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./dirt.mjs";$run.rule=3;


import { longer } from "./form.mjs";
const FAR = 2 ** 29, side = (v) => Math.max(-FAR, Math.min(FAR, v));
export const Z = [], TOP = [], floors = [], tops = [];
export let R = new Int32Array(256);
export let n = 0;
export const none = (keep = 0) => { n = keep; };

export let ROOMS = new Int32Array(16), roomed = 0;
export function rooms(k) { if (k * 2 > ROOMS.length) ROOMS = new Int32Array(k * 4); roomed = k; return ROOMS; }
export function soils(slot, x0, y0, x1, y1) { for (let i = 0; i < roomed * 2; i += 2) if (slot >= ROOMS[i] && slot < ROOMS[i] + ROOMS[i + 1]) { adds(x0, y0, x1 - x0, y1 - y0, floors[i >> 1], tops[i >> 1]); return; } }
export function adds(x, y, w, h, z = -Infinity, top = Infinity) {
  if (!(w > 0 && h > 0)) return; const a = 4 * n; if (a === R.length) R = longer(R, 2 * a);
  R[a] = side(Math.floor(x)); R[a + 1] = side(Math.floor(y)); R[a + 2] = side(Math.ceil(x + w)); R[a + 3] = side(Math.ceil(y + h)); Z[n] = z; TOP[n++] = top;
}

;$run.rule=2;$module("boxes/dirt.mjs",$m,{});
