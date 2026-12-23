import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./marksquares.js";$run.rule=3;import { markAlong, markCovers, markFill, markThick } from "./marks.js";
import { MATTER } from "./person.js";

export function markSquares(K) { return K.shapes.map((S) => ({ S, E: S.fill ? markFill(S.runs).E : null, thick: S.fill ? markThick(S.runs) : 0, matter: S.matter ? MATTER[S.matter] : -1 })); }
export function markSquare(shapes, x, y, s, tone, how) {
  let top = 0, under = false, is = -1; for (const { S, E, thick, matter } of shapes) { const over = under; const len = S.line ? markAlong(S.runs, x, y, s, S.dash) : 0, cover = E ? markCovers(E, x, y, s) : 0; if (cover >= 0.25) under = true;
    for (const [share, t, along, wide] of [[cover, S.fill, 0, thick], [Math.min(1, (len * S.width) / (s * s)), S.line, under ? 0 : len / s, S.width]]) { if (!(share > 0)) continue; tone = how(tone, t, share, along, Math.min(1, wide / s) * (over ? 1 : 0.75)); if (matter >= 0 && share >= 0.5) is = matter; if (share > top) top = share; } }
  return { tone, top, matter: is };
}

;$run.rule=2;$module("avatar/marksquares.js",$m,{});
