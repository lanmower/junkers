import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./trouserfit.js";$run.rule=3;
"no things";
import { clamp, held, mix, surely } from "./person.js";
import { gusset } from "./cuts.js";
import { hangOf } from "./hold.js";

const CUT = [[0, 0.0015, 0.0015, 0.0015, 0.002], [0.12, 0.002, 0.002, 0.0035, 0.005], [0.25, 0.003, 0.004, 0.0075, 0.0075], [0.45, 0.005, 0.007, 0.01, 0.0075], [0.6, 0.007, 0.0115, 0.0185, 0.0315], [0.7, 0.008, 0.012, 0.021, 0.033], [0.85, 0.01, 0.033, 0.044, 0.042], [1.5, 0.02, 0.05, 0.07, 0.085]];
export function cutOf(fit) { let i = 1; while (i < CUT.length - 1 && fit > CUT[i][0]) i++; const a = CUT[i - 1], b = CUT[i], t = clamp((fit - a[0]) / (b[0] - a[0])); return [1, 2, 3, 4].map((k) => mix(a[k], b[k], t)); }

export function fitHung(P, w) {
  const at = P.wear.indexOf(w), said = P.told[at]?.hang, hung = said ?? (surely(P) && w.matter !== "leather" ? null : hangOf(w, null)[0]), wide = held(P) ? hung : said;
  if (wide === "baggy") return Math.max(w.fit, 0.85); if (wide === "loose") return Math.max(w.fit, 0.7);
  if (held(P) && !w.under) return w.leg?.cut ? 0 : Math.max(w.fit, 0.54);
  if (hung === "slim" || P.wear.slice(at + 1).some((x) => x.kind === "legs")) return Math.min(w.fit, 0.12);
  return hung === "stiff" ? Math.min(w.fit, 0.2 + 0.3 * w.fit) : said === "tight" || (w.leg?.cut && (!surely(P) || gusset(w.leg.cut))) ? 0 : w.fit;
}

;$run.rule=2;$module("avatar/trouserfit.js",$m,{});
