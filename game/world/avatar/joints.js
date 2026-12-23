import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./joints.js";$run.rule=3;


import { A45, BI, J0, clamp, held, mix, smooth } from "./person.js";
import { laps } from "./laps.js";





const HINGES = [{ up: [BI.leftUpperArm, BI.rightUpperArm], low: [BI.leftLowerArm, BI.rightLowerArm], along: [A45, -A45], out: -1, fold: 0.016, over: 0.9 }, { up: [BI.leftUpperLeg, BI.rightUpperLeg], low: [BI.leftLowerLeg, BI.rightLowerLeg], along: [0, -1], out: 1, fold: 0.04, over: 0.85 }];

export function jointed(P, std, n, bones, bw) {
  if (held(P)) return false;
  for (const H of HINGES) {
    const J = J0[H.low[0]], along = (i) => (Math.abs(std[i * 3]) - J[0]) * H.along[0] + (std[i * 3 + 1] - J[1]) * H.along[1];
    
    const of = [0, 0, 0], two = (i) => { const s = std[i * 3] < 0 ? 1 : 0; of[0] = of[1] = of[2] = -1; for (let o = i * 4; o < i * 4 + 4; o++) { if (bw[o] > 0 && bones[o] === H.up[s]) of[0] = o; else if (bw[o] > 0 && bones[o] === H.low[s]) of[1] = o; else if (of[2] < 0 || bw[o] < bw[of[2]]) of[2] = o; } return of[0] >= 0 || of[1] >= 0; };
    
    let z0 = 9, z1 = -9; for (let i = 0; i < n; i++) if (Math.abs(along(i)) < 0.02 && two(i)) { const z = std[i * 3 + 2]; if (z < z0) z0 = z; if (z > z1) z1 = z; }
    const r = (z1 - z0) / 2, mid = (z1 + z0) / 2; if (!(r > 0)) continue;
    
    
    
    
    const her = H.out < 0 ? (P.hers?.much ?? 0) : 0, fold = mix(H.fold / r, 1, her);
    laps(n, (i, e) => { for (; i < e; i++) if (two(i)) {
      const [k, l, free] = of, all = (k < 0 ? 0 : bw[k]) + (l < 0 ? 0 : bw[l]), s = std[i * 3] < 0 ? 1 : 0;
      const g = clamp(0.5 + (0.5 * H.out * (std[i * 3 + 2] - mid)) / r), t = along(i) / (r * mix(fold, H.over, smooth(0.2, 0.9, g)));
      const f = mix(clamp(0.5 + t / 2), smooth(-1.5, 1.5, t), her);
      if (k >= 0) bw[k] = all * (1 - f); else if (f < 1) { bones[free] = H.up[s]; bw[free] = all * (1 - f); }
      if (l >= 0) bw[l] = all * f; else if (f > 0) { bones[free] = H.low[s]; bw[free] = all * f; }
    } });
  }
  return true;
}

;$run.rule=2;$module("avatar/joints.js",$m,{});
