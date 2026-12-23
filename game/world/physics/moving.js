import{run as $run}from"../../../spawn/core/run.mjs";import{module as $module}from"../../../spawn/core/world.mjs";import*as $m from"./moving.js";$run.rule=3;


export const schema = "bool";
export const local = true;

;$run.rule=2;$module("physics/moving.js",$m,{});
