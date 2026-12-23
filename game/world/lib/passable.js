import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./passable.js";$run.rule=3;

export const schema = "bool";
export const starts = true;

;$run.rule=2;$module("lib/passable.js",$m,{});
