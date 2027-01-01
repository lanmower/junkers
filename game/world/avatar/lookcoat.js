import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./lookcoat.js";$run.rule=3;
import * as art from "./art.js";
import { SENDS } from "./corner.js";
import { painted, pipeline as coats } from "./coat.js";
export { attributes, listed, schema, local, lods, detailRange, tables } from "./coat.js";
export const pipeline = { ...coats };
export const stands = true;
export const mesh = (m, lod, thing) => {
  const l = thing.avatar?.lies % 16;
  return l >= 8 ? painted(m, lod, thing, l === 8 ? art.hides & 2 : art.hides) : (m.none?.(), 0);
};
export const shader = art.lookcoat ?? art.wovencoat ?? art.woven ?? SENDS;

;$run.rule=2;$module("avatar/lookcoat.js",$m,{});
