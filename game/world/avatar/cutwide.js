import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./cutwide.js";$run.rule=3;import { fy, held, mix, smooth } from "./person.js";
import { outs } from "./fall.js";


const heldIn = (P, w) => w.wrap || w.peplum > 0 || (w.tie && w.tie !== "none" && w.tie !== "bow") || P.wear.slice(P.wear.indexOf(w) + 1).some((x) => !x.under && (x.kind === "belt" || x.kind === "skirt" || (x.kind === "legs" && (!outs(w) || fy(x.top) > 1.15))));
export const larger = (P, w, hang) => (w.kind !== "top" || w.open > 0 || w.leg || !(w.hem >= 0.86 && w.hem < 1.06) || (hang !== "loose" && hang !== "baggy") || heldIn(P, w) || (held(P) && !P.wear.some((x) => x.kind === "legs" || x.kind === "skirt")) ? 0 : Math.min(2, Math.max(hang === "baggy" ? 1 : 0, (w.fit - 0.45) / 0.4)));
export const widely = (P, w, hang) => Math.min(0.625, larger(P, w, hang));

export const widening = (rows, wide) => { for (let j = rows.length - 2; j > 14; j--) { const down = 0.01 * mix(1, 0.18, (wide / 0.625) * smooth(14, 24, j)); rows[j] = rows[j].map((v, k) => Math.max(v, rows[j + 1][k] - down)); } return rows; };

export const restsBy = (wide, y) => 0.026 * wide * smooth(1.2, 1.08, y);

export const foldsIn = (wide, y, a) => y >= 1.24 ? 0 : 0.018 * wide * Math.cos(a) ** 2 * smooth(1.24, 0.94, y) * (0.6 * Math.cos(5 * a + 0.8 + 0.7 * Math.sin(a + 0.4)) + 0.4 * Math.cos(8 * a + 2.1 + 3 * (y - 0.9)));

;$run.rule=2;$module("avatar/cutwide.js",$m,{});
