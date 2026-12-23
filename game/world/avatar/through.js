import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./through.js";$run.rule=3;

import * as art from "./art.js";
import { SENDS } from "./corner.js";
import { SHEER } from "../frame/over.js";
export { attributes, listed } from "./art.js";
export const schema = {};
export const local = true;
export const lods = art.lods, detailRange = art.detailRange;

export const requires = ["avatar/art"];

export const tables = art.tables ?? {};
export const pointerEvents = "none";
export const pipeline = { ...SHEER, cullMode: "none" };


export const seen = (m, lod, thing) => art.through?.(m, lod, thing.avatar.bodied || thing.avatar.drawn, thing.avatar.home, thing.avatar.l0, thing.avatar.l1, thing.avatar.l2, thing.avatar.lost);

export const stands = true;
export const mesh = (m, lod, thing) => thing.avatar !== undefined && thing.avatar.lies < (art.coat ? 1 : 8) ? seen(m, lod, thing) : (m.none?.(), 0);
export const shader = art.blended ?? SENDS;

;$run.rule=2;$module("avatar/through.js",$m,{});
