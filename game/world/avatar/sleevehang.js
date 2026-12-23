import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./sleevehang.js";$run.rule=3;
import { mix, smooth } from "./person.js";

const BALL = 2, FORE = 15, DROP = 0.011;

export function hungSleeve(rings) {
  const B = rings[0].length, R = rings.map((r) => Array.from(r));
  for (let k = 0; k < B; k++) { const g = smooth(0, 0.6, Math.sin(((k + 0.5) / B) * 2 * Math.PI)); if (g > 0) for (let j = BALL + 1; j < FORE; j++) { let far = rings[j][k]; for (let a = BALL; a < j; a++) for (let b = j + 1; b <= FORE; b++) far = Math.max(far, mix(rings[a][k] + (a === BALL ? DROP : 0), rings[b][k], (j - a) / (b - a))); R[j][k] = mix(rings[j][k], far, g); } }
  return R;
}

;$run.rule=2;$module("avatar/sleevehang.js",$m,{});
