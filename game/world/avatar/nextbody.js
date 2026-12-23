import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./nextbody.js";$run.rule=3;

import * as art from "./art.js";

export const lods = (art.lods ?? []).filter((px) => px > 300);
export const schema = { home: "bool", bodied: "text", lies: "f32", l0: "u32", l1: "u32", l2: "u32", facts: "u32" };
export const local = true;
export const instances = 0;
export const mesh = (m, lod, thing) => void (lod && thing["avatar/nextbody"]);

;$run.rule=2;$module("avatar/nextbody.js",$m,{});
