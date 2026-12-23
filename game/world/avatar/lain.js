import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lain.js";$run.rule=3;

import { fy, held, mix, smooth } from "./person.js";
import { orderOf } from "./fall.js";
import { hangOf } from "./hold.js";
import { EASES } from "./lays.js";
import { sleeveOf } from "./hangs.js";
export function lainUnder(P, i) {
  if (held(P) || P.wear[i].kind !== "top") return null; const [hang, k] = hangOf(P.wear[i], P.told?.[i]), least = [0, 1].map((e) => Math.min(1, EASES.slim[e] / (EASES[hang][e] * k || 1e-9))); if (least[0] === 1 && least[1] === 1) return null;
  const order = orderOf(P), on = P.wear.filter((v, j) => v.kind === "top" && !v.under && order[j] > order[i]), share = (e, by) => on.reduce((s, v) => Math.min(s, mix(1, least[e], by(v))), 1); if (on.length === 0) return null; return [(y) => share(0, (v) => smooth(-0.03, 0.05, y - fy(v.ends ?? v.hem))), (a) => share(1, (v) => smooth(0, 0.08, sleeveOf(v).end - a))];
}

;$run.rule=2;$module("avatar/lain.js",$m,{});
