import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./coat.js";$run.rule=3;

import * as art from "./art.js";
import { SENDS } from "./corner.js";
export { attributes, listed } from "./art.js";
export const schema = {};
export const local = true;

export const lods = art.lods, detailRange = art.detailRange, pipeline = { ...(art.pipeline ?? {}) };

export const tables = art.tables ?? {};

export const painted = (m, lod, thing, h, a = thing.avatar, w = thing["avatar/turning"]) => art.coated?.(m, lod, a.bodied || a.drawn, a.home, a.l0, a.l1, a.l2, art.head && a.home ? a.lost : a.head, a.lies > 15, !w || (w.all && h) ? 0 : 1);
export const stands = true, ahead = "place";
export const mesh = (m, lod, thing) => {
  const l = thing.avatar?.lies % 16;
  if (!l || (l >= 8 && thing["avatar/lookcoat"] !== undefined)) return m.none?.(), 0;
  return painted(m, lod, thing, l === 8 ? art.hides & 2 : art.hides);
};
export const shader = art.coat ?? SENDS;

;$run.rule=2;$module("avatar/coat.js",$m,{});
