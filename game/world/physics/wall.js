import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./wall.js";$run.rule=3;

export const schema = "u32";
export const local = true;

;$run.rule=2;$module("physics/wall.js",$m,{});
