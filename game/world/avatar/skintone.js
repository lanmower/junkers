import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./skintone.js";$run.rule=3;






export const SKIN_FOOT = 0.044, SKIN_KNEE = 0.0875, SKIN_LIT = ["0.305306011", "0.682171111", "0.012522878"];
const lit = (c) => c * (c * (c * SKIN_LIT[0] + +SKIN_LIT[1]) + +SKIN_LIT[2]), light = (y) => (y > 0.008856 ? 116 * Math.cbrt(y) - 16 : 903.3 * y), share = (l) => (l > 8 ? ((l + 16) / 116) ** 3 : l / 903.3);

export function skinShare(y) { if (y >= SKIN_KNEE) return y; const k = light(SKIN_KNEE), f = light(SKIN_FOOT); return share(f + (light(y) * (k - f)) / k); }

export function skinDrawn(t) {
  const l = t.map((v) => lit(v / 255)), y = 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; if (y >= SKIN_KNEE) return t; const to = skinShare(y);
  return l.map((v) => { const w = Math.min(1, y > 1e-6 ? (v * to) / y : to); let a = 0, b = 1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (lit(m) < w) a = m; else b = m; } return Math.round(127.5 * (a + b)); });
}

;$run.rule=2;$module("avatar/skintone.js",$m,{});
