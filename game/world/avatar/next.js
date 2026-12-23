import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./next.js";$run.rule=3;

import * as art from "./art.js";
import { tables as made } from "./made.js";
import { named } from "./sums.js";
export const schema = "text";
export const local = true;
export const instances = 0;

export const tables = new Proxy(art.tables ?? {}, { get: (t, k) => made[k] ?? t[k] });
export const mesh = (m, lod, thing) => { for (const name of thing["avatar/next"].split("\n")) if (name) m.table(named(name, art.heads, art.tones)); };

;$run.rule=2;$module("avatar/next.js",$m,{});
