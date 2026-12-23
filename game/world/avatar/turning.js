import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./turning.js";$run.rule=3;

import * as art from "./art.js";
import { SENDS } from "./corner.js";
import "./spinning.js";
export { attributes, listed } from "./art.js";
export const schema = { all: "u8" };
export const local = true;
export const lods = art.lods, detailRange = art.detailRange, pipeline = { ...(art.pipeline ?? {}) };

export const tables = art.tables ?? {};

export const stands = true;
export const mesh = (m, lod, thing) => { const a = thing.avatar, own = thing["avatar/turning"]; if (a === undefined || own === undefined) return m.none?.(), 0; const head = a.home ? a.lost : a.head, text = a.bodied || a.drawn; return a.lies % 16 === 0 && own.all && art.wholly ? art.coated(m, lod, text, a.home, a.l0, a.l1, a.l2, head, a.lies > 15, 0, false) : art.turned?.(m, lod, text, a.home, a.l0, a.l1, a.l2, a.lies > 15, undefined, undefined, a.lost); };
export const ahead = art.turningAhead;
export const shader = art.turns ? art.turning() : SENDS;

;$run.rule=2;$module("avatar/turning.js",$m,{});
