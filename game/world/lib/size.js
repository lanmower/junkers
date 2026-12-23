import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./size.js";$run.rule=3;


export const schema = "vec3f";
export const starts = [1, 1, 1];

;$run.rule=2;$module("lib/size.js",$m,{});
