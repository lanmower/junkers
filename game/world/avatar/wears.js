import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./wears.js";$run.rule=3;


import { headWorn, speciesOf, halvesOf } from "./species.js";
import { hashOf, held } from "./person.js";
import { wordAt, wordsWorn } from "./words.js";
import { formOf, halfOf, roomOf, twinOf } from "./forms.js";

export function worn(P, lacks) {
  const e = P.face && P.face.eyes, own = speciesOf(P.raw ?? {}, lacks);
  if ((P.beast && own < 0) || (P.body.plan && own >= 0) || P.hide.includes("head") || !e || e.count < 2 || headWorn(P.raw ?? {}, lacks)) return null;
  const h = hashOf(String(P.says ?? P.name ?? "") + P.skin.tone.join(","));
  const man = P.face.kind ? P.face.kind === "man" : P.beard ? true : P.body.bust > 0.1 ? false : (h & 1) === 1;
  return { man: own < 0 && man, hash: h, child: P.child, own, ...(own >= 0 && { halves: halvesOf(P.raw ?? {}, lacks) }) };
}







export const FIT = { narrow: 0.8, raise: 0.02, neck: 0.16, back: 0.004, deep: 0.097, tall: 0.113, side: 0.88, ear: 0.015, lobe: 0.0085, gap: 0.002 };
export const raised = (y) => FIT.raise * Math.max(0, Math.min(1, (y + 0.03) / 0.018, (0.118 - y) / 0.13));

export const encloses = (a, shapes) => a.on === "head" && a.join !== "skin" && !a.fx && shapes.some((s) => !s.carve && (!["ring", "curve"].includes(s.shape) || formOf(s).d([0, 0, 0]) < 0) && halfOf(s, [1, 0, 0]) > 0.114 && halfOf(s, [0, 0, 1]) > 0.114 && roomOf(s).hi[1] > 0.08 && roomOf(s).lo[1] < -0.06);

const CROWN = [[0, -0.095, 0.095], [0.055, -0.06, 0.06], [-0.055, -0.06, 0.06], [0, 0.1, -0.01], [0.065, 0.065, -0.01], [-0.065, 0.065, -0.01], [0, 0.055, -0.085], [0, 0.015, -0.098], [0.078, 0.015, -0.02], [-0.078, 0.015, -0.02], [0, 0.07, 0.06]];
export const overHead = (a, shapes) => { if (a.on !== "head" || a.join === "skin" || a.fx) return false; const all = shapes.flatMap((s) => (s.mirror ? [s, twinOf(s)] : [s])).map((s) => ({ f: formOf(s), cut: s.carve })); return CROWN.every((p) => all.some((o) => !o.cut && o.f.d(p) < 0) && !all.some((o) => o.cut && o.f.d(p) < 0)) && !all.some((o) => !o.cut && o.f.d([0.12, 0, 0]) < 0); };
export const shutOver = (P) => !held(P) && (wordsWorn(P).some(([, w]) => w !== null && wordAt(w)?.shut === true) || P.also.some((a) => a.shapes?.length > 0 && !a.shapes.some((s) => s.carve) && encloses(a, a.shapes)));


export function specs(P) { const g = P.face && P.face.glasses && !shutOver(P) && P.face.glasses, sq = g && g.shape === "square"; return !g ? -1 : g.shape === "aviator" ? 4 : g.shape === "cat" ? 5 : (sq ? 2 : 0) + (sq === (g.matter === "metal") ? 1 : 0); }

;$run.rule=2;$module("avatar/wears.js",$m,{});
