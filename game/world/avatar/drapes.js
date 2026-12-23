import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./drapes.js";$run.rule=3;
import { hangOf } from "./hold.js";
export const CLS = { tight: 0, slim: 1, loose: 2, baggy: 3, stiff: 4, quilted: 5 };

export const HUNG = { top: "", legs: "", own: "", skirt: "tight", socks: "tight", gloves: "tight", belt: "tight", band: "tight", plate: "tight", shoes: "stiff" };
export const hungOf = (w, hang) => HUNG[w.kind] || hang;
export function drapesOf(P) { return [...new Set(P.wear.flatMap((w, i) => ((w.under && !w.fit) || !Object.hasOwn(HUNG, w.kind) || (w.kind === "shoes" && w.top <= 0.34) ? [] : [CLS[hungOf(w, hangOf(w, P.told[i] ?? {})[0])]])))]; }

;$run.rule=2;$module("avatar/drapes.js",$m,{});
