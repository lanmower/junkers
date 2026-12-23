import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./aside.js";$run.rule=3;


import { oklab, oklabOf } from "../light/oklab.mjs";

export const SHORT = 0.56, APART = 0.15;
export const lab8 = (c) => oklabOf(...c.map((v) => (v / 255) ** 2.2));
export const toneGap = (a, b) => Math.hypot(...lab8(a).map((v, i) => v - lab8(b)[i]));

const OTHER = 0.1, BYTE = 0.002; 
export function aside(c, skin) {
  if (toneGap(c, skin) >= APART) return c; const [l, a, b] = lab8(c), [L, A, B] = lab8(skin), by = Math.sqrt(APART ** 2 - (a - A) ** 2 - (b - B) ** 2) + BYTE;
  for (const to of Math.abs(L + by - l) < Math.abs(L - by - l) ? [L + by, L - by] : [L - by, L + by]) { const q = oklab(to, a, b); if (Math.abs(to - l) < OTHER && q.every((v) => v >= 0 && v <= 1)) return q.map((v) => Math.round(255 * v ** (1 / 2.2))); } return c;
}

;$run.rule=2;$module("avatar/aside.js",$m,{});
