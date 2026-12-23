import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./floor.js";$run.rule=3;

export const schema = "vec4f";
export const local = ["it"];

;$run.rule=2;$module("motion/floor.js",$m,{});
