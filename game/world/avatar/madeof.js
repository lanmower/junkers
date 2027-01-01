import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./madeof.js";$run.rule=3;
import { FXSOLID } from "./fxs.js";
import { wordsOf, wordAt, PIECE } from "./words.js";

export const clearIn = (P) => [P.skin, P.hair, ...P.wear, ...P.also, ...P.marks].some((x) => x?.clear || (x?.fx && FXSOLID[x.fx]));

export const pictured = (w) => { const is = wordAt(w); return is?.kind !== "hair" || !!is.mean; }, cellsIn = (list, byte) => { const n = [0, 0, 0]; list.forEach((w, i) => { n[i >> 2] |= byte(w, i) << (8 * (i & 3)); }); return n.map((v) => v >>> 0); };


export const cellsOf = (P, lacks) => {
  const list = wordsOf(P, P.raw ?? {}, lacks);
  return list.some(w => PIECE.test(w)) ? null : cellsIn(list, pictured);
};

;$run.rule=2;$module("avatar/madeof.js",$m,{});
