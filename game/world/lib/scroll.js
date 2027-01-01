import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./scroll.js";$run.rule=3;

import "../boxes/boxes.js";
export const schema = { x: "f32", y: "f32", end: "f32", rows: "u32" };

export const starts = { x: -1e-9, y: -1e-9, end: Infinity };
export const local = ["x", "y", "end", "rows"];
export const moment = true;

;$run.rule=2;$module("lib/scroll.js",$m,{});
