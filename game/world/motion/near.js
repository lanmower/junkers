import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./near.js";$run.rule=3;

export const schema = { rows: "u32" };
export const local = true;

;$run.rule=2;$module("motion/near.js",$m,{});
