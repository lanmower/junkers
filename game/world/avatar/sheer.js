import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./sheer.js";$run.rule=3;

import * as art from "./art.js";
import { SENDS } from "./corner.js";
import { seen, pipeline as throughs } from "./through.js";
export { attributes, listed, schema, local, lods, detailRange, tables, pointerEvents } from "./through.js";

export const requires = ["avatar/art"];
export const pipeline = { ...throughs };
export const stands = true;
export const mesh = (m, lod, thing) => thing.avatar?.lies % 16 === 8 ? seen(m, lod, thing) : (m.none?.(), 0);
export const shader = art.sheer ?? SENDS;

;$run.rule=2;$module("avatar/sheer.js",$m,{});
