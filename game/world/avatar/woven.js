import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./woven.js";$run.rule=3;

import * as art from "./art.js";
import { SENDS } from "./corner.js";
import { painted, pipeline as coats } from "./coat.js";
export { attributes, listed, schema, local, lods, detailRange, tables } from "./coat.js";
export const pipeline = { ...coats };
export const lone = 1, ahead = "place", mesh = (m, lod, thing) => (thing.avatar?.lies % 16 ^ 8) < (thing["avatar/wovencoat"] === undefined && thing["avatar/lookcoat"] === undefined ? 8 : 1) ? painted(m, lod, thing, art.hides & 2) : (m.none?.(), 0);
export const shader = art.woven ?? SENDS;

;$run.rule=2;$module("avatar/woven.js",$m,{});
