import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./hand.js";$run.rule=3;
export const local = true;
export const schema = { on: "u32", x: "f32", y: "f32" };

;$run.rule=2;$module("boxes/hand.js",$m,{});
